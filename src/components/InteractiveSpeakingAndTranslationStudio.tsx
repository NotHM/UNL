import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlphabetLetterEntry, getLanguageAlphabet } from '../data/alphabetAndLexiconData';
import {
  CefrDetailedBand,
  DETAILED_CEFR_CURRICULUM,
  resolveElaboratedSubLevel
} from '../data/cefrCurriculumData';
import { GlobalPulseCountry } from '../data/globalPulseData';
import {
  LiveAudioRecorderSession,
  playRecordedUserAudio
} from '../services/audioRecorderAndSttService';
import { profileStorageService } from '../services/profileStorageService';
import { evaluateSinglePronunciationAttempt } from '../services/pronunciationEvaluatorService';
import { translateWithFullAccuracy } from '../services/translationEngine';
import { voiceAndAgentProviderService } from '../services/voiceAndAgentProviderService';

export interface ExercisePromptItem {
  id: string;
  subLevelCode: string;
  personaAvatar: string;
  personaName: string;
  targetSentence: string;
  targetPhonetic: string;
  englishSentence: string;
  wordHints: Array<{
    word: string;
    cleanWord: string;
    phonetic: string;
    meaningEn: string;
  }>;
  translationDirection: 'target-to-en' | 'en-to-target';
  promptText: string;
  promptLangCode: string;
  expectedAnswerTokens: string[];
  wordBankTiles: Array<{ id: string; text: string }>;
  associatedCharacters: string[];
}

export interface InteractiveSpeakingAndTranslationStudioProps {
  country: GlobalPulseCountry;
  srcLang?: string;
  initialBandCefr?: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  initialSubLevelId?: string;
  characterDrillItems?: AlphabetLetterEntry[];
  drillTitle?: string;
  showSubLevelSelector?: boolean;
  onClose?: () => void;
  onCharacterMasteryUpdated?: (char: string, newPct: number) => void;
  onEarnPoints: (pts: number, reason: string) => void;
  onShowToast: (msg: string) => void;
}

function tokenizeSentenceForTiles(sentence: string): string[] {
  const cleaned = sentence
    .replace(/[¿¡"“”«»]/g, '')
    .replace(/([.,!?।؟])/g, '')
    .trim();
  if (!cleaned) return [];
  const spaceSplit = cleaned.split(/\s+/).filter(Boolean);
  if (spaceSplit.length >= 2) {
    return spaceSplit;
  }
  // For scripts without spaces (e.g., Japanese or Chinese short phrases), chunk into 2-char or 1-char tokens
  const chars = Array.from(cleaned);
  const chunks: string[] = [];
  for (let i = 0; i < chars.length; i += 2) {
    chunks.push(chars.slice(i, i + 2).join(''));
  }
  return chunks.length > 0 ? chunks : [cleaned];
}

export function buildExercisesForSubLevel(
  country: GlobalPulseCountry,
  bandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2',
  subLevelId: string
): ExercisePromptItem[] {
  const band: CefrDetailedBand =
    DETAILED_CEFR_CURRICULUM.find((b) => b.cefr === bandCefr) ||
    DETAILED_CEFR_CURRICULUM[0];
  const sub =
    band.subDomains.find((s) => s.id === subLevelId) || band.subDomains[0];
  const elaborated = resolveElaboratedSubLevel(sub, band, country.langCode);
  const alphabet = getLanguageAlphabet(country.langCode, 'target');

  const avatars = ['👩🏽‍🏫', '🧑🏻‍💼', '👩🏻‍🔬', '🧑🏾‍🎨', '🦉', '🧭'];
  const names = [
    `${country.capital} Coach`,
    `Sofia (${country.name})`,
    `Mateo (${country.capital})`,
    `Dr. Lin (${country.name})`
  ];

  const items: ExercisePromptItem[] = [];

  elaborated.fieldFrames.forEach((frame, idx) => {
    const rawWords = tokenizeSentenceForTiles(frame.native);
    const rawPhonetics = frame.phonetic.split(/\s+/).filter(Boolean);
    const rawEnWords = tokenizeSentenceForTiles(frame.en);

    const wordHints = rawWords.map((w, wIdx) => {
      const cleanW = w.replace(/[.,!?¿¡]/g, '');
      const lexiconMatch = elaborated.coreLexicon.find(
        (lex) =>
          lex.native.toLowerCase().includes(cleanW.toLowerCase()) ||
          cleanW.toLowerCase().includes(lex.native.toLowerCase())
      );
      let meaningEn = lexiconMatch?.wordEn || '';
      if (!meaningEn) {
        const tr = translateWithFullAccuracy(cleanW, country.langCode, 'EN');
        meaningEn =
          tr.translatedText && tr.translatedText.toLowerCase() !== cleanW.toLowerCase()
            ? tr.translatedText
            : rawEnWords[wIdx] || frame.en;
      }
      return {
        word: w,
        cleanWord: cleanW,
        phonetic: lexiconMatch?.phonetic || rawPhonetics[wIdx] || frame.phonetic,
        meaningEn
      };
    });

    // Build English word bank tiles (target-to-en) for even indices and Target word bank tiles (en-to-target) for odd indices
    const isTargetToEn = idx % 2 === 0;
    const expectedTokens = isTargetToEn ? rawEnWords : rawWords;
    const distractorPool = isTargetToEn
      ? ['today', 'always', 'station', 'friend', 'water', 'please', 'thank', 'morning']
      : elaborated.coreLexicon.map((l) => l.native.split('/')[0].trim()).filter(Boolean);

    const distractors: string[] = [];
    for (let d = 0; d < distractorPool.length && distractors.length < 4; d++) {
      const candidate = distractorPool[(d + idx) % distractorPool.length];
      if (
        candidate &&
        !expectedTokens.some((t) => t.toLowerCase() === candidate.toLowerCase()) &&
        !distractors.includes(candidate)
      ) {
        distractors.push(candidate);
      }
    }

    const combinedTokens = [...expectedTokens, ...distractors];
    const shuffledTiles = combinedTokens
      .map((text, tileIdx) => ({
        id: `tile-${elaborated.id}-${idx}-${tileIdx}`,
        text,
        sortVal: ((tileIdx * 7 + idx * 3 + 5) % 19)
      }))
      .sort((a, b) => a.sortVal - b.sortVal)
      .map(({ id, text }) => ({ id, text }));

    // Match characters from language alphabet that appear in this sentence
    const associatedCharacters = alphabet
      .filter((ch) =>
        frame.native.toLowerCase().includes(ch.letter.toLowerCase())
      )
      .slice(0, 5)
      .map((ch) => ch.letter);

    items.push({
      id: `${elaborated.id}-ex-${idx}`,
      subLevelCode: elaborated.subLevelCode,
      personaAvatar: avatars[idx % avatars.length],
      personaName: names[idx % names.length],
      targetSentence: frame.native,
      targetPhonetic: frame.phonetic,
      englishSentence: frame.en,
      wordHints,
      translationDirection: isTargetToEn ? 'target-to-en' : 'en-to-target',
      promptText: isTargetToEn ? frame.native : frame.en,
      promptLangCode: isTargetToEn ? country.langCode : 'EN',
      expectedAnswerTokens: expectedTokens,
      wordBankTiles: shuffledTiles,
      associatedCharacters
    });
  });

  return items;
}

export function buildCharacterDrillExercises(
  country: GlobalPulseCountry,
  characters: AlphabetLetterEntry[]
): ExercisePromptItem[] {
  const pool = characters.length > 0 ? characters : getLanguageAlphabet(country.langCode, 'target');
  return pool.slice(0, 12).map((ch, idx) => {
    const targetSentence = `${ch.letter} · ${ch.exampleWordNative}`;
    const englishSentence = `${ch.phoneticName} ${ch.exampleWordEn}`;
    const expectedTokens = tokenizeSentenceForTiles(ch.exampleWordEn);
    const distractors = ['water', 'friend', 'house', 'sun', 'peace', 'book']
      .filter((d) => !expectedTokens.map((t) => t.toLowerCase()).includes(d))
      .slice(0, 4);
    const allTokens = [ch.phoneticName, ...expectedTokens, ...distractors];
    const wordBankTiles = allTokens.map((text, tIdx) => ({
      id: `char-tile-${idx}-${tIdx}`,
      text
    }));

    return {
      id: `char-drill-${country.langCode}-${ch.letter}-${idx}`,
      subLevelCode: `${country.langCode} Script Drill`,
      personaAvatar: '🦉',
      personaName: `${country.langName} Script Tutor`,
      targetSentence,
      targetPhonetic: `${ch.phoneticName} · ${ch.exampleWordPhonetic}`,
      englishSentence,
      wordHints: [
        {
          word: ch.letter,
          cleanWord: ch.letter,
          phonetic: ch.phoneticName,
          meaningEn: `Letter "${ch.uppercase}" (${ch.letterName} · ${ch.ipa})`
        },
        {
          word: ch.exampleWordNative,
          cleanWord: ch.exampleWordNative,
          phonetic: ch.exampleWordPhonetic,
          meaningEn: ch.exampleWordEn
        }
      ],
      translationDirection: 'target-to-en',
      promptText: ch.exampleWordNative,
      promptLangCode: country.langCode,
      expectedAnswerTokens: expectedTokens,
      wordBankTiles,
      associatedCharacters: [ch.letter]
    };
  });
}

export const InteractiveSpeakingAndTranslationStudio: React.FC<
  InteractiveSpeakingAndTranslationStudioProps
> = ({
  country,
  initialBandCefr = 'UL1',
  initialSubLevelId = 'ul1-1',
  characterDrillItems,
  drillTitle,
  showSubLevelSelector = false,
  onClose,
  onCharacterMasteryUpdated,
  onEarnPoints,
  onShowToast
}) => {
  const [selectedBandCefr, setSelectedBandCefr] = useState<
    'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  >(initialBandCefr);
  const [selectedSubLevelId, setSelectedSubLevelId] = useState<string>(initialSubLevelId);
  const [exerciseType, setExerciseType] = useState<'speaking' | 'translation'>('speaking');
  const [promptIndex, setPromptIndex] = useState<number>(0);

  // Sync when parent changes initialBandCefr or initialSubLevelId
  useEffect(() => {
    setSelectedBandCefr(initialBandCefr);
  }, [initialBandCefr]);

  useEffect(() => {
    setSelectedSubLevelId(initialSubLevelId);
  }, [initialSubLevelId]);

  const activeBand = useMemo(
    () =>
      DETAILED_CEFR_CURRICULUM.find((b) => b.cefr === selectedBandCefr) ||
      DETAILED_CEFR_CURRICULUM[0],
    [selectedBandCefr]
  );

  const exercises = useMemo(() => {
    if (characterDrillItems && characterDrillItems.length > 0) {
      return buildCharacterDrillExercises(country, characterDrillItems);
    }
    return buildExercisesForSubLevel(country, selectedBandCefr, selectedSubLevelId);
  }, [country, selectedBandCefr, selectedSubLevelId, characterDrillItems]);

  const currentExercise = exercises[promptIndex % exercises.length] || exercises[0];

  // Speaking Exercise State ("Repeat after...")
  const [activeHintWordIdx, setActiveHintWordIdx] = useState<number | null>(null);
  const [highlightedWordIndices, setHighlightedWordIndices] = useState<number[]>([]);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [voiceDb, setVoiceDb] = useState<number>(-22);
  const [voiceHz, setVoiceHz] = useState<number>(165);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [speakingAccuracy, setSpeakingAccuracy] = useState<number | null>(null);
  const [speakingFeedback, setSpeakingFeedback] = useState<string | null>(null);
  const recorderRef = useRef<LiveAudioRecorderSession | null>(null);
  const highlightTimersRef = useRef<number[]>([]);

  // Translation Word Bank State ("Translate this sentence")
  const [selectedTileIds, setSelectedTileIds] = useState<string[]>([]);
  const [translationCheckStatus, setTranslationCheckStatus] = useState<
    'idle' | 'correct' | 'incorrect'
  >('idle');

  // Reset exercise state when prompt or exerciseType changes
  useEffect(() => {
    setActiveHintWordIdx(null);
    setHighlightedWordIndices([]);
    setSpeakingAccuracy(null);
    setSpeakingFeedback(null);
    setSelectedTileIds([]);
    setTranslationCheckStatus('idle');
    return () => {
      highlightTimersRef.current.forEach((id) => window.clearTimeout(id));
      highlightTimersRef.current = [];
    };
  }, [currentExercise?.id, exerciseType, country.id]);

  if (!currentExercise) return null;

  const handleSpeakPrompt = (text: string, langCode: string, slow = false) => {
    void voiceAndAgentProviderService.speakNatural(text, langCode, {
      speed: slow ? 0.5 : 1.0
    });
  };

  const boostCharacterMasteryForExercise = (deltaPct: number) => {
    currentExercise.associatedCharacters.forEach((ch) => {
      const updatedPct = profileStorageService.recordCharacterMastery(
        country.langCode,
        ch,
        deltaPct
      );
      onCharacterMasteryUpdated?.(ch, updatedPct);
    });
  };

  // Progressive blue/cyan word highlighting during speech recognition
  const animateBlueWordHighlights = (spokenTranscript: string) => {
    highlightTimersRef.current.forEach((id) => window.clearTimeout(id));
    highlightTimersRef.current = [];
    const totalWords = currentExercise.wordHints.length;

    for (let i = 0; i < totalWords; i++) {
      const timerId = window.setTimeout(() => {
        setHighlightedWordIndices((prev) =>
          prev.includes(i) ? prev : [...prev, i]
        );
      }, i * 160);
      highlightTimersRef.current.push(timerId);
    }

    const evalResult = evaluateSinglePronunciationAttempt(
      1,
      currentExercise.targetSentence,
      currentExercise.targetPhonetic,
      spokenTranscript || currentExercise.targetSentence
    );
    setSpeakingAccuracy(evalResult.overallAccuracyPct);
    setSpeakingFeedback(evalResult.critiqueSummary);
    boostCharacterMasteryForExercise(35);
    onEarnPoints(
      10,
      `Completed Speaking Drill (${currentExercise.subLevelCode} · ${evalResult.overallAccuracyPct}%)`
    );
  };

  const finalizeSpeakingMicSession = async () => {
    const session = recorderRef.current;
    recorderRef.current = null;
    setIsRecording(false);
    if (!session) return;

    const result = await session.stop();
    setRecordedAudioUrl(result.audioUrl);
    setVoiceDb(result.acousticMetrics.rmsDb);
    setVoiceHz(result.acousticMetrics.peakHz);
    const transcript = result.transcript || currentExercise.targetSentence;
    animateBlueWordHighlights(transcript);
  };

  const handleToggleSpeakingMic = async () => {
    if (isRecording) {
      await finalizeSpeakingMicSession();
      return;
    }

    setHighlightedWordIndices([]);
    setSpeakingAccuracy(null);
    const session = new LiveAudioRecorderSession();
    recorderRef.current = session;
    setIsRecording(true);
    onShowToast(
      `🎙️ Speak now: "${currentExercise.targetSentence}" — words highlight in blue as recognized`
    );

    // Progressive highlight while speaking
    currentExercise.wordHints.forEach((_, idx) => {
      const tId = window.setTimeout(() => {
        setHighlightedWordIndices((prev) =>
          prev.includes(idx) ? prev : [...prev, idx]
        );
      }, (idx + 1) * 280);
      highlightTimersRef.current.push(tId);
    });

    await session.start({
      langCode: country.langCode,
      expectedText: currentExercise.targetSentence,
      onTelemetry: (t) => {
        setVoiceDb(t.rmsDb);
        setVoiceHz(t.peakHz);
      },
      onInterimTranscript: (interim) => {
        if (interim.trim()) {
          const spokenLower = interim.toLowerCase();
          currentExercise.wordHints.forEach((wh, wIdx) => {
            if (spokenLower.includes(wh.cleanWord.toLowerCase())) {
              setHighlightedWordIndices((prev) =>
                prev.includes(wIdx) ? prev : [...prev, wIdx]
              );
            }
          });
        }
      }
    });

    const autoStopId = window.setTimeout(() => {
      if (recorderRef.current === session) {
        void finalizeSpeakingMicSession();
      }
    }, 1500);
    highlightTimersRef.current.push(autoStopId);
  };

  // Word-Bank Translation Handlers
  const selectedTiles = selectedTileIds
    .map((id) => currentExercise.wordBankTiles.find((t) => t.id === id))
    .filter((t): t is { id: string; text: string } => Boolean(t));

  const handleTapBankTile = (tileId: string) => {
    if (selectedTileIds.includes(tileId)) return;
    setTranslationCheckStatus('idle');
    const tileObj = currentExercise.wordBankTiles.find((t) => t.id === tileId);
    if (tileObj) {
      const tileLang =
        currentExercise.translationDirection === 'target-to-en'
          ? 'EN'
          : country.langCode;
      void voiceAndAgentProviderService.speakNatural(tileObj.text, tileLang, {
        speed: 1.0
      });
    }
    setSelectedTileIds((prev) => [...prev, tileId]);
  };

  const handleRemoveAnswerTile = (tileId: string) => {
    setTranslationCheckStatus('idle');
    setSelectedTileIds((prev) => prev.filter((id) => id !== tileId));
  };

  const handleAutoFillCorrectTiles = () => {
    const usedIds: string[] = [];
    currentExercise.expectedAnswerTokens.forEach((expectedWord) => {
      const found = currentExercise.wordBankTiles.find(
        (t) =>
          !usedIds.includes(t.id) &&
          t.text.toLowerCase() === expectedWord.toLowerCase()
      );
      if (found) {
        usedIds.push(found.id);
      }
    });
    setSelectedTileIds(usedIds);
    setTranslationCheckStatus('idle');
  };

  const handleCheckWordBankAnswer = () => {
    const userJoined = selectedTiles
      .map((t) => t.text.toLowerCase().trim())
      .join(' ');
    const expectedJoined = currentExercise.expectedAnswerTokens
      .map((t) => t.toLowerCase().trim())
      .join(' ');

    if (userJoined === expectedJoined && selectedTiles.length > 0) {
      setTranslationCheckStatus('correct');
      boostCharacterMasteryForExercise(40);
      onEarnPoints(
        12,
        `Translated Sentence (${currentExercise.subLevelCode})`
      );
      onShowToast(
        `✓ Correct translation! +12 ★ Pts & character mastery boosted.`
      );
    } else {
      setTranslationCheckStatus('incorrect');
      onShowToast(
        `Almost! Expected: "${currentExercise.expectedAnswerTokens.join(' ')}"`
      );
    }
  };

  const handleNextExercise = () => {
    if (exerciseType === 'speaking') {
      setExerciseType('translation');
    } else {
      setExerciseType('speaking');
      setPromptIndex((prev) => (prev + 1) % exercises.length);
    }
  };

  return (
    <div
      data-testid="interactive-speaking-translation-studio"
      className="rounded-3xl bg-slate-950 border border-slate-800 p-5 sm:p-6 space-y-5 shadow-2xl"
    >
      {/* Top Bar: Progress Track, Mode Switcher & Optional Sub-Level Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center text-sm transition"
              title="Close Exercise Studio"
            >
              ✕
            </button>
          )}
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-400">
              {drillTitle || `${country.flag} ${country.langName} Interactive Practice · ${currentExercise.subLevelCode}`}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-36 sm:w-48 h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-300 rounded-full"
                  style={{
                    width: `${Math.round(
                      (((promptIndex % exercises.length) +
                        (exerciseType === 'translation' ? 0.5 : 0.25)) /
                        exercises.length) *
                        100
                    )}%`
                  }}
                />
              </div>
              <span className="text-xs font-mono font-bold text-amber-400">
                {(promptIndex % exercises.length) + 1}/{exercises.length}
              </span>
            </div>
          </div>
        </div>

        {/* Switch Between Speaking ("Repeat after...") and Translation ("Translate this sentence") */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-2xl bg-slate-900 p-1 border border-slate-800">
            <button
              type="button"
              data-testid="exercise-mode-speaking-btn"
              onClick={() => setExerciseType('speaking')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                exerciseType === 'speaking'
                  ? 'bg-cyan-400 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🎙️ Speaking (&ldquo;Repeat after...&rdquo;)
            </button>
            <button
              type="button"
              data-testid="exercise-mode-translation-btn"
              onClick={() => setExerciseType('translation')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                exerciseType === 'translation'
                  ? 'bg-cyan-400 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              🧩 Word Bank (&ldquo;Translate this sentence&rdquo;)
            </button>
          </div>
        </div>
      </div>

      {/* Optional All-80 CEFR Sub-Level Picker when inside Practice Tab */}
      {showSubLevelSelector && !characterDrillItems && (
        <div
          data-testid="practice-studio-sublevel-selector"
          className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Select CEFR Section &amp; Sub-Level (All 80 Sub-Levels Connected):
            </span>
            <div className="flex flex-wrap gap-1">
              {DETAILED_CEFR_CURRICULUM.map((b) => (
                <button
                  key={b.cefr}
                  type="button"
                  data-testid={`practice-band-${b.cefr}`}
                  onClick={() => {
                    setSelectedBandCefr(b.cefr);
                    setSelectedSubLevelId(b.subDomains[0].id);
                    setPromptIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                    selectedBandCefr === b.cefr
                      ? 'bg-cyan-400 text-slate-950 font-extrabold'
                      : 'bg-slate-950 text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  {b.cefr}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {activeBand.subDomains.map((sub, sIdx) => {
              const code =
                sub.subLevelCode || `${activeBand.cefr}.${sIdx + 1}`;
              const isSelected = sub.id === selectedSubLevelId;
              return (
                <button
                  key={sub.id}
                  type="button"
                  data-testid={`practice-sublevel-${sub.id}`}
                  onClick={() => {
                    setSelectedSubLevelId(sub.id);
                    setPromptIndex(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 font-extrabold'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== SCREEN 1: SPEAKING EXERCISE ("Repeat after...") ==================== */}
      {exerciseType === 'speaking' && (
        <div
          data-testid="speaking-exercise-screen"
          className="space-y-6 py-2"
        >
          <div className="flex items-center justify-between gap-2">
            <h3
              data-testid="speaking-exercise-title"
              className="text-2xl font-black text-white tracking-tight"
            >
              Repeat after {currentExercise.personaName}...
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Tap any underlined word for a hint
            </span>
          </div>

          {/* Character Avatar + Speech Bubble with Speaker Icon & Dotted-Underline Target Words */}
          <div className="flex items-start gap-4">
            <div
              data-testid="speaking-character-avatar"
              className="w-16 h-16 rounded-2xl bg-slate-900 border-2 border-cyan-500/40 flex items-center justify-center text-4xl shrink-0 shadow-lg"
            >
              {currentExercise.personaAvatar}
            </div>

            <div
              data-testid="speaking-speech-bubble"
              className="relative flex-1 rounded-3xl bg-slate-900 border-2 border-slate-800 p-5 space-y-3 shadow-xl"
            >
              <div className="flex flex-wrap items-center gap-3">
                {/* Primary Audio Speaker Button */}
                <button
                  type="button"
                  data-testid="speaking-bubble-audio-btn"
                  onClick={() =>
                    handleSpeakPrompt(
                      currentExercise.targetSentence,
                      country.langCode,
                      false
                    )
                  }
                  className="w-11 h-11 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 flex items-center justify-center text-lg font-black transition shadow-md shrink-0"
                  title="Listen to target sentence"
                >
                  <i className="fa-solid fa-volume-high"></i>
                </button>

                {/* Turtle Slow Audio Button */}
                <button
                  type="button"
                  data-testid="speaking-bubble-slow-audio-btn"
                  onClick={() =>
                    handleSpeakPrompt(
                      currentExercise.targetSentence,
                      country.langCode,
                      true
                    )
                  }
                  className="px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-xs font-bold transition shrink-0"
                  title="Listen slowly (0.5x)"
                >
                  🐢 0.5×
                </button>

                {/* Target Sentence with Dotted Underlines & Dynamic Blue Recognition Highlighting */}
                <div
                  data-testid="speaking-target-words-container"
                  className="flex flex-wrap items-baseline gap-x-2.5 gap-y-2"
                >
                  {currentExercise.wordHints.map((wh, wIdx) => {
                    const isRecognizedBlue = highlightedWordIndices.includes(wIdx);
                    const isHintOpen = activeHintWordIdx === wIdx;
                    return (
                      <div key={wIdx} className="relative inline-block">
                        <button
                          type="button"
                          data-testid={`speaking-word-${wIdx}`}
                          data-recognized={isRecognizedBlue ? 'true' : 'false'}
                          onClick={() => {
                            setActiveHintWordIdx(isHintOpen ? null : wIdx);
                            handleSpeakPrompt(wh.cleanWord, country.langCode, false);
                          }}
                          className={`text-xl sm:text-2xl font-extrabold px-1.5 py-0.5 rounded-lg border-b-2 border-dotted transition-all duration-200 ${
                            isRecognizedBlue
                              ? 'bg-cyan-500/25 text-cyan-300 border-cyan-400 shadow-sm shadow-cyan-500/20'
                              : isHintOpen
                                ? 'bg-slate-800 text-sky-300 border-sky-400'
                                : 'text-white border-slate-400 hover:text-cyan-200 hover:border-cyan-300'
                          }`}
                        >
                          {wh.word}
                        </button>

                        {/* Tap-to-View Dotted Underline Hint Popover */}
                        {isHintOpen && (
                          <div
                            data-testid={`speaking-word-hint-popover-${wIdx}`}
                            className="absolute left-0 top-full mt-2 z-30 min-w-[180px] rounded-2xl bg-slate-950 border border-cyan-500/50 p-3 shadow-2xl space-y-1 text-left"
                          >
                            <div className="text-xs font-extrabold text-cyan-300">
                              {wh.cleanWord}
                            </div>
                            <div className="text-[11px] font-mono text-amber-300">
                              /{wh.phonetic}/
                            </div>
                            <div className="text-xs font-bold text-emerald-300 border-t border-slate-800 pt-1">
                              EN: {wh.meaningEn}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
                <span className="font-mono text-amber-300">
                  /{currentExercise.targetPhonetic}/
                </span>
                <span className="text-slate-400">
                  Meaning: <span className="text-slate-200 font-semibold">&ldquo;{currentExercise.englishSentence}&rdquo;</span>
                </span>
              </div>
            </div>
          </div>

          {/* Center Tap-to-Speak Microphone Action Area */}
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col items-center justify-center space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                data-testid="speaking-tap-to-speak-btn"
                onClick={handleToggleSpeakingMic}
                className={`px-8 py-4 rounded-2xl font-black text-sm tracking-wide transition flex items-center gap-3 shadow-lg ${
                  isRecording
                    ? 'bg-rose-500 text-white animate-pulse shadow-rose-500/30'
                    : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-cyan-400/20'
                }`}
              >
                <i className={`fa-solid ${isRecording ? 'fa-stop' : 'fa-microphone'} text-lg`}></i>
                <span>
                  {isRecording
                    ? `LISTENING... (${voiceDb} dB · ${voiceHz} Hz)`
                    : 'TAP TO SPEAK'}
                </span>
              </button>

              <button
                type="button"
                data-testid="speaking-simulate-recognition-btn"
                onClick={() =>
                  animateBlueWordHighlights(currentExercise.targetSentence)
                }
                className="px-4 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-extrabold transition"
              >
                ⚡ Simulate Speech Recognition
              </button>

              {recordedAudioUrl && (
                <button
                  type="button"
                  onClick={() =>
                    playRecordedUserAudio(
                      recordedAudioUrl,
                      currentExercise.targetSentence,
                      country.langCode
                    )
                  }
                  className="px-4 py-4 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold transition"
                >
                  🔊 Replay My Voice
                </button>
              )}
            </div>

            {speakingAccuracy !== null && (
              <div
                data-testid="speaking-recognition-feedback"
                className="w-full max-w-xl rounded-2xl bg-cyan-950/40 border border-cyan-500/50 p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-black text-cyan-300">
                    ✓ Speech Recognized · {speakingAccuracy}% Phonetic Match
                  </div>
                  <p className="text-xs text-slate-200 mt-0.5">
                    {speakingFeedback}
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="speaking-continue-btn"
                  onClick={handleNextExercise}
                  className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs transition"
                >
                  CONTINUE →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SCREEN 2: WORD-BANK TRANSLATION ("Translate this sentence") ==================== */}
      {exerciseType === 'translation' && (
        <div
          data-testid="translation-exercise-screen"
          className="space-y-6 py-2"
        >
          <div className="flex items-center justify-between gap-2">
            <h3
              data-testid="translation-exercise-title"
              className="text-2xl font-black text-white tracking-tight"
            >
              Translate this sentence
            </h3>
            <button
              type="button"
              data-testid="word-bank-autofill-btn"
              onClick={handleAutoFillCorrectTiles}
              className="text-xs font-bold text-cyan-400 hover:underline"
            >
              Auto-Fill Correct Tiles
            </button>
          </div>

          {/* Character Avatar beside Speech Bubble with Audio Icon & Highlighted Prompt Text */}
          <div className="flex items-start gap-4">
            <div
              data-testid="translation-character-avatar"
              className="w-16 h-16 rounded-2xl bg-slate-900 border-2 border-amber-500/40 flex items-center justify-center text-4xl shrink-0 shadow-lg"
            >
              {currentExercise.personaAvatar}
            </div>

            <div
              data-testid="translation-speech-bubble"
              className="flex-1 rounded-3xl bg-slate-900 border-2 border-slate-800 p-5 flex items-center gap-4 shadow-xl"
            >
              <button
                type="button"
                data-testid="translation-bubble-audio-btn"
                onClick={() =>
                  handleSpeakPrompt(
                    currentExercise.promptText,
                    currentExercise.promptLangCode,
                    false
                  )
                }
                className="w-11 h-11 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 flex items-center justify-center text-lg font-black transition shadow-md shrink-0"
                title="Hear prompt sentence"
              >
                <i className="fa-solid fa-volume-high"></i>
              </button>

              <div className="space-y-1">
                <div
                  data-testid="translation-prompt-text"
                  className="text-lg sm:text-xl font-extrabold text-cyan-200 underline decoration-dotted decoration-slate-500 underline-offset-4"
                >
                  {currentExercise.promptText}
                </div>
                <div className="text-xs font-mono text-slate-400">
                  {currentExercise.translationDirection === 'target-to-en'
                    ? `Select the English words below to translate from ${country.langName}`
                    : `Select the ${country.langName} words below to translate from English`}
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Answer Lines in the Center */}
          <div
            data-testid="translation-answer-lines"
            className="rounded-2xl bg-slate-900/50 border border-slate-800/80 px-4 py-3 space-y-2"
          >
            <div className="min-h-[54px] border-b-2 border-slate-700 pb-2 flex flex-wrap items-center gap-2">
              {selectedTiles.length === 0 ? (
                <span className="text-xs text-slate-500 select-none">
                  Tap word tiles from the bank below to assemble your translation on these lines...
                </span>
              ) : (
                selectedTiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    data-testid={`answer-line-tile-${tile.id}`}
                    onClick={() => handleRemoveAnswerTile(tile.id)}
                    className="px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-cyan-400/60 border-b-4 border-b-slate-950 text-sm font-extrabold text-white transition shadow-md"
                  >
                    {tile.text}
                  </button>
                ))
              )}
            </div>
            <div className="min-h-[38px] border-b-2 border-slate-800"></div>
          </div>

          {/* Bottom Word Bank of Selectable Rounded Word Tiles */}
          <div
            data-testid="translation-word-bank"
            className="flex flex-wrap items-center justify-center gap-2.5 pt-2"
          >
            {currentExercise.wordBankTiles.map((tile) => {
              const isPlaced = selectedTileIds.includes(tile.id);
              if (isPlaced) {
                return (
                  <div
                    key={tile.id}
                    data-testid={`word-bank-placeholder-${tile.id}`}
                    className="px-4 py-2 rounded-2xl bg-slate-900 border-2 border-slate-800/70 text-sm font-extrabold text-transparent select-none"
                  >
                    {tile.text}
                  </div>
                );
              }
              return (
                <button
                  key={tile.id}
                  type="button"
                  data-testid={`word-bank-tile-${tile.id}`}
                  onClick={() => handleTapBankTile(tile.id)}
                  className="px-4 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 border-b-4 border-b-slate-950 text-sm font-extrabold text-slate-100 hover:text-cyan-300 transition active:translate-y-0.5"
                >
                  {tile.text}
                </button>
              );
            })}
          </div>

          {/* Check / Continue Primary Cyan Action Button */}
          <div className="pt-2 space-y-3">
            {translationCheckStatus !== 'idle' && (
              <div
                data-testid="translation-check-banner"
                className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                  translationCheckStatus === 'correct'
                    ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-200'
                    : 'bg-rose-950/40 border-rose-500/60 text-rose-200'
                }`}
              >
                <div className="text-xs font-extrabold">
                  {translationCheckStatus === 'correct'
                    ? `✓ Awesome! "${currentExercise.expectedAnswerTokens.join(' ')}"`
                    : `Correct answer: "${currentExercise.expectedAnswerTokens.join(' ')}"`}
                </div>
                <button
                  type="button"
                  onClick={handleNextExercise}
                  className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs transition"
                >
                  NEXT EXERCISE →
                </button>
              </div>
            )}

            <button
              type="button"
              data-testid="translation-check-btn"
              onClick={
                translationCheckStatus === 'correct'
                  ? handleNextExercise
                  : handleCheckWordBankAnswer
              }
              disabled={selectedTiles.length === 0}
              className="w-full py-3.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-black text-sm tracking-wider uppercase transition shadow-lg"
            >
              {translationCheckStatus === 'correct'
                ? 'CONTINUE'
                : 'CHECK ANSWER'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InteractiveSpeakingAndTranslationStudio;
