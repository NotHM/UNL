import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlphabetLetterCategory,
  AlphabetLetterEntry,
  doesWordMatchAlphabetLetter
} from '../data/alphabetAndLexiconData';
import {
  ARABIC_CONTEXTUAL_FORMS_MAP,
  CHINESE_HANZI_RADICALS_20,
  CHINESE_TONE_SANDHI_RULES,
  composeHangulSyllableBlock,
  JAPANESE_ESSENTIAL_KANJI_25,
  KOREAN_BATCHIM_SEVEN_RULES,
  KOREAN_CHOSEONG_LIST,
  KOREAN_JONGSEONG_BATCHIM_LIST,
  KOREAN_JUNGSEONG_LIST
} from '../data/eastAsianAndCompleteScriptsData';
import { RichDictionaryEntry } from '../data/dictionaryData';
import { GlobalPulseCountry } from '../data/globalPulseData';
import {
  getLanguageAlphabetCulturalProfile,
  getLetterCulturalRelevanceNote,
  LanguageAlphabetCulturalProfile
} from '../data/languageCulturalAlphabetProfiles';
import {
  computeThreeAttemptFinalGrade,
  evaluateSinglePronunciationAttempt,
  SingleAttemptEvaluation
} from '../services/pronunciationEvaluatorService';
import {
  PlaybackSpeedOption,
  voiceAndAgentProviderService
} from '../services/voiceAndAgentProviderService';
import { profileStorageService } from '../services/profileStorageService';
import { InteractiveSpeakingAndTranslationStudio } from './InteractiveSpeakingAndTranslationStudio';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

export interface CulturalAlphabetQuizQuestion {
  id: string;
  questionNumber: number;
  categoryLabel: string;
  prompt: string;
  targetAudioText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * Generates a 10-question culturally and linguistically content-aware Alphabet & Pronunciation Quiz
 * tailored to the active country's script, phonetics, minimal pairs, and cultural vocabulary.
 */
export function generateCulturalAlphabetQuiz(
  country: GlobalPulseCountry,
  alphabet: AlphabetLetterEntry[],
  profile: LanguageAlphabetCulturalProfile
): CulturalAlphabetQuizQuestion[] {
  const pool = alphabet.length > 0 ? alphabet : [];
  if (pool.length === 0) return [];

  const questions: CulturalAlphabetQuizQuestion[] = [];

  for (let i = 0; i < 10; i++) {
    const target = pool[i % pool.length];
    const d1 = pool[(i + 3) % pool.length];
    const d2 = pool[(i + 7) % pool.length];
    const d3 = pool[(i + 11) % pool.length];

    const questionType = i % 4;

    if (questionType === 0) {
      // Type 1: Letter-to-Phonetic Sound & IPA
      const rawOptions = [
        `${target.phoneticName} (${target.ipa}) — as in "${target.exampleWordNative}" (${target.exampleWordEn})`,
        `${d1.phoneticName} (${d1.ipa}) — as in "${d1.exampleWordNative}" (${d1.exampleWordEn})`,
        `${d2.phoneticName} (${d2.ipa}) — as in "${d2.exampleWordNative}" (${d2.exampleWordEn})`,
        `${d3.phoneticName} (${d3.ipa}) — as in "${d3.exampleWordNative}" (${d3.exampleWordEn})`
      ];
      const uniqueOptions = Array.from(new Set(rawOptions));
      while (uniqueOptions.length < 4) {
        uniqueOptions.push(`Alternative sound variant #${uniqueOptions.length + 1}`);
      }
      const correctOption = uniqueOptions[0];
      const rotated = uniqueOptions
        .slice(0, 4)
        .map((_, idx, arr) => arr[(idx + i) % arr.length]);
      const correctIndex = rotated.indexOf(correctOption);

      questions.push({
        id: `alpha-q-${country.langCode}-${i + 1}`,
        questionNumber: i + 1,
        categoryLabel: 'Letter-to-Sound Phonetics',
        prompt: `In ${country.langName} (${country.name}), which sound and culturally relevant example word correspond to the letter "${target.uppercase}" (${target.letterName})?`,
        targetAudioText: `${target.letter}. ${target.exampleWordNative}`,
        options: rotated,
        correctIndex: correctIndex >= 0 ? correctIndex : 0,
        explanation: `"${target.uppercase}" (${target.letterName}) is pronounced ${target.phoneticName} (${target.ipa}): ${target.pronunciationRule}`
      });
    } else if (questionType === 1) {
      // Type 2: Cultural Example Word to Script Letter
      const rawOptions = [
        `${target.uppercase} (${target.letterName} · ${target.ipa})`,
        `${d1.uppercase} (${d1.letterName} · ${d1.ipa})`,
        `${d2.uppercase} (${d2.letterName} · ${d2.ipa})`,
        `${d3.uppercase} (${d3.letterName} · ${d3.ipa})`
      ];
      const uniqueOptions = Array.from(new Set(rawOptions));
      while (uniqueOptions.length < 4) {
        uniqueOptions.push(`Script glyph #${uniqueOptions.length + 1}`);
      }
      const correctOption = uniqueOptions[0];
      const rotated = uniqueOptions
        .slice(0, 4)
        .map((_, idx, arr) => arr[(idx + i) % arr.length]);
      const correctIndex = rotated.indexOf(correctOption);

      questions.push({
        id: `alpha-q-${country.langCode}-${i + 1}`,
        questionNumber: i + 1,
        categoryLabel: 'Cultural Lexicon & Script Recognition',
        prompt: `The ${country.langName} word "${target.exampleWordNative}" (phonetic: /${target.exampleWordPhonetic}/, meaning "${target.exampleWordEn}") showcases which native script letter?`,
        targetAudioText: target.exampleWordNative,
        options: rotated,
        correctIndex: correctIndex >= 0 ? correctIndex : 0,
        explanation: `"${target.exampleWordNative}" ("${target.exampleWordEn}") showcases "${target.uppercase}" (${target.letterName}, ${target.ipa}).`
      });
    } else if (questionType === 2) {
      // Type 3: Articulatory Phonetics Rule
      const rawOptions = [
        target.pronunciationRule,
        d1.pronunciationRule,
        d2.pronunciationRule,
        d3.pronunciationRule
      ];
      const uniqueOptions = Array.from(new Set(rawOptions));
      while (uniqueOptions.length < 4) {
        uniqueOptions.push(`Articulatory rule variant #${uniqueOptions.length + 1}`);
      }
      const correctOption = uniqueOptions[0];
      const rotated = uniqueOptions
        .slice(0, 4)
        .map((_, idx, arr) => arr[(idx + i) % arr.length]);
      const correctIndex = rotated.indexOf(correctOption);

      questions.push({
        id: `alpha-q-${country.langCode}-${i + 1}`,
        questionNumber: i + 1,
        categoryLabel: 'Vocal Tract & Articulation Guide',
        prompt: `How should you position your mouth, tongue, or vocal cords when pronouncing "${target.uppercase}" (${target.letterName}) in ${country.langName}?`,
        targetAudioText: `${target.letter}. ${target.exampleWordNative}`,
        options: rotated,
        correctIndex: correctIndex >= 0 ? correctIndex : 0,
        explanation: getLetterCulturalRelevanceNote(country.langCode, target, country.name)
      });
    } else {
      // Type 4: Cultural & Phonological Contrast / Minimal Pair
      const contrast =
        profile.signatureSoundContrasts[
          Math.floor(i / 4) % profile.signatureSoundContrasts.length
        ];
      if (contrast) {
        const rawOptions = [
          contrast.articulationSecret,
          `Both sounds are completely silent in ${country.langName} and never pronounced.`,
          `They are only used in ancient inscriptions and never appear in modern ${country.name}.`,
          `They are pronounced identically to English retroflex "r" in all positions.`
        ];
        const correctOption = rawOptions[0];
        const rotated = rawOptions.map((_, idx, arr) => arr[(idx + i) % arr.length]);
        const correctIndex = rotated.indexOf(correctOption);

        questions.push({
          id: `alpha-q-${country.langCode}-${i + 1}`,
          questionNumber: i + 1,
          categoryLabel: `Cultural Phonetics · ${contrast.category}`,
          prompt: `In ${country.langName} (${country.name}), what is the key phonetic distinction in "${contrast.label}" (${contrast.leftWord} vs. ${contrast.rightWord})?`,
          targetAudioText: `${contrast.leftWord}. ${contrast.rightWord}`,
          options: rotated,
          correctIndex: correctIndex >= 0 ? correctIndex : 0,
          explanation: `${contrast.articulationSecret} (${contrast.leftGlyph}: ${contrast.leftMeaning} · ${contrast.rightGlyph}: ${contrast.rightMeaning})`
        });
      } else {
        const rawOptions = [
          `${target.exampleWordNative} ("${target.exampleWordEn}")`,
          `${d1.exampleWordNative} ("${d1.exampleWordEn}")`,
          `${d2.exampleWordNative} ("${d2.exampleWordEn}")`,
          `${d3.exampleWordNative} ("${d3.exampleWordEn}")`
        ];
        questions.push({
          id: `alpha-q-${country.langCode}-${i + 1}`,
          questionNumber: i + 1,
          categoryLabel: 'Cultural Word & Sound Match',
          prompt: `Which ${country.langName} word demonstrates the sound ${target.ipa} of letter "${target.uppercase}"?`,
          targetAudioText: target.exampleWordNative,
          options: rawOptions,
          correctIndex: 0,
          explanation: `"${target.exampleWordNative}" means "${target.exampleWordEn}" and demonstrates "${target.uppercase}" (${target.ipa}).`
        });
      }
    }
  }

  return questions;
}

interface AlphabetPronunciationSubViewProps {
  country: GlobalPulseCountry;
  alphabetScriptMode: 'target' | 'source';
  onChangeScriptMode: (mode: 'target' | 'source') => void;
  alphabetCategoryFilter: 'ALL' | AlphabetLetterCategory;
  onChangeCategoryFilter: (cat: 'ALL' | AlphabetLetterCategory) => void;
  fullLanguageAlphabet: AlphabetLetterEntry[];
  filteredAlphabet: AlphabetLetterEntry[];
  allDictionaryEntries: RichDictionaryEntry[];
  selectedLetterObj: AlphabetLetterEntry | null;
  onSelectLetterObj: (letterObj: AlphabetLetterEntry) => void;
  onFilterLexiconByLetter: (letter: string) => void;
  onInspectWordInStudio: (entry: RichDictionaryEntry) => void;
  onEarnPoints: (points: number, reason: string) => void;
  onShowToast: (msg: string) => void;
}

export const AlphabetPronunciationSubView: React.FC<AlphabetPronunciationSubViewProps> = ({
  country,
  alphabetScriptMode,
  onChangeScriptMode,
  alphabetCategoryFilter,
  onChangeCategoryFilter,
  fullLanguageAlphabet,
  filteredAlphabet,
  allDictionaryEntries,
  selectedLetterObj,
  onSelectLetterObj,
  onFilterLexiconByLetter,
  onInspectWordInStudio,
  onEarnPoints,
  onShowToast
}) => {
  const activeLetter = useMemo<AlphabetLetterEntry>(() => {
    if (
      selectedLetterObj &&
      fullLanguageAlphabet.some((l) => l.letter === selectedLetterObj.letter)
    ) {
      return selectedLetterObj;
    }
    return filteredAlphabet[0] || fullLanguageAlphabet[0];
  }, [selectedLetterObj, filteredAlphabet, fullLanguageAlphabet]);

  const activeLangCodeForTts =
    alphabetScriptMode === 'source' ? 'EN' : country.langCode;

  const culturalProfile = useMemo(
    () =>
      getLanguageAlphabetCulturalProfile(
        alphabetScriptMode === 'source' ? 'EN' : country.langCode,
        alphabetScriptMode === 'source' ? 'English (Source A–Z)' : country.name
      ),
    [country.langCode, country.name, alphabetScriptMode]
  );

  const culturalLetterNote = useMemo(
    () =>
      activeLetter
        ? getLetterCulturalRelevanceNote(
            alphabetScriptMode === 'source' ? 'EN' : country.langCode,
            activeLetter,
            alphabetScriptMode === 'source' ? 'English' : country.name
          )
        : '',
    [activeLetter, alphabetScriptMode, country.langCode, country.name]
  );

  // Playback rate & auto-play state
  const [playbackSpeed, setPlaybackSpeed] = useState<PlaybackSpeedOption>(0.75);
  const [isAutoPlayingAlphabet, setIsAutoPlayingAlphabet] = useState(false);
  const autoPlayTimerRef = useRef<number | null>(null);

  // Right-deck mode: 'trainer' (3x Pronunciation Grader) | 'quiz' (10-Question Cultural Alphabet Quiz) | 'contrasts' (Minimal Pairs)
  const [rightDeckTab, setRightDeckTab] = useState<'trainer' | 'quiz' | 'contrasts'>('trainer');

  // Japanese 3-Script Sub-Tab ('hiragana' | 'katakana' | 'kanji')
  const [jaScriptTab, setJaScriptTab] = useState<'hiragana' | 'katakana' | 'kanji'>('hiragana');
  const [selectedKanjiChar, setSelectedKanjiChar] = useState<string>(
    JAPANESE_ESSENTIAL_KANJI_25[0]?.kanji || '日'
  );

  // Korean Hangul Orthographic Block Composer State (Choseong + Jungseong + Batchim)
  const [koChoseong, setKoChoseong] = useState<string>('ㅎ');
  const [koJungseong, setKoJungseong] = useState<string>('ㅏ');
  const [koJongseong, setKoJongseong] = useState<string>('ㄴ');
  const composedHangulBlock = useMemo(
    () => composeHangulSyllableBlock(koChoseong, koJungseong, koJongseong),
    [koChoseong, koJungseong, koJongseong]
  );

  // Chinese Writing System Sub-Tab ('pinyin' | 'sandhi' | 'radicals') & Interactive 5-Tone Pitch Synthesizer
  const [zhSystemTab, setZhSystemTab] = useState<'pinyin' | 'sandhi' | 'radicals'>('pinyin');
  const [selectedZhTone, setSelectedZhTone] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Arabic Interactive Harakat Vowel Diacritic & 4-Position Cursive Selector
  const [selectedArHarakat, setSelectedArHarakat] = useState<'fatha' | 'kasra' | 'damma' | 'sukun' | 'shadda'>('fatha');
  const [selectedArPosition, setSelectedArPosition] = useState<'Isolated' | 'Initial' | 'Medial' | 'Final'>('Isolated');

  // Top Writing System Hub Script Tab & Tips / Character Drill states
  const [hubScriptTab, setHubScriptTab] = useState<string>('primary');
  const [showTipsDrawer, setShowTipsDrawer] = useState<boolean>(false);
  const [showCharacterDrillStudio, setShowCharacterDrillStudio] = useState<boolean>(false);
  const [charMasteryVersion, setCharMasteryVersion] = useState<number>(0);

  useEffect(() => {
    return profileStorageService.subscribe(() => {
      setCharMasteryVersion((v) => v + 1);
    });
  }, []);

  useEffect(() => {
    setHubScriptTab('primary');
    setShowCharacterDrillStudio(false);
  }, [country.id]);

  // Mastered letters set per language
  const [masteredLetters, setMasteredLetters] = useState<Record<string, boolean>>({});

  // 3x Pronunciation Grader state for active letter
  const [attemptsByLetter, setAttemptsByLetter] = useState<
    Record<string, SingleAttemptEvaluation[]>
  >({});

  // 10-Question Cultural Alphabet Quiz state
  const quizQuestions = useMemo(
    () =>
      generateCulturalAlphabetQuiz(
        country,
        fullLanguageAlphabet,
        culturalProfile
      ),
    [country, fullLanguageAlphabet, culturalProfile]
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Reset quiz when language changes
  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [country.id, alphabetScriptMode]);

  // Stop auto-play on unmount
  useEffect(() => {
    return () => {
      if (autoPlayTimerRef.current) {
        window.clearTimeout(autoPlayTimerRef.current);
      }
    };
  }, []);

  const currentLetterIndex = useMemo(() => {
    if (!activeLetter) return 0;
    const idx = filteredAlphabet.findIndex((l) => l.letter === activeLetter.letter);
    return idx >= 0 ? idx : 0;
  }, [activeLetter, filteredAlphabet]);

  const speakWordOrPhraseWithSpeed = (
    textToSpeak: string,
    langCode: string,
    rate: PlaybackSpeedOption = playbackSpeed
  ) => {
    void voiceAndAgentProviderService.speakNatural(
      textToSpeak,
      langCode,
      { speed: rate }
    );
  };

  const speakLetterAndExample = (
    letterObj: AlphabetLetterEntry,
    rate: PlaybackSpeedOption = playbackSpeed
  ) => {
    speakWordOrPhraseWithSpeed(
      `${letterObj.letter}. ${letterObj.exampleWordNative}`,
      activeLangCodeForTts,
      rate
    );
  };

  const handleSelectAndSpeakLetter = (letterObj: AlphabetLetterEntry) => {
    onSelectLetterObj(letterObj);
    speakLetterAndExample(letterObj, playbackSpeed);
    profileStorageService.recordCharacterMastery(
      activeLangCodeForTts,
      letterObj.letter,
      25
    );
    setCharMasteryVersion((v) => v + 1);
  };

  const handleStepLetter = (delta: number) => {
    if (filteredAlphabet.length === 0) return;
    const nextIdx =
      (currentLetterIndex + delta + filteredAlphabet.length) %
      filteredAlphabet.length;
    const nextObj = filteredAlphabet[nextIdx];
    if (nextObj) {
      handleSelectAndSpeakLetter(nextObj);
    }
  };

  const toggleAutoPlayAlphabet = () => {
    if (isAutoPlayingAlphabet) {
      setIsAutoPlayingAlphabet(false);
      if (autoPlayTimerRef.current) {
        window.clearTimeout(autoPlayTimerRef.current);
      }
      return;
    }
    setIsAutoPlayingAlphabet(true);
    let stepIdx = currentLetterIndex;
    const runNext = () => {
      if (filteredAlphabet.length === 0) {
        setIsAutoPlayingAlphabet(false);
        return;
      }
      const item = filteredAlphabet[stepIdx % filteredAlphabet.length];
      if (item) {
        onSelectLetterObj(item);
        speakLetterAndExample(item, playbackSpeed);
      }
      stepIdx += 1;
      if (stepIdx < filteredAlphabet.length) {
        autoPlayTimerRef.current = window.setTimeout(runNext, 2600);
      } else {
        setIsAutoPlayingAlphabet(false);
      }
    };
    runNext();
  };

  // Matching culturally relevant dictionary entries for the active letter
  const matchingLexiconWords = useMemo(() => {
    if (!activeLetter) return [];
    const matched = allDictionaryEntries.filter((entry) => {
      const targetWord =
        alphabetScriptMode === 'source' ? entry.en : entry.native;
      return doesWordMatchAlphabetLetter(
        targetWord,
        activeLetter.letter,
        country.langCode,
        alphabetScriptMode
      );
    });
    return matched.slice(0, 6);
  }, [activeLetter, allDictionaryEntries, alphabetScriptMode, country.langCode]);

  // 3x Pronunciation Attempt Handler
  const letterKey = `${country.langCode}:${alphabetScriptMode}:${activeLetter?.letter || ''}`;
  const currentLetterAttempts = attemptsByLetter[letterKey] || [];
  const finalLetterGrade = useMemo(
    () =>
      currentLetterAttempts.length >= 3
        ? computeThreeAttemptFinalGrade([
            currentLetterAttempts[0],
            currentLetterAttempts[1],
            currentLetterAttempts[2]
          ])
        : null,
    [currentLetterAttempts]
  );

  const handleSimulateLetterPronunciationAttempt = () => {
    if (!activeLetter) return;
    const nextAttemptNum = (
      currentLetterAttempts.length >= 3 ? 1 : currentLetterAttempts.length + 1
    ) as 1 | 2 | 3;
    const targetPhrase = `${activeLetter.letter} ${activeLetter.exampleWordNative}`;
    const targetPhonetic = `${activeLetter.phoneticName} ${activeLetter.exampleWordPhonetic}`;

    // Speak the native letter + cultural word so the user hears the reference model
    speakLetterAndExample(activeLetter, playbackSpeed);

    const score = evaluateSinglePronunciationAttempt(
      nextAttemptNum,
      targetPhrase,
      targetPhonetic,
      targetPhrase
    );

    const updated =
      currentLetterAttempts.length >= 3
        ? [score]
        : [...currentLetterAttempts, score];

    setAttemptsByLetter((prev) => ({
      ...prev,
      [letterKey]: updated
    }));

    profileStorageService.recordCharacterMastery(
      activeLangCodeForTts,
      activeLetter.letter,
      35
    );
    setCharMasteryVersion((v) => v + 1);

    if (updated.length === 3) {
      const summary = computeThreeAttemptFinalGrade([
        updated[0],
        updated[1],
        updated[2]
      ]);
      setMasteredLetters((prev) => ({ ...prev, [letterKey]: true }));
      profileStorageService.recordCharacterMastery(
        activeLangCodeForTts,
        activeLetter.letter,
        100
      );
      onEarnPoints(
        summary.pointsAwarded,
        `Alphabet Pronunciation Mastery (${activeLetter.uppercase} · ${summary.gradeLetter})`
      );
      onShowToast(
        `✓ Letter "${activeLetter.uppercase}" (${activeLetter.exampleWordNative}) Mastered! Grade ${summary.gradeLetter} (${summary.averageAccuracyPct}%) · +${summary.pointsAwarded} ★ Pts`
      );
    } else {
      onShowToast(
        `🎙️ Attempt ${updated.length}/3 recorded for "${activeLetter.uppercase}" (${activeLetter.exampleWordNative}): ${score.overallAccuracyPct}% accuracy`
      );
    }
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    const correctCount = quizQuestions.filter(
      (q, idx) => quizAnswers[idx] === q.correctIndex
    ).length;
    const pts = Math.max(5, correctCount * 2);
    onEarnPoints(
      pts,
      `${country.langName} Cultural Alphabet & Phonetics Quiz (${correctCount}/${quizQuestions.length})`
    );
    onShowToast(
      `🎯 Alphabet & Pronunciation Quiz Complete: ${correctCount}/${quizQuestions.length} Correct (+${pts} ★ Pts)`
    );
  };

  // Top Script Tabs per Language for the Writing System & Character Hub
  const writingSystemScriptTabs = useMemo(() => {
    if (alphabetScriptMode === 'source') {
      return [
        { id: 'primary', label: 'Latin Vowels & Diphthongs' },
        { id: 'secondary', label: 'Plain Consonants' },
        { id: 'tertiary', label: 'Digraphs & Clusters' }
      ];
    }
    if (country.langCode === 'JA') {
      return [
        { id: 'primary', label: 'Hiragana' },
        { id: 'secondary', label: 'Katakana' },
        { id: 'tertiary', label: 'Kanji' }
      ];
    }
    if (country.langCode === 'KO') {
      return [
        { id: 'primary', label: 'Consonants' },
        { id: 'secondary', label: 'Vowels' },
        { id: 'tertiary', label: 'Syllable Blocks' }
      ];
    }
    if (country.langCode === 'ZH') {
      return [
        { id: 'primary', label: 'Pinyin' },
        { id: 'secondary', label: 'Tone Sandhi' },
        { id: 'tertiary', label: 'Hanzi Radicals' }
      ];
    }
    return [
      { id: 'primary', label: `${country.langName} Letters` },
      { id: 'secondary', label: 'Vowels & Double Vowels' },
      { id: 'tertiary', label: 'Consonants & Digraphs' }
    ];
  }, [country.langCode, country.langName, alphabetScriptMode]);

  // Organize characters into 4- or 5-column grids separated by category headers and pronunciation notes
  const categorizedCharacterGroups = useMemo(() => {
    const vowelsAndDoubleVowels = filteredAlphabet.filter(
      (item) =>
        item.letterCategory === 'vowel' ||
        item.letterCategory === 'double_vowel' ||
        (item.category || '').toLowerCase().includes('vowel')
    );
    const plainConsonants = filteredAlphabet.filter(
      (item) =>
        item.letterCategory === 'consonant' &&
        !(item.category || '').toLowerCase().includes('aspirated') &&
        !(item.category || '').toLowerCase().includes('tense') &&
        !(item.category || '').toLowerCase().includes('double')
    );
    const aspiratedOrSpecialConsonants = filteredAlphabet.filter(
      (item) =>
        (item.category || '').toLowerCase().includes('aspirated') ||
        item.letterCategory === 'tone_or_special'
    );
    const tenseOrDoubleConsonants = filteredAlphabet.filter(
      (item) =>
        item.letterCategory === 'double_consonant' ||
        (item.category || '').toLowerCase().includes('tense') ||
        (item.category || '').toLowerCase().includes('double')
    );

    const groups: Array<{
      id: string;
      title: string;
      pronunciationNote: string;
      columns: 4 | 5;
      items: AlphabetLetterEntry[];
    }> = [];

    if (vowelsAndDoubleVowels.length > 0) {
      groups.push({
        id: 'vowels-and-double-vowels',
        title:
          country.langCode === 'KO'
            ? 'Basic & Double Vowels (모음 · 복합모음)'
            : country.langCode === 'JA'
              ? 'Gojūon Vowels & Moraic Core (母音)'
              : 'Vowels & Double Vowels',
        pronunciationNote:
          'Pure vocalic nuclei and compound diphthong glides—keep vowel quality crisp without English off-glides.',
        columns: 5,
        items: vowelsAndDoubleVowels
      });
    }

    if (plainConsonants.length > 0) {
      groups.push({
        id: 'plain-consonants',
        title:
          country.langCode === 'KO'
            ? 'Plain Consonants (평음 · Basic Jamo)'
            : country.langCode === 'JA'
              ? 'Core Kana Consonant-Vowel Rows (清音 Seion)'
              : 'Plain Consonants',
        pronunciationNote:
          'Articulated with balanced airflow and natural vocal tract placement before the following vowel.',
        columns: country.langCode === 'JA' ? 5 : 4,
        items: plainConsonants
      });
    }

    if (aspiratedOrSpecialConsonants.length > 0) {
      groups.push({
        id: 'aspirated-consonants',
        title:
          country.langCode === 'KO'
            ? 'Aspirated Consonants (격음 · Strong Burst)'
            : 'Aspirated Consonants & Tonal / Special Signs',
        pronunciationNote:
          'Pronounced with a strong puff of breath or distinct prosodic contour.',
        columns: 4,
        items: aspiratedOrSpecialConsonants
      });
    }

    if (tenseOrDoubleConsonants.length > 0) {
      groups.push({
        id: 'tense-consonants',
        title:
          country.langCode === 'KO'
            ? 'Tense / Double Consonants (경음 · 쌍자음)'
            : country.langCode === 'JA'
              ? 'Voiced Dakuon, Handakuon & Palatal Yōon (濁音・拗音)'
              : 'Tense Consonants, Double Consonants & Digraphs',
        pronunciationNote:
          'Produced with glottal tension, geminate hold, or voiced/palatalized articulation.',
        columns: 4,
        items: tenseOrDoubleConsonants
      });
    }

    if (groups.length === 0 && filteredAlphabet.length > 0) {
      groups.push({
        id: 'all-characters',
        title: `${country.langName} Core Characters`,
        pronunciationNote: 'Tap any character tile to hear its native pronunciation and build mastery.',
        columns: 4,
        items: filteredAlphabet
      });
    }

    return groups;
  }, [filteredAlphabet, country.langCode, country.langName]);

  if (!activeLetter) return null;

  const masteredCount = fullLanguageAlphabet.filter(
    (l) =>
      masteredLetters[`${country.langCode}:${alphabetScriptMode}:${l.letter}`] ||
      profileStorageService.getCharacterMastery(activeLangCodeForTts, l.letter) >= 50
  ).length;

  const isCharacterScriptLanguage = ['JA', 'KO', 'ZH', 'AR', 'RU', 'HI', 'HE'].includes(
    country.langCode
  );
  const ctaButtonLabel = isCharacterScriptLanguage
    ? 'Learn the Characters'
    : 'Learn the Letters';

  return (
    <div className="space-y-5" data-testid="alphabet-pronunciation-guide" data-mastery-v={charMasteryVersion}>
      {/* ==================== WRITING SYSTEM & CHARACTER HUB (TOP SCRIPT TABS + HERO + CATEGORIZED 4/5-COL GRIDS) ==================== */}
      <div
        data-testid="writing-system-character-hub"
        className="rounded-3xl bg-slate-950 border border-slate-800 p-5 sm:p-6 space-y-6 shadow-xl"
      >
        {/* Top Tab Bar to Switch Between Script Types */}
        <div
          data-testid="writing-system-top-tab-bar"
          className="grid grid-cols-3 border-b border-slate-800 pb-1"
        >
          {writingSystemScriptTabs.map((tab) => {
            const isTabActive = hubScriptTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`writing-system-tab-${tab.id}`}
                onClick={() => {
                  setHubScriptTab(tab.id);
                  if (country.langCode === 'JA') {
                    if (tab.id === 'primary') setJaScriptTab('hiragana');
                    else if (tab.id === 'secondary') setJaScriptTab('katakana');
                    else setJaScriptTab('kanji');
                  } else if (country.langCode === 'ZH') {
                    if (tab.id === 'primary') setZhSystemTab('pinyin');
                    else if (tab.id === 'secondary') setZhSystemTab('sandhi');
                    else setZhSystemTab('radicals');
                  } else if (tab.id === 'secondary') {
                    onChangeCategoryFilter('vowel');
                  } else if (tab.id === 'tertiary') {
                    onChangeCategoryFilter('double_consonant');
                  } else {
                    onChangeCategoryFilter('ALL');
                  }
                }}
                className={`py-2.5 text-center text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition ${
                  isTabActive
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Introductory Title, Descriptive Subtitle, Outlined "Tips" Button & Full-Width Solid Blue/Cyan "Learn the Characters / Learn the Letters" Button */}
        <div
          data-testid="writing-system-hero-card"
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <div className="space-y-1.5">
            <h2
              data-testid="writing-system-intro-title"
              className="text-2xl sm:text-3xl font-black text-white tracking-tight"
            >
              Let&apos;s learn{' '}
              {country.langCode === 'JA'
                ? jaScriptTab === 'katakana'
                  ? 'Katakana'
                  : jaScriptTab === 'kanji'
                    ? 'Kanji'
                    : 'Hiragana'
                : country.langCode === 'KO'
                  ? 'Hangul'
                  : country.langCode === 'ZH'
                    ? 'Pinyin & Hanzi'
                    : `${country.langName} (${country.scriptType})`}
              !
            </h2>
            <p
              data-testid="writing-system-intro-subtitle"
              className="text-xs sm:text-sm text-slate-400 leading-relaxed"
            >
              Get to know the writing system, phonetic categories, and character pronunciation rules in {country.langName}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              data-testid="writing-system-tips-btn"
              onClick={() => setShowTipsDrawer((prev) => !prev)}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl border-2 border-slate-700 hover:border-cyan-400 bg-slate-900/80 text-cyan-400 font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
            >
              <i className="fa-regular fa-lightbulb"></i>
              <span>Tips</span>
            </button>

            <button
              type="button"
              data-testid="learn-characters-cta-btn"
              onClick={() => setShowCharacterDrillStudio((prev) => !prev)}
              className="w-full flex-1 py-3.5 px-6 rounded-2xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 text-slate-950 font-black text-sm uppercase tracking-wider transition shadow-lg shadow-sky-500/20"
            >
              {ctaButtonLabel}
            </button>
          </div>
        </div>

        {/* Expandable Tips Panel when "Tips" is clicked */}
        {showTipsDrawer && (
          <div
            data-testid="writing-system-tips-panel"
            className="rounded-2xl bg-slate-900 border border-cyan-500/40 p-4 space-y-2.5 text-xs text-slate-200"
          >
            <div className="flex items-center justify-between">
              <span className="font-black uppercase tracking-wider text-cyan-400">
                💡 {country.langName} Writing System &amp; Pronunciation Tips
              </span>
              <button
                type="button"
                onClick={() => setShowTipsDrawer(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                Close ✕
              </button>
            </div>
            <p className="leading-relaxed">{culturalProfile.scriptCulturalStory}</p>
            <p className="leading-relaxed text-amber-300">
              <strong>Vocal Posture:</strong> {culturalProfile.vocalPostureAndProsody}
            </p>
          </div>
        )}

        {/* Interactive Character Drill Studio launched by "Learn the Characters / Learn the Letters" */}
        {showCharacterDrillStudio && (
          <div data-testid="character-drill-studio-panel" className="pt-2">
            <InteractiveSpeakingAndTranslationStudio
              country={country}
              characterDrillItems={filteredAlphabet}
              drillTitle={`${country.flag} ${ctaButtonLabel} · Interactive Speaking & Word-Bank Drill`}
              onClose={() => setShowCharacterDrillStudio(false)}
              onCharacterMasteryUpdated={() => setCharMasteryVersion((v) => v + 1)}
              onEarnPoints={onEarnPoints}
              onShowToast={onShowToast}
            />
          </div>
        )}

        {/* Categorized 4- or 5-Column Character Grids with Yellow Mastery Bars & Empty Dark Placeholder Tiles */}
        <div
          data-testid="categorized-character-hub-grids"
          className="space-y-6 pt-2"
        >
          {categorizedCharacterGroups.map((group) => {
            const cols = group.columns;
            const remainder = group.items.length % cols;
            const placeholderCount = remainder === 0 ? 0 : cols - remainder;

            return (
              <div
                key={group.id}
                data-testid={`character-category-group-${group.id}`}
                className="space-y-3"
              >
                <div className="border-t border-slate-800/90 pt-4">
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {group.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {group.pronunciationNote}
                  </p>
                </div>

                <div
                  data-testid={`character-grid-${group.id}`}
                  data-columns={cols}
                  className={`grid gap-2.5 ${
                    cols === 5 ? 'grid-cols-5' : 'grid-cols-4'
                  }`}
                >
                  {group.items.map((entry) => {
                    const isSelected = activeLetter.letter === entry.letter;
                    const persistedPct = profileStorageService.getCharacterMastery(
                      activeLangCodeForTts,
                      entry.letter
                    );
                    const isLocallyMastered =
                      masteredLetters[
                        `${country.langCode}:${alphabetScriptMode}:${entry.letter}`
                      ];
                    const masteryPct = isLocallyMastered
                      ? 100
                      : Math.max(persistedPct, isSelected ? 25 : 0);

                    const displayGlyph =
                      country.langCode === 'JA' && jaScriptTab === 'katakana'
                        ? entry.lowercase
                        : entry.uppercase;

                    return (
                      <button
                        key={`${group.id}-${entry.letter}-${entry.letterName}`}
                        type="button"
                        data-testid={`hub-char-card-${entry.letter}`}
                        data-mastery={masteryPct}
                        onClick={() => handleSelectAndSpeakLetter(entry)}
                        className={`rounded-2xl border p-3 flex flex-col items-center justify-between gap-1.5 transition active:scale-95 ${
                          isSelected
                            ? 'bg-slate-900 border-cyan-400 shadow-md shadow-cyan-500/15'
                            : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <span className="text-xl sm:text-2xl font-black text-white leading-tight">
                          {displayGlyph}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {entry.phoneticName}
                        </span>
                        {/* Bottom Horizontal Progress Bar Filling in Yellow as User Mastery Increases */}
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mt-1">
                          <div
                            data-testid={`hub-char-mastery-bar-${entry.letter}`}
                            className="h-full bg-amber-400 transition-all duration-300 rounded-full"
                            style={{ width: `${masteryPct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}

                  {/* Empty Dark Placeholder Tiles in Incomplete Grid Rows to Maintain Consistent Alignment */}
                  {Array.from({ length: placeholderCount }).map((_, pIdx) => (
                    <div
                      key={`placeholder-${group.id}-${pIdx}`}
                      data-testid="character-grid-placeholder-tile"
                      aria-hidden="true"
                      className="rounded-2xl bg-slate-900/35 border border-slate-800/40 p-3 min-h-[84px]"
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 1. CULTURAL & LINGUISTIC SCRIPT HERITAGE BANNER */}
      <div
        data-testid="alphabet-cultural-banner"
        className="rounded-xl border border-cyan-500/25 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-cyan-950/35 p-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
              {country.flag} {country.name} ({country.nativeName}) · Cultural Script & Phonology Studio · Capital: {country.capital}
            </div>
            <h3 className="mt-0.5 text-base font-bold text-white">
              {culturalProfile.scriptHeritageTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {culturalProfile.scriptCulturalStory}
            </p>
          </div>

          {/* Script Mode & Mastery Progress */}
          <div className="flex flex-col items-end gap-2">
            <div className="inline-flex rounded-lg border border-slate-800 bg-slate-950/90 p-0.5">
              <button
                type="button"
                onClick={() => onChangeScriptMode('target')}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold transition ${
                  alphabetScriptMode === 'target'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {country.flag} Native {country.langCode} Script ({fullLanguageAlphabet.length})
              </button>
              <button
                type="button"
                onClick={() => onChangeScriptMode('source')}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-bold transition ${
                  alphabetScriptMode === 'source'
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                🇺🇸 Source English A–Z
              </button>
            </div>
            <div className="text-[11px] font-medium text-slate-400 tabular-nums">
              Letters Practiced: <span className="font-bold text-emerald-400">{masteredCount}</span> / {fullLanguageAlphabet.length} · Hofstede Context: <span className="text-cyan-300">{country.hofstede.contextLevel}</span>
            </div>
          </div>
        </div>

        {/* 3-Column Cultural Vocal Posture, Etiquette & Language Context */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-slate-800/80 pt-3 md:grid-cols-3">
          <div className="rounded-lg border border-slate-800/90 bg-slate-950/60 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              🗣️ Vocal Posture & Rhythm in {country.name}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
              {culturalProfile.vocalPostureAndProsody}
            </p>
          </div>
          <div className="rounded-lg border border-slate-800/90 bg-slate-950/60 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              🤝 Cultural Etiquette & Register
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
              {culturalProfile.culturalSpellingAndCourtesyTip}
            </p>
          </div>
          <div className="rounded-lg border border-slate-800/90 bg-slate-950/60 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
              📜 Native Scripts & Tone Rules
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
              {country.culture?.language?.scripts?.join(' · ') || country.scriptType} — {country.culture?.etiquette?.greeting || 'Greet politely before speaking.'}
            </p>
          </div>
        </div>
      </div>

      {/* 1B. DEEP ORTHOGRAPHY & WRITING SYSTEM ARCHITECTURE STUDIO (JA 3-SCRIPT · KO HANGUL BLOCK COMPOSER · ZH TONE SANDHI & HANZI RADICALS · AR 4-POSITION GLYPHS) */}
      {alphabetScriptMode === 'target' && country.langCode === 'JA' && (
        <div
          data-testid="japanese-three-script-studio"
          className="rounded-xl border border-amber-500/35 bg-slate-900/95 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                🇯🇵 Japanese Tri-Script Architecture · Hiragana (ひらがな) + Katakana (カタカナ) + Jōyō Kanji (常用漢字)
              </div>
              <p className="mt-0.5 text-xs text-slate-300">
                Japanese integrates 3 complementary scripts: <span className="font-semibold text-white">Hiragana</span> (native words & grammar particles), <span className="font-semibold text-white">Katakana</span> (loanwords & emphasis), and <span className="font-semibold text-white">Kanji</span> (semantic lexical roots with On’yomi & Kun’yomi readings).
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-800 bg-slate-950 p-0.5">
              {(
                [
                  { id: 'hiragana', label: '1. Hiragana ひらがな (46+)' },
                  { id: 'katakana', label: '2. Katakana カタカナ (46+)' },
                  { id: 'kanji', label: `3. Jōyō Kanji 常用漢字 (${JAPANESE_ESSENTIAL_KANJI_25.length})` }
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`ja-script-tab-${t.id}`}
                  onClick={() => setJaScriptTab(t.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                    jaScriptTab === t.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {jaScriptTab !== 'kanji' ? (
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  Active Mora · Dual Kana Comparison
                </div>
                <div className="mt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => speakWordOrPhraseWithSpeed(activeLetter.uppercase, 'JA', playbackSpeed)}
                    className="flex flex-col items-center rounded-xl border border-cyan-500/40 bg-cyan-950/25 px-4 py-2 hover:border-cyan-400"
                  >
                    <span className="text-[10px] font-semibold text-cyan-300">Hiragana</span>
                    <span className="text-3xl font-black text-white">{activeLetter.uppercase}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakWordOrPhraseWithSpeed(activeLetter.lowercase, 'JA', playbackSpeed)}
                    className="flex flex-col items-center rounded-xl border border-amber-500/40 bg-amber-950/25 px-4 py-2 hover:border-amber-400"
                  >
                    <span className="text-[10px] font-semibold text-amber-300">Katakana</span>
                    <span className="text-3xl font-black text-white">{activeLetter.lowercase}</span>
                  </button>
                  <div>
                    <div className="text-sm font-bold text-white">{activeLetter.letterName}</div>
                    <div className="font-mono text-xs text-cyan-300">/{activeLetter.phoneticName}/ · {activeLetter.ipa}</div>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  When to Use {jaScriptTab === 'hiragana' ? 'Hiragana (ひらがな)' : 'Katakana (カタカナ)'}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {jaScriptTab === 'hiragana'
                    ? 'Used for native Japanese vocabulary (和語 Wago), verb/adjective inflections (送り仮名 Okurigana), grammatical particles (は, が, を, に, で), and Furigana reading aids above Kanji.'
                    : 'Used for foreign loanwords (外来語 Gairaigo like コーヒー kōhī, ホテル hoteru), scientific/botanical terms, onomatopoeia, and visual emphasis.'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  Moraic Timing &amp; Diacritic Sound Mutator (濁音 · 半濁音 · 拗音)
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Tap to hear how Dakuten (゛), Handakuten (゜), and palatal Yōon glides transform Japanese mora pronunciation:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5" data-testid="japanese-diacritic-mutator">
                  {[
                    { label: 'Seion か (ka)', text: 'か' },
                    { label: 'Dakuon が (ga)', text: 'が' },
                    { label: 'Handakuon ぱ (pa)', text: 'ぱ' },
                    { label: 'Yōon きゃ (kya)', text: 'きゃ' },
                    { label: 'Sokuon っか (kka)', text: 'っか' }
                  ].map((m) => (
                    <button
                      key={m.label}
                      type="button"
                      onClick={() => speakWordOrPhraseWithSpeed(m.text, 'JA', playbackSpeed)}
                      className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25"
                    >
                      🔊 {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-9 md:grid-cols-13">
                {JAPANESE_ESSENTIAL_KANJI_25.map((k) => (
                  <button
                    key={k.kanji}
                    type="button"
                    onClick={() => {
                      setSelectedKanjiChar(k.kanji);
                      speakWordOrPhraseWithSpeed(`${k.kanji}。${k.compoundWord}`, 'JA', playbackSpeed);
                    }}
                    className={`flex flex-col items-center rounded-lg border p-2 transition ${
                      selectedKanjiChar === k.kanji
                        ? 'border-amber-400 bg-amber-500/20 text-white'
                        : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-xl font-black">{k.kanji}</span>
                    <span className="mt-0.5 truncate text-[10px] text-amber-300">{k.meaningEn.split('/')[0]}</span>
                  </button>
                ))}
              </div>
              {(() => {
                const activeKanji =
                  JAPANESE_ESSENTIAL_KANJI_25.find((k) => k.kanji === selectedKanjiChar) ||
                  JAPANESE_ESSENTIAL_KANJI_25[0];
                if (!activeKanji) return null;
                return (
                  <div className="grid grid-cols-1 gap-3 rounded-xl border border-amber-500/30 bg-slate-950/90 p-3.5 md:grid-cols-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => speakWordOrPhraseWithSpeed(activeKanji.compoundWord, 'JA', playbackSpeed)}
                        className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-amber-400/60 bg-slate-900 text-4xl font-black text-white"
                      >
                        {activeKanji.kanji}
                      </button>
                      <div>
                        <div className="text-xs font-bold uppercase text-amber-400">
                          {activeKanji.cefr} · {activeKanji.strokeCount} Strokes · Radical: {activeKanji.radical}
                        </div>
                        <div className="text-lg font-black text-white">{activeKanji.meaningEn}</div>
                        <div className="mt-0.5 text-xs text-slate-300">
                          On’yomi (音読み): <span className="font-bold text-cyan-300">{activeKanji.onyomi} ({activeKanji.onyomiRomaji})</span>
                        </div>
                        <div className="text-xs text-slate-300">
                          Kun’yomi (訓読み): <span className="font-bold text-emerald-300">{activeKanji.kunyomi} ({activeKanji.kunyomiRomaji})</span>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                      <div className="text-[10px] font-bold uppercase text-cyan-400">
                        Compound Word (熟語 Jukugo + Furigana)
                      </div>
                      <div className="mt-1 flex items-center justify-between">
                        <div>
                          <div className="text-base font-black text-white">
                            {activeKanji.compoundWord}{' '}
                            <span className="text-xs font-semibold text-amber-300">
                              （{activeKanji.compoundFurigana}）
                            </span>
                          </div>
                          <div className="font-mono text-xs text-cyan-300">
                            /{activeKanji.compoundRomaji}/ — “{activeKanji.compoundMeaningEn}”
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakWordOrPhraseWithSpeed(activeKanji.compoundWord, 'JA', playbackSpeed)}
                          className="rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-bold text-slate-950 hover:bg-amber-400"
                        >
                          🔊 Hear
                        </button>
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
                      <div className="text-[10px] font-bold uppercase text-emerald-400">
                        Radical & Orthographic Insight
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Radical {activeKanji.radical}. When paired in multi-kanji compounds ({activeKanji.compoundWord}), use On’yomi ({activeKanji.onyomi}); when standalone with Hiragana okurigana, use Kun’yomi ({activeKanji.kunyomi}).
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {alphabetScriptMode === 'target' && country.langCode === 'KO' && (
        <div
          data-testid="korean-hangul-composer-studio"
          className="rounded-xl border border-cyan-500/35 bg-slate-900/95 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                🇰🇷 Hangul Featural Syllable Block Composer (초성 Choseong + 중성 Jungseong + 종성 Batchim) & 7 Batchim Rules
              </div>
              <p className="mt-0.5 text-xs text-slate-300">
                Korean Hangul letters (자모 Jamo) never stand in a flat line—they combine into morphophonemic syllable blocks: <span className="font-semibold text-white">Initial Consonant (초성) + Medial Vowel (중성) + Optional Final Consonant (받침 Batchim)</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakWordOrPhraseWithSpeed(composedHangulBlock.syllable, 'KO', playbackSpeed)}
              className="rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-400"
            >
              🔊 Speak Composed Block: {composedHangulBlock.syllable} (/{composedHangulBlock.romaji}/)
            </button>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Live Synthesized Block Card */}
            <div className="flex flex-col justify-between rounded-xl border border-cyan-500/40 bg-slate-950/90 p-3.5 lg:col-span-4">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => speakWordOrPhraseWithSpeed(composedHangulBlock.syllable, 'KO', playbackSpeed)}
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-cyan-400 bg-cyan-950/30 text-4xl font-black text-white"
                >
                  {composedHangulBlock.syllable}
                </button>
                <div>
                  <div className="text-xs font-bold text-amber-300">
                    {composedHangulBlock.blockFormula}
                  </div>
                  <div className="text-lg font-black text-white">
                    /{composedHangulBlock.romaji}/ · <span className="text-xs font-normal text-cyan-300">{composedHangulBlock.placementType}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-300">
                    Liaison: {composedHangulBlock.liaisonExample}
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-[11px] leading-relaxed text-slate-200">
                <span className="font-bold text-cyan-300">Batchim Neutralization:</span>{' '}
                {composedHangulBlock.batchimRule}
              </div>
            </div>

            {/* Interactive Pickers for Choseong, Jungseong, and Jongseong */}
            <div className="space-y-2.5 lg:col-span-8">
              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  1. Initial Consonant · 초성 Choseong (19):
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {KOREAN_CHOSEONG_LIST.map((c) => (
                    <button
                      key={c.jamo}
                      type="button"
                      onClick={() => setKoChoseong(c.jamo)}
                      className={`rounded px-2 py-1 text-xs font-bold transition ${
                        koChoseong === c.jamo
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                    >
                      {c.jamo}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  2. Medial Vowel · 중성 Jungseong (21):
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {KOREAN_JUNGSEONG_LIST.map((v) => (
                    <button
                      key={v.jamo}
                      type="button"
                      onClick={() => setKoJungseong(v.jamo)}
                      className={`rounded px-2 py-1 text-xs font-bold transition ${
                        koJungseong === v.jamo
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                    >
                      {v.jamo}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  3. Final Consonant · 종성 Batchim (Optional · Neutralizes to 7 Coda Sounds):
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {KOREAN_JONGSEONG_BATCHIM_LIST.slice(0, 18).map((b, idx) => (
                    <button
                      key={b.jamo || 'none'}
                      type="button"
                      onClick={() => setKoJongseong(b.jamo)}
                      className={`rounded px-2 py-1 text-xs font-bold transition ${
                        koJongseong === b.jamo
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                    >
                      {idx === 0 ? '∅ (Open)' : b.jamo}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 3-Way Korean Consonant Phonation Comparator (Plain vs Aspirated vs Tense Double) */}
          <div
            data-testid="korean-three-way-phonation-lab"
            className="mt-3 rounded-xl border border-slate-800 bg-slate-950/85 p-3"
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
              🔬 Interactive 3-Way Korean Consonant Phonation Lab (Plain 평음 vs. Aspirated 격음 vs. Tense Double 경음)
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-5">
              {[
                { family: 'Velar (G/K/KK)', plain: '가 (ga)', asp: '카 (ka)', tense: '까 (kka)' },
                { family: 'Alveolar (D/T/TT)', plain: '다 (da)', asp: '타 (ta)', tense: '따 (tta)' },
                { family: 'Bilabial (B/P/PP)', plain: '바 (ba)', asp: '파 (pa)', tense: '빠 (ppa)' },
                { family: 'Alveolar-Palatal (J/CH/JJ)', plain: '자 (ja)', asp: '차 (cha)', tense: '짜 (jja)' },
                { family: 'Sibilant (S/SS)', plain: '사 (sa)', asp: '하 (ha)', tense: '싸 (ssa)' }
              ].map((trio) => (
                <div key={trio.family} className="rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-[11px]">
                  <div className="font-bold text-slate-300">{trio.family}</div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {[trio.plain, trio.asp, trio.tense].map((syl) => (
                      <button
                        key={syl}
                        type="button"
                        onClick={() => speakWordOrPhraseWithSpeed(syl.split(' ')[0], 'KO', playbackSpeed)}
                        className="rounded border border-cyan-500/30 bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-bold text-cyan-300 hover:bg-cyan-500/25"
                      >
                        🔊 {syl}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7 Batchim Neutralization Rules Reference Strip */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {KOREAN_BATCHIM_SEVEN_RULES.map((r) => (
              <div
                key={r.sound}
                className="rounded-lg border border-slate-800 bg-slate-950/80 p-2 text-[11px]"
              >
                <div className="font-bold text-cyan-300">{r.sound}</div>
                <div className="mt-0.5 text-white">Batchim: {r.batchimLetters}</div>
                <div className="mt-0.5 text-[10px] text-amber-300">{r.example}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {alphabetScriptMode === 'target' && country.langCode === 'ZH' && (
        <div
          data-testid="chinese-pinyin-hanzi-studio"
          className="rounded-xl border border-emerald-500/35 bg-slate-900/95 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                🇨🇳 Mandarin Chinese Architecture · Hanyu Pinyin (23 Initials + 24 Finals + Tones), Tone Sandhi (变调) & 20 Hanzi Radicals (部首)
              </div>
              <p className="mt-0.5 text-xs text-slate-300">
                Mandarin combines <span className="font-semibold text-white">Hanyu Pinyin</span> (Initial 声母 + Final 韵母 + Tone 声调) with logographic <span className="font-semibold text-white">Hanzi Characters (汉字)</span> built from semantic radicals (部首) and phonetic components.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-800 bg-slate-950 p-0.5">
              {(
                [
                  { id: 'pinyin', label: '1. Pinyin Initials & Finals (52)' },
                  { id: 'sandhi', label: `2. Tone Sandhi Rules (${CHINESE_TONE_SANDHI_RULES.length})` },
                  { id: 'radicals', label: `3. Hanzi Radicals 部首 (${CHINESE_HANZI_RADICALS_20.length})` }
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`zh-system-tab-${t.id}`}
                  onClick={() => setZhSystemTab(t.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                    zhSystemTab === t.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {zhSystemTab === 'sandhi' && (
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {CHINESE_TONE_SANDHI_RULES.map((rule) => (
                <div
                  key={rule.ruleTitle}
                  className="rounded-xl border border-slate-800 bg-slate-950/85 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-amber-300">{rule.ruleTitle}</span>
                    <button
                      type="button"
                      onClick={() => speakWordOrPhraseWithSpeed(rule.examples.split(' ')[0] || '你好', 'ZH', playbackSpeed)}
                      className="rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/30"
                    >
                      🔊 Hear
                    </button>
                  </div>
                  <div className="mt-1 font-mono text-xs text-cyan-300">
                    Formula: {rule.formula}
                  </div>
                  <div className="mt-1 text-xs text-emerald-300">
                    Examples: <span className="font-bold text-white">{rule.examples}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-300">{rule.explanation}</p>
                </div>
              ))}
            </div>
          )}

          {zhSystemTab === 'radicals' && (
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-4">
              {CHINESE_HANZI_RADICALS_20.map((rad) => (
                <div
                  key={rad.radical}
                  onClick={() => speakWordOrPhraseWithSpeed(rad.compoundWord, 'ZH', playbackSpeed)}
                  className="cursor-pointer rounded-xl border border-slate-800 bg-slate-950/85 p-3 transition hover:border-emerald-400/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-white">{rad.radical}</span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                      /{rad.pinyin}/
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-amber-300">{rad.meaningEn}</div>
                  <div className="mt-0.5 text-[11px] text-slate-300">
                    Chars: <span className="font-bold text-white">{rad.exampleChars}</span>
                  </div>
                  <div className="mt-1 border-t border-slate-800/80 pt-1 text-[11px] text-cyan-300">
                    🔊 {rad.compoundWord} ({rad.compoundPinyin}) — {rad.compoundMeaningEn}
                  </div>
                </div>
              ))}
            </div>
          )}

          {zhSystemTab === 'pinyin' && (
            <div className="mt-3 space-y-3">
              {/* Interactive 5-Tone Pitch Contour Synthesizer */}
              <div
                data-testid="chinese-tone-contour-synthesizer"
                className="rounded-xl border border-emerald-500/35 bg-slate-950/90 p-3"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  🎵 Interactive Mandarin 5-Tone Pitch Contour Synthesizer (Chao Pitch Scale 1–5)
                </div>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-5">
                  {(
                    [
                      { tone: 1 as const, mark: '1st Tone · mā (妈)', pitch: '55 High Flat (ˉ)', sample: '妈', meaning: 'mother' },
                      { tone: 2 as const, mark: '2nd Tone · má (麻)', pitch: '35 Rising (ˊ)', sample: '麻', meaning: 'hemp / numb' },
                      { tone: 3 as const, mark: '3rd Tone · mǎ (马)', pitch: '214 Dipping (ˇ)', sample: '马', meaning: 'horse' },
                      { tone: 4 as const, mark: '4th Tone · mà (骂)', pitch: '51 Sharp Fall (ˋ)', sample: '骂', meaning: 'scold' },
                      { tone: 5 as const, mark: 'Neutral · ma (吗)', pitch: 'Light Short (·)', sample: '吗', meaning: 'question particle' }
                    ]
                  ).map((t) => (
                    <button
                      key={t.tone}
                      type="button"
                      data-testid={`zh-tone-synth-btn-${t.tone}`}
                      onClick={() => {
                        setSelectedZhTone(t.tone);
                        speakWordOrPhraseWithSpeed(t.sample, 'ZH', playbackSpeed);
                      }}
                      className={`rounded-lg border p-2.5 text-left transition ${
                        selectedZhTone === t.tone
                          ? 'border-emerald-400 bg-emerald-500/20 text-white'
                          : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-emerald-300">{t.mark}</span>
                        <span className="text-[10px] font-bold text-amber-300">🔊</span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-cyan-300">{t.pitch}</div>
                      <div className="mt-0.5 text-[10px] text-slate-300">“{t.meaning}”</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 text-xs text-slate-300">
                  <span className="font-bold text-emerald-400">23 Initials (声母 Shēngmǔ):</span> b, p, m, f · d, t, n, l · g, k, h · j, q, x (palatals) · zh, ch, sh, r (retroflex) · z, c, s (dental) · y, w.
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 text-xs text-slate-300">
                  <span className="font-bold text-amber-400">24 Finals (韵母 Yùnmǔ):</span> 6 simple (a, o, e, i, u, ü), 9 compound (ai, ei, ui, ao, ou, iu, ie, üe, er), 5 front nasal (-n), 4 back nasal (-ng).
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 text-xs text-slate-300">
                  <span className="font-bold text-cyan-400">4 Tones + Neutral (声调):</span> 1st High Flat (ā 55), 2nd Rising (á 35), 3rd Dipping (ǎ 214), 4th Falling (à 51), + Neutral (a).
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {alphabetScriptMode === 'target' && country.langCode === 'AR' && (
        <div
          data-testid="arabic-contextual-forms-studio"
          className="rounded-xl border border-amber-500/35 bg-slate-900/95 p-4 space-y-3"
        >
          {(() => {
            const arForms = ARABIC_CONTEXTUAL_FORMS_MAP[activeLetter.letter];
            if (!arForms) return null;
            const harakatList = [
              { id: 'fatha' as const, name: 'Fatḥah (فَتْحَة)', mark: 'ـَ', vowel: '/a/', combined: `${activeLetter.letter}َ`, soundHint: `${activeLetter.phoneticName}a` },
              { id: 'kasra' as const, name: 'Kasrah (كَسْرَة)', mark: 'ـِ', vowel: '/i/', combined: `${activeLetter.letter}ِ`, soundHint: `${activeLetter.phoneticName}i` },
              { id: 'damma' as const, name: 'Ḍammah (ضَمَّة)', mark: 'ـُ', vowel: '/u/', combined: `${activeLetter.letter}ُ`, soundHint: `${activeLetter.phoneticName}u` },
              { id: 'sukun' as const, name: 'Sukūn (سُكُون)', mark: 'ـْ', vowel: '∅ (Stop)', combined: `${activeLetter.letter}ْ`, soundHint: activeLetter.phoneticName },
              { id: 'shadda' as const, name: 'Shaddah (شَدَّة)', mark: 'ـّ', vowel: '2× Geminate', combined: `${activeLetter.letter}ّ`, soundHint: `${activeLetter.phoneticName}-${activeLetter.phoneticName}` }
            ];
            return (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                      🇸🇦 Arabic Cursive Abjad · 4 Contextual Glyph Positions &amp; Sun/Moon Assimilation for “{activeLetter.letterName}”
                    </div>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {arForms.sunOrMoon === 'sun'
                        ? `☀️ Sun Letter (حرف شمسي): Assimilates the "l" of definite article الـ (al-) into a doubled "${activeLetter.phoneticName}" sound.`
                        : arForms.sunOrMoon === 'moon'
                          ? `🌙 Moon Letter (حرف قمري): Preserves the clear "l" sound of definite article الـ (al-) before "${activeLetter.letterName}".`
                          : 'Orthographic sign governing vowel gemination or glottal/feminine word endings.'}
                    </p>
                  </div>

                  {/* Interactive Sun/Moon Definite Article Audio Tester */}
                  <button
                    type="button"
                    data-testid="arabic-sun-moon-audio-btn"
                    onClick={() =>
                      speakWordOrPhraseWithSpeed(
                        `ال${activeLetter.exampleWordNative}`,
                        'AR',
                        playbackSpeed
                      )
                    }
                    className="rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500/25"
                  >
                    🔊 Test الـ (al-) + {activeLetter.exampleWordNative} ({arForms.sunOrMoon === 'sun' ? '☀️ Sun Assimilation' : '🌙 Moon Clear L'})
                  </button>
                </div>

                {/* Clickable 4-Position Cursive Glyph Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                  {(
                    [
                      { label: 'Isolated' as const, desc: 'Standalone form', glyph: arForms.isolated },
                      { label: 'Initial' as const, desc: 'Word start (joins left)', glyph: arForms.initial },
                      { label: 'Medial' as const, desc: 'Word middle (both sides)', glyph: arForms.medial },
                      { label: 'Final' as const, desc: 'Word end (joins right)', glyph: arForms.final }
                    ]
                  ).map((pos) => (
                    <button
                      key={pos.label}
                      type="button"
                      data-testid={`arabic-pos-btn-${pos.label.toLowerCase()}`}
                      onClick={() => {
                        setSelectedArPosition(pos.label);
                        speakWordOrPhraseWithSpeed(activeLetter.letter, 'AR', playbackSpeed);
                      }}
                      className={`rounded-xl border px-3 py-2 transition ${
                        selectedArPosition === pos.label
                          ? 'border-amber-400 bg-amber-500/20 text-white'
                          : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-amber-500/40'
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase text-slate-400">
                        {pos.label} · {pos.desc}
                      </div>
                      <div className="mt-1 text-2xl font-black text-amber-300" dir="rtl">
                        {pos.glyph}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Interactive Harakat Short-Vowel Diacritic Synthesizer */}
                <div
                  data-testid="arabic-harakat-synthesizer"
                  className="rounded-xl border border-slate-800 bg-slate-950/90 p-3"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                    ✨ Interactive Harakat Short-Vowel &amp; Gemination Diacritic Synthesizer (تَشْكِيل Tashkīl)
                  </div>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {harakatList.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        data-testid={`arabic-harakat-btn-${h.id}`}
                        onClick={() => {
                          setSelectedArHarakat(h.id);
                          speakWordOrPhraseWithSpeed(h.combined, 'AR', playbackSpeed);
                        }}
                        className={`rounded-lg border p-2 text-left transition ${
                          selectedArHarakat === h.id
                            ? 'border-cyan-400 bg-cyan-500/20 text-white'
                            : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-cyan-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-black text-amber-300" dir="rtl">
                            {h.combined}
                          </span>
                          <span className="font-mono text-xs font-bold text-cyan-300">
                            {h.vowel}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] font-bold text-white">{h.name}</div>
                        <div className="text-[10px] font-mono text-slate-400">🔊 /{h.soundHint}/</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 2. CATEGORY FILTER BAR (ALL, CONSONANTS, DOUBLE CONSONANTS, VOWELS, COMPOUND VOWELS) */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-900/75 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Filter Script Sounds:
          </span>
          {(
            [
              { id: 'ALL', label: `All Letters (${fullLanguageAlphabet.length})` },
              { id: 'consonant', label: 'Consonants' },
              { id: 'double_consonant', label: 'Double Consonants & Digraphs' },
              { id: 'vowel', label: 'Vowels' },
              { id: 'double_vowel', label: 'Compound Vowels & Diphthongs' },
              { id: 'tone_or_special', label: 'Tones & Special Signs' }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeCategoryFilter(tab.id)}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                alphabetCategoryFilter === tab.id
                  ? 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                  : 'border border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sequential Step Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-testid="alphabet-prev-letter-btn"
            onClick={() => handleStepLetter(-1)}
            className="whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700"
          >
            ← Prev Letter
          </button>
          <button
            type="button"
            data-testid="alphabet-autoplay-btn"
            onClick={toggleAutoPlayAlphabet}
            className={`whitespace-nowrap rounded-lg px-3 py-1 text-xs font-bold transition ${
              isAutoPlayingAlphabet
                ? 'bg-rose-500 text-white'
                : 'border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
            }`}
          >
            {isAutoPlayingAlphabet ? '⏹ Stop Tour' : '▶ Auto-Play Alphabet'}
          </button>
          <button
            type="button"
            data-testid="alphabet-next-letter-btn"
            onClick={() => handleStepLetter(1)}
            className="whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700"
          >
            Next Letter →
          </button>
        </div>
      </div>

      {/* 3. TWO-ZONE INTERACTIVE ALPHABET & PRONUNCIATION TEACHING STAGE */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT ZONE (7 COLS): INTERACTIVE LETTER GLYPH, ARTICULATION & CULTURAL WORD STUDIO */}
        <div className="space-y-3 rounded-xl border border-slate-800/90 bg-slate-900/90 p-4 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            {/* Giant Glyph Box */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => speakLetterAndExample(activeLetter, playbackSpeed)}
                title="Click to hear native letter and cultural example word"
                className="group relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-cyan-500/50 bg-slate-950 shadow-inner transition hover:border-cyan-400 hover:bg-cyan-950/30"
              >
                <span className="text-4xl font-black tracking-tight text-white group-hover:text-cyan-200">
                  {activeLetter.uppercase}
                  {activeLetter.lowercase !== activeLetter.uppercase
                    ? ` ${activeLetter.lowercase}`
                    : ''}
                </span>
                <span className="mt-1 font-mono text-[11px] font-bold text-cyan-400">
                  {activeLetter.ipa}
                </span>
              </button>

              <div>
                <div className="text-xs font-semibold text-amber-400">
                  Letter {currentLetterIndex + 1} of {filteredAlphabet.length} ·{' '}
                  {activeLetter.category ||
                    (activeLetter.letterCategory === 'double_consonant'
                      ? 'Double Consonant / Digraph'
                      : activeLetter.letterCategory === 'double_vowel'
                        ? 'Compound Vowel / Diphthong'
                        : activeLetter.letterCategory === 'tone_or_special'
                          ? 'Tone / Orthographic Sign'
                          : activeLetter.letterCategory === 'vowel'
                            ? 'Core Vowel'
                            : 'Core Consonant')}
                </div>
                <h4 className="mt-0.5 text-2xl font-black text-white">
                  {activeLetter.letterName}{' '}
                  <span className="font-mono text-lg font-bold text-cyan-300">
                    /{activeLetter.phoneticName}/
                  </span>
                </h4>
                <div className="mt-1 text-xs text-slate-300">
                  Cultural Example:{' '}
                  <span className="font-bold text-white">
                    {activeLetter.exampleWordNative}
                  </span>{' '}
                  <span className="font-mono text-amber-300">
                    /{activeLetter.exampleWordPhonetic}/
                  </span>{' '}
                  — <span className="font-semibold text-emerald-300">“{activeLetter.exampleWordEn}”</span>
                </div>
              </div>
            </div>

            {/* Multi-Speed Audio Controls */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-testid="speak-active-letter-btn"
                  onClick={() =>
                    speakWordOrPhraseWithSpeed(
                      activeLetter.letter,
                      activeLangCodeForTts,
                      playbackSpeed
                    )
                  }
                  className="whitespace-nowrap rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-sm hover:bg-cyan-400"
                >
                  🔊 Hear Letter ({activeLetter.uppercase})
                </button>
                <button
                  type="button"
                  data-testid="speak-active-letter-word-btn"
                  onClick={() =>
                    speakWordOrPhraseWithSpeed(
                      activeLetter.exampleWordNative,
                      activeLangCodeForTts,
                      playbackSpeed
                    )
                  }
                  className="whitespace-nowrap rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25"
                >
                  🔊 Hear Word ({activeLetter.exampleWordNative})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    speakWordOrPhraseWithSpeed(
                      `${activeLetter.exampleWordEn}. ${activeLetter.pronunciationRule}`,
                      'EN',
                      1.0
                    )
                  }
                  className="whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                >
                  🔊 EN Guide
                </button>
              </div>

              {/* 1/4x, 1/2x, 3/4x, 1x Speed Selector */}
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <span className="font-semibold uppercase">Speed:</span>
                {(
                  [
                    { rate: 0.25, label: '1/4×' },
                    { rate: 0.5, label: '1/2×' },
                    { rate: 0.75, label: '3/4×' },
                    { rate: 1.0, label: '1×' }
                  ] as const
                ).map((s) => (
                  <button
                    key={s.rate}
                    type="button"
                    onClick={() => {
                      setPlaybackSpeed(s.rate);
                      speakLetterAndExample(activeLetter, s.rate);
                    }}
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold transition ${
                      playbackSpeed === s.rate
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Articulation & Cultural Relevance Cards */}
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                👄 Mouth, Tongue & Vocal Tract Articulation
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {activeLetter.pronunciationRule}
              </p>
            </div>
            <div className="rounded-xl border border-amber-500/25 bg-amber-950/15 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                🏛️ Cultural & Linguistic Context in {country.name}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {culturalLetterNote}
              </p>
            </div>
          </div>

          {/* Interactive Phonetic Chunk Player for the Letter's Cultural Example Word */}
          <PhoneticChunkPlayer
            text={activeLetter.exampleWordNative}
            langCode={activeLangCodeForTts}
            explicitPhonetic={activeLetter.exampleWordPhonetic}
            englishMeaning={`${activeLetter.exampleWordEn} (Demonstrates letter ${activeLetter.uppercase} · ${activeLetter.ipa})`}
            compact
            label={`Speak "${activeLetter.exampleWordNative}"`}
            onEarnPoints={onEarnPoints}
            onShowToast={onShowToast}
          />

          {/* Live Matching Words from the Active Country's Dictionary */}
          <div className="rounded-xl border border-slate-800/90 bg-slate-950/70 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-white">
                📚 {country.langName} Dictionary Words Featuring “{activeLetter.uppercase}” ({matchingLexiconWords.length})
              </div>
              <button
                type="button"
                onClick={() => onFilterLexiconByLetter(activeLetter.letter)}
                className="whitespace-nowrap text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Filter Full Lexicon by “{activeLetter.uppercase}” →
              </button>
            </div>

            {matchingLexiconWords.length > 0 ? (
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {matchingLexiconWords.map((word) => (
                  <div
                    key={word.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-900/90 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">
                        {word.native}{' '}
                        <span className="font-normal text-emerald-300">
                          — {word.en}
                        </span>
                      </div>
                      <div className="truncate font-mono text-[11px] text-amber-300/90">
                        /{word.phonetic}/ · {word.pos}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          speakWordOrPhraseWithSpeed(
                            word.native,
                            country.langCode,
                            playbackSpeed
                          )
                        }
                        className="rounded-md bg-cyan-500/20 px-2 py-1 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500/30"
                      >
                        🔊
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectWordInStudio(word)}
                        className="rounded-md bg-slate-800 px-2 py-1 text-[11px] font-semibold text-slate-300 hover:text-white"
                      >
                        Studio
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-slate-400">
                Practice the signature cultural word “{activeLetter.exampleWordNative}” ({activeLetter.exampleWordEn}) above, or click “Filter Full Lexicon” to search across all entries.
              </p>
            )}
          </div>
        </div>

        {/* RIGHT ZONE (5 COLS): 3x PRONUNCIATION GRADER, SIGNATURE CONTRASTS & 10-QUESTION ALPHABET QUIZ */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-slate-900/90 p-4 lg:col-span-5">
          <div>
            {/* Right Deck Mode Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 pb-3">
              <button
                type="button"
                data-testid="alphabet-tab-trainer"
                onClick={() => setRightDeckTab('trainer')}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  rightDeckTab === 'trainer'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-950 text-slate-300 hover:text-white'
                }`}
              >
                🎙️ 3× Pronunciation Trainer
              </button>
              <button
                type="button"
                data-testid="alphabet-tab-contrasts"
                onClick={() => setRightDeckTab('contrasts')}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  rightDeckTab === 'contrasts'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-950 text-slate-300 hover:text-white'
                }`}
              >
                ⚖️ Sound Contrasts ({culturalProfile.signatureSoundContrasts.length})
              </button>
              <button
                type="button"
                data-testid="alphabet-tab-quiz"
                onClick={() => setRightDeckTab('quiz')}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  rightDeckTab === 'quiz'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-950 text-slate-300 hover:text-white'
                }`}
              >
                🎯 10-Q Alphabet Quiz
              </button>
            </div>

            {/* TAB 1: 3x LETTER & CULTURAL WORD PRONUNCIATION TRAINER */}
            {rightDeckTab === 'trainer' && (
              <div className="mt-3 space-y-3" data-testid="alphabet-pronunciation-trainer">
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                    3-Attempt Acoustic Pronunciation Grader
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">
                    Speak “{activeLetter.uppercase}” ({activeLetter.letterName}) + “{activeLetter.exampleWordNative}”
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    Target Phonetics:{' '}
                    <span className="font-mono text-amber-300">
                      /{activeLetter.phoneticName}/ · /{activeLetter.exampleWordPhonetic}/ ({activeLetter.ipa})
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-testid="simulate-alphabet-pronunciation-btn"
                      onClick={handleSimulateLetterPronunciationAttempt}
                      className="whitespace-nowrap rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-emerald-400"
                    >
                      🎙️ Practice & Grade Attempt ({Math.min(3, currentLetterAttempts.length + 1)}/3)
                    </button>
                    {currentLetterAttempts.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setAttemptsByLetter((prev) => ({
                            ...prev,
                            [letterKey]: []
                          }))
                        }
                        className="whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs font-semibold text-slate-300 hover:text-white"
                      >
                        Reset 3×
                      </button>
                    )}
                  </div>
                </div>

                {/* 3 Attempt Slots */}
                <div className="space-y-2">
                  {[1, 2, 3].map((slotNum) => {
                    const attempt = currentLetterAttempts[slotNum - 1];
                    return (
                      <div
                        key={slotNum}
                        className={`rounded-lg border px-3 py-2 text-xs ${
                          attempt
                            ? 'border-emerald-500/40 bg-emerald-950/20 text-slate-200'
                            : 'border-slate-800/80 bg-slate-950/50 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span>Attempt {slotNum} of 3</span>
                          {attempt ? (
                            <span className="font-mono text-emerald-300 tabular-nums">
                              {attempt.overallAccuracyPct}% · Phonetic {attempt.phonemicClarityPct}% · Cadence {attempt.cadenceScorePct}%
                            </span>
                          ) : (
                            <span>Awaiting voice / simulation...</span>
                          )}
                        </div>
                        {attempt && (
                          <div className="mt-1 text-[11px] text-slate-300">
                            {attempt.critiqueSummary}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {finalLetterGrade && (
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3 text-xs text-emerald-200">
                    <div className="font-bold">
                      ✓ Final 3-Attempt Grade for “{activeLetter.uppercase}”: {finalLetterGrade.gradeLetter} ({finalLetterGrade.averageAccuracyPct}% Avg) · +{finalLetterGrade.pointsAwarded} ★ Pts
                    </div>
                    <p className="mt-1 text-[11px] text-emerald-100/90">
                      {finalLetterGrade.honestVerdict} {finalLetterGrade.improvementAdvice}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: SIGNATURE SOUND & MINIMAL PAIR CONTRASTS */}
            {rightDeckTab === 'contrasts' && (
              <div className="mt-3 space-y-2.5" data-testid="alphabet-sound-contrasts">
                <div className="text-xs font-semibold text-slate-300">
                  Compare the signature phonetic contrasts that define authentic {country.langName} pronunciation in {country.name}:
                </div>
                {culturalProfile.signatureSoundContrasts.map((contrast) => (
                  <div
                    key={contrast.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/85 p-3"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      {contrast.category}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-white">
                      {contrast.label}
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakWordOrPhraseWithSpeed(
                            contrast.leftWord,
                            activeLangCodeForTts,
                            playbackSpeed
                          )
                        }
                        className="rounded-lg border border-cyan-500/30 bg-cyan-950/25 p-2 text-left transition hover:border-cyan-400"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-cyan-300">
                            {contrast.leftGlyph}
                          </span>
                          <span className="text-[10px] text-cyan-300">🔊 Hear</span>
                        </div>
                        <div className="mt-1 text-xs font-bold text-white">
                          {contrast.leftWord}
                        </div>
                        <div className="font-mono text-[10px] text-amber-300">
                          /{contrast.leftPhonetic}/
                        </div>
                        <div className="mt-0.5 text-[10px] text-slate-300">
                          {contrast.leftMeaning}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          speakWordOrPhraseWithSpeed(
                            contrast.rightWord,
                            activeLangCodeForTts,
                            playbackSpeed
                          )
                        }
                        className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 p-2 text-left transition hover:border-emerald-400"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-emerald-300">
                            {contrast.rightGlyph}
                          </span>
                          <span className="text-[10px] text-emerald-300">🔊 Hear</span>
                        </div>
                        <div className="mt-1 text-xs font-bold text-white">
                          {contrast.rightWord}
                        </div>
                        <div className="font-mono text-[10px] text-amber-300">
                          /{contrast.rightPhonetic}/
                        </div>
                        <div className="mt-0.5 text-[10px] text-slate-300">
                          {contrast.rightMeaning}
                        </div>
                      </button>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-300">
                      <span className="font-semibold text-cyan-300">Articulation Key:</span>{' '}
                      {contrast.articulationSecret}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: 10-QUESTION CULTURAL ALPHABET & PHONETICS QUIZ */}
            {rightDeckTab === 'quiz' && (
              <div
                className="mt-3 max-h-[430px] space-y-3 overflow-y-auto pr-1"
                data-testid="alphabet-quiz-panel"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-300">
                    10-Question {country.langName} Alphabet & Sound Quiz
                  </span>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    Answered: {Object.keys(quizAnswers).length}/{quizQuestions.length}
                  </span>
                </div>

                {quizQuestions.map((q, qIdx) => {
                  const selectedOpt = quizAnswers[qIdx];
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/85 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                          Q{q.questionNumber} of {quizQuestions.length} · {q.categoryLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            speakWordOrPhraseWithSpeed(
                              q.targetAudioText,
                              activeLangCodeForTts,
                              playbackSpeed
                            )
                          }
                          className="rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300 hover:bg-cyan-500/30"
                        >
                          🔊 Hear Audio Cue
                        </button>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-white">
                        {q.prompt}
                      </p>
                      <div className="mt-2 space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isChosen = selectedOpt === optIdx;
                          const isCorrect = q.correctIndex === optIdx;
                          let btnStyle =
                            'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-slate-700';
                          if (quizSubmitted) {
                            if (isCorrect) {
                              btnStyle =
                                'border-emerald-500/60 bg-emerald-950/40 text-emerald-200 font-bold';
                            } else if (isChosen) {
                              btnStyle =
                                'border-rose-500/60 bg-rose-950/40 text-rose-200';
                            }
                          } else if (isChosen) {
                            btnStyle =
                              'border-cyan-400 bg-cyan-950/40 text-cyan-200 font-bold';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                if (!quizSubmitted) {
                                  setQuizAnswers((prev) => ({
                                    ...prev,
                                  [qIdx]: optIdx
                                  }));
                                }
                              }}
                              className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizSubmitted && (
                        <div className="mt-2 rounded-lg bg-slate-900/90 p-2 text-[11px] text-slate-300">
                          <span className="font-bold text-emerald-400">Why:</span>{' '}
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="flex items-center justify-between gap-2 pt-1">
                  {!quizSubmitted ? (
                    <button
                      type="button"
                      data-testid="submit-alphabet-quiz-btn"
                      onClick={handleQuizSubmit}
                      className="w-full rounded-lg bg-emerald-500 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                    >
                      ✓ Grade 10-Question Alphabet Quiz
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizSubmitted(false);
                      }}
                      className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 text-xs font-bold text-white hover:bg-slate-700"
                    >
                      ↻ Retake Alphabet Quiz
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="mt-3 border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-400">
            Tip: Click any character tile in the categorized {country.langName} grid above to load its articulation rules, cultural word chunks, and 3× pronunciation trainer onto the stage.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlphabetPronunciationSubView;
