import { chunkPhraseIntoPhoneticWords } from '../data/dictionaryData';
import { sanitizeTextForSpokenTts } from '../data/languageModelSupportMap';

export const STATIC_AUDIO_PACK_CACHE_NAME = 'unl-audio-packs-v1';

export interface StaticAudioPackFileInfo {
  file: string;
  bytes: number;
  clips: number;
}

/**
 * [packId, byteOffset, byteLength, durationMs]
 */
export type StaticAudioEntryTuple = [string, number, number, number];

export interface StaticAudioPackManifest {
  version: number;
  lang: string;
  voice: string;
  engine: string;
  mimeType: string;
  generatedAt: string;
  packs: Record<string, StaticAudioPackFileInfo>;
  entries: Record<string, StaticAudioEntryTuple>;
}

export interface LoadedLanguagePack {
  lang: string;
  manifest: StaticAudioPackManifest;
  exactMap: Map<string, StaticAudioEntryTuple>;
  strippedMap: Map<string, StaticAudioEntryTuple>;
}

export interface ResolvedStaticAudioClip {
  dataUri: string;
  voice: string;
  engine: string;
  durationMs: number;
  lang: string;
  stitched?: boolean;
}

export interface PreloadLanguagePackResult {
  ok: boolean;
  bytes: number;
  clips: number;
  voice: string;
}

export interface StaticAudioPackStatus {
  lang: string;
  available: boolean;
  voice: string;
  engine: string;
  clips: number;
  totalBytes: number;
  packCount: number;
  offlineCached: boolean;
  generatedAt?: string;
}

const manifestCache = new Map<string, LoadedLanguagePack | null>();
const manifestInFlight = new Map<string, Promise<LoadedLanguagePack | null>>();
const packBufferCache = new Map<string, ArrayBuffer>();
const preloadInFlight = new Map<string, Promise<PreloadLanguagePackResult>>();

/**
 * Mirrors normalizeCanonicalTtsText from voiceAndAgentProviderService.ts without circular import.
 */
export function normalizeStaticTtsKey(text: string): string {
  return (text || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Strips Unicode punctuation and wave/separator decorators while preserving all letters,
 * digits, and combining marks (e.g. Devanagari vowel signs, Arabic harakat, Hebrew niqqud,
 * Latin diacritics) so `"¡Hola!"`, `"Hola."`, and `"hola"` all resolve cleanly.
 */
export function stripPunctuationTtsKey(normalizedText: string): string {
  return (normalizedText || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\p{P}~～〜·•|]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Converts Japanese Katakana (ァ–ヶ) to phonetically identical Hiragana (ぁ–ゖ)
 * so Katakana alphabet clicks seamlessly hit Hiragana neural voice clips.
 */
export function katakanaToHiragana(text: string): string {
  return (text || '').replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

/**
 * Strips optional Arabic harakat/tanwin/tatweel and Hebrew niqqud vowel marks as a secondary
 * fallback so vocalized, contextual-form (ـبـ), and unvocalized queries match seamlessly.
 */
export function stripSemiticDiacritics(text: string): string {
  return (text || '').replace(/[\u0591-\u05C7\u064B-\u065F\u0670\u0640]/g, '');
}

function stripSpeakerPrefix(text: string): string {
  const match = (text || '').trim().match(/^[^:：]{1,28}[:：]\s*["“「『]?(.+?)["”」』]?$/);
  return match && match[1] ? match[1].trim() : '';
}

function stripParentheticalGloss(text: string): string {
  return (text || '')
    .replace(/\s*(?:\([^)]*\)|（[^）]*）)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Resolves the safe static asset base URL across localhost (`/`), Vite builds,
 * and GitHub Pages (`/UNL/`).
 */
export function getStaticAudioBaseUrl(): string {
  const raw =
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

/**
 * Checks raw-frame MPEG audio sync header (`0xFF` followed by top 3 bits `0xE0`).
 */
export function isValidMpegFrameSync(bytes: Uint8Array): boolean {
  return bytes.length >= 2 && bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0;
}

/**
 * Concatenates multiple raw-frame MP3 Uint8Array slices into a single contiguous buffer.
 */
export function concatUint8Arrays(chunks: Uint8Array[]): Uint8Array {
  let totalLength = 0;
  for (const chunk of chunks) {
    totalLength += chunk.byteLength;
  }
  const merged = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

/**
 * Chunked Base64 conversion so large MP3 buffers never overflow the JS call stack.
 */
export function uint8ArrayToBase64(bytes: Uint8Array): string {
  if (typeof btoa === 'function') {
    const CHUNK_SIZE = 0x4000; // 16 KiB chunks safe across V8, SpiderMonkey & WebKit
    const parts: string[] = [];
    for (let i = 0; i < bytes.length; i += CHUNK_SIZE) {
      const slice = bytes.subarray(i, Math.min(i + CHUNK_SIZE, bytes.length));
      parts.push(String.fromCharCode(...slice));
    }
    return btoa(parts.join(''));
  }
  // Node.js fallback for test environments
  return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64');
}

export function encodeAudioBytesToDataUri(
  bytes: Uint8Array,
  mimeType = 'audio/mpeg'
): string {
  return `data:${mimeType};base64,${uint8ArrayToBase64(bytes)}`;
}

/**
 * Runtime structural validator matching the shared manifest.json contract.
 */
export function validateManifestStructure(data: unknown): data is StaticAudioPackManifest {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  if (obj.version !== 1) return false;
  if (typeof obj.lang !== 'string' || !obj.lang.trim()) return false;
  if (typeof obj.voice !== 'string' || !obj.voice.trim()) return false;
  if (typeof obj.engine !== 'string' || !obj.engine.trim()) return false;
  if (typeof obj.mimeType !== 'string' || !obj.mimeType.trim()) return false;
  if (typeof obj.generatedAt !== 'string' || !obj.generatedAt.trim()) return false;
  if (!obj.packs || typeof obj.packs !== 'object' || Array.isArray(obj.packs)) return false;
  if (!obj.entries || typeof obj.entries !== 'object' || Array.isArray(obj.entries)) return false;

  const packs = obj.packs as Record<string, unknown>;
  for (const packInfo of Object.values(packs)) {
    if (!packInfo || typeof packInfo !== 'object') return false;
    const p = packInfo as Record<string, unknown>;
    if (typeof p.file !== 'string' || !p.file.trim()) return false;
    if (typeof p.bytes !== 'number' || !Number.isFinite(p.bytes) || p.bytes < 0) return false;
    if (typeof p.clips !== 'number' || !Number.isFinite(p.clips) || p.clips < 0) return false;
  }

  return true;
}

/**
 * Builds both exact and punctuation-stripped in-memory lookup maps from a validated manifest.
 * Also registers non-clobbering alias keys for speaker-prefixed lines, parenthetical glosses,
 * slash alternatives (`A / B`), and Arabic/Hebrew diacritic-insensitive variants.
 */
export function buildManifestLookupIndex(
  manifest: StaticAudioPackManifest
): LoadedLanguagePack {
  const exactMap = new Map<string, StaticAudioEntryTuple>();
  const strippedMap = new Map<string, StaticAudioEntryTuple>();
  const langUpper = manifest.lang.toUpperCase();

  const registerStripped = (
    key: string,
    tuple: StaticAudioEntryTuple,
    rawSourceKey: string,
    isAlias: boolean
  ) => {
    const strippedKey = stripPunctuationTtsKey(key);
    if (!strippedKey) return;
    const existing = strippedMap.get(strippedKey);
    if (!existing) {
      strippedMap.set(strippedKey, tuple);
      return;
    }
    if (isAlias) return;
    const currentIsCore = tuple[0].startsWith('core');
    const existingIsCore = existing[0].startsWith('core');
    const currentIsExactStripped = rawSourceKey === strippedKey;
    if (
      (currentIsCore && !existingIsCore) ||
      (currentIsExactStripped && currentIsCore === existingIsCore)
    ) {
      strippedMap.set(strippedKey, tuple);
    }
  };

  for (const [rawKey, tuple] of Object.entries(manifest.entries)) {
    if (
      !Array.isArray(tuple) ||
      tuple.length < 4 ||
      typeof tuple[0] !== 'string' ||
      typeof tuple[1] !== 'number' ||
      typeof tuple[2] !== 'number' ||
      typeof tuple[3] !== 'number'
    ) {
      continue;
    }
    const normalizedKey = normalizeStaticTtsKey(rawKey);
    if (!normalizedKey) continue;

    exactMap.set(normalizedKey, tuple);
    registerStripped(normalizedKey, tuple, normalizedKey, false);

    // Non-clobbering speaker prefix alias (e.g. `carlos: "¿tomamos..."` -> `¿tomamos...`)
    const unprefixed = stripSpeakerPrefix(normalizedKey);
    if (unprefixed && unprefixed !== normalizedKey) {
      registerStripped(unprefixed, tuple, normalizedKey, true);
    }

    // Non-clobbering parenthetical gloss alias (e.g. `一期一会 (ichigo ichie)` -> `一期一会`)
    const withoutParen = stripParentheticalGloss(normalizedKey);
    if (withoutParen && withoutParen !== normalizedKey) {
      registerStripped(withoutParen, tuple, normalizedKey, true);
    }

    // Non-clobbering slash alternatives (e.g. `está bien / no pasa nada`)
    if (normalizedKey.includes('/')) {
      const parts = normalizedKey
        .split(/\s*\/\s*/)
        .map((p) => stripParentheticalGloss(p))
        .filter((p) => p.length > 0);
      for (const part of parts) {
        registerStripped(part, tuple, normalizedKey, true);
      }
    }

    // Non-clobbering diacritic-stripped alias for Arabic (harakat) & Hebrew (niqqud)
    if (langUpper === 'AR' || langUpper === 'HE') {
      const bare = stripSemiticDiacritics(normalizedKey);
      if (bare && bare !== normalizedKey) {
        registerStripped(bare, tuple, normalizedKey, true);
      }
    }
  }

  return {
    lang: langUpper,
    manifest,
    exactMap,
    strippedMap
  };
}

/**
 * Looks up a single phrase or word in a loaded manifest index (exact match first,
 * then stripped punctuation, speaker-prefix/parenthetical/slash normalization,
 * Katakana->Hiragana for JA, and diacritic-stripped fallback for AR/HE).
 */
export function lookupManifestEntry(
  loaded: LoadedLanguagePack,
  text: string,
  langCode: string
): StaticAudioEntryTuple | null {
  const upperLang = (langCode || loaded.lang || 'EN').toUpperCase();
  const sanitizedText = sanitizeTextForSpokenTts(text, upperLang).spokenText || text;

  const tryDirect = (candidate: string): StaticAudioEntryTuple | null => {
    const exact = normalizeStaticTtsKey(candidate);
    if (exact) {
      const hit = loaded.exactMap.get(exact);
      if (hit) return hit;
    }
    const stripped = stripPunctuationTtsKey(candidate);
    if (stripped) {
      const hit = loaded.strippedMap.get(stripped);
      if (hit) return hit;
    }
    return null;
  };

  // 1. Primary sanitized & raw exact/stripped lookups
  const primaryHit = tryDirect(sanitizedText) || (text !== sanitizedText ? tryDirect(text) : null);
  if (primaryHit) return primaryHit;

  // 2. Speaker-prefix & parenthetical-stripped lookups
  const unprefixed = stripSpeakerPrefix(sanitizedText);
  if (unprefixed) {
    const hit = tryDirect(unprefixed);
    if (hit) return hit;
  }
  const withoutParen = stripParentheticalGloss(sanitizedText);
  if (withoutParen && withoutParen !== sanitizedText) {
    const hit = tryDirect(withoutParen);
    if (hit) return hit;
  }

  // 3. Japanese Katakana -> Hiragana phonetic equivalence fallback (e.g. ア -> あ)
  if (upperLang === 'JA') {
    const hira = katakanaToHiragana(sanitizedText);
    if (hira !== sanitizedText) {
      const hit = tryDirect(hira);
      if (hit) return hit;
    }
  }

  // 4. Arabic harakat & Hebrew niqqud diacritic-insensitive fallback
  if (upperLang === 'AR' || upperLang === 'HE') {
    const bare = stripSemiticDiacritics(sanitizedText);
    if (bare !== sanitizedText) {
      const hit = tryDirect(bare);
      if (hit) return hit;
    }
  }

  // 5. Slash-separated alternatives (e.g. `"Okay / Agreed / Got it"`)
  if (sanitizedText.includes('/')) {
    const alternatives = sanitizedText
      .split(/\s*\/\s*/)
      .map((s) => stripParentheticalGloss(s))
      .filter((s) => s.length > 0);
    for (const alt of alternatives) {
      const hit = tryDirect(alt);
      if (hit) return hit;
    }
  }

  return null;
}

/**
 * Pure helper to resolve either a direct clip or a >=80% word/clause-stitched clip given a loaded manifest
 * and a slice reader function (used both by browser HTTP Range/Cache API and Node tests).
 */
export async function resolveClipFromLoadedPack(
  loaded: LoadedLanguagePack,
  text: string,
  langCode: string,
  readSlice: (tuple: StaticAudioEntryTuple) => Promise<Uint8Array | null>,
  allowStitching = true
): Promise<ResolvedStaticAudioClip | null> {
  const mimeType = loaded.manifest.mimeType || 'audio/mpeg';
  const upperLang = (langCode || loaded.lang || 'EN').toUpperCase();

  // 1. Direct exact, stripped, or alias match
  const directTuple = lookupManifestEntry(loaded, text, upperLang);
  if (directTuple) {
    const bytes = await readSlice(directTuple);
    if (bytes && bytes.byteLength > 0 && isValidMpegFrameSync(bytes)) {
      return {
        dataUri: encodeAudioBytesToDataUri(bytes, mimeType),
        voice: loaded.manifest.voice,
        engine: loaded.manifest.engine,
        durationMs: directTuple[3],
        lang: loaded.lang,
        stitched: false
      };
    }
  }

  if (!allowStitching) return null;

  const stitchTuples = async (
    tuples: StaticAudioEntryTuple[],
    coverageNumerator: number,
    coverageDenominator: number
  ): Promise<ResolvedStaticAudioClip | null> => {
    if (
      tuples.length < 2 ||
      coverageDenominator <= 0 ||
      coverageNumerator / coverageDenominator < 0.8
    ) {
      return null;
    }
    const fetched = await Promise.all(
      tuples.map(async (tuple) => ({
        tuple,
        bytes: await readSlice(tuple)
      }))
    );
    const validSlices: Uint8Array[] = [];
    let totalDurationMs = 0;
    let validCount = 0;
    for (const item of fetched) {
      if (item.bytes && item.bytes.byteLength > 0 && isValidMpegFrameSync(item.bytes)) {
        validSlices.push(item.bytes);
        totalDurationMs += item.tuple[3];
        validCount += 1;
      }
    }
    const effectiveCoverage =
      tuples.length > 0 ? (coverageNumerator * (validCount / tuples.length)) / coverageDenominator : 0;
    if (validSlices.length < 2 || effectiveCoverage < 0.8) {
      return null;
    }
    const stitchedBytes = concatUint8Arrays(validSlices);
    return {
      dataUri: encodeAudioBytesToDataUri(stitchedBytes, mimeType),
      voice: loaded.manifest.voice,
      engine: loaded.manifest.engine,
      durationMs: totalDurationMs,
      lang: loaded.lang,
      stitched: true
    };
  };

  const sanitizedText = sanitizeTextForSpokenTts(text, upperLang).spokenText || text;

  // 2A. Clause-level stitching for punctuation-delimited phrases (e.g. `"日。日本"`, `"こんにちは、お元気ですか？"`)
  const clauses = sanitizedText
    .split(/[。！？!?、,;；]+/)
    .map((c) => c.trim())
    .filter((c) => stripPunctuationTtsKey(c).length > 0);
  if (clauses.length >= 2 && clauses.length <= 12) {
    const clauseTuples: StaticAudioEntryTuple[] = [];
    for (const clause of clauses) {
      const tuple = lookupManifestEntry(loaded, clause, upperLang);
      if (tuple) clauseTuples.push(tuple);
    }
    if (clauseTuples.length >= 2 && clauseTuples.length / clauses.length >= 0.8) {
      const stitched = await stitchTuples(clauseTuples, clauseTuples.length, clauses.length);
      if (stitched) return stitched;
    }
  }

  // 2B. Greedy n-gram (4..1 words) Word-Sequence Stitching for novel custom phrases (2..12 words, >= 80% word coverage)
  const chunks = chunkPhraseIntoPhoneticWords(sanitizedText, upperLang).filter(
    (chunk) => stripPunctuationTtsKey(chunk.cleanWord || chunk.word).length > 0
  );
  if (chunks.length >= 2 && chunks.length <= 12) {
    const matchedTuples: StaticAudioEntryTuple[] = [];
    let matchedWordCount = 0;
    let i = 0;
    while (i < chunks.length) {
      let spanMatched = false;
      const maxSpan = Math.min(4, chunks.length - i);
      for (let span = maxSpan; span >= 1; span -= 1) {
        const candidateText =
          span === 1
            ? chunks[i].cleanWord
            : chunks
                .slice(i, i + span)
                .map((c) => c.cleanWord)
                .join(' ');
        const tuple =
          lookupManifestEntry(loaded, candidateText, upperLang) ||
          (span === 1 && chunks[i].word !== chunks[i].cleanWord
            ? lookupManifestEntry(loaded, chunks[i].word, upperLang)
            : null);
        if (tuple) {
          matchedTuples.push(tuple);
          matchedWordCount += span;
          i += span;
          spanMatched = true;
          break;
        }
      }
      if (!spanMatched) {
        i += 1;
      }
    }

    if (matchedTuples.length === 1 && matchedWordCount === chunks.length) {
      const singleBytes = await readSlice(matchedTuples[0]);
      if (singleBytes && singleBytes.byteLength > 0 && isValidMpegFrameSync(singleBytes)) {
        return {
          dataUri: encodeAudioBytesToDataUri(singleBytes, mimeType),
          voice: loaded.manifest.voice,
          engine: loaded.manifest.engine,
          durationMs: matchedTuples[0][3],
          lang: loaded.lang,
          stitched: false
        };
      }
    }

    const stitched = await stitchTuples(matchedTuples, matchedWordCount, chunks.length);
    if (stitched) return stitched;
  }

  // 2C. CJK longest-match segmentation for non-spaced Japanese/Chinese phrases
  if ((upperLang === 'JA' || upperLang === 'ZH') && chunks.length <= 2) {
    const compactChars = stripPunctuationTtsKey(sanitizedText).replace(/\s+/g, '');
    if (compactChars.length >= 2 && compactChars.length <= 32) {
      const segTuples: StaticAudioEntryTuple[] = [];
      let coveredChars = 0;
      let pos = 0;
      while (pos < compactChars.length && segTuples.length < 12) {
        let hit = false;
        const maxLen = Math.min(8, compactChars.length - pos);
        for (let len = maxLen; len >= 1; len -= 1) {
          const slice = compactChars.slice(pos, pos + len);
          const tuple = lookupManifestEntry(loaded, slice, upperLang);
          if (tuple) {
            segTuples.push(tuple);
            coveredChars += len;
            pos += len;
            hit = true;
            break;
          }
        }
        if (!hit) {
          pos += 1;
        }
      }
      const avgSpan = segTuples.length > 0 ? coveredChars / segTuples.length : 0;
      if (segTuples.length >= 2 && avgSpan >= 1.25 && coveredChars / compactChars.length >= 0.8) {
        const stitched = await stitchTuples(segTuples, coveredChars, compactChars.length);
        if (stitched) return stitched;
      }
    }
  }

  return null;
}

function buildPackUrl(lang: string, fileName: string): string {
  return `${getStaticAudioBaseUrl()}audio/${lang}/${fileName}`;
}

function buildManifestUrl(lang: string): string {
  return `${getStaticAudioBaseUrl()}audio/${lang}/manifest.json`;
}

function buildPackCacheKey(lang: string, packId: string): string {
  return `${lang}::${packId}`;
}

async function openAudioPackCache(): Promise<Cache | null> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return null;
  }
  try {
    return await window.caches.open(STATIC_AUDIO_PACK_CACHE_NAME);
  } catch (_) {
    return null;
  }
}

/**
 * Lazy-loads and caches `manifest.json` for a language with in-flight deduplication
 * and graceful null caching when unavailable (preventing repeated 404 spam).
 */
export async function loadLanguageManifest(
  langCode: string,
  options?: { forceRefresh?: boolean }
): Promise<LoadedLanguagePack | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return null;
  }

  const lang = (langCode || 'EN').trim().toUpperCase();
  if (!lang) return null;

  if (!options?.forceRefresh && manifestCache.has(lang)) {
    return manifestCache.get(lang) ?? null;
  }

  const existingInFlight = manifestInFlight.get(lang);
  if (existingInFlight) {
    return existingInFlight;
  }

  const promise = (async (): Promise<LoadedLanguagePack | null> => {
    const url = buildManifestUrl(lang);
    try {
      // Check Cache API first if offline or already preloaded
      const cache = await openAudioPackCache();
      let response: Response | undefined;
      if (cache && !options?.forceRefresh) {
        response = await cache.match(url);
      }

      if (!response) {
        const fetched = await fetch(url, {
          method: 'GET',
          headers: { Accept: 'application/json' }
        });
        if (!fetched.ok) {
          manifestCache.set(lang, null);
          return null;
        }
        const contentType = (fetched.headers.get('content-type') || '').toLowerCase();
        if (contentType.includes('text/html')) {
          manifestCache.set(lang, null);
          return null;
        }
        response = fetched;
      }

      const rawJson: unknown = await response.json();
      if (!validateManifestStructure(rawJson)) {
        manifestCache.set(lang, null);
        return null;
      }

      const loaded = buildManifestLookupIndex(rawJson);
      manifestCache.set(lang, loaded);
      return loaded;
    } catch (_) {
      manifestCache.set(lang, null);
      return null;
    } finally {
      manifestInFlight.delete(lang);
    }
  })();

  manifestInFlight.set(lang, promise);
  return promise;
}

async function fetchPackSliceBytes(
  lang: string,
  manifest: StaticAudioPackManifest,
  tuple: StaticAudioEntryTuple
): Promise<Uint8Array | null> {
  const [packId, offset, length] = tuple;
  const packInfo = manifest.packs[packId];
  if (!packInfo || offset < 0 || length <= 0 || offset + length > packInfo.bytes) {
    return null;
  }

  const packKey = buildPackCacheKey(lang, packId);
  const packUrl = buildPackUrl(lang, packInfo.file);

  // 1. Instant 0 ms slice from in-memory preloaded/cached pack buffer
  const memBuf = packBufferCache.get(packKey);
  if (memBuf && memBuf.byteLength >= offset + length) {
    return new Uint8Array(memBuf.slice(offset, offset + length));
  }

  // 2. Instant slice from Browser Cache API (hydrating in-memory buffer for 0 ms subsequent hits)
  const cache = await openAudioPackCache();
  if (cache) {
    try {
      const cachedResp = await cache.match(packUrl);
      if (cachedResp && cachedResp.ok) {
        const fullBuf = await cachedResp.arrayBuffer();
        if (fullBuf.byteLength >= offset + length) {
          packBufferCache.set(packKey, fullBuf);
          return new Uint8Array(fullBuf.slice(offset, offset + length));
        }
      }
    } catch (_) {
      // Fall through to HTTP Range fetch
    }
  }

  // 3. HTTP Range fetch (supports both 206 Partial Content and 200 OK full-file fallback)
  try {
    const res = await fetch(packUrl, {
      method: 'GET',
      headers: {
        Range: `bytes=${offset}-${offset + length - 1}`
      }
    });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) {
      return null;
    }

    if (res.status === 206) {
      const partialBuf = await res.arrayBuffer();
      if (partialBuf.byteLength === 0) return null;
      const bytes =
        partialBuf.byteLength === length
          ? new Uint8Array(partialBuf)
          : new Uint8Array(partialBuf.slice(0, Math.min(length, partialBuf.byteLength)));
      return isValidMpegFrameSync(bytes) ? bytes : null;
    }

    if (res.status === 200) {
      const fullBuf = await res.arrayBuffer();
      if (fullBuf.byteLength < offset + length) return null;
      const sliceBytes = new Uint8Array(fullBuf.slice(offset, offset + length));
      if (!isValidMpegFrameSync(sliceBytes)) return null;
      // Dev server ignored Range header and sent full pack -> cache in memory so future hits are instant!
      packBufferCache.set(packKey, fullBuf);
      return sliceBytes;
    }

    return null;
  } catch (_) {
    return null;
  }
}

/**
 * Resolves a human-like neural MP3 clip from embedded static audio packs (`public/audio/<LANG>/`).
 * - Checks `origLang` first (so ASL and BRL hit their dedicated packs), then `spokenLangCode` if different.
 * - Falls back to >=80% word-sequence stitching for novel 2..12-word phrases.
 * - Returns `null` cleanly in Node.js test environments or when no matching pack/clip exists.
 */
export async function resolveStaticAudioClip(
  text: string,
  origLang: string,
  spokenLangCode?: string
): Promise<ResolvedStaticAudioClip | null> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return null;
  }
  const trimmed = (text || '').trim();
  if (!trimmed) return null;

  const upperOrig = (origLang || 'EN').trim().toUpperCase();
  const upperSpoken = spokenLangCode ? spokenLangCode.trim().toUpperCase() : undefined;

  const candidateLangs: string[] = [upperOrig];
  if (upperSpoken && upperSpoken !== upperOrig) {
    candidateLangs.push(upperSpoken);
  }

  const loadedCandidates: Array<{ lang: string; loaded: LoadedLanguagePack }> = [];
  for (const lang of candidateLangs) {
    const loaded = await loadLanguageManifest(lang);
    if (loaded) {
      loadedCandidates.push({ lang, loaded });
    }
  }
  if (loadedCandidates.length === 0) {
    return null;
  }

  // Pass 1: Direct exact + punctuation-stripped lookup across candidate languages
  for (const { lang, loaded } of loadedCandidates) {
    const direct = await resolveClipFromLoadedPack(
      loaded,
      trimmed,
      lang,
      (tuple) => fetchPackSliceBytes(lang, loaded.manifest, tuple),
      false
    );
    if (direct) return direct;
  }

  // Pass 2: Word-sequence stitching across candidate languages for novel custom phrases
  for (const { lang, loaded } of loadedCandidates) {
    const stitched = await resolveClipFromLoadedPack(
      loaded,
      trimmed,
      lang,
      (tuple) => fetchPackSliceBytes(lang, loaded.manifest, tuple),
      true
    );
    if (stitched) return stitched;
  }

  return null;
}

/**
 * Downloads all `.mp3pack` files (`core`, `chunks`, and any split shards) for a language
 * into Browser Cache API (`unl-audio-packs-v1`) and in-memory buffers for 100% offline playback.
 */
export async function preloadLanguagePack(
  langCode: string,
  onProgress?: (pct: number) => void
): Promise<PreloadLanguagePackResult> {
  const emptyResult: PreloadLanguagePackResult = { ok: false, bytes: 0, clips: 0, voice: '' };
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return emptyResult;
  }

  const lang = (langCode || 'EN').trim().toUpperCase();
  const existingPreload = preloadInFlight.get(lang);
  if (existingPreload) {
    return existingPreload;
  }

  const task = (async (): Promise<PreloadLanguagePackResult> => {
    try {
      onProgress?.(0);
      let loaded = await loadLanguageManifest(lang);
      if (!loaded) {
        loaded = await loadLanguageManifest(lang, { forceRefresh: true });
      }
      if (!loaded) {
        return emptyResult;
      }

      const { manifest } = loaded;
      const packEntries = Object.entries(manifest.packs).filter(([, info]) => info.bytes > 0);
      const totalExpectedBytes = packEntries.reduce((sum, [, info]) => sum + info.bytes, 0);
      const totalClips =
        Object.values(manifest.packs).reduce((sum, info) => sum + (info.clips || 0), 0) ||
        Object.keys(manifest.entries).length;

      const cache = await openAudioPackCache();

      // Cache manifest.json itself so offline sessions can read metadata & byte offsets
      if (cache) {
        try {
          const manifestUrl = buildManifestUrl(lang);
          await cache.put(
            manifestUrl,
            new Response(JSON.stringify(manifest), {
              status: 200,
              headers: { 'Content-Type': 'application/json' }
            })
          );
        } catch (_) {
          // Non-fatal if cache storage quota is restricted
        }
      }

      let downloadedBytes = 0;

      for (const [packId, packInfo] of packEntries) {
        const packUrl = buildPackUrl(lang, packInfo.file);
        const packKey = buildPackCacheKey(lang, packId);

        const res = await fetch(packUrl, { method: 'GET' });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || contentType.includes('text/html')) {
          return { ok: false, bytes: downloadedBytes, clips: totalClips, voice: manifest.voice };
        }

        let fullBytes: Uint8Array;
        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const chunks: Uint8Array[] = [];
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value && value.byteLength > 0) {
              chunks.push(value);
              downloadedBytes += value.byteLength;
              if (totalExpectedBytes > 0) {
                onProgress?.(
                  Math.min(99, Math.round((downloadedBytes / totalExpectedBytes) * 100))
                );
              }
            }
          }
          fullBytes = concatUint8Arrays(chunks);
        } else {
          const buf = await res.arrayBuffer();
          fullBytes = new Uint8Array(buf);
          downloadedBytes += fullBytes.byteLength;
          if (totalExpectedBytes > 0) {
            onProgress?.(
              Math.min(99, Math.round((downloadedBytes / totalExpectedBytes) * 100))
            );
          }
        }

        if (fullBytes.byteLength === 0 || !isValidMpegFrameSync(fullBytes)) {
          return { ok: false, bytes: downloadedBytes, clips: totalClips, voice: manifest.voice };
        }

        const ownedBuffer = fullBytes.buffer.slice(
          fullBytes.byteOffset,
          fullBytes.byteOffset + fullBytes.byteLength
        ) as ArrayBuffer;

        packBufferCache.set(packKey, ownedBuffer);

        if (cache) {
          try {
            await cache.put(
              packUrl,
              new Response(ownedBuffer.slice(0), {
                status: 200,
                headers: {
                  'Content-Type': manifest.mimeType || 'audio/mpeg',
                  'Content-Length': String(ownedBuffer.byteLength)
                }
              })
            );
          } catch (_) {
            // Keep in-memory buffer even if browser cache quota is full
          }
        }
      }

      onProgress?.(100);
      return {
        ok: true,
        bytes: downloadedBytes || totalExpectedBytes,
        clips: totalClips,
        voice: manifest.voice
      };
    } catch (_) {
      return emptyResult;
    } finally {
      preloadInFlight.delete(lang);
    }
  })();

  preloadInFlight.set(lang, task);
  return task;
}

/**
 * Reports voice name, clip count, total compressed size, and offline-cached state
 * for a language pack (used by ModelSettingsModal Voice tab).
 */
export async function getStaticPackStatus(langCode: string): Promise<StaticAudioPackStatus> {
  const lang = (langCode || 'EN').trim().toUpperCase();
  const unavailable: StaticAudioPackStatus = {
    lang,
    available: false,
    voice: '',
    engine: '',
    clips: 0,
    totalBytes: 0,
    packCount: 0,
    offlineCached: false
  };

  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return unavailable;
  }

  const loaded = await loadLanguageManifest(lang);
  if (!loaded) {
    return unavailable;
  }

  const { manifest } = loaded;
  const packEntries = Object.entries(manifest.packs).filter(([, info]) => info.bytes > 0);
  const totalBytes = packEntries.reduce((sum, [, info]) => sum + info.bytes, 0);
  const clips =
    Object.values(manifest.packs).reduce((sum, info) => sum + (info.clips || 0), 0) ||
    Object.keys(manifest.entries).length;

  let offlineCached = packEntries.length > 0;
  if (offlineCached) {
    const allInMemory = packEntries.every(([packId]) =>
      packBufferCache.has(buildPackCacheKey(lang, packId))
    );
    if (!allInMemory) {
      const cache = await openAudioPackCache();
      if (!cache) {
        offlineCached = false;
      } else {
        for (const [, info] of packEntries) {
          const match = await cache.match(buildPackUrl(lang, info.file));
          if (!match) {
            offlineCached = false;
            break;
          }
        }
      }
    }
  }

  return {
    lang,
    available: true,
    voice: manifest.voice,
    engine: manifest.engine,
    clips,
    totalBytes,
    packCount: packEntries.length,
    offlineCached,
    generatedAt: manifest.generatedAt
  };
}

/**
 * Formats byte sizes cleanly for Settings UI display (e.g., `2.45 MB`, `412 KB`).
 */
export function formatAudioPackSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function clearStaticAudioPackMemoryCache(): void {
  manifestCache.clear();
  manifestInFlight.clear();
  packBufferCache.clear();
}

export const staticAudioPackService = {
  CACHE_NAME: STATIC_AUDIO_PACK_CACHE_NAME,
  normalizeStaticTtsKey,
  stripPunctuationTtsKey,
  getStaticAudioBaseUrl,
  isValidMpegFrameSync,
  concatUint8Arrays,
  uint8ArrayToBase64,
  encodeAudioBytesToDataUri,
  validateManifestStructure,
  buildManifestLookupIndex,
  lookupManifestEntry,
  resolveClipFromLoadedPack,
  loadLanguageManifest,
  resolveStaticAudioClip,
  preloadLanguagePack,
  getStaticPackStatus,
  formatAudioPackSize,
  clearStaticAudioPackMemoryCache
};
