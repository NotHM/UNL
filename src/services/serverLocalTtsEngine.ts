import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFile } from 'child_process';
import { promisify } from 'util';
import {
  LANGUAGE_MODEL_SUPPORT_MAP,
  sanitizeTextForSpokenTts
} from '../data/languageModelSupportMap';
import { LANGUAGES } from '../data/unlEngine';

const execFileAsync = promisify(execFile);

export interface WavBufferMetrics {
  validRiffWave: boolean;
  audioFormat: number;
  channels: number;
  sampleRate: number;
  bitsPerSample: number;
  dataBytes: number;
  durationMs: number;
  rmsAmplitude: number;
}

export interface LocalTtsDiskCacheEntry {
  cacheKey: string;
  provider: string;
  model: string;
  voiceName: string;
  mimeType: string;
  audioBase64: string;
  langCode: string;
  spokenLangCode?: string;
  normalizedText: string;
  spokenText?: string;
  lessonId?: string;
  unitId?: string;
  flatFilePath?: string;
  syntheticTestFixture?: boolean;
  wavMetrics?: WavBufferMetrics;
  createdAt: number;
  hitCount: number;
}

export interface LocalTtsSynthesisRequest {
  text: string;
  langCode: string;
  provider?: string;
  voiceId?: string;
  personaId?: string;
  speed?: number;
  lessonId?: string;
  unitId?: string;
  endpointUrl?: string;
  cacheRootDir?: string;
}

export interface LocalTtsSynthesisResult {
  audioBase64: string;
  mimeType: string;
  provider: string;
  model: string;
  voiceName: string;
  spokenLangCode: string;
  spokenText: string;
  cached: boolean;
  flatFilePath?: string;
  wavMetrics: WavBufferMetrics;
}

interface InstalledMacVoice {
  name: string;
  locale: string;
}

let cachedInstalledMacVoices: InstalledMacVoice[] | null = null;

const SYNTHETIC_FIXTURE_MODELS = new Set<string>([
  'kokoro-82m-onnx-v1.0',
  'pregen-studio-voice-v1'
]);

/**
 * Parses a RIFF/WAVE buffer (handling padding chunks like `FLLR` or `JUNK` produced by `afconvert`)
 * and computes exact PCM stream metrics and RMS amplitude.
 */
export function inspectWavBufferMetrics(buf: Buffer): WavBufferMetrics {
  const empty: WavBufferMetrics = {
    validRiffWave: false,
    audioFormat: 0,
    channels: 0,
    sampleRate: 0,
    bitsPerSample: 0,
    dataBytes: 0,
    durationMs: 0,
    rmsAmplitude: 0
  };

  if (!buf || buf.length < 44) return empty;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    return empty;
  }

  let audioFormat = 0;
  let channels = 0;
  let sampleRate = 0;
  let bitsPerSample = 0;
  let dataOffset = -1;
  let dataBytes = 0;

  let offset = 12;
  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    const payloadStart = offset + 8;
    if (payloadStart + chunkSize > buf.length) break;

    if (chunkId === 'fmt ' && chunkSize >= 16) {
      audioFormat = buf.readUInt16LE(payloadStart);
      channels = buf.readUInt16LE(payloadStart + 2);
      sampleRate = buf.readUInt32LE(payloadStart + 4);
      bitsPerSample = buf.readUInt16LE(payloadStart + 14);
    } else if (chunkId === 'data') {
      dataOffset = payloadStart;
      dataBytes = chunkSize;
    }

    const paddedSize = chunkSize + (chunkSize % 2);
    offset = payloadStart + paddedSize;
  }

  if (dataOffset < 0 || sampleRate <= 0 || channels <= 0 || bitsPerSample <= 0) {
    return empty;
  }

  const bytesPerSample = Math.max(1, bitsPerSample / 8);
  const totalSamples = Math.floor(dataBytes / bytesPerSample);
  const durationMs = Math.round((dataBytes / (sampleRate * channels * bytesPerSample)) * 1000);

  let sumSq = 0;
  let counted = 0;
  if (bitsPerSample === 16) {
    const step = Math.max(1, Math.floor(totalSamples / 4000));
    for (let i = 0; i < totalSamples; i += step) {
      const samplePos = dataOffset + i * 2;
      if (samplePos + 2 > buf.length) break;
      const sample = buf.readInt16LE(samplePos) / 32768;
      sumSq += sample * sample;
      counted++;
    }
  } else {
    counted = 1;
    sumSq = dataBytes > 0 ? 0.01 : 0;
  }

  const rmsAmplitude = counted > 0 ? Math.sqrt(sumSq / counted) : 0;

  return {
    validRiffWave: true,
    audioFormat,
    channels,
    sampleRate,
    bitsPerSample,
    dataBytes,
    durationMs,
    rmsAmplitude
  };
}

/**
 * Returns `true` when an audio entry or base64 WAV buffer is a synthetic 8kHz 180ms
 * oscillator placeholder or corrupted fixture rather than real spoken audio.
 */
export function isSyntheticPlaceholderWav(
  entryOrAudioBase64:
    | string
    | {
        audioBase64?: string;
        mimeType?: string;
        model?: string;
        syntheticTestFixture?: boolean;
      }
): boolean {
  if (typeof entryOrAudioBase64 === 'string') {
    const buf = Buffer.from(entryOrAudioBase64, 'base64');
    const metrics = inspectWavBufferMetrics(buf);
    if (!metrics.validRiffWave) return true;
    if (metrics.sampleRate <= 8000 && metrics.durationMs <= 260) return true;
    if (metrics.dataBytes < 3200 || metrics.rmsAmplitude < 0.0001) return true;
    return false;
  }

  if (!entryOrAudioBase64 || !entryOrAudioBase64.audioBase64) return true;
  if (entryOrAudioBase64.syntheticTestFixture === true) return true;
  if (entryOrAudioBase64.model && SYNTHETIC_FIXTURE_MODELS.has(entryOrAudioBase64.model)) {
    return true;
  }

  const mime = (entryOrAudioBase64.mimeType || 'audio/wav').toLowerCase();
  const buf = Buffer.from(entryOrAudioBase64.audioBase64, 'base64');
  if (mime.includes('wav') || buf.toString('ascii', 0, 4) === 'RIFF') {
    const metrics = inspectWavBufferMetrics(buf);
    if (!metrics.validRiffWave) return true;
    if (metrics.sampleRate <= 8000 && metrics.durationMs <= 260) return true;
    if (metrics.dataBytes < 3200 || metrics.rmsAmplitude < 0.0001) return true;
  } else if (buf.length < 1024) {
    return true;
  }

  return false;
}

function normalizeCacheText(text: string): string {
  return (text || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function slugifyTtsFlatFileSegment(text: string): string {
  const normalized = (text || '')
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(
      /[^a-z0-9\u0590-\u05ff\u0600-\u06ff\u0900-\u097f\u0400-\u04ff\u3040-\u30ff\u4e00-\u9fa5\uac00-\ud7af]+/g,
      '-'
    )
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return normalized || 'phrase';
}

export function computeLocalTtsFlatFilePath(
  voicesRootDir: string,
  langCode: string,
  text: string,
  lessonId = 'lesson',
  unitId = 'unit'
): string {
  const cleanLang = (langCode || 'EN').toUpperCase().replace(/[^A-Z]/g, '') || 'EN';
  const cleanLesson = slugifyTtsFlatFileSegment(lessonId);
  const cleanUnit = slugifyTtsFlatFileSegment(unitId);
  const cleanSlug = slugifyTtsFlatFileSegment(text);
  const hash8 = crypto
    .createHash('sha1')
    .update(`${cleanLang}::${normalizeCacheText(text)}`)
    .digest('hex')
    .slice(0, 8);
  return path.resolve(
    voicesRootDir,
    cleanLang,
    `${cleanLesson}__${cleanUnit}__${cleanSlug}__${hash8}.json`
  );
}

export async function getInstalledMacVoices(): Promise<InstalledMacVoice[]> {
  if (cachedInstalledMacVoices !== null) return cachedInstalledMacVoices;
  if (process.platform !== 'darwin' || !fs.existsSync('/usr/bin/say')) {
    cachedInstalledMacVoices = [];
    return [];
  }
  try {
    const { stdout } = await execFileAsync('/usr/bin/say', ['-v', '?'], {
      timeout: 5000,
      maxBuffer: 2 * 1024 * 1024
    });
    const parsed: InstalledMacVoice[] = [];
    for (const line of stdout.split('\n')) {
      const m = line.match(/^(.+?)\s+([a-z]{2}_[A-Za-z0-9]+)\s+#/);
      if (m) {
        parsed.push({
          name: m[1].trim(),
          locale: m[2].trim()
        });
      }
    }
    cachedInstalledMacVoices = parsed;
    return parsed;
  } catch (_) {
    return [];
  }
}

function selectBestMacVoiceName(
  installed: InstalledMacVoice[],
  langCode: string,
  requestedVoiceId?: string
): { voiceName: string; localeUsed: string } {
  const upper = (langCode || 'EN').toUpperCase();
  const support = LANGUAGE_MODEL_SUPPORT_MAP[upper] || LANGUAGE_MODEL_SUPPORT_MAP.EN;
  const meta = LANGUAGES[upper] || LANGUAGES.EN;

  const findByName = (candidate?: string): InstalledMacVoice | undefined => {
    if (!candidate) return undefined;
    const norm = candidate.toLowerCase().normalize('NFKC');
    return installed.find((v) => v.name.toLowerCase().normalize('NFKC') === norm);
  };

  if (requestedVoiceId) {
    const exactReq = findByName(requestedVoiceId);
    if (exactReq) return { voiceName: exactReq.name, localeUsed: exactReq.locale };
  }

  const primary = findByName(support.macosLocalVoice.primaryVoice);
  if (primary) return { voiceName: primary.name, localeUsed: primary.locale };

  for (const fb of support.macosLocalVoice.fallbackVoices) {
    const found = findByName(fb);
    if (found) return { voiceName: found.name, localeUsed: found.locale };
  }

  // Fallback by locale prefix (handles ar_001, es_ES, pt_BR, etc.)
  const desiredLocales = [
    support.macosLocalVoice.macLocale,
    meta.locale,
    ...(meta.altLocales || [])
  ].map((l) => l.toLowerCase().replace('-', '_'));

  for (const loc of desiredLocales) {
    const byExactLoc = installed.find((v) => v.locale.toLowerCase() === loc);
    if (byExactLoc) return { voiceName: byExactLoc.name, localeUsed: byExactLoc.locale };
  }
  const baseLang = desiredLocales[0]?.split('_')[0];
  if (baseLang) {
    const byBase = installed.find((v) => v.locale.toLowerCase().startsWith(`${baseLang}_`));
    if (byBase) return { voiceName: byBase.name, localeUsed: byBase.locale };
  }

  return {
    voiceName: support.macosLocalVoice.primaryVoice || 'Samantha',
    localeUsed: support.macosLocalVoice.macLocale || 'en_US'
  };
}

/**
 * Generates real offline neural/OS speech WAV audio (`24000 Hz, 16-bit signed PCM mono`)
 * using macOS `/usr/bin/say` and `/usr/bin/afconvert`.
 */
export async function synthesizeLocalMacOsWavAudio(options: {
  text: string;
  langCode: string;
  voiceId?: string;
  speed?: number;
}): Promise<LocalTtsSynthesisResult> {
  if (process.platform !== 'darwin' || !fs.existsSync('/usr/bin/say') || !fs.existsSync('/usr/bin/afconvert')) {
    throw new Error('macOS local speech binaries (/usr/bin/say, /usr/bin/afconvert) are unavailable.');
  }

  const { spokenText, spokenLangCode } = sanitizeTextForSpokenTts(options.text, options.langCode);
  if (!spokenText) {
    throw new Error('Sanitized spoken text is empty.');
  }

  const installed = await getInstalledMacVoices();
  const { voiceName } = selectBestMacVoiceName(installed, spokenLangCode, options.voiceId);
  const clampedSpeed = Math.max(0.45, Math.min(1.6, Number(options.speed) || 1.0));
  const rateWpm = Math.round(175 * clampedSpeed);

  const id = crypto.randomUUID();
  const aiffPath = path.join(os.tmpdir(), `unl_tts_${id}.aiff`);
  const wavPath = path.join(os.tmpdir(), `unl_tts_${id}.wav`);

  try {
    await execFileAsync(
      '/usr/bin/say',
      ['-v', voiceName, '-r', String(rateWpm), '-o', aiffPath, '--', spokenText],
      { timeout: 15000 }
    );

    await execFileAsync(
      '/usr/bin/afconvert',
      ['-f', 'WAVE', '-d', 'LEI16@24000', aiffPath, wavPath],
      { timeout: 15000 }
    );

    const wavBuf = fs.readFileSync(wavPath);
    const metrics = inspectWavBufferMetrics(wavBuf);
    if (!metrics.validRiffWave || metrics.dataBytes < 1024 || metrics.rmsAmplitude < 0.00005) {
      throw new Error(`Generated macOS WAV failed validation (bytes=${metrics.dataBytes}, rms=${metrics.rmsAmplitude}).`);
    }

    return {
      audioBase64: wavBuf.toString('base64'),
      mimeType: 'audio/wav',
      provider: 'macos-local',
      model: `macos-say-${voiceName.toLowerCase()}`,
      voiceName,
      spokenLangCode,
      spokenText,
      cached: false,
      wavMetrics: metrics
    };
  } finally {
    try {
      if (fs.existsSync(aiffPath)) fs.unlinkSync(aiffPath);
    } catch (_) {}
    try {
      if (fs.existsSync(wavPath)) fs.unlinkSync(wavPath);
    } catch (_) {}
  }
}

async function tryKokoroHttpLocal(
  spokenText: string,
  spokenLangCode: string,
  speed: number,
  endpointUrl?: string
): Promise<LocalTtsSynthesisResult | null> {
  const support = LANGUAGE_MODEL_SUPPORT_MAP[spokenLangCode];
  if (!support?.kokoro82m.supported || !support.kokoro82m.defaultVoice) {
    return null;
  }

  const targetUrl =
    (endpointUrl && endpointUrl.trim()) ||
    process.env.KOKORO_TTS_URL ||
    'http://127.0.0.1:8880/v1/audio/speech';

  try {
    const resp = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(1200),
      body: JSON.stringify({
        model: 'kokoro',
        input: spokenText,
        voice: support.kokoro82m.defaultVoice,
        response_format: 'wav',
        speed: Math.max(0.25, Math.min(2.0, Number(speed) || 1.0))
      })
    });
    if (!resp.ok) return null;
    const arrayBuf = await resp.arrayBuffer();
    const wavBuf = Buffer.from(arrayBuf);
    const metrics = inspectWavBufferMetrics(wavBuf);
    if (!metrics.validRiffWave || isSyntheticPlaceholderWav(wavBuf.toString('base64'))) {
      return null;
    }
    return {
      audioBase64: wavBuf.toString('base64'),
      mimeType: 'audio/wav',
      provider: 'kokoro-tts',
      model: 'kokoro-82m-local-http',
      voiceName: support.kokoro82m.defaultVoice,
      spokenLangCode,
      spokenText,
      cached: false,
      wavMetrics: metrics
    };
  } catch (_) {
    return null;
  }
}

async function tryPiperHttpLocal(
  spokenText: string,
  spokenLangCode: string,
  endpointUrl?: string
): Promise<LocalTtsSynthesisResult | null> {
  const support = LANGUAGE_MODEL_SUPPORT_MAP[spokenLangCode];
  const targetUrl =
    (endpointUrl && endpointUrl.trim()) ||
    process.env.LOCAL_PIPER_URL ||
    'http://127.0.0.1:5000/api/tts';

  try {
    const resp = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(1200),
      body: JSON.stringify({
        text: spokenText,
        voice: support?.localPiper.modelId || 'en_US-lessac-medium'
      })
    });
    if (!resp.ok) return null;
    const arrayBuf = await resp.arrayBuffer();
    const wavBuf = Buffer.from(arrayBuf);
    const metrics = inspectWavBufferMetrics(wavBuf);
    if (!metrics.validRiffWave || isSyntheticPlaceholderWav(wavBuf.toString('base64'))) {
      return null;
    }
    return {
      audioBase64: wavBuf.toString('base64'),
      mimeType: 'audio/wav',
      provider: 'local-piper',
      model: `piper-${support?.localPiper.modelId || 'onnx'}`,
      voiceName: support?.localPiper.modelId || 'piper-onnx',
      spokenLangCode,
      spokenText,
      cached: false,
      wavMetrics: metrics
    };
  } catch (_) {
    return null;
  }
}

/**
 * Local-first speech synthesis & flat-file cache pipeline:
 * 1. Returns verified non-synthetic flat-file WAV from `.cache/voices/<LANG>/` if present.
 * 2. Tries local Kokoro-82M HTTP (`:8880`) ONLY for Kokoro-supported languages (`EN/ES/FR/IT/PT/JA/ZH/HI` + EN glosses).
 * 3. Tries local Piper ONNX HTTP (`:5000`).
 * 4. Falls back reliably to macOS `/usr/bin/say` + `/usr/bin/afconvert` (24kHz 16-bit PCM WAV) for all 17 UNL languages.
 */
export async function synthesizeAndCacheLocalTts(
  req: LocalTtsSynthesisRequest
): Promise<LocalTtsSynthesisResult> {
  const origLang = (req.langCode || 'EN').toUpperCase();
  const { spokenText, spokenLangCode } = sanitizeTextForSpokenTts(req.text, origLang);
  if (!spokenText) {
    throw new Error('Cannot synthesize empty text.');
  }

  const voicesRootDir =
    req.cacheRootDir || path.resolve(process.cwd(), '.cache', 'voices');
  const lessonId = req.lessonId || 'lesson';
  const unitId = req.unitId || 'unit';
  const flatFilePath = computeLocalTtsFlatFilePath(
    voicesRootDir,
    origLang,
    req.text,
    lessonId,
    unitId
  );

  // 1. Check flat-file cache (rejecting any legacy synthetic 8kHz 180ms placeholder files)
  if (fs.existsSync(flatFilePath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(flatFilePath, 'utf8')) as LocalTtsDiskCacheEntry;
      if (existing && !isSyntheticPlaceholderWav(existing)) {
        const metrics = inspectWavBufferMetrics(Buffer.from(existing.audioBase64, 'base64'));
        return {
          audioBase64: existing.audioBase64,
          mimeType: existing.mimeType || 'audio/wav',
          provider: existing.provider || 'macos-local',
          model: existing.model || 'cached-local-wav',
          voiceName: existing.voiceName || 'Samantha',
          spokenLangCode: existing.spokenLangCode || spokenLangCode,
          spokenText: existing.spokenText || spokenText,
          cached: true,
          flatFilePath,
          wavMetrics: metrics
        };
      }
    } catch (_) {
      // Regenerate if corrupt
    }
  }

  const requested = (req.provider || 'kokoro-tts').toLowerCase();
  let synthesized: LocalTtsSynthesisResult | null = null;

  if (requested === 'local-piper') {
    synthesized = await tryPiperHttpLocal(spokenText, spokenLangCode, req.endpointUrl);
    if (!synthesized) {
      synthesized = await tryKokoroHttpLocal(spokenText, spokenLangCode, req.speed || 1.0);
    }
  } else if (requested !== 'macos-local' && requested !== 'browser-neural') {
    synthesized = await tryKokoroHttpLocal(
      spokenText,
      spokenLangCode,
      req.speed || 1.0,
      requested === 'kokoro-tts' ? req.endpointUrl : undefined
    );
    if (!synthesized) {
      synthesized = await tryPiperHttpLocal(spokenText, spokenLangCode);
    }
  }

  if (!synthesized) {
    synthesized = await synthesizeLocalMacOsWavAudio({
      text: req.text,
      langCode: origLang,
      voiceId: req.voiceId,
      speed: req.speed
    });
  }

  // Persist verified real speech entry with syntheticTestFixture: false
  try {
    const dir = path.dirname(flatFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const entry: LocalTtsDiskCacheEntry = {
      cacheKey: `${synthesized.provider}::${origLang}::${synthesized.voiceName.toLowerCase()}::${normalizeCacheText(req.text)}`,
      provider: synthesized.provider,
      model: synthesized.model,
      voiceName: synthesized.voiceName,
      mimeType: synthesized.mimeType,
      audioBase64: synthesized.audioBase64,
      langCode: origLang,
      spokenLangCode: synthesized.spokenLangCode,
      normalizedText: normalizeCacheText(req.text),
      spokenText: synthesized.spokenText,
      lessonId,
      unitId,
      flatFilePath,
      syntheticTestFixture: false,
      wavMetrics: synthesized.wavMetrics,
      createdAt: Date.now(),
      hitCount: 0
    };
    fs.writeFileSync(flatFilePath, JSON.stringify(entry), 'utf8');
    synthesized.flatFilePath = flatFilePath;
  } catch (_) {
    // Non-fatal if cache dir is read-only
  }

  return synthesized;
}
