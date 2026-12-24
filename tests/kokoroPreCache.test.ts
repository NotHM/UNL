import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  KOKORO_SUPPORTED_LANGUAGES,
  KokoroAutomatedPreCacheReport,
  normalizeKokoroVoiceId,
  runKokoroParallelWordsAndFullMatrixPreCacheTest,
  runKokoroPhrasePreCacheTest
} from '../src/services/kokoroPreCacheService';
import { voiceAndAgentProviderService } from '../src/services/voiceAndAgentProviderService';

function slugifyFilePart(input: string): string {
  return (
    (input || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fa5\u0400-\u04ff\u0600-\u06ff\u0900-\u097f]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'utterance'
  );
}

export function persistKokoroReportToDisk(report: KokoroAutomatedPreCacheReport): string[] {
  const writtenPaths: string[] = [];
  const voicesRoot = path.resolve(process.cwd(), '.cache', 'voices');
  fs.mkdirSync(voicesRoot, { recursive: true });

  // 1. Write sample flat-file audio JSON entries compatible with server.ts loadServerTtsDiskCache()
  for (const artifact of report.sampleArtifacts) {
    const langDir = path.join(voicesRoot, artifact.langCode.toUpperCase());
    fs.mkdirSync(langDir, { recursive: true });
    const fileName = `${slugifyFilePart(artifact.lessonId)}__${slugifyFilePart(artifact.unitId)}__${artifact.voiceId}__${slugifyFilePart(artifact.text)}.json`;
    const fullPath = path.join(langDir, fileName);

    // Never overwrite real recorded/synthesized speech flat-files with synthetic unit-test tone fixtures
    if (fs.existsSync(fullPath)) {
      try {
        const existing = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as {
          syntheticTestFixture?: boolean;
        };
        if (existing && existing.syntheticTestFixture === false) {
          writtenPaths.push(fullPath);
          continue;
        }
      } catch (_) {}
    }

    const serverEntry = {
      cacheKey: artifact.cacheKey,
      provider: artifact.providerId,
      model: artifact.usedLiveKokoroDaemon ? 'kokoro-82m-local-http' : 'kokoro-82m-onnx-v1.0',
      voiceName: artifact.voiceId,
      mimeType: artifact.mimeType,
      audioBase64: artifact.audioBase64,
      langCode: artifact.langCode.toUpperCase(),
      normalizedText: artifact.text.trim().toLowerCase(),
      lessonId: artifact.lessonId,
      unitId: artifact.unitId,
      flatFilePath: fullPath,
      syntheticTestFixture: artifact.usedLiveKokoroDaemon === false,
      createdAt: Date.now(),
      hitCount: 1
    };
    fs.writeFileSync(fullPath, JSON.stringify(serverEntry, null, 2), 'utf8');
    writtenPaths.push(fullPath);
  }

  // 2. Write per-language pre-cache manifest summary
  for (const summary of report.perLanguageSummaries) {
    const langDir = path.join(voicesRoot, summary.langCode.toUpperCase());
    fs.mkdirSync(langDir, { recursive: true });
    const manifestPath = path.join(langDir, `${report.testId}-manifest.json`);
    fs.writeFileSync(
      manifestPath,
      JSON.stringify(
        {
          testId: report.testId,
          generatedAt: new Date().toISOString(),
          ...summary
        },
        null,
        2
      ),
      'utf8'
    );
    writtenPaths.push(manifestPath);
  }

  return writtenPaths;
}

export async function executeKokoroAutomatedPreCacheSuite(options?: {
  primaryLang?: string;
  mode?: 'all' | 'phrases' | 'parallel';
}): Promise<{
  test1Report: KokoroAutomatedPreCacheReport | null;
  test2Report: KokoroAutomatedPreCacheReport | null;
}> {
  const primaryLang = (options?.primaryLang || 'ES').trim().toUpperCase();
  const mode = options?.mode || 'all';

  // Verify voice spelling normalization ("micheal" -> "am_michael", "nicole" -> "af_nicole")
  assert.equal(normalizeKokoroVoiceId('micheal'), 'am_michael');
  assert.equal(normalizeKokoroVoiceId('michael'), 'am_michael');
  assert.equal(normalizeKokoroVoiceId('nicole'), 'af_nicole');

  let test1Report: KokoroAutomatedPreCacheReport | null = null;
  let test2Report: KokoroAutomatedPreCacheReport | null = null;

  if (mode === 'all' || mode === 'phrases') {
    test1Report = await runKokoroPhrasePreCacheTest({
      primaryLang,
      voices: ['micheal', 'nicole'],
      repeatSupportedLanguages: true
    });

    assert.equal(test1Report.passed, true, 'Kokoro Automated Test 1 must pass');
    assert.equal(
      test1Report.primaryLanguage,
      KOKORO_SUPPORTED_LANGUAGES.some((l) => l.langCode === primaryLang) ? primaryLang : 'ES',
      'Primary Language X must be processed first'
    );
    assert.equal(
      test1Report.kokoroLanguagesCount,
      KOKORO_SUPPORTED_LANGUAGES.length,
      'Must repeat across all 8 Kokoro-supported languages (EN, ES, FR, HI, IT, JA, PT, ZH)'
    );
    assert.deepEqual(
      test1Report.normalizedVoices,
      ['am_michael', 'af_nicole'],
      'Must pre-cache both am_michael (micheal) and af_nicole (nicole)'
    );
    assert.equal(test1Report.zeroMissesVerified, true, 'Zero cache misses permitted in Test 1');
    assert.equal(
      test1Report.distinctVoiceWaveformsVerified,
      true,
      'Michael and Nicole must generate distinct acoustic waveforms'
    );

    // Spot-check canonical cache hits for both Michael & Nicole across every Kokoro language
    for (const langSummary of test1Report.perLanguageSummaries) {
      assert.ok(
        langSummary.uniqueItemsCount >= 100,
        `[${langSummary.langCode}] Expected >=100 unique deduplicated curriculum/civic/music/dictionary phrases, got ${langSummary.uniqueItemsCount}`
      );
      assert.equal(
        voiceAndAgentProviderService.hasCachedAudio(
          'kokoro-tts',
          langSummary.langCode,
          'am_michael',
          langSummary.samplePhrase
        ),
        true,
        `[${langSummary.langCode}] Missing cached Michael audio for sample phrase`
      );
      assert.equal(
        voiceAndAgentProviderService.hasCachedAudio(
          'kokoro-tts',
          langSummary.langCode,
          'af_nicole',
          langSummary.samplePhrase
        ),
        true,
        `[${langSummary.langCode}] Missing cached Nicole audio for sample phrase`
      );
    }

    const written1 = persistKokoroReportToDisk(test1Report);
    assert.ok(written1.length > 0, 'Test 1 must write flat-file voice artifacts & manifests to .cache/voices/');
  }

  if (mode === 'all' || mode === 'parallel') {
    test2Report = await runKokoroParallelWordsAndFullMatrixPreCacheTest({
      primaryLang,
      voices: ['micheal', 'nicole'],
      repeatSupportedLanguages: true,
      includeExtendedNonKokoroLanguages: true
    });

    assert.equal(test2Report.passed, true, 'Kokoro Automated Test 2 must pass');
    assert.equal(test2Report.parallelWorkerLanesUsed, 4, 'Test 2 must execute across 4 parallel worker lanes');
    assert.equal(
      test2Report.languagesProcessed.length,
      15,
      'Test 2 must pre-cache all 8 Kokoro languages + 7 extended GlobalPulse languages (15 total)'
    );
    assert.equal(test2Report.zeroMissesVerified, true, 'Zero cache misses permitted in Test 2');
    assert.equal(
      test2Report.distinctVoiceWaveformsVerified,
      true,
      'Michael and Nicole must generate distinct acoustic waveforms in Test 2'
    );

    // Every Kokoro language in Test 2 must have MORE items than Test 1 because Test 2 also pre-caches Dictionary Words & Alphabet Letters!
    if (test1Report) {
      assert.ok(
        test2Report.totalAudioClipsCached > test1Report.totalAudioClipsCached,
        `Test 2 (${test2Report.totalAudioClipsCached} clips) must cache more items than Test 1 (${test1Report.totalAudioClipsCached} clips)`
      );
    }

    const written2 = persistKokoroReportToDisk(test2Report);
    assert.ok(written2.length > 0, 'Test 2 must write flat-file voice artifacts & manifests to .cache/voices/');
  }

  return { test1Report, test2Report };
}

const isDirectRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  process.argv[1].endsWith('kokoroPreCache.test.ts');

if (isDirectRun) {
  const args = process.argv.slice(2);
  const langArg =
    args.find((a) => a.startsWith('--lang='))?.split('=')[1] ||
    args.find((a) => !a.startsWith('--')) ||
    'ES';
  const modeRaw = args.find((a) => a.startsWith('--mode='))?.split('=')[1] || 'all';
  const mode: 'all' | 'phrases' | 'parallel' =
    modeRaw === 'phrases' ? 'phrases' : modeRaw === 'parallel' || modeRaw === 'words-parallel' ? 'parallel' : 'all';

  (async () => {
    console.log('======================================================================');
    console.log(
      ` Kokoro-82M Automated Pre-Cache Test Runner (Primary Lang: ${langArg.toUpperCase()} · Mode: ${mode})`
    );
    console.log('======================================================================');

    const { test1Report, test2Report } = await executeKokoroAutomatedPreCacheSuite({
      primaryLang: langArg,
      mode
    });

    if (test1Report) {
      console.log(
        `✅ PASS [Test 1]: ${test1Report.testTitle}\n` +
          `   -> Languages (${test1Report.languagesProcessed.length}): ${test1Report.languagesProcessed.join(', ')}\n` +
          `   -> Voices: ${test1Report.normalizedVoices.join(', ')} (from inputs: ${test1Report.voicesRequested.join(', ')})\n` +
          `   -> Unique Phrases: ${test1Report.totalUniqueItemsAcrossLanguages} | Cached Clips: ${test1Report.totalAudioClipsCached} | Verified Hits: ${test1Report.totalVerifiedCacheHits} (${test1Report.totalDurationMs}ms)`
      );
    }

    if (test2Report) {
      console.log(
        `✅ PASS [Test 2]: ${test2Report.testTitle}\n` +
          `   -> Languages (${test2Report.languagesProcessed.length}): ${test2Report.languagesProcessed.join(', ')}\n` +
          `   -> Parallel Worker Lanes: ${test2Report.parallelWorkerLanesUsed} | Voices: ${test2Report.normalizedVoices.join(', ')}\n` +
          `   -> Unique Phrases + Words + Alphabet: ${test2Report.totalUniqueItemsAcrossLanguages} | Cached Clips: ${test2Report.totalAudioClipsCached} | Verified Hits: ${test2Report.totalVerifiedCacheHits} (${test2Report.totalDurationMs}ms)`
      );
    }

    console.log('======================================================================\n');
  })().catch((err) => {
    console.error('❌ Kokoro Pre-Cache Test Failed:', err);
    process.exit(1);
  });
}
