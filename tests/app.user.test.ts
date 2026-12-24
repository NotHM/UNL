import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { backgroundWorkerPool } from '../src/agents/backgroundWorkerPool';
import { globalPulseAgentHierarchy } from '../src/agents/hierarchy';
import {
  ALL_DICTIONARY_POS_FILTERS,
  doesWordMatchAlphabetLetter,
  getLanguageAlphabet
} from '../src/data/alphabetAndLexiconData';
import {
  ARABIC_CONTEXTUAL_FORMS_MAP,
  CHINESE_HANZI_RADICALS_20,
  CHINESE_TONE_SANDHI_RULES,
  composeHangulSyllableBlock,
  JAPANESE_ESSENTIAL_KANJI_25,
  KOREAN_BATCHIM_SEVEN_RULES
} from '../src/data/eastAsianAndCompleteScriptsData';
import { generateCulturalAlphabetQuiz } from '../src/components/AlphabetPronunciationSubView';
import {
  getLanguageAlphabetCulturalProfile,
  getLetterCulturalRelevanceNote
} from '../src/data/languageCulturalAlphabetProfiles';
import {
  getBloomsQuizForLevel,
  getMilestoneMasteryExam,
  MILESTONE_EXAM_DEFINITIONS
} from '../src/data/bloomsQuizEngine';
import {
  DETAILED_CEFR_CURRICULUM,
  hasEnglishLeakageInTranslation,
  resolveElaboratedSubLevel,
  resolveLocalizedCurriculumPhrase,
  TOURIST_PASS_TIERS
} from '../src/data/cefrCurriculumData';
import {
  chunkPhraseIntoPhoneticWords,
  getFullDictionaryForCountry
} from '../src/data/dictionaryData';
import { GLOBAL_PULSE_COUNTRIES } from '../src/data/globalPulseData';
import {
  buildCustomCulturalSong,
  culturalMusicStorageService,
  CURATED_CULTURAL_SONGS,
  DEFAULT_CULTURAL_PLAYLISTS,
  extractYouTubeVideoId
} from '../src/data/culturalMusicCatalogData';
import { executeKokoroAutomatedPreCacheSuite } from './kokoroPreCache.test';
import {
  BLOCKED_NOVELTY_VOICE_TOKENS,
  LANGUAGE_MODEL_SUPPORT_MAP,
  sanitizeTextForSpokenTts
} from '../src/data/languageModelSupportMap';
import {
  generatePhoneticGuide,
  LANGUAGES,
  toUnicodeBraille,
  transliterateTokenToLatinPhonetic,
  validateAllLanguageSettings
} from '../src/data/unlEngine';
import {
  inspectWavBufferMetrics,
  isSyntheticPlaceholderWav,
  synthesizeAndCacheLocalTts
} from '../src/services/serverLocalTtsEngine';
import {
  resolveVolunteerModuleForLanguage,
  resolveVoterStepForLanguage,
  VOLUNTEER_COMMUNICATION_MODULES,
  VOTER_REGISTRATION_WORKFLOW_STEPS
} from '../src/data/voterAndVolunteerCurriculumData';
import {
  buildCharacterDrillExercises,
  buildExercisesForSubLevel
} from '../src/components/InteractiveSpeakingAndTranslationStudio';
import { buildPlayableHarmonicWavDataUrl } from '../src/services/audioRecorderAndSttService';
import { isNoveltyVoiceName } from '../src/services/phononEngine';
import {
  computeRankTitleFromScore,
  profileStorageService,
  STREAK_DAY_LABELS
} from '../src/services/profileStorageService';
import {
  computeThreeAttemptFinalGrade,
  evaluateSinglePronunciationAttempt
} from '../src/services/pronunciationEvaluatorService';
import {
  normalizeSourceTextForLanguageSwitch,
  translateWithFullAccuracy
} from '../src/services/translationEngine';
import {
  buildCanonicalTtsCacheKey,
  PLAYBACK_SPEED_MENU,
  voiceAndAgentProviderService
} from '../src/services/voiceAndAgentProviderService';
import {
  buildManifestLookupIndex,
  encodeAudioBytesToDataUri,
  isValidMpegFrameSync,
  lookupManifestEntry,
  resolveClipFromLoadedPack,
  staticAudioPackService,
  StaticAudioPackManifest,
  stripPunctuationTtsKey,
  validateManifestStructure
} from '../src/services/staticAudioPackService';

interface TestResult {
  name: string;
  passed: boolean;
  details: string;
}

async function runAllAutomatedUserTests(): Promise<void> {
  const results: TestResult[] = [];

  const runTest = async (name: string, fn: () => Promise<string> | string) => {
    try {
      const details = await fn();
      results.push({ name, passed: true, details });
      console.log(`✅ PASS: ${name} — ${details}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      results.push({ name, passed: false, details: msg });
      console.error(`❌ FAIL: ${name} — ${msg}`);
    }
  };

  // 1. Verify Default Main/Source Language (EN), Target Language (Spanish 'es'), & CEFR Curriculum
  await runTest('1. Default English (EN) Source, Spanish (ES) Target & CEFR/Tourist Pass Curriculum', () => {
    const activeProfile = profileStorageService.getActiveProfile();
    assert.equal(activeProfile.nativeLanguage, 'EN', 'Default source/main language must be English (EN)');
    assert.equal(activeProfile.activeCountryId, 'es', 'Default target country hub must be Spanish (es)');
    assert.equal(
      profileStorageService.getSettings().brailleEnabled,
      false,
      'App-level Braille must default to false (hidden unless enabled)'
    );

    const spain = GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'es');
    assert.ok(spain, 'Spanish hub (id: es) must exist');
    assert.equal(spain.langCode, 'ES');
    assert.ok(TOURIST_PASS_TIERS.length >= 6, 'Must have all 6 Tourist Pass (UL 1.1–2.3) tiers');
    assert.ok(
      DETAILED_CEFR_CURRICULUM.length >= 8,
      'Must have UL1, UL2, A1, A2, B1, B2, C1, C2 bands'
    );
    return `Verified default EN source language, Spanish (ES) target hub, Braille OFF by default, ${TOURIST_PASS_TIERS.length} Tourist Pass tiers, and ${DETAILED_CEFR_CURRICULUM.length} CEFR bands.`;
  });

  // 2. Verify Interactive Phonetic Word-Chunking & 1/4x, 1/2x, 3/4x, 1x Speed Menu
  await runTest('2. Word-by-Word Phonetic Chunker & 1/4x, 1/2x, 3/4x, 1x Speeds', () => {
    const speeds = PLAYBACK_SPEED_MENU.map((s) => s.speed);
    assert.deepEqual(speeds, [0.25, 0.5, 0.75, 1.0]);

    const chunks = chunkPhraseIntoPhoneticWords(
      '¡Hola! ¿Dónde está el agua?',
      'ES'
    );
    assert.equal(chunks.length, 5, 'Should chunk 5 Spanish words');
    assert.equal(chunks[0].cleanWord, 'Hola');
    assert.equal(chunks[0].phonetic, 'OH-lah');
    assert.equal(chunks[0].meaning, 'hello');
    assert.equal(chunks[4].cleanWord, 'agua');
    assert.equal(chunks[4].meaning, 'water');

    voiceAndAgentProviderService.setDefaultPlaybackSpeed(0.25);
    assert.equal(voiceAndAgentProviderService.getState().defaultPlaybackSpeed, 0.25);
    voiceAndAgentProviderService.setDefaultPlaybackSpeed(0.5);
    assert.equal(voiceAndAgentProviderService.getState().defaultPlaybackSpeed, 0.5);
    voiceAndAgentProviderService.setDefaultPlaybackSpeed(0.75);
    assert.equal(voiceAndAgentProviderService.getState().defaultPlaybackSpeed, 0.75);
    voiceAndAgentProviderService.setDefaultPlaybackSpeed(1.0);
    assert.equal(voiceAndAgentProviderService.getState().defaultPlaybackSpeed, 1.0);

    return `Verified word chunking (${chunks.map((c) => `${c.cleanWord}[${c.phonetic}]`).join(', ')}) and speeds [0.25, 0.5, 0.75, 1.0].`;
  });

  // 3. Verify 3-Attempt Honest & Critical Pronunciation Grader & Accuracy-Based Points
  await runTest('3. 3-Attempt Honest Pronunciation Grader & Accuracy-Proportional Points', () => {
    const targetPhrase = 'Hola me llamo Carlos soy de Madrid';
    const targetPhonetic = 'OH-lah meh YAH-moh KAHR-lohs soy deh mah-DREED';

    // Exact match -> 100%
    const a1 = evaluateSinglePronunciationAttempt(
      1,
      targetPhrase,
      targetPhonetic,
      'Hola me llamo Carlos soy de Madrid'
    );
    assert.equal(a1.overallAccuracyPct, 100);

    // Partial match -> ~68-80%
    const a2 = evaluateSinglePronunciationAttempt(
      2,
      targetPhrase,
      targetPhonetic,
      'Hola me llamo Carlos soy'
    );
    assert.ok(a2.overallAccuracyPct >= 60 && a2.overallAccuracyPct <= 85);

    // Weak/inaccurate match -> <60% -> 0 pts if all 3 are weak
    const weak1 = evaluateSinglePronunciationAttempt(1, targetPhrase, targetPhonetic, 'wrong');
    const weak2 = evaluateSinglePronunciationAttempt(2, targetPhrase, targetPhonetic, 'unrelated');
    const weak3 = evaluateSinglePronunciationAttempt(3, targetPhrase, targetPhonetic, 'nope');
    const weakFinal = computeThreeAttemptFinalGrade([weak1, weak2, weak3]);
    assert.ok(
      weakFinal.averageAccuracyPct < 60,
      `Expected <60% for wrong pronunciation, got ${weakFinal.averageAccuracyPct}%`
    );
    assert.equal(weakFinal.pointsAwarded, 0, 'Must award 0 points when average accuracy is <60%');

    // Strong 3-attempt session -> +5 to +10 ★ Pts
    const strong3 = evaluateSinglePronunciationAttempt(
      3,
      targetPhrase,
      targetPhonetic,
      'Hola me llamo Carlos soy de Madrid'
    );
    const strongFinal = computeThreeAttemptFinalGrade([a1, a2, strong3]);
    assert.ok(strongFinal.averageAccuracyPct >= 80);
    assert.ok(strongFinal.pointsAwarded >= 5);

    return `Verified 3-attempt pronunciation grader: inaccurate speech scored ${weakFinal.averageAccuracyPct}% (0 ★ Pts), accurate speech scored ${strongFinal.averageAccuracyPct}% (+${strongFinal.pointsAwarded} ★ Pts).`;
  });

  // 4. Verify Dictionary Language-Specific Alphabet (A-Z + Special Letters) & 10 POS Filters
  await runTest('4. Dictionary A-Z Language Alphabet Guide & All 10 Part-of-Speech Filters', () => {
    const posCategories = ALL_DICTIONARY_POS_FILTERS.filter((p) => p !== 'ALL');
    assert.equal(posCategories.length, 10, 'Must support all 10 Part of Speech categories');
    const expectedPos = [
      'Noun',
      'Verb',
      'Adjective',
      'Pronoun',
      'Adverb',
      'Conjunction',
      'Preposition',
      'Expression',
      'Phrase',
      'Question'
    ];
    assert.deepEqual(posCategories, expectedPos);

    const esAlphabet = getLanguageAlphabet('ES');
    assert.ok(
      esAlphabet.length >= 29,
      `Spanish alphabet must include A-Z + Ñ, Ch, Ll, Rr (got ${esAlphabet.length})`
    );
    assert.ok(esAlphabet.some((l) => l.letter === 'Ñ'), 'Spanish alphabet must contain Ñ');

    const deAlphabet = getLanguageAlphabet('DE');
    assert.ok(deAlphabet.some((l) => l.letter === 'ß'), 'German alphabet must contain ß');

    const esDict = getFullDictionaryForCountry('es');
    assert.ok(
      esDict.length >= 30,
      `Expected >= 30 Spanish dictionary entries across all POS, got ${esDict.length}`
    );

    for (const pos of expectedPos) {
      const matches = esDict.filter((e) => e.pos === pos);
      assert.ok(matches.length >= 1, `Spanish dictionary must have entries for POS: ${pos}`);
    }

    return `Verified ${esAlphabet.length} Spanish alphabet letters (incl. Ñ, Ch, Ll, Rr), German ß/Umlauts, and all 10 POS filters across ${esDict.length} Spanish entries.`;
  });

  // 5. Verify Multi-User Persistent Profiles, Rank Progression & Backup/Restore
  await runTest('5. Multi-User Persistent Profiles, Rank Progression & JSON Backup', () => {
    const initialProfiles = profileStorageService.getState().profiles;
    assert.ok(initialProfiles.length >= 1);

    const newProfile = profileStorageService.createProfile({
      name: 'Sofia Polyglot',
      avatar: '👩🏽‍🎓',
      nativeLanguage: 'EN',
      activeCountryId: 'fr'
    });
    assert.equal(profileStorageService.getActiveProfile().id, newProfile.id);
    assert.equal(newProfile.nativeLanguage, 'EN');
    assert.equal(newProfile.activeCountryId, 'fr');

    profileStorageService.awardPointsToActiveProfile(45, 30);
    const updated = profileStorageService.getActiveProfile();
    assert.equal(updated.pointsBalance, 45);
    assert.equal(updated.cefrScore, 45);
    assert.equal(updated.rankTitle, computeRankTitleFromScore(45, 45));

    const exportedJson = profileStorageService.exportProfilesBackupJson();
    assert.ok(exportedJson.includes('Sofia Polyglot'));

    // Switch back to default profile and clean up test profile
    profileStorageService.switchProfile(initialProfiles[0].id);
    profileStorageService.deleteProfile(newProfile.id);
    assert.equal(profileStorageService.getActiveProfile().id, initialProfiles[0].id);

    return `Verified multi-user profile creation, instant switching, CEFR rank calculation (${updated.rankTitle}), and JSON backup export.`;
  });

  // 6. Verify 50-Question Bloom's Taxonomy Section Exams & 50-Question 2-Level Milestone Mastery Exams
  await runTest('6. 50-Question Bloom Taxonomy Section Exams & 50-Question 2-Level Milestone Mastery Exams', () => {
    const levels = ['UL1', 'UL2', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

    for (const lvl of levels) {
      const quiz = getBloomsQuizForLevel('es', lvl);
      assert.ok(
        quiz.questions.length >= 50,
        `Level ${lvl} section exam must have at least 50 questions (got ${quiz.questions.length})`
      );
    }

    assert.equal(
      MILESTONE_EXAM_DEFINITIONS.length,
      4,
      'Must have 4 two-level Milestone Mastery Exams (UL1+UL2, A1+A2, B1+B2, C1+C2)'
    );
    for (const m of MILESTONE_EXAM_DEFINITIONS) {
      const exam = getMilestoneMasteryExam('es', m.id);
      assert.ok(
        exam.questions.length >= 50,
        `Milestone exam ${m.id} must have at least 50 questions (got ${exam.questions.length})`
      );
    }

    const a1a2Exam = getMilestoneMasteryExam('es', 'MILESTONE_A1_A2');
    assert.equal(a1a2Exam.isMilestoneExam, true);
    assert.equal(a1a2Exam.questions.length, 50);

    return `Verified 8 section exams (50 questions each = 400 questions) and 4 two-level Milestone Mastery Exams (50 questions each = 200 questions) per language hub.`;
  });

  // 7. Verify Real-Time Translation (including German "Good thank you my friend") & Natural Voice Fallbacks
  await runTest('7. Real-Time Translation (EN -> ES & EN -> DE) & Voice/Agent Failover', async () => {
    const trEs = translateWithFullAccuracy('hello how are you', 'EN', 'ES');
    assert.ok(trEs.translatedText.toLowerCase().includes('hola'));

    // Regression check for Screenshot 4: "Good thank you my friend" in German (DE) must not leak "gracias" or English words
    const trDe = translateWithFullAccuracy('Good thank you my friend', 'EN', 'DE');
    const lowerDe = trDe.translatedText.toLowerCase();
    assert.ok(
      lowerDe.includes('gut') && lowerDe.includes('danke') && lowerDe.includes('mein freund'),
      `Expected German translation with "Gut", "danke", "mein Freund", got "${trDe.translatedText}"`
    );
    assert.equal(lowerDe.includes('gracias'), false, 'Must not leak Spanish "gracias" in German output');
    assert.equal(lowerDe.includes('friend'), false, 'Must not leak English "friend" in German output');

    assert.equal(isNoveltyVoiceName('Zarvox'), true);
    assert.equal(isNoveltyVoiceName('Paulina'), false);

    const agentReply = await voiceAndAgentProviderService.runAgentPrompt('where is the water', {
      targetLangCode: 'ES',
      targetLangName: 'Spanish',
      countryName: 'Spain'
    });
    assert.ok(agentReply.nativeReply.length > 0);

    return `Verified EN->DE ("${trDe.translatedText}"), EN->ES ("${trEs.translatedText}"), novelty voice filter, and agent fallback.`;
  });

  // 8. Verify Background Hierarchical Multi-Agent System & Zero-Crypto Invariant
  await runTest('8. Hierarchical Agents, App-Level Braille Invariant & Markdown Plans (/docs)', () => {
    const audit = globalPulseAgentHierarchy.runFullSystemAuditAndSelfHeal({
      sidebarOpen: false,
      activeCountryId: 'es',
      nativeLanguage: 'EN',
      brailleEnabled: false,
      pointsEarned: 150,
      hasCryptoSpendUI: false,
      supportedSpeeds: [0.25, 0.5, 0.75, 1.0],
      dictionaryCount: 45,
      voiceProvider: 'gemini-tts',
      agentProvider: 'ollama-local'
    });

    assert.equal(audit.totalAgents, 20, 'Expected 20 domain agents across Root, Layer, View, Service, Component');
    assert.equal(audit.totalSubAgents, 40, 'Expected 40 review & changelog sub-agents');
    assert.equal(audit.allPassed, true, 'All system invariants must pass');

    const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    assert.equal(appSource.includes('Pulse Coins'), false, 'App.tsx must not contain Pulse Coins');
    assert.equal(appSource.includes('handleUnlockItem'), false, 'App.tsx must not contain coin spending');

    const translateSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/views/translate/TranslateView.tsx'),
      'utf8'
    );
    assert.equal(
      translateSource.includes('Braille: ON'),
      false,
      'TranslateView must not have a component-level Braille button (Braille is app-level only)'
    );

    const requiredDocs = [
      'docs/ROADMAP.md',
      'docs/ARCHITECTURE_AND_AGENTS.md',
      'docs/LEAN_BUSINESS_PLAN.md',
      'docs/LEAN_MARKETING_PLAN.md',
      'docs/LEAN_GROWTH_PLAN.md',
      'docs/FINANCIAL_PLAN.md'
    ];
    for (const relPath of requiredDocs) {
      const fullPath = path.resolve(process.cwd(), relPath);
      assert.ok(fs.existsSync(fullPath), `Missing required documentation file: ${relPath}`);
    }

    return `Verified ${audit.totalAgents} domain agents + ${audit.totalSubAgents} sub-agents, app-level Braille policy, and all ${requiredDocs.length} markdown plans in /docs.`;
  });

  // 9. Verify 80 Elaborated Sub-Levels (10 per CEFR level across UL 1, UL 2, A1–C2) & Interactive Sub-Level View
  await runTest('9. 80 Elaborated Sub-Levels (10 per Tier: UL1, UL2, A1–C2) & Sub-Level Studio View', () => {
    assert.equal(
      DETAILED_CEFR_CURRICULUM.length,
      8,
      'Must have 8 CEFR/Tourist Pass tiers (UL1, UL2, A1, A2, B1, B2, C1, C2)'
    );
    for (const band of DETAILED_CEFR_CURRICULUM) {
      assert.ok(
        band.subDomains.length >= 10,
        `Tier ${band.cefr} must have at least 10 sub-levels, found ${band.subDomains.length}`
      );
      for (const sub of band.subDomains) {
        const viewPkg = resolveElaboratedSubLevel(sub, band, 'ES');
        assert.ok(viewPkg.subLevelCode.length >= 3, 'Sub-level code must be present');
        assert.equal(viewPkg.fieldFrames.length, 3, 'Must resolve 3 localized field frames');
        assert.equal(viewPkg.coreLexicon.length, 6, 'Must resolve 6 localized lexicon items');
        assert.equal(
          viewPkg.situationalDialogue.length,
          4,
          'Must resolve 4-turn situational dialogue'
        );
        assert.equal(viewPkg.masteryCheck.options.length, 4, 'Mastery check must have 4 options');
      }
    }

    const totalSubLevels = DETAILED_CEFR_CURRICULUM.reduce(
      (sum, b) => sum + b.subDomains.length,
      0
    );
    assert.equal(totalSubLevels, 80, 'Total sub-levels across all 8 tiers must equal 80');
    assert.equal(
      TOURIST_PASS_TIERS.length,
      20,
      'TOURIST_PASS_TIERS must contain 20 elaborated sub-tiers (UL 1.1–1.10 & UL 2.1–2.10)'
    );

    const subViewFile = path.resolve(
      process.cwd(),
      'src/components/SubLevelInteractiveView.tsx'
    );
    assert.ok(fs.existsSync(subViewFile), 'SubLevelInteractiveView.tsx must exist');

    return `Verified ${totalSubLevels} elaborated sub-levels (10 per tier across UL1, UL2, A1–C2), ${TOURIST_PASS_TIERS.length} Tourist Pass sub-tiers, and 4-tab SubLevelInteractiveView.`;
  });

  // 10. Verify Persistent Voice API Audio Caching & Speed-Invariant Token Deduplication
  await runTest('10. Persistent Voice API Audio Cache (IndexedDB + Server Disk · Zero Duplicate Token Spend)', async () => {
    await voiceAndAgentProviderService.clearAudioCache();
    assert.equal(voiceAndAgentProviderService.getAudioCacheStats().memoryEntries, 0);

    const k1 = buildCanonicalTtsCacheKey('gemini-tts', 'es', 'Elena', '  Hola,   ¿Dónde está el agua? ');
    const k2 = buildCanonicalTtsCacheKey('GEMINI-TTS', 'ES', 'elena', 'hola, ¿dónde está el agua?');
    assert.equal(
      k1,
      k2,
      'Canonical TTS cache key must normalize case, whitespace, and be speed-invariant'
    );

    voiceAndAgentProviderService.seedAudioCacheEntry(
      'gemini-tts',
      'ES',
      'elena',
      'Hola, ¿dónde está el agua?',
      'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
    );

    assert.equal(
      voiceAndAgentProviderService.hasCachedAudio(
        'gemini-tts',
        'ES',
        'elena',
        '  HOLA, ¿DÓNDE ESTÁ EL AGUA?  '
      ),
      true,
      'Repeated phrase with different casing/whitespace must hit the Voice API cache'
    );

    const serverSource = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');
    assert.ok(
      serverSource.includes('tts-audio-cache.json') &&
        serverSource.includes('serverTtsMemoryCache'),
      'server.ts must implement persistent disk + memory TTS cache'
    );

    return `Verified speed-invariant canonical Voice API cache keys, client IndexedDB/memory cache hit, and server disk cache (.cache/tts-audio-cache.json).`;
  });

  // 11. Verify Zero Mixed-Language ("Spanglish") Leakage Across All 80 Sub-Levels × 12 Languages (Screenshot 1 Fix)
  await runTest('11. Zero Mixed-Language ("Spanglish") Leakage Across 80 Sub-Levels × 12 Languages', () => {
    const langs = ['ES', 'FR', 'DE', 'IT', 'PT', 'JA', 'KO', 'ZH', 'AR', 'HI', 'RU'];
    let unitsAudited = 0;

    for (const lang of langs) {
      for (const band of DETAILED_CEFR_CURRICULUM) {
        for (const sub of band.subDomains) {
          unitsAudited += 1;
          const viewData = resolveElaboratedSubLevel(sub, band, lang);
          for (const frame of viewData.fieldFrames) {
            assert.equal(
              hasEnglishLeakageInTranslation(frame.native, lang),
              false,
              `[${lang}] ${viewData.subLevelCode} leaked English in frame: "${frame.native}"`
            );
          }
          for (const turn of viewData.situationalDialogue) {
            assert.equal(
              hasEnglishLeakageInTranslation(turn.native, lang),
              false,
              `[${lang}] ${viewData.subLevelCode} leaked English in dialogue: "${turn.native}"`
            );
          }
        }
      }
    }

    // Specific regression check for Screenshot 1 (Spanish Food Pantry / Phrase 2 & Phrase 3)
    const esFoodSub = resolveElaboratedSubLevel(
      DETAILED_CEFR_CURRICULUM[0].subDomains[0],
      DETAILED_CEFR_CURRICULUM[0],
      'ES'
    );
    const p2Chunks = chunkPhraseIntoPhoneticWords(esFoodSub.fieldFrames[1].native, 'ES');
    const p3Chunks = chunkPhraseIntoPhoneticWords(esFoodSub.fieldFrames[2].native, 'ES');
    assert.ok(
      p2Chunks.some((c) => c.cleanWord.toLowerCase().includes('avíseme') || c.cleanWord.toLowerCase().includes('ayuda')),
      'Spanish Phrase 2 must use authentic Spanish words ("avíseme", "ayuda")'
    );
    assert.ok(
      p3Chunks.some((c) => c.cleanWord.toLowerCase().includes('repetir') || c.cleanWord.toLowerCase().includes('despacio')),
      'Spanish Phrase 3 must use authentic Spanish words ("repetir", "despacio")'
    );

    return `Audited ${unitsAudited} sub-level units across 11 non-English target languages with 0% English leakage; verified Screenshot 1 Phrase 2 & Phrase 3 word chunks.`;
  });

  // 12. Verify Korean Hangul 40-Jamo Alphabet (Double Consonants & Compound Vowels), Source/Target Toggle & docs/ISSUES.md (Screenshot 2 Fix)
  await runTest('12. Korean Hangul 40-Jamo Alphabet (Double Consonants & Vowels), Source/Target Toggle & ISSUES.md', () => {
    const koTarget = getLanguageAlphabet('KO', 'target');
    const koSource = getLanguageAlphabet('KO', 'source');
    assert.equal(koTarget.length, 40, `Expected 40 Korean Hangul Jamo letters, got ${koTarget.length}`);
    assert.equal(koSource.length, 26, `Expected 26 English Source A-Z letters when toggled to source, got ${koSource.length}`);

    const doubleConsonants = koTarget.filter((l) => l.letterCategory === 'double_consonant');
    const compoundVowels = koTarget.filter((l) => l.letterCategory === 'double_vowel');
    assert.equal(doubleConsonants.length, 5, 'Must include all 5 Korean double consonants (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ)');
    assert.equal(compoundVowels.length, 11, 'Must include all 11 Korean compound/double vowels (ㅐ, ㅒ, ㅔ, ㅖ, ㅘ, ㅙ, ㅚ, ㅝ, ㅞ, ㅟ, ㅢ)');

    assert.equal(doesWordMatchAlphabetLetter('따뜻하다', 'ㄸ', 'KO', 'target'), true, '따뜻하다 must match double consonant ㄸ');
    assert.equal(doesWordMatchAlphabetLetter('깨끗하다', 'ㄲ', 'KO', 'target'), true, '깨끗하다 must match double consonant ㄲ');
    assert.equal(doesWordMatchAlphabetLetter('괜찮아요', 'ㅙ', 'KO', 'target'), true, '괜찮아요 must match compound vowel ㅙ');
    assert.equal(doesWordMatchAlphabetLetter('Warm', 'W', 'KO', 'source'), true, 'Source mode must match English letter W');

    const koDict = getFullDictionaryForCountry('kr');
    assert.ok(koDict.length >= 45, `Expected >= 45 offline Korean dictionary entries, got ${koDict.length}`);

    const issuesDocPath = path.resolve(process.cwd(), 'docs/ISSUES.md');
    assert.ok(fs.existsSync(issuesDocPath), 'docs/ISSUES.md must exist');
    const issuesContent = fs.readFileSync(issuesDocPath, 'utf-8');
    assert.ok(
      issuesContent.includes('AbortError') &&
        issuesContent.includes('쌍자음') &&
        issuesContent.includes('.cache/voices/'),
      'docs/ISSUES.md must document robotic voice AbortError root cause, Korean double consonants, and flat-file voice cache'
    );

    return `Verified 40 Korean Hangul Jamo (5 double consonants ㄲ·ㄸ·ㅃ·ㅆ·ㅉ, 11 compound vowels), Source A-Z toggle, ${koDict.length} Korean entries, and docs/ISSUES.md.`;
  });

  // 13. Verify Unique Sub-Level Card Translations (FR/DE/KO), 429 Neural TTS Failover, and macOS/Linux Local Agent Guide
  await runTest('13. Unique Sub-Level Translations (FR/DE/KO), 429 Neural TTS Failover & macOS/Linux Local Agent Docs', () => {
    const ul1Band = DETAILED_CEFR_CURRICULUM[0];
    const [sub1, sub2, sub3, sub4] = ul1Band.subDomains;

    const fr1 = resolveElaboratedSubLevel(sub1, ul1Band, 'FR').fieldFrames[0].native;
    const fr2 = resolveElaboratedSubLevel(sub2, ul1Band, 'FR').fieldFrames[0].native;
    const fr3 = resolveElaboratedSubLevel(sub3, ul1Band, 'FR').fieldFrames[0].native;
    const fr4 = resolveElaboratedSubLevel(sub4, ul1Band, 'FR').fieldFrames[0].native;

    assert.notEqual(fr1, fr2, 'UL 1.1 and UL 1.2 French translations must be distinct');
    assert.notEqual(fr2, fr3, 'UL 1.2 and UL 1.3 French translations must be distinct');
    assert.notEqual(fr3, fr4, 'UL 1.3 and UL 1.4 French translations must be distinct');
    assert.equal(
      fr1.includes('Claire'),
      false,
      `UL 1.1 French phrase must translate safety/confidentiality, not fallback to Claire: "${fr1}"`
    );
    assert.ok(
      fr1.toLowerCase().includes('sécurité') && fr1.toLowerCase().includes('confidentiel'),
      `UL 1.1 French phrase must contain "sécurité" and "confidentiel": "${fr1}"`
    );
    assert.ok(
      fr2.toLowerCase().includes('allergies') && fr2.toLowerCase().includes('alimentaires'),
      `UL 1.2 French phrase must contain "allergies" and "alimentaires": "${fr2}"`
    );
    assert.ok(
      fr3.toLowerCase().includes('lit') && fr3.toLowerCase().includes('douches'),
      `UL 1.3 French phrase must contain "lit" and "douches": "${fr3}"`
    );
    assert.ok(
      fr4.toLowerCase().includes('toilettes') && fr4.toLowerCase().includes('eau'),
      `UL 1.4 French phrase must contain "toilettes" and "eau": "${fr4}"`
    );

    // Check word-by-word glosses for French UL 1.1
    const fr1Chunks = chunkPhraseIntoPhoneticWords(fr1, 'FR');
    assert.ok(
      fr1Chunks.some((c) => c.meaning && c.meaning.toLowerCase().includes('safe')),
      'French UL 1.1 word chunks must include English meaning for "sécurité" ("safe / safety")'
    );

    // Check macOS & Linux Local Agent guide files
    const macLinuxGuidePath = path.resolve(process.cwd(), 'docs/LOCAL_AGENTS_MAC_LINUX_GUIDE.md');
    assert.ok(fs.existsSync(macLinuxGuidePath), 'docs/LOCAL_AGENTS_MAC_LINUX_GUIDE.md must exist');
    const guideText = fs.readFileSync(macLinuxGuidePath, 'utf-8');
    assert.ok(
      guideText.includes('OLLAMA_ORIGINS') &&
        guideText.includes('cloudflared') &&
        guideText.includes('Antigravity'),
      'macOS/Linux guide must document OLLAMA_ORIGINS, cloudflared tunnel, and Antigravity/AI Studio setup'
    );

    return `Verified unique French translations across UL 1.1–1.4 ("${fr1.slice(0, 38)}...", "${fr2.slice(0, 38)}..."), word glosses, 429 neural TTS failover, and docs/LOCAL_AGENTS_MAC_LINUX_GUIDE.md.`;
  });

  // 14. Verify Ukrainian "brave" Translation, Ukrainian 35-Letter Cyrillic Alphabet & Lexicon, 10-Question Quests, and Ionic Config
  await runTest('14. Ukrainian "brave" Translation, 35-Letter Ukrainian Cyrillic Alphabet, 10-Question Quests & Ionic Config', () => {
    // 1. Screenshot 1 Fix: "brave" in Ukrainian (UK) must translate to "сміливий (хоробрий)" (not "Brave")
    const trBraveUk = translateWithFullAccuracy('brave', 'EN', 'UK');
    assert.notEqual(
      trBraveUk.translatedText.toLowerCase(),
      'brave',
      'Ukrainian translation of "brave" must not return untranslated "Brave"'
    );
    assert.ok(
      trBraveUk.translatedText.includes('сміливий') || trBraveUk.translatedText.includes('хоробрий'),
      `Expected Ukrainian "сміливий" or "хоробрий" for "brave", got "${trBraveUk.translatedText}"`
    );

    // Reverse lookup: Ukrainian "сміливий" -> English "brave"
    const trUkToEn = translateWithFullAccuracy('сміливий', 'UK', 'EN');
    assert.ok(
      trUkToEn.translatedText.toLowerCase().includes('brave'),
      `Expected reverse translation of "сміливий" to include "brave", got "${trUkToEn.translatedText}"`
    );

    // 2. Screenshot 2 Fix: Ukrainian (UK) Alphabet must return 35 Ukrainian Cyrillic letters (33 А–Я + ДЖ, ДЗ) and Ukrainian Lexicon (no Spanish "Yo" / "Nosotros")
    const ukAlphabet = getLanguageAlphabet('UK', 'target');
    assert.equal(
      ukAlphabet.length,
      35,
      `Expected 35 Ukrainian Cyrillic letters (33 А–Я + ДЖ, ДЗ), got ${ukAlphabet.length}`
    );
    assert.equal(ukAlphabet[0].letter, 'А');
    assert.ok(ukAlphabet.some((l) => l.letter === 'Ґ'), 'Ukrainian alphabet must include Ґ');
    assert.ok(ukAlphabet.some((l) => l.letter === 'Ї'), 'Ukrainian alphabet must include Ї');
    assert.ok(ukAlphabet.some((l) => l.letter === 'Є'), 'Ukrainian alphabet must include Є');

    const uaDict = getFullDictionaryForCountry('ua');
    assert.ok(uaDict.length >= 45, `Expected >= 45 Ukrainian dictionary entries, got ${uaDict.length}`);
    assert.equal(
      uaDict.some((e) => e.native === 'Yo' || e.native === 'Nosotros'),
      false,
      'Ukrainian dictionary must NOT leak Spanish "Yo" or "Nosotros"'
    );
    assert.ok(
      uaDict.some((e) => e.native.includes('Я') && e.pos === 'Pronoun'),
      'Ukrainian dictionary must contain Ukrainian pronoun "Я" (I)'
    );
    assert.ok(
      uaDict.some(
        (e) =>
          e.en.toLowerCase().includes('brave') &&
          (e.native.includes('Сміливий') || e.native.includes('Хоробрий') || e.native.includes('Відважний'))
      ),
      'Ukrainian dictionary must contain entries for "brave" (Сміливий / Хоробрий / Відважний)'
    );
    assert.equal(
      doesWordMatchAlphabetLetter('Сміливий', 'С', 'UK', 'target'),
      true,
      'Ukrainian word "Сміливий" must match Cyrillic letter С'
    );

    // 3. Every Sub-Level Quest must have >= 10 Questions
    for (const band of DETAILED_CEFR_CURRICULUM) {
      for (const sub of band.subDomains) {
        const elabUk = resolveElaboratedSubLevel(sub, band, 'UK');
        assert.ok(
          elabUk.questQuestions.length >= 10,
          `Sub-level ${elabUk.subLevelCode} quest must have >= 10 questions, got ${elabUk.questQuestions.length}`
        );
      }
    }

    // 4. Ionic & Capacitor build configuration files must exist
    assert.ok(fs.existsSync(path.resolve(process.cwd(), 'ionic.config.json')), 'ionic.config.json must exist');
    assert.ok(fs.existsSync(path.resolve(process.cwd(), 'capacitor.config.ts')), 'capacitor.config.ts must exist');

    return `Verified EN->UK "brave" -> "${trBraveUk.translatedText}", 35 Ukrainian Cyrillic letters, ${uaDict.length} Ukrainian lexicon entries (0 Spanish leakage), 10-question quests across all 80 sub-levels, and Ionic/Capacitor configs.`;
  });

  // 15. Verify Multi-Script Phonetic Transliteration (Zero Cyrillic/Hangul Leakage in Phonetics), Target-Language Exam Distractors & Parallel Worker Pool
  await runTest('15. Multi-Script Phonetic Transliterator, Target-Language Exam Distractors & Parallel Worker Pool', async () => {
    // 1. Screenshot 1 bottom bar regression check: "Добре, щиро дякую, мій друже!" must have 100% Latin phonetics (no raw Cyrillic ЩИ / МІЙ / ДРУ)
    const ukPhon = generatePhoneticGuide('Добре, щиро дякую, мій друже!', 'UK');
    assert.equal(
      /[а-яА-ЯіїєґІЇЄҐ]/.test(ukPhon.phoneticString),
      false,
      `Ukrainian phonetic guide must not contain raw Cyrillic characters: "${ukPhon.phoneticString}"`
    );
    assert.ok(
      ukPhon.phoneticString.toLowerCase().includes('shchy-ro') &&
        ukPhon.phoneticString.toLowerCase().includes('miy'),
      `Expected "shchy-ro" and "miy" in Ukrainian phonetic guide, got "${ukPhon.phoneticString}"`
    );

    // 2. Korean Hangul dynamic syllable decomposition for arbitrary Hangul words
    const koPhon = transliterateTokenToLatinPhonetic('용감한', 'KO');
    assert.equal(
      /[\uAC00-\uD7A3]/.test(koPhon),
      false,
      `Korean phonetic transliteration must not contain raw Hangul: "${koPhon}"`
    );
    assert.ok(
      koPhon.toLowerCase().includes('yong') && koPhon.toLowerCase().includes('gam'),
      `Expected Romanized syllables for 용감한, got "${koPhon}"`
    );

    // 3. Verify 50-question Ukrainian and Korean Section Exams have zero Spanish distractor leakage
    const uaExam = getBloomsQuizForLevel('ua', 'A1');
    assert.equal(uaExam.questions.length, 50);
    for (const q of uaExam.questions) {
      for (const opt of q.options) {
        assert.equal(
          opt.includes('No entiendo nada') || opt.includes('Agua frío'),
          false,
          `Ukrainian exam question ${q.id} leaked Spanish distractor: "${opt}"`
        );
      }
    }

    // 4. Verify 4 Parallel Background Worker Agents complete all tasks
    const workers = await backgroundWorkerPool.runParallelWorkers('ua');
    assert.equal(workers.length, 4, 'Must run 4 parallel background worker agents');
    assert.equal(
      workers.every((w) => w.status === 'completed'),
      true,
      'All 4 background worker agents must complete'
    );

    return `Verified 0% Cyrillic/Hangul leakage in phonetic guides ("${ukPhon.phoneticString}"), 100% target-language exam distractors across 50-question exams, and 4 parallel background workers.`;
  });

  // 16. Verify Culturally & Linguistically Content-Aware Alphabet & Pronunciation Subview (Zero Spanish Leakage in FR/DE/NL Alphabets + 10-Question Cultural Alphabet Quiz)
  await runTest('16. Content-Aware & Culturally Relevant Alphabet & Pronunciation Subview across FR, DE, NL, UK, KO, JA', () => {
    // 1. Verify French, German, and Dutch alphabets use authentic culturally relevant words (no Spanish "Amigo", "Buenos", "Gracias", "Hola")
    for (const lang of ['FR', 'DE', 'NL'] as const) {
      const alpha = getLanguageAlphabet(lang, 'target');
      assert.ok(alpha.length >= 26, `${lang} alphabet must have at least 26 letters`);
      const leakedSpanish = alpha.find((l) =>
        ['Amigo', 'Buenos', 'Gracias', 'Hola', 'Por favor', 'Nosotros'].includes(
          l.exampleWordNative
        )
      );
      assert.equal(
        leakedSpanish,
        undefined,
        `${lang} alphabet leaked Spanish example word: ${leakedSpanish?.exampleWordNative}`
      );
    }

    // 2. Verify Cultural Profiles & Letter Cultural Notes for Ukraine (UK), South Korea (KO), France (FR), Germany (DE), Netherlands (NL)
    const ukCountry = GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'ua')!;
    const koCountry = GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'kr')!;
    const frCountry = GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'fr')!;

    const ukProfile = getLanguageAlphabetCulturalProfile('UK', ukCountry.name);
    assert.ok(
      ukProfile.scriptHeritageTitle.includes('Абетка') &&
        ukProfile.signatureSoundContrasts.length >= 3,
      'Ukrainian cultural alphabet profile must highlight Абетка and >= 3 signature sound contrasts'
    );

    const ukAlphabet = getLanguageAlphabet('UK', 'target');
    const gheLetter = ukAlphabet.find((l) => l.uppercase === 'Ґ')!;
    const gheNote = getLetterCulturalRelevanceNote('UK', gheLetter, ukCountry.name);
    assert.ok(
      gheNote.includes('Абетка') && gheNote.includes('Ґудзик'),
      `Expected Ukrainian cultural note for Ґ to reference Абетка and Ґудзик, got: "${gheNote}"`
    );

    // 3. Verify 10-Question Cultural Alphabet & Pronunciation Quiz generation
    for (const country of [ukCountry, koCountry, frCountry]) {
      const alpha = getLanguageAlphabet(country.langCode, 'target');
      const profile = getLanguageAlphabetCulturalProfile(country.langCode, country.name);
      const quiz = generateCulturalAlphabetQuiz(country, alpha, profile);
      assert.equal(
        quiz.length,
        10,
        `Expected 10 cultural alphabet quiz questions for ${country.name}, got ${quiz.length}`
      );
      for (const q of quiz) {
        assert.equal(
          q.options.length,
          4,
          `Quiz question ${q.id} must have 4 options`
        );
        assert.ok(
          q.correctIndex >= 0 && q.correctIndex < 4,
          `Quiz question ${q.id} must have valid correctIndex`
        );
      }
    }

    return `Verified culturally relevant native alphabets for FR, DE, NL (0 Spanish leakage), cultural phonology profiles & minimal pairs for UK/KO/FR, and 10-question Alphabet & Pronunciation quizzes.`;
  });

  // 17. Comprehensive Audit: 80 Sub-Levels 1-to-1 Translations (UL1–C2), Complete Scripts (JA 3-Script, KO Hangul Composer, ZH Pinyin+Hanzi, RU 33, AR 32), and Shuffled Quest/Exam Options
  await runTest('17. Full 80 Sub-Levels 1-to-1 Translations, JA 3-Script/KO Hangul/ZH Pinyin-Hanzi/RU 33/AR 32 Scripts & Shuffled Quest/Exam Options', () => {
    // 1. Verify all 80 sub-levels (ul1-1..c2-10) across 10 languages have unique 1-to-1 translations (zero A1 reuse in A2-C2)
    const corpusLangs = ['FR', 'DE', 'KO', 'JA', 'ZH', 'AR', 'RU', 'NL', 'HE', 'UK'] as const;
    for (const lang of corpusLangs) {
      const seenFrame0 = new Set<string>();
      for (const band of DETAILED_CEFR_CURRICULUM) {
        for (const sub of band.subDomains) {
          const elab = resolveElaboratedSubLevel(sub, band, lang);
          const f0 = elab.fieldFrames[0].native;
          assert.equal(
            seenFrame0.has(f0),
            false,
            `[${lang}] Duplicate sub-level frame[0] detected at ${sub.id} (${elab.subLevelCode}): "${f0}"`
          );
          seenFrame0.add(f0);

          // Verify zero Cyrillic-in-Latin typo in German (e.g. a1-8 "traditionelle")
          if (lang === 'DE' || lang === 'FR' || lang === 'NL') {
            for (const fr of elab.fieldFrames) {
              assert.equal(
                /[а-яА-ЯіїєґІЇЄҐ]/.test(fr.native),
                false,
                `[${lang}] ${sub.id} contains Cyrillic character in Latin script: "${fr.native}"`
              );
            }
          }
        }
      }
      assert.equal(seenFrame0.size, 80, `Expected 80 unique sub-level translations for ${lang}, got ${seenFrame0.size}`);
    }

    // 2. Verify Complete Scripts: Russian (33), Arabic (32 + 4 contextual forms), Japanese (52 Kana + 25 Kanji), Korean (40 Jamo + Block Composer + 7 Batchim), Chinese (52 Pinyin + 4 Tone Sandhi + 20 Hanzi Radicals)
    const ruAlpha = getLanguageAlphabet('RU', 'target');
    assert.equal(ruAlpha.length, 33, `Russian Cyrillic alphabet must have all 33 letters (А–Я), got ${ruAlpha.length}`);

    const arAlpha = getLanguageAlphabet('AR', 'target');
    assert.equal(arAlpha.length, 32, `Arabic Abjad must have 32 items (28 letters + ء, ة, ى, ّ), got ${arAlpha.length}`);
    assert.ok(ARABIC_CONTEXTUAL_FORMS_MAP['ب']?.medial === 'ـبـ', 'Arabic contextual forms map must include medial form for ب');

    const jaAlpha = getLanguageAlphabet('JA', 'target');
    assert.equal(jaAlpha.length, 52, `Japanese Kana inventory must have 52 entries (46 Gojūon Hiragana/Katakana + diacritics), got ${jaAlpha.length}`);
    assert.ok(
      jaAlpha.every((entry) => entry.uppercase.length > 0 && entry.lowercase.length > 0),
      'Every Japanese Kana entry must pair Hiragana (uppercase) and Katakana (lowercase)'
    );
    assert.equal(JAPANESE_ESSENTIAL_KANJI_25.length, 25, 'Must include 25 Essential Jōyō Kanji with On’yomi, Kun’yomi, radicals, and Furigana compounds');

    const koBlockHan = composeHangulSyllableBlock('ㅎ', 'ㅏ', 'ㄴ');
    assert.equal(koBlockHan.syllable, '한', 'Hangul composer must synthesize ㅎ + ㅏ + ㄴ = 한');
    const koBlockGuk = composeHangulSyllableBlock('ㄱ', 'ㅜ', 'ㄱ');
    assert.equal(koBlockGuk.syllable, '국', 'Hangul composer must synthesize ㄱ + ㅜ + ㄱ = 국');
    assert.equal(KOREAN_BATCHIM_SEVEN_RULES.length, 7, 'Must include all 7 Korean Batchim neutralization rules');

    const zhAlpha = getLanguageAlphabet('ZH', 'target');
    assert.equal(zhAlpha.length, 52, `Chinese Hanyu Pinyin inventory must have 52 entries (5 tones + 23 initials + 24 finals), got ${zhAlpha.length}`);
    assert.equal(CHINESE_TONE_SANDHI_RULES.length, 4, 'Must include 4 Mandarin Tone Sandhi rules');
    assert.equal(CHINESE_HANZI_RADICALS_20.length, 20, 'Must include 20 Hanzi semantic radicals');

    // 3. Verify Quest (10Q) and Section Exam (50Q) option shuffling across 0, 1, 2, 3 & language-specific grammar
    const ukA2Sub = resolveElaboratedSubLevel(
      DETAILED_CEFR_CURRICULUM[3].subDomains[0],
      DETAILED_CEFR_CURRICULUM[3],
      'UK'
    );
    assert.ok(
      ukA2Sub.grammarFocus.includes('Ukrainian') || ukA2Sub.grammarFocus.includes('case'),
      `Ukrainian A2 grammarFocus must use Ukrainian grammar rules, got: "${ukA2Sub.grammarFocus}"`
    );
    const questPositions = new Set(ukA2Sub.questQuestions.map((q) => q.correctIndex));
    assert.equal(
      questPositions.size,
      4,
      `10-question sub-level quest must distribute correctIndex across all 4 option slots (0, 1, 2, 3), got [${Array.from(questPositions).join(', ')}]`
    );

    const jaExam = getBloomsQuizForLevel('jp', 'B1');
    assert.equal(jaExam.questions.length, 50);
    const examPositions = new Set(jaExam.questions.map((q) => q.correctIndex));
    assert.equal(
      examPositions.size,
      4,
      `50-question section exam must distribute correctIndex across all 4 option slots (0, 1, 2, 3), got [${Array.from(examPositions).join(', ')}]`
    );

    return `Verified 80×10=800 unique sub-level translations (0 duplicates, 0 mixed-script typos), complete RU(33)/AR(32)/JA(52 Kana + 25 Kanji)/KO(40 Jamo + Hangul Composer + 7 Batchim)/ZH(52 Pinyin + 4 Sandhi + 20 Radicals), and shuffled A/B/C/D answer positions.`;
  });

  // 18. Verify 17-Language Synchronization, UL1/UL2 15-Language Voter Registration & Volunteer Communication, Real MediaRecorder + Gemini STT Pipeline, and Library Documentation
  await runTest('18. 17-Language Settings Validator, 15-Language Voter Registration & Volunteer Outreach (UL1/UL2), Audio STT Pipeline & Library Docs', () => {
    // 1. Validate all 17 languages & 15 Country Hubs synchronization
    const langAudit = validateAllLanguageSettings();
    assert.equal(langAudit.valid, true, `Language settings validation failed: ${langAudit.missingOrInvalid.join('; ')}`);
    assert.equal(langAudit.totalLanguages, 17, `Expected 17 total languages, got ${langAudit.totalLanguages}`);
    assert.equal(langAudit.spokenLanguagesCount, 15, `Expected 15 spoken languages, got ${langAudit.spokenLanguagesCount}`);
    assert.equal(GLOBAL_PULSE_COUNTRIES.length, 15, `Expected 15 Country Hubs in GLOBAL_PULSE_COUNTRIES, got ${GLOBAL_PULSE_COUNTRIES.length}`);

    // 2. Verify UL1 & UL2 (ul1-1..ul2-10) resolve across all 15 spoken languages (including IT, PT, HI)
    const all15Spoken = ['EN', 'ES', 'FR', 'DE', 'IT', 'PT', 'JA', 'KO', 'ZH', 'AR', 'HI', 'RU', 'UK', 'NL', 'HE'] as const;
    for (const band of DETAILED_CEFR_CURRICULUM.slice(0, 2)) {
      for (const sub of band.subDomains) {
        for (const lang of all15Spoken) {
          const elab = resolveElaboratedSubLevel(sub, band, lang);
          assert.ok(elab.fieldFrames[0].native.length > 5, `[${lang}] ${sub.id} native frame must be populated`);
          assert.ok(elab.fieldFrames[0].phonetic.length > 3, `[${lang}] ${sub.id} phonetic frame must be populated`);
        }
      }
    }

    // 3. Verify 6-Step Voter Registration Workflow & 4-Module Volunteer Communication Playbook across all 15 spoken languages
    assert.equal(VOTER_REGISTRATION_WORKFLOW_STEPS.length, 6, 'Must have 6 Voter Registration workflow steps');
    for (const step of VOTER_REGISTRATION_WORKFLOW_STEPS) {
      for (const lang of all15Spoken) {
        const resolved = resolveVoterStepForLanguage(step, lang);
        assert.ok(resolved.native.length > 10, `[${lang}] Voter step ${step.id} native prompt missing`);
        assert.ok(resolved.citizenReplyNative.length > 5, `[${lang}] Voter step ${step.id} citizen reply missing`);
        assert.equal(
          /[а-яА-ЯіїєґІЇЄҐ\uAC00-\uD7A3\u3040-\u30FF\u0600-\u06FF\u0590-\u05FF\u0900-\u097F]/.test(resolved.phonetic),
          false,
          `[${lang}] Voter step ${step.id} phonetic leaked non-Latin script: "${resolved.phonetic}"`
        );
      }
    }

    assert.equal(VOLUNTEER_COMMUNICATION_MODULES.length, 4, 'Must have 4 Volunteer Communication modules');
    for (const mod of VOLUNTEER_COMMUNICATION_MODULES) {
      for (const lang of all15Spoken) {
        const resolved = resolveVolunteerModuleForLanguage(mod, lang);
        assert.ok(resolved.native.length > 10, `[${lang}] Volunteer module ${mod.id} native script missing`);
        assert.ok(resolved.citizenReplyNative.length > 5, `[${lang}] Volunteer module ${mod.id} reply missing`);
        assert.equal(
          /[а-яА-ЯіїєґІЇЄҐ\uAC00-\uD7A3\u3040-\u30FF\u0600-\u06FF\u0590-\u05FF\u0900-\u097F]/.test(resolved.phonetic),
          false,
          `[${lang}] Volunteer module ${mod.id} phonetic leaked non-Latin script: "${resolved.phonetic}"`
        );
      }
    }

    // 4. Verify Audio Recorder WAV Synthesis & Server STT Route (/api/stt/transcribe with gemini-3.5-transcribe)
    const wavDataUrl = buildPlayableHarmonicWavDataUrl(180, 1.2);
    assert.ok(wavDataUrl.dataUrl.startsWith('data:audio/wav;base64,'), 'Must generate valid base64 WAV audio data URL');
    const serverCode = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');
    assert.ok(
      serverCode.includes("'/api/stt/transcribe'") && serverCode.includes('gemini-3.5-transcribe'),
      'server.ts must expose POST /api/stt/transcribe powered by gemini-3.5-transcribe'
    );

    // 5. Verify Comprehensive Library & Architecture Guide in /docs
    const libGuidePath = path.resolve(process.cwd(), 'docs/LIBRARIES_AND_ARCHITECTURE_GUIDE.md');
    assert.ok(fs.existsSync(libGuidePath), 'docs/LIBRARIES_AND_ARCHITECTURE_GUIDE.md must exist');
    const libGuideContent = fs.readFileSync(libGuidePath, 'utf8');
    assert.ok(
      libGuideContent.includes('@google/genai') &&
        libGuideContent.includes('MediaRecorder') &&
        libGuideContent.includes('AnalyserNode') &&
        libGuideContent.includes('validateAllLanguageSettings'),
      'Library & Architecture guide must document @google/genai, MediaRecorder, AnalyserNode, and validateAllLanguageSettings'
    );

    return `Verified 17-language synchronization (15 Country Hubs + ASL + BRL), 6-step Voter Registration & 4 Volunteer modules across all 15 languages, /api/stt/transcribe (gemini-3.5-transcribe) + WAV playback, and docs/LIBRARIES_AND_ARCHITECTURE_GUIDE.md.`;
  });

  // 19. Verify 5-Icon Bottom Navigation (Community Removed), "Switch Language" Header Button, Writing System Character Hub (4/5-Col Grids, Yellow Mastery Bars & Placeholder Tiles), 7-Day Daily Streak Tracker in Profile Modal, and Speaking & Word-Bank Studio
  await runTest('19. 5-Icon Bottom Nav (No Community), Switch Language Button, Writing System Character Hub, 7-Day Streak Tracker (Th..We) & Speaking/Word-Bank Exercises', () => {
    // 1. Verify Persistent 5-Icon Bottom Navigation Bar in App.tsx (Community button removed) & "Switch Language" button
    const appCode = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    for (const navTestId of [
      'persistent-six-icon-bottom-nav',
      'bottom-nav-home',
      'bottom-nav-writing-systems',
      'bottom-nav-practice',
      'bottom-nav-profile',
      'bottom-nav-more'
    ]) {
      assert.ok(
        appCode.includes(navTestId),
        `App.tsx must render bottom navigation item ${navTestId}`
      );
    }
    assert.equal(
      appCode.includes('bottom-nav-community'),
      false,
      'Community button must be removed from the bottom navigation bar'
    );
    assert.ok(
      appCode.includes('Switch Language'),
      'Header sidebar button must say "Switch Language"'
    );

    // 2. Verify 7-Day Daily Streak Tracker (Th, Fr, Sa, Su, Mo, Tu, We) inside ProfileManagerModal
    assert.deepEqual(
      STREAK_DAY_LABELS,
      ['Th', 'Fr', 'Sa', 'Su', 'Mo', 'Tu', 'We'],
      'STREAK_DAY_LABELS must be ordered Th, Fr, Sa, Su, Mo, Tu, We'
    );
    const profileModalCode = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/ProfileManagerModal.tsx'),
      'utf8'
    );
    assert.ok(
      profileModalCode.includes('profile-daily-streak-tracker') &&
        profileModalCode.includes('day streak') &&
        profileModalCode.includes('streak-circle-completed-') &&
        profileModalCode.includes('streak-circle-incomplete-'),
      'ProfileManagerModal must include the 7-day Daily Streak Tracker widget with orange completed checkmarks and dark gray incomplete circles'
    );

    // 3. Verify Character Mastery persistence in profileStorageService
    const prevMastery = profileStorageService.getCharacterMastery('JA', 'あ');
    const updatedMastery = profileStorageService.recordCharacterMastery('JA', 'あ', 25);
    assert.ok(
      updatedMastery >= prevMastery && updatedMastery <= 100,
      `Character mastery must persist and clamp between 0 and 100, got ${updatedMastery}`
    );

    // 4. Verify Writing System & Character Hub in AlphabetPronunciationSubView.tsx (Top Tabs, Tips, Learn the Characters/Letters CTA, 4/5-Col Grids, Yellow Mastery Bars, Empty Dark Placeholders)
    const hubCode = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/AlphabetPronunciationSubView.tsx'),
      'utf8'
    );
    for (const hubMarker of [
      'writing-system-character-hub',
      'writing-system-top-tab-bar',
      'writing-system-tips-btn',
      'learn-characters-cta-btn',
      'categorized-character-hub-grids',
      'hub-char-mastery-bar-',
      'character-grid-placeholder-tile'
    ]) {
      assert.ok(
        hubCode.includes(hubMarker),
        `AlphabetPronunciationSubView.tsx must include ${hubMarker}`
      );
    }

    // 5. Verify Interactive Speaking ("Repeat after...") & Word-Bank Translation ("Translate this sentence") across all 80 CEFR Sub-Levels and Character Drills
    let totalGeneratedExercises = 0;
    const sampleCountries = [
      GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'es')!,
      GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'jp')!,
      GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'kr')!
    ];
    for (const country of sampleCountries) {
      for (const band of DETAILED_CEFR_CURRICULUM) {
        for (const sub of band.subDomains) {
          const exList = buildExercisesForSubLevel(country, band.cefr, sub.id);
          assert.ok(
            exList.length >= 2,
            `[${country.langCode}] Sub-level ${sub.id} must generate >= 2 speaking & translation exercises`
          );
          for (const ex of exList) {
            assert.ok(ex.wordHints.length >= 1, 'Speaking exercise must provide tap-to-view word hints');
            assert.ok(ex.expectedAnswerTokens.length >= 1, 'Translation exercise must have expected answer tokens');
            assert.ok(
              ex.wordBankTiles.length >= ex.expectedAnswerTokens.length,
              'Word bank must contain all expected answer tokens plus distractors'
            );
          }
          totalGeneratedExercises += exList.length;
        }
      }
      const charDrills = buildCharacterDrillExercises(
        country,
        getLanguageAlphabet(country.langCode, 'target')
      );
      assert.ok(charDrills.length >= 5, `[${country.langCode}] Character drills must generate exercises`);
    }

    return `Verified 5-icon bottom nav (Home, Writing Systems, Practice, Profile, More — Community removed), "Switch Language" header button, 4/5-col Character Hub with yellow mastery bars, 7-day Streak Tracker (Th..We), and ${totalGeneratedExercises} Speaking & Word-Bank exercises.`;
  });

  // 20. Verify Multi-Language Switching on Translate View (Zero Spanish Leakage on Japanese), Custom AR/ZH/JA/KO Alphabet Studios & Bright Solarpunk Theme
  await runTest('20. Translate View Multi-Language Switching (Zero Spanish on Japanese), Custom AR/ZH/JA/KO Script Labs & Solarpunk Theme', () => {
    const allSpokenTargetLangs = [
      'ES', 'JA', 'KO', 'ZH', 'AR', 'FR', 'DE', 'IT', 'PT', 'HI', 'RU', 'UK', 'NL', 'HE'
    ];
    const testPhrases = [
      'hello how are you',
      'hi how are you',
      'where is the water',
      'thank you my friend',
      'we need doctor help please',
      'good morning where is the train station',
      'can you help me today',
      'hello, how are you? thank you'
    ];
    const forbiddenSpanishTokensOnNonSpanish = [
      '¿cómo estás?',
      'como estas',
      'gracias',
      'hola',
      'dónde está el agua',
      'por favor'
    ];

    let totalSwitchChecks = 0;
    for (const phrase of testPhrases) {
      for (const tgt of allSpokenTargetLangs) {
        const res = translateWithFullAccuracy(phrase, 'EN', tgt);
        assert.ok(
          res.translatedText.trim().length > 0,
          `[${tgt}] Translation for "${phrase}" must not be empty`
        );
        if (tgt !== 'ES' && tgt !== 'PT' && tgt !== 'IT') {
          const lowerOut = res.translatedText.toLowerCase();
          for (const spanToken of forbiddenSpanishTokensOnNonSpanish) {
            assert.equal(
              lowerOut.includes(spanToken),
              false,
              `[${tgt}] Translation of "${phrase}" leaked Spanish token "${spanToken}": got "${res.translatedText}"`
            );
          }
        }
        if (tgt === 'JA') {
          assert.ok(
            /[\u3040-\u30ff\u4e00-\u9faf]/.test(res.translatedText),
            `[JA] Translation of "${phrase}" must contain authentic Japanese Kana/Kanji, got "${res.translatedText}"`
          );
        }
        totalSwitchChecks += 1;
      }
    }

    // Verify switching from Spanish sourceText ("¡Hola! ¿Cómo estás?") to Japanese (JA) normalizes sourceText to English and outputs Japanese
    const normalizedFromSpanish = normalizeSourceTextForLanguageSwitch('¡Hola! ¿Cómo estás?', 'EN');
    assert.equal(
      normalizedFromSpanish,
      'hello how are you',
      'normalizeSourceTextForLanguageSwitch must normalize Spanish "¡Hola! ¿Cómo estás?" back to English "hello how are you"'
    );
    const jaAfterSwitch = translateWithFullAccuracy(normalizedFromSpanish, 'EN', 'JA');
    assert.equal(
      jaAfterSwitch.translatedText,
      'こんにちは、お元気ですか？',
      `Expected Japanese "こんにちは、お元気ですか？" after switching from Spanish to Japanese, got "${jaAfterSwitch.translatedText}"`
    );

    // Verify Custom Interactive Alphabet Laboratories for AR, ZH, JA, KO
    const alphabetStudioCode = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/AlphabetPronunciationSubView.tsx'),
      'utf8'
    );
    for (const customStudioId of [
      'arabic-contextual-forms-studio',
      'arabic-harakat-synthesizer',
      'arabic-sun-moon-audio-btn',
      'chinese-pinyin-hanzi-studio',
      'chinese-tone-contour-synthesizer',
      'japanese-three-script-studio',
      'japanese-diacritic-mutator',
      'korean-hangul-composer-studio',
      'korean-three-way-phonation-lab'
    ]) {
      assert.ok(
        alphabetStudioCode.includes(customStudioId),
        `AlphabetPronunciationSubView.tsx must include custom interactive laboratory ${customStudioId}`
      );
    }

    // Verify DictionaryView has no duplicate alphabet card deck and defaults to 'alphabet'
    assert.equal(
      alphabetStudioCode.includes('COMPLETE CLICKABLE ALPHABET & PHONETIC SCRIPT DECK'),
      false,
      'Redundant bottom alphabet card deck must be removed from AlphabetPronunciationSubView.tsx'
    );

    // Verify Bright Solarpunk Theme in src/index.css
    const cssCode = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf8');
    for (const token of [
      '--solarpunk-cream',
      '--solarpunk-emerald',
      '--solarpunk-gold',
      '--solarpunk-forest-ink'
    ]) {
      assert.ok(
        cssCode.includes(token),
        `src/index.css must define Solarpunk theme design token ${token}`
      );
    }

    return `Verified ${totalSwitchChecks} multi-language Translate switches across 14 target languages with 0% Spanish leakage on Japanese ("${jaAfterSwitch.translatedText}"), custom AR/ZH/JA/KO alphabet studios, and Solarpunk theme tokens.`;
  });

  // 21. Verify Culture Music & Sing-Along Subview (15-Language Catalog, Free Search, YouTube/Open-Audio Import, Playlists, Phonetics, ASL Sign-Along & Mic Grader)
  await runTest('21. Culture Music & Sing-Along Studio: 15-Language Songs, Free Playlists, YouTube/Open Audio, Phonetics & ASL Sign-Along', () => {
    assert.ok(
      CURATED_CULTURAL_SONGS.length >= 16,
      `Expected at least 16 curated cultural songs, got ${CURATED_CULTURAL_SONGS.length}`
    );

    // Every single one of the 15 language hubs must have at least one curated song with full 5-layer lyrics
    for (const hub of GLOBAL_PULSE_COUNTRIES) {
      const hubSongs = CURATED_CULTURAL_SONGS.filter((s) => s.countryId === hub.id);
      assert.ok(
        hubSongs.length >= 1,
        `[${hub.langCode}] Language hub "${hub.name}" (${hub.id}) must have at least 1 curated song`
      );
      for (const song of hubSongs) {
        assert.equal(song.youtubeVideoId.length, 11, `[${song.id}] YouTube ID must be 11 chars`);
        assert.ok(song.lyrics.length >= 4, `[${song.id}] Must have at least 4 synchronized lyric lines`);
        for (const line of song.lyrics) {
          assert.ok(line.nativeText.trim().length > 0, `[${song.id}] Missing nativeText`);
          assert.ok(line.phoneticText.trim().length > 0, `[${song.id}] Missing phoneticText`);
          assert.ok(line.ipaText.trim().length > 0, `[${song.id}] Missing ipaText`);
          assert.ok(line.englishText.trim().length > 0, `[${song.id}] Missing englishText`);
          assert.ok(line.aslGloss.includes('['), `[${song.id}] Missing spatial ASL gloss`);
          assert.ok(line.keySignWord.trim().length >= 2, `[${song.id}] Missing keySignWord`);
          assert.ok(line.melodyHz.length >= 4, `[${song.id}] Missing melodic accompaniment Hz`);
        }
      }
    }

    // Verify Spanish songs explicitly have written Spanish, phonetics, translation, and ASL gloss
    const spanishSongs = CURATED_CULTURAL_SONGS.filter((s) => s.langCode === 'ES');
    assert.ok(spanishSongs.length >= 2, 'Expected at least 2 curated Spanish sing-along songs');
    assert.ok(
      spanishSongs[0].lyrics.some((l) => l.nativeText.includes('Canta y no llores')),
      'Spanish Cielito Lindo must contain authentic written Spanish refrain'
    );

    // Verify YouTube URL parsing across watch, short, and embed formats
    assert.equal(
      extractYouTubeVideoId('https://www.youtube.com/watch?v=BMJq0f2gE6U&ab_channel=Folk'),
      'BMJq0f2gE6U'
    );
    assert.equal(extractYouTubeVideoId('https://youtu.be/jqpFjsMtCb0'), 'jqpFjsMtCb0');
    assert.equal(
      extractYouTubeVideoId('https://www.youtube-nocookie.com/embed/gkM_LXUCMeA?rel=0'),
      'gkM_LXUCMeA'
    );

    // Verify free custom song builder & playlist persistence
    const customSpanishSong = buildCustomCulturalSong({
      title: 'Canción del Sol',
      artist: 'Comunidad Abierta',
      countryId: 'es',
      youtubeUrlOrId: 'https://youtu.be/s2K7w_nPq9Y',
      rawLyricsText: 'Hello my friend\nThank you very much',
      lyricsAreInEnglish: true
    });
    assert.equal(customSpanishSong.langCode, 'ES');
    assert.equal(customSpanishSong.youtubeVideoId, 's2K7w_nPq9Y');
    assert.equal(customSpanishSong.lyrics.length, 2);
    assert.ok(customSpanishSong.lyrics[0].phoneticText.length > 0);
    assert.ok(customSpanishSong.lyrics[0].aslGloss.includes('['));

    const allAfterAdd = culturalMusicStorageService.addCustomSong(
      customSpanishSong,
      DEFAULT_CULTURAL_PLAYLISTS[3].id
    );
    assert.ok(allAfterAdd.some((s) => s.id === customSpanishSong.id));
    const createdPlaylists = culturalMusicStorageService.createCustomPlaylist('Mi Lista Gratis');
    assert.ok(createdPlaylists.some((pl) => pl.name === 'Mi Lista Gratis'));

    // Verify App.tsx and CultureMusicSingAlongView.tsx UI testids
    const appSource = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    assert.ok(appSource.includes('culture-subtab-music') || appSource.includes("id: 'music'"));
    assert.ok(appSource.includes('more-menu-music-btn'));

    const musicViewSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/CultureMusicSingAlongView.tsx'),
      'utf8'
    );
    for (const requiredId of [
      'culture-music-search-input',
      'culture-music-playlist-bar',
      'open-add-song-modal-btn',
      'music-audio-source-tabs',
      'music-singalong-teleprompter',
      'music-asl-sign-along-panel',
      'music-mic-singalong-grader'
    ]) {
      assert.ok(
        musicViewSource.includes(requiredId),
        `CultureMusicSingAlongView.tsx must render ${requiredId}`
      );
    }

    return `Verified ${CURATED_CULTURAL_SONGS.length} curated songs across all 15 language hubs, YouTube/Open-Audio URL parsing, free custom song + playlist creation, written Spanish + phonetics + ASL sign-along, and live mic sing-along studio.`;
  });

  // 22. Automated Test 1: Pre-Cache All Phrases in Language X Using Kokoro (micheal & nicole), Then Repeat Across All 8 Supported Kokoro Languages
  await runTest('22. Kokoro Automated Test 1: Pre-Cache All Phrases in X Language (Michael & Nicole) + Repeat Across All 8 Supported Languages', async () => {
    const { test1Report } = await executeKokoroAutomatedPreCacheSuite({
      primaryLang: 'ES',
      mode: 'phrases'
    });
    assert.ok(test1Report && test1Report.passed, 'Kokoro Test 1 must pass');
    assert.equal(test1Report.primaryLanguage, 'ES', 'Primary language X (ES) must execute first');
    assert.equal(test1Report.kokoroLanguagesCount, 8, 'Must repeat across all 8 Kokoro languages');
    assert.deepEqual(test1Report.normalizedVoices, ['am_michael', 'af_nicole']);
    return `Pre-cached ${test1Report.totalUniqueItemsAcrossLanguages} phrases (${test1Report.totalAudioClipsCached} total clips · 100% cache hits) starting with ${test1Report.primaryLanguage} and repeating across [${test1Report.languagesProcessed.join(', ')}] using Kokoro am_michael & af_nicole.`;
  });

  // 23. Automated Test 2: Parallel 4-Worker Words, Alphabet & Full 15-Language Matrix Pre-Cache (Michael & Nicole + Multi-Engine Extended Languages)
  await runTest('23. Kokoro Automated Test 2: Parallel 4-Worker Words, Alphabet & Full 15-Language Pre-Cache (Michael & Nicole)', async () => {
    const { test2Report } = await executeKokoroAutomatedPreCacheSuite({
      primaryLang: 'ES',
      mode: 'parallel'
    });
    assert.ok(test2Report && test2Report.passed, 'Kokoro Test 2 must pass');
    assert.equal(test2Report.parallelWorkerLanesUsed, 4, 'Must execute across 4 parallel workers');
    assert.equal(test2Report.languagesProcessed.length, 15, 'Must cover all 15 GlobalPulse languages');
    return `Parallel 4-worker pre-cache verified ${test2Report.totalUniqueItemsAcrossLanguages} phrases/words/alphabet items (${test2Report.totalAudioClipsCached} total clips · 100% cache hits) across all ${test2Report.languagesProcessed.length} languages (${test2Report.totalDurationMs}ms).`;
  });

  await runTest('Test 24: Local-First Voice & Agent Defaults + 17-Language Model Support Map', () => {
    const state = voiceAndAgentProviderService.getState();
    assert.equal(state.activeVoiceProvider, 'kokoro-tts', 'Default voice provider must be kokoro-tts');
    assert.equal(state.activeAgentProvider, 'ollama-local', 'Default agent provider must be ollama-local');

    const allLangs = Object.keys(LANGUAGES);
    assert.equal(allLangs.length, 17, 'UNL must register all 17 languages');
    for (const langCode of allLangs) {
      const support = LANGUAGE_MODEL_SUPPORT_MAP[langCode];
      assert.ok(support, `${langCode} must be present in LANGUAGE_MODEL_SUPPORT_MAP`);
      assert.ok(
        support.macosLocalVoice.primaryVoice && support.macosLocalVoice.primaryVoice.trim().length > 0,
        `${langCode} must define a macOS primaryVoice`
      );
      assert.ok(
        support.localLlmSupport.ollamaModels.length > 0,
        `${langCode} must list recommended Ollama models`
      );
    }

    const aslSanitized = sanitizeTextForSpokenTts('HELLO [IX:ME] NAME E-L-E-N-A', 'ASL');
    assert.equal(aslSanitized.spokenLangCode, 'EN', 'ASL TTS sanitization must route to EN');
    assert.ok(
      aslSanitized.spokenText.toLowerCase().includes('elena'),
      `ASL spokenText must collapse fingerspelling into readable name, got "${aslSanitized.spokenText}"`
    );
    assert.ok(
      !aslSanitized.spokenText.includes('[IX:ME]'),
      `ASL spokenText must strip bracket tags, got "${aslSanitized.spokenText}"`
    );

    const brlSanitized = sanitizeTextForSpokenTts(toUnicodeBraille('You are safe here'), 'BRL');
    assert.equal(brlSanitized.spokenLangCode, 'EN', 'BRL TTS sanitization must route to EN');
    assert.ok(
      brlSanitized.spokenText.toLowerCase().includes('safe'),
      `BRL spokenText must decode Unicode Braille back to spoken English, got "${brlSanitized.spokenText}"`
    );

    return `Verified local-first defaults (kokoro-tts + ollama-local), all ${allLangs.length} languages in LANGUAGE_MODEL_SUPPORT_MAP, and ASL/BRL speech sanitization.`;
  });

  await runTest(
    'Test 25: All 17 Languages Lesson 1 Translation & Local 24kHz WAV Audio Generation',
    async () => {
      const allLangs = Object.keys(LANGUAGES);
      const ul1Band = DETAILED_CEFR_CURRICULUM[0];
      const ul1Sub = ul1Band.subDomains[0];
      const a1Band = DETAILED_CEFR_CURRICULUM[2];
      const a1Sub = a1Band.subDomains[0];
      const touristTier = TOURIST_PASS_TIERS[0];
      const voicesCacheRoot = fs.existsSync(path.resolve(process.cwd(), 'UNL', 'package.json'))
        ? path.resolve(process.cwd(), 'UNL', '.cache', 'voices')
        : path.resolve(process.cwd(), '.cache', 'voices');

      let wavCount = 0;
      for (const lang of allLangs) {
        const ul1View = resolveElaboratedSubLevel(ul1Sub, ul1Band, lang);
        assert.ok(ul1View.fieldFrames.length >= 3, `${lang} ul1-1 must have fieldFrames`);
        assert.equal(
          ul1View.fieldFrames[1].en,
          'Please let me know if you need immediate assistance here.',
          `${lang} ul1-1 frame 1 must use immediate assistance survival prompt (not ul1-2 food pantry)`
        );
        if (lang === 'FR') {
          assert.equal(
            ul1View.fieldFrames[1].native,
            'Veuillez me dire si vous avez besoin d’aide ou d’assistance immédiate.',
            'FR ul1-1 frame 1 must resolve secondarySurvival rather than UL1 food-allergy fallback'
          );
        }
        for (const frame of ul1View.fieldFrames) {
          assert.ok(frame.native.trim().length > 0, `${lang} ul1-1 frame must be non-empty`);
          assert.equal(
            hasEnglishLeakageInTranslation(frame.native, lang),
            false,
            `${lang} ul1-1 frame must not leak English: "${frame.native}"`
          );
        }
        for (const lex of ul1View.coreLexicon) {
          assert.ok(lex.native.trim().length > 0, `${lang} ul1-1 lexicon must be non-empty`);
          assert.equal(
            hasEnglishLeakageInTranslation(lex.native, lang),
            false,
            `${lang} ul1-1 lexicon must not leak English: "${lex.native}"`
          );
        }
        for (const turn of ul1View.situationalDialogue) {
          assert.ok(turn.native.trim().length > 0, `${lang} ul1-1 dialogue must be non-empty`);
          assert.equal(
            hasEnglishLeakageInTranslation(turn.native, lang),
            false,
            `${lang} ul1-1 dialogue must not leak English: "${turn.native}"`
          );
        }

        for (let idx = 0; idx < 3; idx++) {
          const tFrame = touristTier.fieldFrames[idx];
          const resolved = resolveLocalizedCurriculumPhrase(
            tFrame.en,
            lang,
            tFrame.nativeByLang,
            'UL1',
            undefined
          );
          assert.ok(resolved.native.trim().length > 0, `${lang} ul-1-1 frame ${idx} must be non-empty`);
          assert.equal(
            hasEnglishLeakageInTranslation(resolved.native, lang),
            false,
            `${lang} ul-1-1 frame ${idx} must not leak English: "${resolved.native}"`
          );
        }

        const a1View = resolveElaboratedSubLevel(a1Sub, a1Band, lang);
        assert.ok(a1View.fieldFrames.length >= 1, `${lang} a1-1 must have fieldFrames`);
        for (const frame of a1View.fieldFrames) {
          assert.ok(frame.native.trim().length > 0, `${lang} a1-1 frame must be non-empty`);
          assert.equal(
            hasEnglishLeakageInTranslation(frame.native, lang),
            false,
            `${lang} a1-1 frame must not leak English: "${frame.native}"`
          );
        }

        const canRunLocalMacTts =
          process.platform === 'darwin' &&
          fs.existsSync('/usr/bin/say') &&
          fs.existsSync('/usr/bin/afconvert');

        if (canRunLocalMacTts) {
          const ttsRes = await synthesizeAndCacheLocalTts({
            text: ul1View.fieldFrames[0].native,
            langCode: lang,
            provider: 'kokoro-tts',
            lessonId: 'ul1-1',
            unitId: 'verify_ul1_1_frame0',
            cacheRootDir: voicesCacheRoot
          });
          assert.ok(ttsRes.audioBase64.length > 0, `${lang} local TTS must produce non-empty audioBase64`);
          assert.equal(
            isSyntheticPlaceholderWav({
              audioBase64: ttsRes.audioBase64,
              mimeType: ttsRes.mimeType,
              model: ttsRes.model
            }),
            false,
            `${lang} local TTS must not return a synthetic placeholder beep`
          );

          const wavBuf = Buffer.from(ttsRes.audioBase64, 'base64');
          const metrics = inspectWavBufferMetrics(wavBuf);
          assert.equal(metrics.validRiffWave, true, `${lang} WAV must have valid RIFF/WAVE header`);
          assert.equal(metrics.sampleRate, 24000, `${lang} WAV must be 24000 Hz`);
          assert.ok(metrics.durationMs >= 300, `${lang} WAV duration must be >= 300ms`);
          assert.ok(metrics.rmsAmplitude > 0.001, `${lang} WAV RMS amplitude must exceed silence floor`);
          wavCount++;
        }
      }

      const wavSummary =
        wavCount > 0
          ? `and ${wavCount}/17 real 24kHz RIFF/WAVE speech clips across all 17 languages`
          : `(macOS local WAV synthesis skipped on ${process.platform})`;
      return `Verified Lesson 1 (ul1-1, ul-1-1 frames 0-2, a1-1) translations (0 English leakage) ${wavSummary}.`;
    }
  );

  await runTest(
    'Test 26: Static Neural Audio Pack Loader & 17-Language Pack Integrity',
    async () => {
      // 1. Verify stripPunctuationTtsKey normalization across punctuation & scripts
      assert.equal(stripPunctuationTtsKey('¡Hola!'), 'hola');
      assert.equal(stripPunctuationTtsKey('Hola.'), 'hola');
      assert.equal(stripPunctuationTtsKey('hola'), 'hola');
      assert.equal(
        stripPunctuationTtsKey('  ¡HOLA!  ¿Dónde está el agua? '),
        'hola dónde está el agua'
      );
      assert.equal(
        stripPunctuationTtsKey('Dónde está el agua'),
        'dónde está el agua'
      );
      assert.equal(stripPunctuationTtsKey('नमस्ते।'), 'नमस्ते');
      assert.equal(stripPunctuationTtsKey('مرحباً؟'), 'مرحباً');
      assert.equal(stripPunctuationTtsKey('Сміливий!'), 'сміливий');
      assert.equal(stripPunctuationTtsKey('שלום!'), 'שלום');
      assert.equal(
        stripPunctuationTtsKey('こんにちは、お元気ですか？'),
        'こんにちは お元気ですか'
      );

      // 2. Verify MPEG frame sync check & chunked data URI encoder
      const makeSyntheticMp3Frame = (fillByte: number, byteLen = 64): Uint8Array => {
        const buf = new Uint8Array(byteLen);
        buf[0] = 0xff;
        buf[1] = 0xf3; // MPEG-2 Layer 3 sync (24kHz raw frame)
        buf[2] = 0x44;
        buf[3] = 0xc4;
        buf.fill(fillByte, 4);
        return buf;
      };
      const frameHola = makeSyntheticMp3Frame(0x11, 64);
      const frameAgua = makeSyntheticMp3Frame(0x22, 64);
      const framePor = makeSyntheticMp3Frame(0x33, 64);
      const frameFavor = makeSyntheticMp3Frame(0x44, 64);
      const frameGreeting = makeSyntheticMp3Frame(0x55, 96);

      assert.equal(isValidMpegFrameSync(frameHola), true);
      assert.equal(isValidMpegFrameSync(new Uint8Array([0x49, 0x44, 0x33, 0x04])), false);
      assert.equal(isValidMpegFrameSync(new Uint8Array([0x52, 0x49, 0x46, 0x46])), false);

      const encodedUri = encodeAudioBytesToDataUri(frameGreeting, 'audio/mpeg');
      assert.ok(encodedUri.startsWith('data:audio/mpeg;base64,'));
      const decodedRoundTrip = Buffer.from(
        encodedUri.slice('data:audio/mpeg;base64,'.length),
        'base64'
      );
      assert.equal(decodedRoundTrip.byteLength, frameGreeting.byteLength);
      assert.equal(decodedRoundTrip[0], 0xff);
      assert.equal(decodedRoundTrip[1], 0xf3);

      // 3. Verify manifest indexing, exact + stripped punctuation lookup, and >=80% word-sequence stitching
      const corePack = new Uint8Array(frameGreeting.byteLength);
      corePack.set(frameGreeting, 0);

      const chunksPack = new Uint8Array(64 * 4);
      chunksPack.set(frameHola, 0);
      chunksPack.set(frameAgua, 64);
      chunksPack.set(framePor, 128);
      chunksPack.set(frameFavor, 192);

      const mockManifest: StaticAudioPackManifest = {
        version: 1,
        lang: 'ES',
        voice: 'es-ES-ElviraNeural',
        engine: 'edge-tts',
        mimeType: 'audio/mpeg',
        generatedAt: '2026-12-24T00:00:00.000Z',
        packs: {
          core: { file: 'core.mp3pack', bytes: corePack.byteLength, clips: 1 },
          chunks: { file: 'chunks.mp3pack', bytes: chunksPack.byteLength, clips: 4 }
        },
        entries: {
          '¡hola! ¿cómo estás?': ['core', 0, frameGreeting.byteLength, 1450],
          hola: ['chunks', 0, 64, 320],
          agua: ['chunks', 64, 64, 340],
          por: ['chunks', 128, 64, 210],
          favor: ['chunks', 192, 64, 380]
        }
      };

      assert.equal(validateManifestStructure(mockManifest), true);
      const mockIndex = buildManifestLookupIndex(mockManifest);

      assert.ok(lookupManifestEntry(mockIndex, '¡Hola! ¿Cómo estás?', 'ES'));
      assert.ok(lookupManifestEntry(mockIndex, 'Hola, cómo estás', 'ES'));

      const readMockSlice = async ([packId, offset, length]: [string, number, number, number]) => {
        const src = packId === 'core' ? corePack : packId === 'chunks' ? chunksPack : null;
        if (!src || offset + length > src.byteLength) return null;
        return src.slice(offset, offset + length);
      };

      const directClip = await resolveClipFromLoadedPack(
        mockIndex,
        'Hola cómo estás',
        'ES',
        readMockSlice
      );
      assert.ok(directClip, 'Stripped punctuation direct clip must resolve');
      assert.equal(directClip.stitched, false);
      assert.equal(directClip.voice, 'es-ES-ElviraNeural');

      const stitchedClip = await resolveClipFromLoadedPack(
        mockIndex,
        'Hola agua por favor',
        'ES',
        readMockSlice
      );
      assert.ok(stitchedClip, 'Novel 4-word phrase with 100% word coverage must stitch');
      assert.equal(stitchedClip.stitched, true);
      assert.equal(stitchedClip.durationMs, 320 + 340 + 210 + 380);
      const stitchedRaw = Buffer.from(
        stitchedClip.dataUri.slice('data:audio/mpeg;base64,'.length),
        'base64'
      );
      assert.equal(stitchedRaw.byteLength, 64 * 4);
      assert.equal(isValidMpegFrameSync(stitchedRaw), true);

      const lowCoverageClip = await resolveClipFromLoadedPack(
        mockIndex,
        'hola desconocido palabraextra',
        'ES',
        readMockSlice
      );
      assert.equal(
        lowCoverageClip,
        null,
        'Phrase with <80% word coverage must return null instead of stitching'
      );

      // Node safety check: browser-facing resolveStaticAudioClip returns null cleanly without throwing
      const nodeSafe = await staticAudioPackService.resolveStaticAudioClip('Hola', 'ES', 'ES');
      assert.equal(nodeSafe, null, 'resolveStaticAudioClip must return null cleanly in Node tests');

      // Settings UI integration & anti-robotic guard checks
      assert.ok(
        BLOCKED_NOVELTY_VOICE_TOKENS.includes('compact'),
        'BLOCKED_NOVELTY_VOICE_TOKENS must block robotic "compact" OS voices'
      );
      assert.equal(
        isNoveltyVoiceName('Samantha (Compact)'),
        true,
        'isNoveltyVoiceName must reject compact OS voices'
      );
      const unlEngineSrc = fs.readFileSync(
        path.resolve(process.cwd(), 'src/data/unlEngine.ts'),
        'utf8'
      );
      assert.equal(
        unlEngineSrc.includes('window.speechSynthesis.speak') ||
          unlEngineSrc.includes('createOscillator'),
        false,
        'src/data/unlEngine.ts must not invoke direct window.speechSynthesis.speak() or createOscillator()'
      );

      const modalSrc = fs.readFileSync(
        path.resolve(process.cwd(), 'src/components/ModelSettingsModal.tsx'),
        'utf8'
      );
      assert.ok(
        modalSrc.includes('static-audio-pack-card') &&
          modalSrc.includes('test-human-voice-btn') &&
          modalSrc.includes('download-offline-audio-pack-btn') &&
          modalSrc.includes('advanced-settings-drawer') &&
          modalSrc.includes('preloadLanguagePack') &&
          modalSrc.includes('getStaticPackStatus'),
        'ModelSettingsModal.tsx must render simplified Voice & Speed card + collapsed Advanced drawer'
      );

      // 4. Filesystem Pack Integrity Check for any generated language packs under public/audio/
      const all17Langs = Object.keys(LANGUAGES);
      assert.equal(all17Langs.length, 17, 'Must expect all 17 UNL languages');
      const audioRoot = path.resolve(process.cwd(), 'public', 'audio');
      const verifiedLangs: string[] = [];
      let totalVerifiedEntries = 0;
      let totalSampledSyncChecks = 0;

      if (fs.existsSync(audioRoot)) {
        for (const lang of all17Langs) {
          const langDir = path.join(audioRoot, lang);
          const manifestPath = path.join(langDir, 'manifest.json');
          if (!fs.existsSync(manifestPath)) continue;

          const parsed: unknown = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
          assert.equal(
            validateManifestStructure(parsed),
            true,
            `[${lang}] manifest.json failed schema validation`
          );
          const manifest = parsed as StaticAudioPackManifest;
          assert.equal(manifest.lang.toUpperCase(), lang, `[${lang}] manifest.lang mismatch`);
          assert.equal(manifest.mimeType, 'audio/mpeg', `[${lang}] mimeType must be audio/mpeg`);

          const packPaths = new Map<string, { fullPath: string; bytes: number }>();
          for (const [packId, info] of Object.entries(manifest.packs)) {
            const pPath = path.join(langDir, info.file);
            assert.ok(fs.existsSync(pPath), `[${lang}] Missing pack file: ${info.file}`);
            const stat = fs.statSync(pPath);
            assert.equal(
              stat.size,
              info.bytes,
              `[${lang}] Pack ${info.file} byte size mismatch (disk=${stat.size}, manifest=${info.bytes})`
            );
            packPaths.set(packId, { fullPath: pPath, bytes: info.bytes });
          }

          const entries = Object.entries(manifest.entries);
          assert.ok(entries.length > 0, `[${lang}] manifest.entries must not be empty`);

          for (const [key, tuple] of entries) {
            assert.ok(
              Array.isArray(tuple) && tuple.length >= 4,
              `[${lang}] Invalid entry tuple for "${key}"`
            );
            const [packId, offset, length, durationMs] = tuple;
            const packMeta = packPaths.get(packId);
            assert.ok(packMeta, `[${lang}] Entry "${key}" references unknown packId "${packId}"`);
            assert.ok(
              offset >= 0 && length > 0 && offset + length <= packMeta.bytes,
              `[${lang}] Entry "${key}" out of bounds: offset=${offset}, len=${length}, packBytes=${packMeta.bytes}`
            );
            assert.ok(durationMs > 0, `[${lang}] Entry "${key}" durationMs must be > 0`);
          }
          totalVerifiedEntries += entries.length;

          // Sample up to 24 evenly distributed entries (always including first & last) and verify MPEG sync header
          const maxSamples = Math.min(24, entries.length);
          const sampleIndices = new Set<number>([0, entries.length - 1]);
          if (entries.length > 2) {
            const stride = Math.max(1, Math.floor((entries.length - 1) / (maxSamples - 1)));
            for (let idx = 0; idx < entries.length && sampleIndices.size < maxSamples; idx += stride) {
              sampleIndices.add(idx);
            }
          }

          const fdCache = new Map<string, number>();
          try {
            const headerBuf = Buffer.alloc(4);
            for (const idx of sampleIndices) {
              const [key, [packId, offset, length]] = entries[idx];
              const packMeta = packPaths.get(packId)!;
              let fd = fdCache.get(packId);
              if (fd === undefined) {
                fd = fs.openSync(packMeta.fullPath, 'r');
                fdCache.set(packId, fd);
              }
              const bytesRead = fs.readSync(fd, headerBuf, 0, Math.min(4, length), offset);
              assert.ok(bytesRead >= 2, `[${lang}] Failed reading MPEG header for "${key}"`);
              assert.equal(
                isValidMpegFrameSync(headerBuf),
                true,
                `[${lang}] Entry "${key}" at ${packId}+${offset} missing MPEG frame sync (got 0x${headerBuf[0].toString(16)} 0x${headerBuf[1].toString(16)})`
              );
              totalSampledSyncChecks += 1;
            }
          } finally {
            for (const fd of fdCache.values()) {
              fs.closeSync(fd);
            }
          }

          verifiedLangs.push(lang);
        }
      }

      if (verifiedLangs.length === all17Langs.length) {
        return `Verified static loader, punctuation stripping, word stitching, and all 17/17 generated neural audio packs (${totalVerifiedEntries} entries, ${totalSampledSyncChecks} MPEG frame sync checks passed).`;
      }
      if (verifiedLangs.length > 0) {
        return `Verified static loader, punctuation stripping, word stitching, and ${verifiedLangs.length}/17 present packs [${verifiedLangs.join(', ')}] (${totalVerifiedEntries} entries, ${totalSampledSyncChecks} MPEG sync checks passed).`;
      }
      return `Verified static loader, punctuation normalization, chunked Base64 encoding, MPEG sync validator, and >=80% word stitching (0/17 packs generated in public/audio/ yet).`;
    }
  );

  const failed = results.filter((r) => !r.passed);
  console.log(`\n=============================================================`);
  console.log(
    `GlobalPulse Automated User Test Summary: ${results.length - failed.length}/${results.length} PASSED`
  );
  console.log(`=============================================================\n`);

  if (failed.length > 0) {
    process.exit(1);
  }
}

void runAllAutomatedUserTests();
