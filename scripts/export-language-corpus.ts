/**
 * Export Language TTS Corpus (`scripts/export-language-corpus.ts`)
 *
 * Extracts 100% of spoken phrases, dialogues, tourist frames, voter/volunteer scripts,
 * cultural songs, country travel/idioms/roleplay cues, dictionary entries & examples,
 * alphabet letters + example words/combos, ASL/BRL accessibility items, and unique
 * clickable word chunks for any (or all) of the 17 UNL languages.
 *
 * Usage:
 *   npx tsx scripts/export-language-corpus.ts --lang=ES [--out=/path.json]
 *   npx tsx scripts/export-language-corpus.ts --all [--out-dir=/path]
 *   bun scripts/export-language-corpus.ts --lang=ES
 */

import fs from 'node:fs';
import path from 'node:path';
import { getLanguageAlphabet } from '../src/data/alphabetAndLexiconData';
import { ASL_ALPHABET_LIST, ASL_FINGERSPELL_QUIZZES } from '../src/data/aslAlphabetLibrary';
import { hasEnglishLeakageInTranslation } from '../src/data/cefrCurriculumData';
import { chunkPhraseIntoPhoneticWords } from '../src/data/dictionaryData';
import {
  LANGUAGE_MODEL_SUPPORT_MAP,
  sanitizeTextForSpokenTts
} from '../src/data/languageModelSupportMap';
import {
  collectAllPhrasesForLanguage,
  collectAllWordsAndAlphabetForLanguage
} from '../src/services/kokoroPreCacheService';
import { normalizeCanonicalTtsText } from '../src/services/voiceAndAgentProviderService';

export const SUPPORTED_LANGUAGES = [
  'EN',
  'ES',
  'FR',
  'DE',
  'IT',
  'PT',
  'JA',
  'KO',
  'ZH',
  'AR',
  'HI',
  'RU',
  'UK',
  'NL',
  'HE',
  'ASL',
  'BRL'
] as const;

export type SupportedLanguageCode = (typeof SUPPORTED_LANGUAGES)[number];

export interface ExportedCorpusItem {
  key: string;
  rawText: string;
  spokenText: string;
  spokenLangCode: string;
  tier: 'core' | 'chunks';
  category: string;
  lessonId: string;
  unitId: string;
  fallbackTtsText: string | null;
}

export interface CorpusAuditReport {
  englishLeakageCount: number;
  englishLeakageSamples: Array<{ key: string; rawText: string; lessonId: string; category: string }>;
  emptyStringsSkipped: number;
  controlCharIssues: number;
  controlCharSamples: Array<{ key: string; rawText: string; lessonId: string }>;
  punctuationOnlyChunksSkipped: number;
  nonStandaloneSymbolsCount: number;
  aslBrlKoreanFallbackFiltered: number;
  passed: boolean;
}

export interface ExportedLanguageCorpus {
  version: 1;
  lang: SupportedLanguageCode;
  languageName: string;
  nativeName: string;
  spokenLangCode: string;
  exportedAt: string;
  counts: {
    core: number;
    chunks: number;
    total: number;
  };
  audit: CorpusAuditReport;
  core: ExportedCorpusItem[];
  chunks: ExportedCorpusItem[];
}

const ACCESSIBILITY_SPOKEN_PRESETS: Array<{ text: string; unitId: string }> = [
  { text: 'space', unitId: 'asl_space_cue' },
  { text: 'HELLO', unitId: 'asl_preset_hello' },
  { text: 'THANK YOU', unitId: 'asl_preset_thank_you' },
  { text: 'I LOVE YOU', unitId: 'asl_preset_i_love_you' },
  { text: 'UNITED NATIONS', unitId: 'asl_preset_united_nations' },
  { text: 'United Nations', unitId: 'brl_default_input' }
];

const CONTROL_CHAR_REGEX = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F\uFFFD]/;
const SPEAKABLE_CHAR_REGEX = /[\p{L}\p{N}]/u;

/**
 * Extracts a clean native-script letter name usable as a neural TTS fallback
 * when a bare combining mark, tone diacritic, or modifier symbol cannot be
 * pronounced standalone by TTS (e.g., Arabic Shadda "ّ" -> "شدّة").
 */
function deriveAlphabetFallbackTts(
  letter: string,
  letterName: string,
  exampleWordNative: string,
  lang: string
): string | null {
  const cleanName = (letterName || '').trim();
  if (!cleanName) return exampleWordNative?.trim() || null;

  // Prefer the native portion before parenthetical English glosses like "쌍기역 (Ssang-giyeok)"
  const beforeParen = cleanName.split('(')[0].replace(/[·/•]+.*$/, '').trim();

  // For Hebrew letter names like "Het (חֵית)", native Hebrew is inside the parentheses
  if (lang === 'HE') {
    const insideParen = cleanName.match(/\(([^)]+)\)/)?.[1]?.trim();
    if (insideParen && /[\u0590-\u05FF]/.test(insideParen)) {
      return insideParen;
    }
  }

  if (beforeParen && SPEAKABLE_CHAR_REGEX.test(beforeParen) && beforeParen !== letter) {
    return beforeParen;
  }

  // Fallback to example word's first native token if letterName didn't yield a speakable form
  const cleanExample = (exampleWordNative || '')
    .split('/')[0]
    .replace(/\([^)]*\)/g, '')
    .trim();
  if (cleanExample && SPEAKABLE_CHAR_REGEX.test(cleanExample) && cleanExample !== letter) {
    return cleanExample;
  }

  return null;
}

export function isSupportedLanguage(code: string): code is SupportedLanguageCode {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(code.toUpperCase());
}

export function exportCorpusForLanguage(langInput: string): ExportedLanguageCorpus {
  const upperLang = (langInput || '').trim().toUpperCase();
  if (!isSupportedLanguage(upperLang)) {
    throw new Error(
      `Unsupported language "${langInput}". Valid languages: ${SUPPORTED_LANGUAGES.join(', ')}`
    );
  }

  const supportMeta = LANGUAGE_MODEL_SUPPORT_MAP[upperLang];
  const coreMap = new Map<string, ExportedCorpusItem>();
  const chunkMap = new Map<string, ExportedCorpusItem>();

  let emptyStringsSkipped = 0;
  let punctuationOnlyChunksSkipped = 0;
  let aslBrlKoreanFallbackFiltered = 0;
  let nonStandaloneSymbolsCount = 0;

  const englishLeakageSamples: CorpusAuditReport['englishLeakageSamples'] = [];
  let englishLeakageCount = 0;
  const controlCharSamples: CorpusAuditReport['controlCharSamples'] = [];
  let controlCharIssues = 0;

  const isNonEnglishSpoken =
    upperLang !== 'EN' && upperLang !== 'ASL' && upperLang !== 'BRL';

  const auditRawText = (
    rawText: string,
    key: string,
    lessonId: string,
    category: string
  ) => {
    if (CONTROL_CHAR_REGEX.test(rawText)) {
      controlCharIssues += 1;
      if (controlCharSamples.length < 25) {
        controlCharSamples.push({ key, rawText, lessonId });
      }
    }
    if (isNonEnglishSpoken && hasEnglishLeakageInTranslation(rawText, upperLang)) {
      englishLeakageCount += 1;
      if (englishLeakageSamples.length < 25) {
        englishLeakageSamples.push({ key, rawText, lessonId, category });
      }
    }
  };

  const addCoreItem = (params: {
    rawText: string;
    category: string;
    lessonId: string;
    unitId: string;
    fallbackTtsText?: string | null;
    skipLeakageAudit?: boolean;
  }) => {
    const rawTrimmed = (params.rawText || '').trim();
    if (!rawTrimmed) {
      emptyStringsSkipped += 1;
      return;
    }

    const sanitized = sanitizeTextForSpokenTts(rawTrimmed, upperLang);
    const spokenText = (sanitized.spokenText || '').trim();
    if (!spokenText) {
      emptyStringsSkipped += 1;
      return;
    }

    const key = normalizeCanonicalTtsText(spokenText);
    if (!key) {
      emptyStringsSkipped += 1;
      return;
    }

    const existing = coreMap.get(key);
    if (existing) {
      if (!existing.fallbackTtsText && params.fallbackTtsText) {
        existing.fallbackTtsText = params.fallbackTtsText;
      }
      return;
    }

    if (!params.skipLeakageAudit) {
      auditRawText(rawTrimmed, key, params.lessonId, params.category);
    }

    if (!SPEAKABLE_CHAR_REGEX.test(spokenText)) {
      nonStandaloneSymbolsCount += 1;
    }

    coreMap.set(key, {
      key,
      rawText: rawTrimmed,
      spokenText,
      spokenLangCode: sanitized.spokenLangCode,
      tier: 'core',
      category: params.category,
      lessonId: params.lessonId,
      unitId: params.unitId,
      fallbackTtsText: params.fallbackTtsText ?? null
    });
  };

  // 1. Collect 100% of phrases (CEFR 80 sub-levels, dialogues, Tourist Pass 20 tiers,
  //    Voter/Volunteer scripts, Cultural Songs, Country travel/scorePath/idioms/roleplay/dict examples)
  const phrases = collectAllPhrasesForLanguage(upperLang);
  for (const item of phrases) {
    addCoreItem({
      rawText: item.text,
      category: item.category,
      lessonId: item.lessonId,
      unitId: item.unitId
    });
  }

  // 2. Collect 100% of dictionary lexicon, CEFR core vocabulary, and alphabet items
  const wordsAndAlpha = collectAllWordsAndAlphabetForLanguage(upperLang);
  for (const item of wordsAndAlpha) {
    // collectAllWordsAndAlphabetForLanguage falls back to GLOBAL_PULSE_COUNTRIES[0] (KO)
    // when no country hub exists for ASL/BRL — filter out those stray Korean dictionary items.
    if (
      (upperLang === 'ASL' || upperLang === 'BRL') &&
      (item.lessonId === 'dictionary' ||
        item.lessonId === 'hub_dictionary' ||
        item.lessonId === 'flashcards')
    ) {
      aslBrlKoreanFallbackFiltered += 1;
      continue;
    }
    addCoreItem({
      rawText: item.text,
      category: item.category,
      lessonId: item.lessonId,
      unitId: item.unitId
    });
  }

  // 3. Alphabet letters + fallback TTS names + "Letter. ExampleWord" readback combos
  //    (spoken by AlphabetPronunciationSubView.tsx & DictionaryView.tsx on letter click)
  const alphabet = getLanguageAlphabet(upperLang, 'target');
  alphabet.forEach((alpha, idx) => {
    const fallbackName = deriveAlphabetFallbackTts(
      alpha.letter,
      alpha.letterName,
      alpha.exampleWordNative,
      upperLang
    );

    addCoreItem({
      rawText: alpha.letter,
      category: 'alphabet_char',
      lessonId: 'alphabet',
      unitId: `alpha_letter_${idx + 1}`,
      fallbackTtsText: fallbackName
    });

    if (alpha.exampleWordNative) {
      addCoreItem({
        rawText: alpha.exampleWordNative,
        category: 'lexicon_word',
        lessonId: 'alphabet',
        unitId: `alpha_example_${idx + 1}`
      });
      addCoreItem({
        rawText: `${alpha.letter}. ${alpha.exampleWordNative}`,
        category: 'alphabet_combo',
        lessonId: 'alphabet',
        unitId: `alpha_combo_${idx + 1}`,
        fallbackTtsText: fallbackName
          ? `${fallbackName}. ${alpha.exampleWordNative}`
          : null
      });
    }
  });

  // 4. ASL / BRL / Accessibility Suite spoken letters, presets & fingerspell quiz words
  //    (from src/data/aslAlphabetLibrary.ts, AccessibilityView.tsx, AslTranscriberSuite.tsx)
  if (upperLang === 'ASL' || upperLang === 'BRL' || upperLang === 'EN') {
    for (const sign of ASL_ALPHABET_LIST) {
      addCoreItem({
        rawText: sign.char,
        category: 'alphabet_char',
        lessonId: 'accessibility_asl',
        unitId: `asl_letter_${sign.char.toLowerCase()}`,
        skipLeakageAudit: true
      });
    }

    for (const preset of ACCESSIBILITY_SPOKEN_PRESETS) {
      addCoreItem({
        rawText: preset.text,
        category: 'accessibility_preset',
        lessonId: 'accessibility_suite',
        unitId: preset.unitId,
        skipLeakageAudit: true
      });
    }

    for (const quiz of ASL_FINGERSPELL_QUIZZES) {
      addCoreItem({
        rawText: quiz.word,
        category: 'accessibility_quiz',
        lessonId: 'accessibility_asl_quiz',
        unitId: `${quiz.id}_target`,
        skipLeakageAudit: true
      });
      quiz.options.forEach((opt, oIdx) => {
        addCoreItem({
          rawText: opt,
          category: 'accessibility_quiz',
          lessonId: 'accessibility_asl_quiz',
          unitId: `${quiz.id}_opt_${oIdx + 1}`,
          skipLeakageAudit: true
        });
      });
    }
  }

  // 5. Settings modal verification phrase in ES (`ModelSettingsModal.tsx`)
  if (upperLang === 'ES') {
    addCoreItem({
      rawText: 'Hola, voz natural verificada',
      category: 'ui_voice_test',
      lessonId: 'settings_modal',
      unitId: 'voice_verify_es'
    });
  }

  // 6. Extract all unique clickable word tokens via chunkPhraseIntoPhoneticWords across phrases
  //    (deduplicated by normalized key; core wins if present in both!)
  const addChunkCandidate = (
    cleanWord: string,
    parentLessonId: string,
    chunkIdx: number
  ) => {
    const rawWord = (cleanWord || '').trim();
    if (!rawWord) return;

    const sanitized = sanitizeTextForSpokenTts(rawWord, upperLang);
    const spokenText = (sanitized.spokenText || '').trim();
    if (!spokenText) return;

    // Skip standalone punctuation / separator tokens (e.g. "/", ";", "—", "«", "»")
    if (!SPEAKABLE_CHAR_REGEX.test(spokenText)) {
      punctuationOnlyChunksSkipped += 1;
      return;
    }

    const key = normalizeCanonicalTtsText(spokenText);
    if (!key) return;

    // Core wins if already in core; skip duplicates within chunks
    if (coreMap.has(key) || chunkMap.has(key)) return;

    if (CONTROL_CHAR_REGEX.test(rawWord)) {
      controlCharIssues += 1;
      if (controlCharSamples.length < 25) {
        controlCharSamples.push({ key, rawText: rawWord, lessonId: parentLessonId });
      }
    }

    chunkMap.set(key, {
      key,
      rawText: rawWord,
      spokenText,
      spokenLangCode: sanitized.spokenLangCode,
      tier: 'chunks',
      category: 'word_chunk',
      lessonId: parentLessonId,
      unitId: `chunk_${chunkIdx + 1}`,
      fallbackTtsText: null
    });
  };

  for (const phrase of phrases) {
    const rawChunks = chunkPhraseIntoPhoneticWords(phrase.text, upperLang);
    rawChunks.forEach((c, idx) => addChunkCandidate(c.cleanWord, phrase.lessonId, idx));

    // Also chunk the sanitized spoken text (essential for BRL Unicode Braille & ASL glosses
    // so individual English words are available for word-sequence stitching!)
    const sanitizedPhrase = sanitizeTextForSpokenTts(phrase.text, upperLang).spokenText;
    if (sanitizedPhrase && sanitizedPhrase !== phrase.text) {
      const spokenChunks = chunkPhraseIntoPhoneticWords(
        sanitizedPhrase,
        upperLang === 'ASL' || upperLang === 'BRL' ? 'EN' : upperLang
      );
      spokenChunks.forEach((c, idx) =>
        addChunkCandidate(c.cleanWord, phrase.lessonId, idx)
      );
    }
  }

  // Also chunk accessibility presets for ASL/BRL/EN so custom stitched sentences hit every word
  if (upperLang === 'ASL' || upperLang === 'BRL' || upperLang === 'EN') {
    for (const preset of ACCESSIBILITY_SPOKEN_PRESETS) {
      const chunks = chunkPhraseIntoPhoneticWords(preset.text, 'EN');
      chunks.forEach((c, idx) => addChunkCandidate(c.cleanWord, 'accessibility_suite', idx));
    }
  }

  const core = Array.from(coreMap.values());
  const chunks = Array.from(chunkMap.values());

  const audit: CorpusAuditReport = {
    englishLeakageCount,
    englishLeakageSamples,
    emptyStringsSkipped,
    controlCharIssues,
    controlCharSamples,
    punctuationOnlyChunksSkipped,
    nonStandaloneSymbolsCount,
    aslBrlKoreanFallbackFiltered,
    passed: englishLeakageCount === 0 && controlCharIssues === 0
  };

  return {
    version: 1,
    lang: upperLang,
    languageName: supportMeta?.name || upperLang,
    nativeName: supportMeta?.nativeName || upperLang,
    spokenLangCode: upperLang === 'ASL' || upperLang === 'BRL' ? 'EN' : upperLang,
    exportedAt: new Date().toISOString(),
    counts: {
      core: core.length,
      chunks: chunks.length,
      total: core.length + chunks.length
    },
    audit,
    core,
    chunks
  };
}

interface ParsedCliArgs {
  lang?: string;
  all: boolean;
  out?: string;
  outDir?: string;
  stdout: boolean;
}

function parseCliArgs(argv: string[]): ParsedCliArgs {
  const args: ParsedCliArgs = { all: false, stdout: false };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--all') {
      args.all = true;
    } else if (token === '--stdout') {
      args.stdout = true;
    } else if (token.startsWith('--lang=')) {
      args.lang = token.slice('--lang='.length).trim();
    } else if (token === '--lang' && argv[i + 1]) {
      args.lang = argv[++i].trim();
    } else if (token.startsWith('--out=')) {
      args.out = token.slice('--out='.length).trim();
    } else if (token === '--out' && argv[i + 1]) {
      args.out = argv[++i].trim();
    } else if (token.startsWith('--out-dir=')) {
      args.outDir = token.slice('--out-dir='.length).trim();
    } else if (token === '--out-dir' && argv[i + 1]) {
      args.outDir = argv[++i].trim();
    }
  }
  return args;
}

function main(): void {
  const parsed = parseCliArgs(process.argv.slice(2));
  if (!parsed.all && !parsed.lang) {
    console.error(
      'Usage:\n' +
        '  npx tsx scripts/export-language-corpus.ts --lang=ES [--out=/path.json] [--stdout]\n' +
        '  npx tsx scripts/export-language-corpus.ts --all [--out-dir=/path]\n' +
        `Valid languages: ${SUPPORTED_LANGUAGES.join(', ')}`
    );
    process.exit(1);
  }

  const targetLangs: string[] = parsed.all
    ? [...SUPPORTED_LANGUAGES]
    : [parsed.lang!.toUpperCase()];

  const defaultCacheRoot = path.resolve(process.cwd(), '.cache', 'tts-pack-build');

  let grandCore = 0;
  let grandChunks = 0;
  let anyAuditFailure = false;

  for (const lang of targetLangs) {
    const corpus = exportCorpusForLanguage(lang);
    grandCore += corpus.counts.core;
    grandChunks += corpus.counts.chunks;
    if (!corpus.audit.passed) {
      anyAuditFailure = true;
    }

    if (parsed.stdout && targetLangs.length === 1) {
      process.stdout.write(JSON.stringify(corpus, null, 2) + '\n');
      return;
    }

    const outPath =
      parsed.out && targetLangs.length === 1
        ? path.resolve(parsed.out)
        : parsed.outDir
        ? path.resolve(parsed.outDir, `${corpus.lang}-corpus.json`)
        : path.join(defaultCacheRoot, corpus.lang, 'corpus.json');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(corpus, null, 2), 'utf8');

    console.log(
      `[${corpus.lang.padEnd(3)}] core=${String(corpus.counts.core).padStart(4)} ` +
        `chunks=${String(corpus.counts.chunks).padStart(4)} ` +
        `total=${String(corpus.counts.total).padStart(4)} ` +
        `audit=${corpus.audit.passed ? 'PASS' : 'WARN'} ` +
        `(leaks=${corpus.audit.englishLeakageCount}, ctrl=${corpus.audit.controlCharIssues}, ` +
        `punctSkipped=${corpus.audit.punctuationOnlyChunksSkipped}) -> ${outPath}`
    );
  }

  if (targetLangs.length > 1) {
    console.log(
      `[ALL ${targetLangs.length} LANGS] core=${grandCore} chunks=${grandChunks} total=${
        grandCore + grandChunks
      } audit=${anyAuditFailure ? 'WARN' : 'PASS'}`
    );
  }
}

const isMainModule =
  typeof process !== 'undefined' &&
  Boolean(process.argv[1]) &&
  path.basename(process.argv[1]).startsWith('export-language-corpus');

if (isMainModule) {
  main();
}
