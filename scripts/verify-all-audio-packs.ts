/**
 * Verify All Static Neural Audio Packs (`scripts/verify-all-audio-packs.ts`)
 *
 * Validates public/audio/<LANG>/ across all 17 UNL languages (or a subset via --langs):
 *   1. manifest.json exists and matches exact v1 schema
 *   2. Every referenced .mp3pack file exists, matches declared byte size, and is <= 25 MB
 *   3. Every entry [packId, byteOffset, byteLength, durationMs] is within pack bounds,
 *      durationMs >= 80, byteLength > 256, and starts with valid MPEG frame sync
 *      (`buf[offset] === 0xFF && (buf[offset + 1] & 0xE0) === 0xE0`)
 *   4. 100% coverage of exported corpus keys (core + chunks) from export-language-corpus.ts
 *   5. Global size budget: total across all languages < 250 MB, no single file > 25 MB
 *
 * Usage:
 *   npx tsx scripts/verify-all-audio-packs.ts [--langs=EN,ES,...] [--skip-coverage] [--json]
 *   bun scripts/verify-all-audio-packs.ts [--langs=EN,ES,...]
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  exportCorpusForLanguage,
  isSupportedLanguage,
  SUPPORTED_LANGUAGES
} from './export-language-corpus';

const MAX_SINGLE_FILE_BYTES = 25 * 1024 * 1024; // 25 MB hard cap (GitHub Pages / CDN safe)
const MAX_TOTAL_BYTES = 250 * 1024 * 1024; // 250 MB total 17-language budget
const RECOMMENDED_PACK_SPLIT_BYTES = 8 * 1024 * 1024; // 8 MB auto-split threshold
const MIN_CLIP_BYTES = 257;
const MIN_DURATION_MS = 80;

interface ManifestPackInfo {
  file: string;
  bytes: number;
  clips: number;
}

interface StaticAudioManifestV1 {
  version: number;
  lang: string;
  voice: string;
  engine: string;
  mimeType: string;
  generatedAt: string;
  packs: Record<string, ManifestPackInfo>;
  entries: Record<string, [string, number, number, number]>;
}

interface LanguageVerifyResult {
  lang: string;
  passed: boolean;
  voice: string;
  engine: string;
  packFiles: Array<{ packId: string; file: string; bytes: number; clips: number }>;
  totalBytes: number;
  manifestEntries: number;
  expectedCorpusKeys: number;
  coveredCorpusKeys: number;
  coveragePct: number;
  missingCorpusKeysSample: string[];
  mpegSyncChecked: number;
  warnings: string[];
  errors: string[];
}

function hasMpegSyncAt(buf: Buffer, offset: number): boolean {
  return (
    offset >= 0 &&
    offset + 1 < buf.length &&
    buf[offset] === 0xff &&
    (buf[offset + 1] & 0xe0) === 0xe0
  );
}

function verifyLanguagePack(
  lang: string,
  audioRoot: string,
  skipCoverage: boolean
): LanguageVerifyResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const packFiles: LanguageVerifyResult['packFiles'] = [];
  const langDir = path.join(audioRoot, lang);
  const manifestPath = path.join(langDir, 'manifest.json');

  const baseResult: LanguageVerifyResult = {
    lang,
    passed: false,
    voice: '',
    engine: '',
    packFiles,
    totalBytes: 0,
    manifestEntries: 0,
    expectedCorpusKeys: 0,
    coveredCorpusKeys: 0,
    coveragePct: 0,
    missingCorpusKeysSample: [],
    mpegSyncChecked: 0,
    warnings,
    errors
  };

  if (!fs.existsSync(manifestPath)) {
    errors.push(`Missing manifest.json at ${manifestPath}`);
    return baseResult;
  }

  let manifest: StaticAudioManifestV1;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as StaticAudioManifestV1;
  } catch (err) {
    errors.push(`Failed to parse manifest.json: ${err instanceof Error ? err.message : String(err)}`);
    return baseResult;
  }

  // 1. Validate exact manifest schema
  if (manifest.version !== 1) {
    errors.push(`Invalid manifest.version: expected 1, got ${String(manifest.version)}`);
  }
  if (manifest.lang !== lang) {
    errors.push(`Manifest lang mismatch: expected ${lang}, got ${String(manifest.lang)}`);
  }
  if (typeof manifest.voice !== 'string' || !manifest.voice.trim()) {
    errors.push('Missing or empty manifest.voice');
  }
  if (typeof manifest.engine !== 'string' || !manifest.engine.trim()) {
    errors.push('Missing or empty manifest.engine');
  }
  if (manifest.mimeType !== 'audio/mpeg') {
    errors.push(`Invalid manifest.mimeType: expected "audio/mpeg", got ${String(manifest.mimeType)}`);
  }
  if (typeof manifest.generatedAt !== 'string' || Number.isNaN(Date.parse(manifest.generatedAt))) {
    errors.push(`Invalid manifest.generatedAt ISO timestamp: ${String(manifest.generatedAt)}`);
  }
  if (!manifest.packs || typeof manifest.packs !== 'object' || Object.keys(manifest.packs).length === 0) {
    errors.push('manifest.packs must be a non-empty object');
  }
  if (!manifest.entries || typeof manifest.entries !== 'object' || Object.keys(manifest.entries).length === 0) {
    errors.push('manifest.entries must be a non-empty object');
  }

  baseResult.voice = manifest.voice || '';
  baseResult.engine = manifest.engine || '';

  // Include manifest.json size in total footprint
  const manifestBytes = fs.statSync(manifestPath).size;
  let totalBytes = manifestBytes;

  // 2. Load & verify every referenced .mp3pack file
  const packBuffers = new Map<string, Buffer>();
  for (const [packId, info] of Object.entries(manifest.packs || {})) {
    if (!info || typeof info.file !== 'string' || !info.file.trim()) {
      errors.push(`Pack "${packId}" missing file name`);
      continue;
    }
    const packPath = path.join(langDir, info.file);
    if (!fs.existsSync(packPath)) {
      errors.push(`Referenced pack file missing: ${packPath}`);
      continue;
    }

    const buf = fs.readFileSync(packPath);
    totalBytes += buf.length;
    packFiles.push({
      packId,
      file: info.file,
      bytes: buf.length,
      clips: typeof info.clips === 'number' ? info.clips : 0
    });

    if (buf.length !== info.bytes) {
      errors.push(
        `Pack "${packId}" (${info.file}) byte mismatch: manifest=${info.bytes}, disk=${buf.length}`
      );
    }
    if (buf.length > MAX_SINGLE_FILE_BYTES) {
      errors.push(
        `Pack "${packId}" (${info.file}) exceeds 25 MB limit (${(buf.length / 1048576).toFixed(2)} MB)`
      );
    } else if (buf.length > RECOMMENDED_PACK_SPLIT_BYTES) {
      warnings.push(
        `Pack "${packId}" (${info.file}) exceeds 8 MB auto-split target (${(buf.length / 1048576).toFixed(2)} MB)`
      );
    }
    packBuffers.set(packId, buf);
  }

  baseResult.totalBytes = totalBytes;

  // 3. Validate EVERY entry offset, length, duration, and MPEG sync word
  const entries = manifest.entries || {};
  const entryKeys = Object.keys(entries);
  baseResult.manifestEntries = entryKeys.length;
  const packClipCounts = new Map<string, number>();

  for (const key of entryKeys) {
    const tuple = entries[key];
    if (!Array.isArray(tuple) || tuple.length !== 4) {
      errors.push(`Entry "${key}" has invalid tuple (expected [packId, offset, length, durationMs])`);
      continue;
    }
    const [packId, byteOffset, byteLength, durationMs] = tuple;
    const buf = packBuffers.get(packId);
    if (!buf) {
      errors.push(`Entry "${key}" references unknown packId "${packId}"`);
      continue;
    }
    if (
      typeof byteOffset !== 'number' ||
      typeof byteLength !== 'number' ||
      !Number.isInteger(byteOffset) ||
      !Number.isInteger(byteLength) ||
      byteOffset < 0 ||
      byteLength < MIN_CLIP_BYTES ||
      byteOffset + byteLength > buf.length
    ) {
      errors.push(
        `Entry "${key}" out of bounds in "${packId}": offset=${byteOffset}, length=${byteLength}, packBytes=${buf.length}`
      );
      continue;
    }
    if (typeof durationMs !== 'number' || durationMs < MIN_DURATION_MS) {
      errors.push(`Entry "${key}" invalid durationMs=${durationMs} (< ${MIN_DURATION_MS})`);
      continue;
    }
    if (!hasMpegSyncAt(buf, byteOffset)) {
      const hex = buf.subarray(byteOffset, Math.min(buf.length, byteOffset + 4)).toString('hex');
      errors.push(`Entry "${key}" at ${packId}+${byteOffset} lacks MPEG sync word (0x${hex})`);
      continue;
    }
    baseResult.mpegSyncChecked += 1;
    packClipCounts.set(packId, (packClipCounts.get(packId) || 0) + 1);
  }

  // Verify declared clip counts match entries per pack
  for (const pf of packFiles) {
    const actualCount = packClipCounts.get(pf.packId) || 0;
    if (pf.clips !== actualCount) {
      warnings.push(
        `Pack "${pf.packId}" declared clips=${pf.clips}, entries referencing pack=${actualCount}`
      );
    }
  }

  // 4. Verify 100% coverage of exported corpus keys (core + chunks)
  const corpus = exportCorpusForLanguage(lang);
  const expectedKeys = [
    ...corpus.core.map((c) => c.key),
    ...corpus.chunks.map((c) => c.key)
  ];
  baseResult.expectedCorpusKeys = expectedKeys.length;

  const missingKeys: string[] = [];
  for (const expectedKey of expectedKeys) {
    if (Object.prototype.hasOwnProperty.call(entries, expectedKey)) {
      baseResult.coveredCorpusKeys += 1;
    } else {
      missingKeys.push(expectedKey);
    }
  }
  baseResult.coveragePct =
    expectedKeys.length > 0
      ? Math.round((baseResult.coveredCorpusKeys / expectedKeys.length) * 10000) / 100
      : 100;
  baseResult.missingCorpusKeysSample = missingKeys.slice(0, 15);

  if (!skipCoverage && missingKeys.length > 0) {
    errors.push(
      `Corpus coverage incomplete: ${baseResult.coveredCorpusKeys}/${expectedKeys.length} ` +
        `(${baseResult.coveragePct}%) — missing ${missingKeys.length} keys ` +
        `(sample: ${missingKeys.slice(0, 5).map((k) => JSON.stringify(k)).join(', ')})`
    );
  }

  baseResult.passed = errors.length === 0;
  return baseResult;
}

interface VerifyCliArgs {
  langs: string[];
  skipCoverage: boolean;
  json: boolean;
  audioRoot: string;
}

function parseCliArgs(argv: string[]): VerifyCliArgs {
  let langs: string[] = [...SUPPORTED_LANGUAGES];
  let skipCoverage = false;
  let json = false;
  let audioRoot = path.resolve(process.cwd(), 'public', 'audio');

  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok.startsWith('--langs=')) {
      langs = tok
        .slice('--langs='.length)
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);
    } else if (tok === '--langs' && argv[i + 1]) {
      langs = argv[++i]
        .split(',')
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);
    } else if (tok === '--skip-coverage') {
      skipCoverage = true;
    } else if (tok === '--json') {
      json = true;
    } else if (tok.startsWith('--audio-root=')) {
      audioRoot = path.resolve(tok.slice('--audio-root='.length));
    }
  }

  for (const l of langs) {
    if (!isSupportedLanguage(l)) {
      throw new Error(
        `Invalid language "${l}" in --langs. Supported: ${SUPPORTED_LANGUAGES.join(', ')}`
      );
    }
  }

  return { langs, skipCoverage, json, audioRoot };
}

function main(): void {
  const args = parseCliArgs(process.argv.slice(2));
  const results = args.langs.map((lang) =>
    verifyLanguagePack(lang, args.audioRoot, args.skipCoverage)
  );

  const grandTotalBytes = results.reduce((sum, r) => sum + r.totalBytes, 0);
  const grandTotalEntries = results.reduce((sum, r) => sum + r.manifestEntries, 0);
  const grandTotalSync = results.reduce((sum, r) => sum + r.mpegSyncChecked, 0);
  const maxSingleFileBytes = results.reduce(
    (max, r) => Math.max(max, ...r.packFiles.map((p) => p.bytes), 0),
    0
  );

  const globalErrors: string[] = [];
  if (grandTotalBytes >= MAX_TOTAL_BYTES) {
    globalErrors.push(
      `Total audio pack size ${(grandTotalBytes / 1048576).toFixed(2)} MB exceeds 250 MB budget`
    );
  }
  if (maxSingleFileBytes > MAX_SINGLE_FILE_BYTES) {
    globalErrors.push(
      `Largest single pack file ${(maxSingleFileBytes / 1048576).toFixed(2)} MB exceeds 25 MB cap`
    );
  }

  const allPassed = results.every((r) => r.passed) && globalErrors.length === 0;

  if (args.json) {
    console.log(
      JSON.stringify(
        {
          passed: allPassed,
          languagesChecked: results.length,
          languagesPassed: results.filter((r) => r.passed).length,
          grandTotalBytes,
          grandTotalMB: Math.round((grandTotalBytes / 1048576) * 100) / 100,
          maxSingleFileBytes,
          maxSingleFileMB: Math.round((maxSingleFileBytes / 1048576) * 100) / 100,
          grandTotalEntries,
          grandTotalSync,
          globalErrors,
          results
        },
        null,
        2
      )
    );
    process.exit(allPassed ? 0 : 1);
  }

  console.log('================================================================================');
  console.log(' UNL 17-Language Static Neural Audio Pack Verification');
  console.log('================================================================================');
  for (const r of results) {
    const status = r.passed ? 'PASS' : 'FAIL';
    const mb = (r.totalBytes / 1048576).toFixed(2).padStart(6);
    console.log(
      `[${r.lang.padEnd(3)}] ${status} | entries=${String(r.manifestEntries).padStart(4)} ` +
        `| sync=${String(r.mpegSyncChecked).padStart(4)} ` +
        `| coverage=${r.coveredCorpusKeys}/${r.expectedCorpusKeys} (${r.coveragePct.toFixed(1)}%) ` +
        `| size=${mb} MB | voice=${r.voice || '-'}`
    );
    for (const w of r.warnings) {
      console.warn(`       WARN: ${w}`);
    }
    for (const e of r.errors.slice(0, 10)) {
      console.error(`       ERR:  ${e}`);
    }
    if (r.errors.length > 10) {
      console.error(`       ... and ${r.errors.length - 10} more errors`);
    }
  }
  console.log('--------------------------------------------------------------------------------');
  console.log(
    `TOTAL: ${results.filter((r) => r.passed).length}/${results.length} languages passed | ` +
      `${grandTotalEntries} entries (${grandTotalSync} MPEG sync verified) | ` +
      `total=${(grandTotalBytes / 1048576).toFixed(2)} MB / 250 MB budget | ` +
      `maxFile=${(maxSingleFileBytes / 1048576).toFixed(2)} MB / 25 MB cap`
  );
  if (globalErrors.length > 0) {
    for (const ge of globalErrors) {
      console.error(`GLOBAL ERROR: ${ge}`);
    }
  }

  process.exit(allPassed ? 0 : 1);
}

main();
