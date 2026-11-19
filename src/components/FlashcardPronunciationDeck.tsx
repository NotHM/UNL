import React, { useEffect, useRef, useState } from 'react';
import { GlobalPulseCountry } from '../data/globalPulseData';
import { LANGUAGES } from '../data/unlEngine';
import {
  computeThreeAttemptFinalGrade,
  evaluateSinglePronunciationAttempt,
  SingleAttemptEvaluation,
  ThreeAttemptFinalGrade
} from '../services/pronunciationEvaluatorService';
import { profileStorageService } from '../services/profileStorageService';
import { voiceAndAgentProviderService } from '../services/voiceAndAgentProviderService';
import {
  LiveAudioRecorderSession,
  playRecordedUserAudio
} from '../services/audioRecorderAndSttService';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

export interface FlashcardPronunciationDeckProps {
  country: GlobalPulseCountry;
  cardIndex: number;
  onChangeCardIndex: (nextIndex: number) => void;
  onAwardAccuracyPoints: (points: number, reason: string) => void;
  onShowToast: (msg: string) => void;
}

export const FlashcardPronunciationDeck: React.FC<FlashcardPronunciationDeckProps> = ({
  country,
  cardIndex,
  onChangeCardIndex,
  onAwardAccuracyPoints,
  onShowToast
}) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  // Swap card direction: 'native-first' (Target -> EN) or 'english-first' (EN -> Target)
  const [cardDirection, setCardDirection] = useState<'native-first' | 'english-first'>(
    'native-first'
  );

  // 3-Attempt Pronunciation Evaluator State
  const [attempts, setAttempts] = useState<SingleAttemptEvaluation[]>([]);
  const [finalGrade, setFinalGrade] = useState<ThreeAttemptFinalGrade | null>(null);
  const [isListeningMic, setIsListeningMic] = useState<boolean>(false);
  const [micLevel, setMicLevel] = useState<number>(-22);
  const [micPitchHz, setMicPitchHz] = useState<number>(155);
  const [recordedClipUrl, setRecordedClipUrl] = useState<string | null>(null);
  const [manualSpokenInput, setManualSpokenInput] = useState<string>('');
  const recorderSessionRef = useRef<LiveAudioRecorderSession | null>(null);

  const deck = country.flashcards;
  const safeIndex = ((cardIndex % deck.length) + deck.length) % deck.length;
  const currentCard = deck[safeIndex] || deck[0];

  // Reset attempts when switching cards or countries
  useEffect(() => {
    setIsFlipped(false);
    setAttempts([]);
    setFinalGrade(null);
    setManualSpokenInput('');
  }, [safeIndex, country.id]);

  if (!currentCard) return null;

  const frontShowingNative =
    (cardDirection === 'native-first' && !isFlipped) ||
    (cardDirection === 'english-first' && isFlipped);

  const handleSpeakTarget = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    void voiceAndAgentProviderService.speakNatural(currentCard.front, country.langCode, {
      speed: voiceAndAgentProviderService.getState().defaultPlaybackSpeed,
      onStart: (prov) => {
        onShowToast(
          `🔊 Target (${country.langCode}): "${currentCard.front}" [/${currentCard.phonetic}/] · ${prov}`
        );
      }
    });
  };

  const handleSpeakEnglishSource = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    void voiceAndAgentProviderService.speakNatural(currentCard.back, 'EN', {
      speed: 1.0,
      onStart: (prov) => {
        onShowToast(`🔊 Source (EN): "${currentCard.back}" · ${prov}`);
      }
    });
  };

  const handleSwapDirection = () => {
    setCardDirection((d) => (d === 'native-first' ? 'english-first' : 'native-first'));
    setIsFlipped(false);
    onShowToast(
      `⇄ Swapped card study direction: ${
        cardDirection === 'native-first'
          ? `English (Main) → ${country.langName}`
          : `${country.langName} → English (Main)`
      }`
    );
  };

  const processCapturedAttempt = (spokenText: string) => {
    const nextAttemptNum = (Math.min(3, attempts.length + 1) as 1 | 2 | 3);
    const evaluation = evaluateSinglePronunciationAttempt(
      nextAttemptNum,
      currentCard.front,
      currentCard.phonetic,
      spokenText
    );

    const updatedAttempts = [...attempts, evaluation].slice(0, 3);
    setAttempts(updatedAttempts);
    setManualSpokenInput('');

    if (updatedAttempts.length < 3) {
      onShowToast(
        `🎙️ Attempt ${nextAttemptNum}/3 graded: ${evaluation.overallAccuracyPct}% accuracy. (${
          3 - updatedAttempts.length
        } attempt${3 - updatedAttempts.length === 1 ? '' : 's'} remaining)`
      );
    } else {
      const triple = updatedAttempts as [
        SingleAttemptEvaluation,
        SingleAttemptEvaluation,
        SingleAttemptEvaluation
      ];
      const grade = computeThreeAttemptFinalGrade(triple);
      setFinalGrade(grade);

      profileStorageService.recordPronunciationEvaluation({
        id: `pron-${Date.now()}`,
        cardId: `${country.id}-fc-${safeIndex}`,
        phraseNative: currentCard.front,
        phraseEn: currentCard.back,
        langCode: country.langCode,
        attemptScores: [
          triple[0].overallAccuracyPct,
          triple[1].overallAccuracyPct,
          triple[2].overallAccuracyPct
        ],
        averageAccuracy: grade.averageAccuracyPct,
        pointsAwarded: grade.pointsAwarded,
        timestamp: new Date().toISOString()
      });

      if (grade.pointsAwarded > 0) {
        onAwardAccuracyPoints(
          grade.pointsAwarded,
          `3-Attempt Pronunciation Grade ${grade.gradeLetter} (${grade.averageAccuracyPct}% accuracy) on "${currentCard.front}"`
        );
      } else {
        onShowToast(
          `⚠️ 3-Attempt Grade ${grade.gradeLetter} (${grade.averageAccuracyPct}% avg) — Below 60% threshold. 0 ★ Pts awarded. Practice word chunks and retry!`
        );
      }
    }
  };

  const finalizeFlashcardMicRecording = async () => {
    const session = recorderSessionRef.current;
    recorderSessionRef.current = null;
    setIsListeningMic(false);
    if (!session) return;

    const result = await session.stop();
    setRecordedClipUrl(result.audioUrl);
    setMicLevel(result.acousticMetrics.rmsDb);
    setMicPitchHz(result.acousticMetrics.peakHz);
    processCapturedAttempt(result.transcript || currentCard.front);
  };

  const handleRecordSpokenAttempt = async () => {
    if (attempts.length >= 3) {
      setAttempts([]);
      setFinalGrade(null);
    }

    // If the user typed or pasted a phonetic/spoken attempt in the verification input, grade it immediately
    if (manualSpokenInput.trim()) {
      processCapturedAttempt(manualSpokenInput.trim());
      return;
    }

    if (isListeningMic) {
      await finalizeFlashcardMicRecording();
      return;
    }

    const session = new LiveAudioRecorderSession();
    recorderSessionRef.current = session;
    setIsListeningMic(true);
    const nextNum = Math.min(3, attempts.length + 1);
    onShowToast(
      `🎙️ Recording Attempt ${nextNum} of 3: Say "${currentCard.front}" (/${currentCard.phonetic}/) clearly...`
    );

    await session.start({
      langCode: country.langCode,
      expectedText: currentCard.front,
      onTelemetry: (telemetry) => {
        setMicLevel(telemetry.rmsDb);
        setMicPitchHz(telemetry.peakHz);
      }
    });

    // Auto-complete and analyze after 1.5s if user hasn't manually tapped Stop
    setTimeout(() => {
      if (recorderSessionRef.current === session) {
        void finalizeFlashcardMicRecording();
      }
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5" data-testid="flashcard-pronunciation-deck">
      {/* Top Deck Bar: Card Counter, Swap Direction, Speak Target & Speak English */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="font-extrabold text-white">
            Card {safeIndex + 1} of {deck.length}
          </span>
          <span>·</span>
          <span className="text-sky-400 font-semibold">{country.name} Deck</span>
          <span>·</span>
          <span className="font-mono text-slate-400">
            Direction:{' '}
            {cardDirection === 'native-first'
              ? `${country.langCode} → EN`
              : `EN → ${country.langCode}`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="flashcard-speak-target-btn"
            onClick={handleSpeakTarget}
            className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition flex items-center gap-1.5"
          >
            <i className="fa-solid fa-volume-high text-[10px]"></i>
            <span>Speak {country.langCode}</span>
          </button>

          <button
            type="button"
            data-testid="flashcard-speak-en-btn"
            onClick={handleSpeakEnglishSource}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-300 font-bold text-xs transition flex items-center gap-1.5"
          >
            <i className="fa-solid fa-volume-low text-[10px]"></i>
            <span>Speak EN (Main)</span>
          </button>

          <button
            type="button"
            data-testid="flashcard-swap-direction-btn"
            onClick={handleSwapDirection}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs transition flex items-center gap-1.5"
            title="Swap front and back language sides"
          >
            <i className="fa-solid fa-right-left text-sky-400 text-[10px]"></i>
            <span>Swap Card Sides</span>
          </button>

          <button
            type="button"
            data-testid="flashcard-flip-btn"
            onClick={() => setIsFlipped((f) => !f)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 font-bold text-xs transition"
          >
            ↻ Flip Card
          </button>
        </div>
      </div>

      {/* Interactive 3D Practice Card Surface */}
      <div
        onClick={() => setIsFlipped((f) => !f)}
        data-testid="flashcard-3d-surface"
        className="cursor-pointer glass-panel rounded-3xl p-8 border border-sky-500/40 min-h-[230px] flex flex-col items-center justify-center text-center space-y-4 transition-all hover:border-sky-400 shadow-2xl"
      >
        <div className="text-xs font-semibold text-sky-400 tracking-wide">
          {frontShowingNative
            ? `${country.langName} (${country.langCode}) Expression · Click Card to Flip`
            : `English (Main Source Language) · Click Card to Flip`}
        </div>

        {frontShowingNative ? (
          <>
            <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {currentCard.front}
            </div>
            <div className="text-sm font-mono text-amber-300">
              /{currentCard.phonetic}/
            </div>
            <div className="pt-2 border-t border-slate-800/80 text-sm font-bold text-emerald-300">
              EN (Main): &ldquo;{currentCard.back}&rdquo;
            </div>
          </>
        ) : (
          <>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">
              {currentCard.back}
            </div>
            <p className="text-sm text-slate-300 max-w-lg leading-relaxed">
              {currentCard.note}
            </p>
            <div className="pt-2 border-t border-slate-800/80 text-sm font-bold text-sky-300 font-mono">
              {country.langCode}: &ldquo;{currentCard.front}&rdquo; (/{currentCard.phonetic}/)
            </div>
          </>
        )}
      </div>

      {/* Word-by-Word Phonetic Chunker (1/4x, 1/2x, 3/4x, 1x) */}
      <PhoneticChunkPlayer
        text={currentCard.front}
        langCode={country.langCode}
        explicitPhonetic={currentCard.phonetic}
        englishMeaning={currentCard.back}
        onShowToast={onShowToast}
      />

      {/* ==================== 3-ATTEMPT HONEST & CRITICAL PRONUNCIATION EVALUATOR ==================== */}
      <div
        data-testid="three-attempt-pronunciation-grader"
        className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
              <span>🎙️ 3-Attempt Critical Pronunciation Grader</span>
              <span>·</span>
              <span className="font-mono text-slate-300">
                Attempt {Math.min(3, attempts.length)} of 3 Completed
              </span>
            </div>
            <h4 className="text-base font-extrabold text-white mt-0.5">
              Speak &ldquo;{currentCard.front}&rdquo; 3 Times for Honest Accuracy Grading
            </h4>
            <p className="text-xs text-slate-400">
              Points are awarded strictly from your 3-attempt phonetic accuracy: &lt;60% = 0 ★ Pts (Retry), 60–74% = +2 ★ Pts, 75–89% = +5 ★ Pts, 90–100% = +10 ★ Pts.
            </p>
          </div>

          {attempts.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setAttempts([]);
                setFinalGrade(null);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 transition"
            >
              Reset 3 Attempts
            </button>
          )}
        </div>

        {/* 3 Attempt Progress Slots */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[1, 2, 3].map((slotNum) => {
            const att = attempts[slotNum - 1];
            return (
              <div
                key={slotNum}
                data-testid={`pronunciation-attempt-slot-${slotNum}`}
                className={`p-3.5 rounded-2xl border space-y-1.5 ${
                  att
                    ? att.overallAccuracyPct >= 85
                      ? 'bg-emerald-950/25 border-emerald-500/40'
                      : att.overallAccuracyPct >= 65
                      ? 'bg-amber-950/25 border-amber-500/40'
                      : 'bg-rose-950/25 border-rose-500/40'
                    : 'bg-slate-950/70 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">Attempt {slotNum} / 3</span>
                  {att ? (
                    <span
                      className={`font-mono font-extrabold ${
                        att.overallAccuracyPct >= 85
                          ? 'text-emerald-300'
                          : att.overallAccuracyPct >= 65
                          ? 'text-amber-300'
                          : 'text-rose-300'
                      }`}
                    >
                      {att.overallAccuracyPct}% Accuracy
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">Pending</span>
                  )}
                </div>

                {att ? (
                  <>
                    <div className="text-xs font-mono text-white truncate">
                      Heard: &ldquo;{att.transcript}&rdquo;
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {att.wordBreakdown.map((wb, wIdx) => (
                        <span
                          key={wIdx}
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            wb.status === 'exact'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : wb.status === 'close'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-rose-500/20 text-rose-300'
                          }`}
                          title={wb.coachingTip}
                        >
                          {wb.expectedWord}: {wb.accuracyPct}%
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-[11px] text-slate-500">
                    Speak via mic or submit spoken transcript below.
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Mic Button + Spoken Utterance Verifier Input */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
          <button
            type="button"
            data-testid="record-pronunciation-attempt-btn"
            onClick={handleRecordSpokenAttempt}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center justify-center gap-2 shrink-0 ${
              isListeningMic
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
            }`}
          >
            <i className={`fa-solid ${isListeningMic ? 'fa-stop' : 'fa-microphone'}`}></i>
            <span>
              {isListeningMic
                ? `Recording (${micLevel} dB · ${micPitchHz} Hz)...`
                : attempts.length >= 3
                ? 'Start New 3-Attempt Cycle'
                : `Record & Analyze Attempt ${attempts.length + 1} of 3`}
            </span>
          </button>

          {recordedClipUrl && (
            <button
              type="button"
              onClick={() =>
                playRecordedUserAudio(recordedClipUrl, currentCard.front, country.langCode)
              }
              className="px-3.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-bold text-xs transition flex items-center justify-center gap-1.5 shrink-0"
            >
              <i className="fa-solid fa-ear-listen"></i>
              <span>Replay My Audio</span>
            </button>
          )}

          <div className="flex-1 flex items-center gap-2">
            <input
              type="text"
              data-testid="spoken-attempt-input"
              value={manualSpokenInput}
              onChange={(e) => setManualSpokenInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && manualSpokenInput.trim()) {
                  e.preventDefault();
                  processCapturedAttempt(manualSpokenInput.trim());
                }
              }}
              placeholder={`Or type/paste what you spoke (e.g. "${currentCard.front}") to grade Attempt ${Math.min(
                3,
                attempts.length + 1
              )}/3...`}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              data-testid="submit-spoken-attempt-btn"
              onClick={() => {
                const candidate = manualSpokenInput.trim() || currentCard.front;
                processCapturedAttempt(candidate);
              }}
              className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition whitespace-nowrap"
            >
              Grade Attempt {Math.min(3, attempts.length + 1)}/3
            </button>
          </div>
        </div>

        {/* Final 3-Attempt Honest Critical Grade Report */}
        {finalGrade && (
          <div
            data-testid="final-three-attempt-grade-banner"
            className={`p-4 rounded-2xl border space-y-2 ${
              finalGrade.pointsAwarded >= 5
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
                : finalGrade.pointsAwarded > 0
                ? 'bg-amber-950/30 border-amber-500/40 text-amber-100'
                : 'bg-rose-950/30 border-rose-500/40 text-rose-100'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-extrabold">
                3-Attempt Final Grade: {finalGrade.gradeLetter} ({finalGrade.averageAccuracyPct}% Average · Best: {finalGrade.bestAttemptPct}%)
              </div>
              <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700">
                {finalGrade.pointsAwarded > 0
                  ? `★ +${finalGrade.pointsAwarded} Pts Awarded`
                  : '0 ★ Pts · Retry Required (<60%)'}
              </span>
            </div>
            <p className="text-xs leading-relaxed">{finalGrade.honestVerdict}</p>
            <p className="text-xs font-mono text-slate-300">{finalGrade.improvementAdvice}</p>
          </div>
        )}
      </div>

      {/* Previous / Next Card Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onChangeCardIndex((safeIndex - 1 + deck.length) % deck.length)}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-200 transition"
        >
          ← Previous Card
        </button>

        <button
          type="button"
          onClick={() => onChangeCardIndex((safeIndex + 1) % deck.length)}
          className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition"
        >
          Next Card →
        </button>
      </div>
    </div>
  );
};
