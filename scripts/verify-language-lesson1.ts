import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DETAILED_CEFR_CURRICULUM,
  hasEnglishLeakageInTranslation,
  resolveElaboratedSubLevel,
  resolveLocalizedCurriculumPhrase,
  TOURIST_PASS_TIERS
} from '../src/data/cefrCurriculumData';
import { LANGUAGE_MODEL_SUPPORT_MAP } from '../src/data/languageModelSupportMap';
import { LANGUAGES } from '../src/data/unlEngine';
import {
  isSyntheticPlaceholderWav,
  synthesizeAndCacheLocalTts
} from '../src/services/serverLocalTtsEngine';

const SCRIPT_VALIDATORS: Record<string, { label: string; regex: RegExp }> = {
  EN: { label: 'English Latin', regex: /[A-Za-z]{2,}/ },
  ES: { label: 'Spanish Latin', regex: /[A-Za-záéíóúñüÁÉÍÓÚÑÜ¿¡]{2,}/ },
  FR: { label: 'French Latin', regex: /[A-Za-zàâçéèêëîïôûùüÿœæÀÂÇÉÈÊËÎÏÔÛÙÜŸŒÆ]{2,}/ },
  DE: { label: 'German Latin', regex: /[A-Za-zäöüßÄÖÜ]{2,}/ },
  IT: { label: 'Italian Latin', regex: /[A-Za-zàèéìîòóùúÀÈÉÌÎÒÓÙÚ]{2,}/ },
  PT: { label: 'Portuguese Latin', regex: /[A-Za-záàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]{2,}/ },
  JA: { label: 'Japanese Kana/Kanji', regex: /[\u3040-\u30FF\u4E00-\u9FFF]/ },
  KO: { label: 'Korean Hangul', regex: /[\uAC00-\uD7AF]/ },
  ZH: { label: 'Simplified Hanzi', regex: /[\u4E00-\u9FFF]/ },
  AR: { label: 'Arabic Script', regex: /[\u0600-\u06FF]/ },
  HI: { label: 'Devanagari Script', regex: /[\u0900-\u097F]/ },
  RU: { label: 'Russian Cyrillic', regex: /[\u0400-\u04FF]/ },
  UK: { label: 'Ukrainian Cyrillic', regex: /[\u0400-\u04FF]/ },
  NL: { label: 'Dutch Latin', regex: /[A-Za-zëïéèêàáóúü]{2,}/ },
  HE: { label: 'Hebrew Script', regex: /[\u0590-\u05FF]/ },
  ASL: { label: 'ASL Uppercase Gloss', regex: /\b[A-Z]{2,}\b/ },
  BRL: { label: 'Unicode Braille Patterns', regex: /[\u2800-\u28FF]/ }
};

function validateTextItem(
  langCode: string,
  text: string,
  phonetic: string,
  englishSource: string,
  label: string
): string[] {
  const issues: string[] = [];
  const validator = SCRIPT_VALIDATORS[langCode];
  if (!text || !text.trim()) {
    issues.push(`${label}: empty native text`);
    return issues;
  }
  if (!phonetic || !phonetic.trim()) {
    issues.push(`${label}: empty phonetic/tactile cue`);
  }
  if (hasEnglishLeakageInTranslation(text, langCode)) {
    issues.push(`${label}: English leakage detected in "${text}"`);
  }
  if (validator && !validator.regex.test(text)) {
    issues.push(`${label}: missing expected ${validator.label} characters in "${text}"`);
  }
  if (
    langCode !== 'EN' &&
    englishSource &&
    text.trim().toLowerCase() === englishSource.trim().toLowerCase()
  ) {
    issues.push(`${label}: untranslated exact match with English source "${englishSource}"`);
  }
  return issues;
}

async function main() {
  const argLang = (process.argv[2] || '').trim().toUpperCase();
  if (!argLang || !LANGUAGES[argLang] || !LANGUAGE_MODEL_SUPPORT_MAP[argLang]) {
    console.error(
      `Usage: npx tsx scripts/verify-language-lesson1.ts <LANG>\nValid codes: ${Object.keys(LANGUAGE_MODEL_SUPPORT_MAP).join(', ')}`
    );
    process.exit(1);
  }

  const support = LANGUAGE_MODEL_SUPPORT_MAP[argLang];
  const issues: string[] = [];

  // 1. Resolve Lesson 1 Entrypoint A: UL 1.1 (`ul1-1`)
  const ul1Band = DETAILED_CEFR_CURRICULUM[0];
  const ul1Sub = ul1Band.subDomains[0];
  const ul1View = resolveElaboratedSubLevel(ul1Sub, ul1Band, argLang);
  ul1View.fieldFrames.forEach((f, idx) => {
    issues.push(...validateTextItem(argLang, f.native, f.phonetic, f.en, `ul1-1.fieldFrames[${idx}]`));
  });
  ul1View.coreLexicon.forEach((lex, idx) => {
    issues.push(
      ...validateTextItem(argLang, lex.native, lex.phonetic, lex.wordEn, `ul1-1.coreLexicon[${idx}]`)
    );
  });
  ul1View.situationalDialogue.forEach((turn, idx) => {
    issues.push(
      ...validateTextItem(
        argLang,
        turn.native,
        turn.phonetic,
        turn.textEn,
        `ul1-1.situationalDialogue[${idx}]`
      )
    );
  });
  if (!ul1View.questQuestions || ul1View.questQuestions.length === 0) {
    issues.push('ul1-1: missing interactive questQuestions');
  }

  // 2. Resolve Lesson 1 Entrypoint B: Tourist Pass UL 1.1 (`ul-1-1`)
  const touristTier = TOURIST_PASS_TIERS[0];
  const touristFrames = touristTier.fieldFrames.map((frame, idx) => {
    const resolved = resolveLocalizedCurriculumPhrase(
      frame.en,
      argLang,
      frame.nativeByLang,
      'UL1',
      undefined
    );
    issues.push(
      ...validateTextItem(
        argLang,
        resolved.native,
        resolved.phonetic,
        frame.en,
        `ul-1-1.touristFrame[${idx}]`
      )
    );
    return {
      en: frame.en,
      native: resolved.native,
      phonetic: resolved.phonetic
    };
  });

  // 3. Resolve Lesson 1 Entrypoint C: CEFR A1.1 (`a1-1`)
  const a1Band = DETAILED_CEFR_CURRICULUM[2];
  const a1Sub = a1Band.subDomains[0];
  const a1View = resolveElaboratedSubLevel(a1Sub, a1Band, argLang);
  a1View.fieldFrames.forEach((f, idx) => {
    issues.push(...validateTextItem(argLang, f.native, f.phonetic, f.en, `a1-1.fieldFrames[${idx}]`));
  });
  a1View.coreLexicon.forEach((lex, idx) => {
    issues.push(
      ...validateTextItem(argLang, lex.native, lex.phonetic, lex.wordEn, `a1-1.coreLexicon[${idx}]`)
    );
  });
  a1View.situationalDialogue.forEach((turn, idx) => {
    issues.push(
      ...validateTextItem(
        argLang,
        turn.native,
        turn.phonetic,
        turn.textEn,
        `a1-1.situationalDialogue[${idx}]`
      )
    );
  });
  if (!a1View.questQuestions || a1View.questQuestions.length === 0) {
    issues.push('a1-1: missing interactive questQuestions');
  }

  const voicesCacheRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '..',
    '.cache',
    'voices'
  );

  // 4. Local Speech Synthesis Verification across all 3 Lesson 1 entrypoints
  const audioTargets = [
    { lessonId: 'ul1-1', unitId: 'verify_ul1_1_frame0', text: ul1View.fieldFrames[0].native },
    { lessonId: 'ul-1-1', unitId: 'verify_tourist_ul1_1_frame0', text: touristFrames[0].native },
    { lessonId: 'a1-1', unitId: 'verify_a1_1_frame0', text: a1View.fieldFrames[0].native }
  ];

  const audioResults = [];
  for (const target of audioTargets) {
    try {
      const res = await synthesizeAndCacheLocalTts({
        text: target.text,
        langCode: argLang,
        provider: 'kokoro-tts',
        lessonId: target.lessonId,
        unitId: target.unitId,
        cacheRootDir: voicesCacheRoot
      });
      const isSynthetic = isSyntheticPlaceholderWav({
        audioBase64: res.audioBase64,
        mimeType: res.mimeType,
        model: res.model
      });
      if (isSynthetic) {
        issues.push(`${target.lessonId}: synthesized WAV failed synthetic placeholder check`);
      }
      if (!res.wavMetrics.validRiffWave || res.wavMetrics.sampleRate !== 24000) {
        issues.push(
          `${target.lessonId}: expected 24kHz RIFF WAV, got valid=${res.wavMetrics.validRiffWave}, sr=${res.wavMetrics.sampleRate}`
        );
      }
      if (res.wavMetrics.durationMs < 300) {
        issues.push(`${target.lessonId}: audio too short (${res.wavMetrics.durationMs}ms)`);
      }
      if (res.wavMetrics.rmsAmplitude <= 0.001) {
        issues.push(`${target.lessonId}: silent audio RMS=${res.wavMetrics.rmsAmplitude}`);
      }
      audioResults.push({
        lessonId: target.lessonId,
        unitId: target.unitId,
        sourceText: target.text,
        spokenText: res.spokenText,
        spokenLangCode: res.spokenLangCode,
        provider: res.provider,
        model: res.model,
        voiceName: res.voiceName,
        cached: res.cached,
        flatFilePath: res.flatFilePath,
        wavMetrics: res.wavMetrics
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      issues.push(`${target.lessonId}: local synthesis failed (${msg})`);
      audioResults.push({
        lessonId: target.lessonId,
        unitId: target.unitId,
        error: msg
      });
    }
  }

  const report = {
    langCode: argLang,
    languageName: support.name,
    nativeName: support.nativeName,
    script: support.script,
    countryHub: support.countryHub,
    kokoro82mSupported: support.kokoro82m.supported,
    kokoro82mMode: support.kokoro82m.mode,
    macosPrimaryVoice: support.macosLocalVoice.primaryVoice,
    macosLocale: support.macosLocalVoice.macLocale,
    ollamaModels: support.localLlmSupport.ollamaModels,
    lesson1Samples: {
      ul1_1_frame0: ul1View.fieldFrames[0],
      ul_1_1_tourist_frames: touristFrames,
      a1_1_frame0: a1View.fieldFrames[0],
      ul1_1_lexicon_count: ul1View.coreLexicon.length,
      ul1_1_dialogue_count: ul1View.situationalDialogue.length,
      a1_1_lexicon_count: a1View.coreLexicon.length,
      a1_1_dialogue_count: a1View.situationalDialogue.length
    },
    audioVerification: audioResults,
    issues,
    passed: issues.length === 0,
    verifiedAt: new Date().toISOString()
  };

  const outDir = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '..',
    '.cache',
    'lang_reports'
  );
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${argLang}.json`);
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');

  console.log(
    `[${argLang}] Lesson 1 + Local TTS Verification: ${report.passed ? 'PASSED' : 'FAILED'} (${audioResults.length} WAVs, ${issues.length} issues)`
  );
  console.log(`  Report written: ${outPath}`);
  console.log(`  ul1-1 Frame 0:  ${ul1View.fieldFrames[0].native}`);
  console.log(`  ul-1-1 Frame 0: ${touristFrames[0].native}`);
  console.log(`  a1-1 Frame 0:   ${a1View.fieldFrames[0].native}`);
  if (issues.length > 0) {
    console.error('  Issues:', issues);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
