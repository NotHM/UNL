import React, { useMemo, useState } from 'react';
import {
  CefrDetailedBand,
  DETAILED_CEFR_CURRICULUM,
  resolveElaboratedSubLevel
} from '../data/cefrCurriculumData';
import { GlobalPulseCountry } from '../data/globalPulseData';
import { profileStorageService } from '../services/profileStorageService';
import {
  computeThreeAttemptFinalGrade,
  evaluateSinglePronunciationAttempt,
  SingleAttemptEvaluation
} from '../services/pronunciationEvaluatorService';
import {
  PLAYBACK_SPEED_MENU,
  PlaybackSpeedOption,
  voiceAndAgentProviderService
} from '../services/voiceAndAgentProviderService';
import {
  LiveAudioRecorderSession,
  playRecordedUserAudio
} from '../services/audioRecorderAndSttService';
import { InteractiveSpeakingAndTranslationStudio } from './InteractiveSpeakingAndTranslationStudio';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

export type SubLevelStepTab =
  | 'overview'
  | 'lexicon'
  | 'dialogue'
  | 'practice'
  | 'mastery';

export interface SubLevelInteractiveViewProps {
  country: GlobalPulseCountry;
  srcLang: string;
  selectedBandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  selectedSubLevelId: string;
  onSelectBandAndSubLevel: (
    bandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2',
    subLevelId: string
  ) => void;
  onCloseSubLevelView: () => void;
  onEarnPoints: (pts: number, reason: string) => void;
  onShowToast: (msg: string) => void;
}

export const SubLevelInteractiveView: React.FC<SubLevelInteractiveViewProps> = ({
  country,
  srcLang,
  selectedBandCefr,
  selectedSubLevelId,
  onSelectBandAndSubLevel,
  onCloseSubLevelView,
  onEarnPoints,
  onShowToast
}) => {
  const [activeStepTab, setActiveStepTab] = useState<SubLevelStepTab>('overview');
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [questAnswers, setQuestAnswers] = useState<Record<number, number>>({});
  const [activeQuestIdx, setActiveQuestIdx] = useState<number>(0);
  const [showAllQuestQuestions, setShowAllQuestQuestions] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<SingleAttemptEvaluation[]>([]);
  const [customSpokenInput, setCustomSpokenInput] = useState<string>('');
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [voiceDb, setVoiceDb] = useState<number>(-21);
  const [voiceHz, setVoiceHz] = useState<number>(156);
  const [recordedVoiceUrl, setRecordedVoiceUrl] = useState<string | null>(null);
  const subLevelRecorderRef = React.useRef<LiveAudioRecorderSession | null>(null);
  const [selectedSpeed, setSelectedSpeed] = useState<PlaybackSpeedOption>(
    () => voiceAndAgentProviderService.getState().defaultPlaybackSpeed || 1.0
  );

  const activeBand: CefrDetailedBand = useMemo(
    () =>
      DETAILED_CEFR_CURRICULUM.find((b) => b.cefr === selectedBandCefr) ||
      DETAILED_CEFR_CURRICULUM[0],
    [selectedBandCefr]
  );

  const activeSubDomain = useMemo(
    () =>
      activeBand.subDomains.find((s) => s.id === selectedSubLevelId) ||
      activeBand.subDomains[0],
    [activeBand, selectedSubLevelId]
  );

  const elaborated = useMemo(
    () => resolveElaboratedSubLevel(activeSubDomain, activeBand, country.langCode),
    [activeSubDomain, activeBand, country.langCode]
  );

  const completedSubLevels =
    profileStorageService.getActiveProfile().completedSubLevels || [];
  const subLevelCompletionKey = `${country.id}:${elaborated.id}`;
  const isSubLevelCompleted = completedSubLevels.includes(subLevelCompletionKey);

  const resetMasteryStateForSubLevel = (
    bandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2',
    subId: string
  ) => {
    setSelectedAnswerIdx(null);
    setQuestAnswers({});
    setActiveQuestIdx(0);
    setAttempts([]);
    setCustomSpokenInput('');
    onSelectBandAndSubLevel(bandCefr, subId);
  };

  const handleSpeedSelect = (speed: PlaybackSpeedOption) => {
    setSelectedSpeed(speed);
    voiceAndAgentProviderService.setDefaultPlaybackSpeed(speed);
  };

  const handleRecordPronunciationAttempt = (simulatedTranscript?: string) => {
    if (attempts.length >= 3) return;
    const targetFrame = elaborated.fieldFrames[0];
    const spokenText = (simulatedTranscript ?? customSpokenInput).trim();
    if (!spokenText) {
      onShowToast('Speak or enter your pronunciation attempt first.');
      return;
    }
    const nextAttemptNum = (attempts.length + 1) as 1 | 2 | 3;
    const evalResult = evaluateSinglePronunciationAttempt(
      nextAttemptNum,
      targetFrame.native,
      targetFrame.phonetic,
      spokenText
    );
    const updated = [...attempts, evalResult];
    setAttempts(updated);

    if (updated.length === 3) {
      const finalGrade = computeThreeAttemptFinalGrade([
        updated[0],
        updated[1],
        updated[2]
      ]);
      if (finalGrade.pointsAwarded > 0) {
        profileStorageService.recordSubLevelCompletion(
          subLevelCompletionKey,
          finalGrade.pointsAwarded + elaborated.rewardPoints,
          1
        );
        onEarnPoints(
          finalGrade.pointsAwarded + elaborated.rewardPoints,
          `Mastered ${elaborated.subLevelCode} (${finalGrade.averageAccuracyPct}% Pronunciation)`
        );
      } else {
        onShowToast(
          `3-Attempt Average: ${finalGrade.averageAccuracyPct}%. Practice at 1/4× speed and retry to earn points.`
        );
      }
    } else {
      onShowToast(
        `Attempt ${nextAttemptNum}/3 Graded: ${evalResult.overallAccuracyPct}% Accuracy`
      );
    }
  };

  const finalizeSubLevelVoiceRecord = async () => {
    const session = subLevelRecorderRef.current;
    subLevelRecorderRef.current = null;
    setIsRecordingVoice(false);
    if (!session) return;

    const targetFrame = elaborated.fieldFrames[0];
    const result = await session.stop();
    setRecordedVoiceUrl(result.audioUrl);
    setVoiceDb(result.acousticMetrics.rmsDb);
    setVoiceHz(result.acousticMetrics.peakHz);
    const transcript = result.transcript || targetFrame.native;
    setCustomSpokenInput(transcript);
    handleRecordPronunciationAttempt(transcript);
  };

  const handleToggleSubLevelMicRecord = async () => {
    if (attempts.length >= 3) {
      setAttempts([]);
    }
    if (isRecordingVoice) {
      await finalizeSubLevelVoiceRecord();
      return;
    }

    const targetFrame = elaborated.fieldFrames[0];
    const session = new LiveAudioRecorderSession();
    subLevelRecorderRef.current = session;
    setIsRecordingVoice(true);
    onShowToast(
      `🎙️ Recording "${targetFrame.native}" (${country.langCode}) via MediaRecorder + Web Audio...`
    );

    await session.start({
      langCode: country.langCode,
      expectedText: targetFrame.native,
      onTelemetry: (t) => {
        setVoiceDb(t.rmsDb);
        setVoiceHz(t.peakHz);
      },
      onInterimTranscript: (txt) => {
        if (txt.trim()) setCustomSpokenInput(txt);
      }
    });

    setTimeout(() => {
      if (subLevelRecorderRef.current === session) {
        void finalizeSubLevelVoiceRecord();
      }
    }, 1500);
  };

  const finalThreeAttemptSummary = useMemo(
    () =>
      attempts.length === 3
        ? computeThreeAttemptFinalGrade([attempts[0], attempts[1], attempts[2]])
        : null,
    [attempts]
  );

  // Compute next sub-level across the 10 sub-levels in this tier (or next tier)
  const currentSubIndex = activeBand.subDomains.findIndex(
    (s) => s.id === activeSubDomain.id
  );
  const nextSubDomain =
    currentSubIndex >= 0 && currentSubIndex + 1 < activeBand.subDomains.length
      ? activeBand.subDomains[currentSubIndex + 1]
      : null;

  return (
    <div
      data-testid="dedicated-sublevel-interactive-view"
      className="space-y-6"
    >
      {/* Top Tier & 10-Sub-Level Switcher Header */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="font-extrabold text-sky-400">
                {activeBand.badgeLabel}
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-amber-300 font-bold">
                Sub-Level {elaborated.subLevelNumber} of {activeBand.subDomains.length} ({elaborated.subLevelCode})
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300">{elaborated.scoreAnchor}</span>
              {isSubLevelCompleted && (
                <>
                  <span className="text-slate-500">·</span>
                  <span className="text-emerald-400 font-bold">✓ Completed</span>
                </>
              )}
            </div>
            <h3 className="text-xl font-extrabold text-white">
              {elaborated.subLevelCode} · {elaborated.title}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              {elaborated.description}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="back-to-curriculum-overview-btn"
              onClick={onCloseSubLevelView}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition"
            >
              ← All Curriculum Tiers
            </button>
          </div>
        </div>

        {/* All 8 CEFR Levels Selector Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono uppercase text-slate-400 mr-1">
            Level:
          </span>
          {DETAILED_CEFR_CURRICULUM.map((band) => {
            const isSelected = band.cefr === activeBand.cefr;
            return (
              <button
                key={band.cefr}
                type="button"
                data-testid={`sublevel-band-select-${band.cefr}`}
                onClick={() =>
                  resetMasteryStateForSubLevel(band.cefr, band.subDomains[0].id)
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                  isSelected
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {band.cefr} (10)
              </button>
            );
          })}
        </div>

        {/* 10 Sub-Levels Pill Track (X.1 through X.10) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-bold uppercase tracking-wider">
              {activeBand.badgeLabel} · Select Any of the 10 Sub-Levels:
            </span>
            <span className="font-mono text-sky-400">
              Cached Natural Voice · Speed: {selectedSpeed}×
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {activeBand.subDomains.map((sub, idx) => {
              const num = sub.subLevelNumber || idx + 1;
              const code =
                sub.subLevelCode ||
                (activeBand.cefr === 'UL1'
                  ? `UL 1.${num}`
                  : activeBand.cefr === 'UL2'
                    ? `UL 2.${num}`
                    : `${activeBand.cefr}.${num}`);
              const isCurrent = sub.id === activeSubDomain.id;
              const isDone = completedSubLevels.includes(`${country.id}:${sub.id}`);

              return (
                <button
                  key={sub.id}
                  type="button"
                  data-testid={`sublevel-pill-${sub.id}`}
                  onClick={() => resetMasteryStateForSubLevel(activeBand.cefr, sub.id)}
                  className={`px-2.5 py-2 rounded-xl border text-left transition flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-sky-500 text-slate-950 border-sky-400 font-extrabold shadow-sm'
                      : isDone
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200 hover:bg-emerald-950/50'
                        : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between w-full text-[11px] font-mono font-bold">
                    <span>{code}</span>
                    {isDone && <span>✓</span>}
                  </div>
                  <div
                    className={`text-[10px] truncate mt-0.5 ${
                      isCurrent ? 'text-slate-950 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    {sub.title.includes('•') ? sub.title.split('•')[1].trim() : sub.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Interactive Step Tabs inside the Sub-Level View */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'overview', label: '1. Overview & Field Phrases' },
                { id: 'lexicon', label: '2. Core Lexicon & Chunks (6)' },
                { id: 'dialogue', label: '3. Situational Dialogue Drill' },
                { id: 'practice', label: '4. Speaking & Word-Bank Studio' },
                { id: 'mastery', label: `5. 10-Question Quest (${elaborated.questQuestions.length} Qs) & 3× Pronunciation` }
              ] as Array<{ id: SubLevelStepTab; label: string }>
            ).map((step) => (
              <button
                key={step.id}
                type="button"
                data-testid={`sublevel-step-${step.id}`}
                onClick={() => setActiveStepTab(step.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeStepTab === step.id
                    ? 'bg-cyan-400 text-slate-950 font-extrabold'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>

          {/* Global Speed Quick Bar (Uses Cached Audio with Zero Extra API Calls) */}
          <div className="flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-slate-400 mr-1">SPEED:</span>
            {PLAYBACK_SPEED_MENU.map((opt) => (
              <button
                key={opt.speed}
                type="button"
                onClick={() => handleSpeedSelect(opt.speed)}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-mono font-bold transition ${
                  selectedSpeed === opt.speed
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.fractionLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== STEP TAB 1: OVERVIEW & FIELD PHRASES ==================== */}
      {activeStepTab === 'overview' && (
        <div className="space-y-5" data-testid="sublevel-panel-overview">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-4 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Functional Can-Do Target
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {elaborated.canDoStatement}
              </p>
            </div>
            <div className="glass-card rounded-2xl p-4 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                Grammatical &amp; Structural Focus
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {elaborated.grammarFocus}
              </p>
            </div>
            <div className="glass-card rounded-2xl p-4 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Cultural &amp; Pragmatic Register
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {elaborated.culturalPragmatics}
              </p>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-base font-extrabold text-white">
                  {elaborated.subLevelCode} Key Field Phrases ({srcLang} → {country.langName})
                </h4>
                <p className="text-xs text-slate-400">
                  All voice calls are cached in IndexedDB + server disk cache so replaying or changing speeds (1/4×, 1/2×, 3/4×, 1×) spends zero extra tokens.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStepTab('lexicon')}
                className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
              >
                Next: Core Lexicon →
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {elaborated.fieldFrames.map((frame, idx) => (
                <PhoneticChunkPlayer
                  key={idx}
                  text={frame.native}
                  langCode={country.langCode}
                  explicitPhonetic={frame.phonetic}
                  englishMeaning={frame.en}
                  label={`Speak Phrase ${idx + 1}`}
                  onEarnPoints={onEarnPoints}
                  onShowToast={onShowToast}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== STEP TAB 2: CORE LEXICON & WORD CHUNKS ==================== */}
      {activeStepTab === 'lexicon' && (
        <div
          className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-5"
          data-testid="sublevel-panel-lexicon"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-extrabold text-white">
                {elaborated.subLevelCode} Core Lexicon &amp; High-Frequency Word Chunks
              </h4>
              <p className="text-xs text-slate-400">
                Click any vocabulary card to hear its isolated neural pronunciation at {selectedSpeed}× speed (cached).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStepTab('dialogue')}
              className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
            >
              Next: Situational Dialogue →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {elaborated.coreLexicon.map((item, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-4 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-sky-400">
                      {item.pos}
                    </span>
                    <div className="text-base font-extrabold text-white mt-0.5">
                      {item.native}
                    </div>
                    <div className="text-xs font-mono text-amber-300 mt-0.5">
                      /{item.phonetic}/
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      void voiceAndAgentProviderService.speakNatural(
                        item.native,
                        country.langCode,
                        { speed: selectedSpeed }
                      );
                      onEarnPoints(1, `Practiced ${elaborated.subLevelCode} Lexicon: ${item.native}`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
                  >
                    🔊 {selectedSpeed}×
                  </button>
                </div>
                <div className="pt-2 border-t border-slate-800/80 text-xs text-emerald-300 font-semibold">
                  {srcLang} Meaning: {item.wordEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== STEP TAB 3: SITUATIONAL DIALOGUE DRILL ==================== */}
      {activeStepTab === 'dialogue' && (
        <div
          className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-5"
          data-testid="sublevel-panel-dialogue"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-extrabold text-white">
                {elaborated.subLevelCode} Situational Field Dialogue ({country.name})
              </h4>
              <p className="text-xs text-slate-400">
                Practice both roles with full word-by-word phonetic chunking and {srcLang} translations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStepTab('practice')}
              className="px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-extrabold transition"
            >
              Next: Speaking &amp; Word-Bank Studio →
            </button>
          </div>

          <div className="space-y-4">
            {elaborated.situationalDialogue.map((turn, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-sky-400">
                    {turn.speaker} · <span className="text-slate-400 font-normal">{turn.role}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    Turn {idx + 1}/4
                  </span>
                </div>
                <PhoneticChunkPlayer
                  text={turn.native}
                  langCode={country.langCode}
                  explicitPhonetic={turn.phonetic}
                  englishMeaning={turn.textEn}
                  compact
                  onEarnPoints={onEarnPoints}
                  onShowToast={onShowToast}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== STEP TAB 4: SPEAKING ("Repeat after...") & WORD-BANK ("Translate this sentence") STUDIO ==================== */}
      {activeStepTab === 'practice' && (
        <div data-testid="sublevel-panel-practice" className="space-y-4">
          <InteractiveSpeakingAndTranslationStudio
            country={country}
            srcLang={srcLang}
            initialBandCefr={activeBand.cefr}
            initialSubLevelId={activeSubDomain.id}
            showSubLevelSelector={false}
            onEarnPoints={onEarnPoints}
            onShowToast={onShowToast}
          />
        </div>
      )}

      {/* ==================== STEP TAB 4: 10-QUESTION QUEST & 3× PRONUNCIATION ==================== */}
      {activeStepTab === 'mastery' && (
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          data-testid="sublevel-panel-mastery"
        >
          {/* Left: 10-Question Sub-Level Quest */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono font-bold text-sky-400">
                PART A · 10-QUESTION SUB-LEVEL QUEST ({elaborated.questQuestions.length} QUESTIONS)
              </div>
              <div className="flex items-center gap-2">
                <span
                  data-testid="sublevel-quest-progress-badge"
                  className="text-xs font-mono font-bold text-emerald-400"
                >
                  Answered: {Object.keys(questAnswers).length}/{elaborated.questQuestions.length} · Correct:{' '}
                  {
                    elaborated.questQuestions.filter(
                      (qq, qIdx) => questAnswers[qIdx] === qq.correctIndex
                    ).length
                  }
                  /{elaborated.questQuestions.length}
                </span>
                <button
                  type="button"
                  data-testid="toggle-all-quest-questions-btn"
                  onClick={() => setShowAllQuestQuestions((prev) => !prev)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono font-bold text-sky-300 transition"
                >
                  {showAllQuestQuestions ? 'Single Question View' : 'View All 10 Questions'}
                </button>
              </div>
            </div>

            {/* Q1 - Q10 Pill Selector Bar */}
            <div className="flex flex-wrap items-center gap-1.5" data-testid="sublevel-quest-pill-bar">
              {elaborated.questQuestions.map((qq, qIdx) => {
                const answeredIdx = questAnswers[qIdx];
                const isAnswered = answeredIdx !== undefined;
                const isCorrect = isAnswered && answeredIdx === qq.correctIndex;
                const isActive = activeQuestIdx === qIdx && !showAllQuestQuestions;
                return (
                  <button
                    key={qq.id}
                    type="button"
                    data-testid={`quest-question-pill-${qIdx}`}
                    onClick={() => {
                      setActiveQuestIdx(qIdx);
                      setShowAllQuestQuestions(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition border ${
                      isActive
                        ? 'bg-sky-500 text-slate-950 border-sky-400 font-extrabold'
                        : isAnswered
                          ? isCorrect
                            ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-300'
                            : 'bg-rose-950/50 border-rose-500/50 text-rose-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Q{qIdx + 1}
                    {isAnswered ? (isCorrect ? ' ✓' : ' ✗') : ''}
                  </button>
                );
              })}
            </div>

            {/* Render either the active Quest Question or All 10 Quest Questions */}
            <div className="space-y-5">
              {(showAllQuestQuestions
                ? elaborated.questQuestions.map((qq, idx) => ({ qq, idx }))
                : [
                    {
                      qq:
                        elaborated.questQuestions[activeQuestIdx] ||
                        elaborated.questQuestions[0],
                      idx: activeQuestIdx
                    }
                  ]
              ).map(({ qq, idx: qIdx }) => {
                const chosenOption =
                  questAnswers[qIdx] !== undefined
                    ? questAnswers[qIdx]
                    : qIdx === 0 && selectedAnswerIdx !== null
                      ? selectedAnswerIdx
                      : undefined;
                return (
                  <div
                    key={qq.id}
                    data-testid={`quest-question-card-${qIdx}`}
                    className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800/90 space-y-3"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-amber-300 font-bold">
                        Quest Question {qIdx + 1} of {elaborated.questQuestions.length} · {qq.dimension}
                      </span>
                      <span className="text-emerald-400 font-bold">+5 ★ Pts</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                      {qq.prompt}
                    </h4>

                    <div className="space-y-2">
                      {qq.options.map((opt, optIdx) => {
                        const isSelected = chosenOption === optIdx;
                        const isCorrect = optIdx === qq.correctIndex;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            data-testid={
                              qIdx === activeQuestIdx
                                ? `sublevel-mastery-option-${optIdx}`
                                : `sublevel-quest-${qIdx}-option-${optIdx}`
                            }
                            onClick={() => {
                              if (qIdx === 0) {
                                setSelectedAnswerIdx(optIdx);
                              }
                              const prevAnswered = questAnswers[qIdx] !== undefined;
                              const nextMap = { ...questAnswers, [qIdx]: optIdx };
                              setQuestAnswers(nextMap);

                              if (optIdx === qq.correctIndex && !prevAnswered) {
                                profileStorageService.recordSubLevelCompletion(
                                  subLevelCompletionKey,
                                  5,
                                  1
                                );
                                onEarnPoints(
                                  5,
                                  `Completed ${elaborated.subLevelCode} Quest Q${qIdx + 1}`
                                );
                              }
                            }}
                            className={`w-full p-3 rounded-2xl border text-left text-xs font-bold transition ${
                              isSelected
                                ? isCorrect
                                  ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200'
                                  : 'bg-rose-950/40 border-rose-500 text-rose-200'
                                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {chosenOption !== undefined && (
                      <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed flex flex-wrap items-center justify-between gap-2">
                        <span>{qq.explanation}</span>
                        {!showAllQuestQuestions &&
                          qIdx + 1 < elaborated.questQuestions.length && (
                            <button
                              type="button"
                              onClick={() => setActiveQuestIdx(qIdx + 1)}
                              className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition"
                            >
                              Next Question (Q{qIdx + 2}) →
                            </button>
                          )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3-Attempt Honest Pronunciation Evaluator */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono font-bold text-amber-300">
                PART B · 3-ATTEMPT PRONUNCIATION VERIFICATION
              </div>
              <span className="text-xs font-mono text-slate-400">
                Attempts: {attempts.length}/3
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5">
              <div className="text-sm font-extrabold text-white">
                {elaborated.fieldFrames[0].native}
              </div>
              <div className="text-xs font-mono text-amber-300">
                /{elaborated.fieldFrames[0].phonetic}/
              </div>
              <div className="text-xs text-emerald-300">
                {srcLang}: &ldquo;{elaborated.fieldFrames[0].en}&rdquo;
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                data-testid="record-analyze-sublevel-voice-btn"
                onClick={handleToggleSubLevelMicRecord}
                className={`px-3.5 py-2 rounded-xl font-extrabold text-xs transition flex items-center gap-1.5 ${
                  isRecordingVoice
                    ? 'bg-rose-600 text-white animate-pulse'
                    : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                }`}
              >
                <i className={`fa-solid ${isRecordingVoice ? 'fa-stop' : 'fa-microphone'}`}></i>
                <span>
                  {isRecordingVoice
                    ? `Stop & Analyze (${voiceDb} dB · ${voiceHz} Hz)`
                    : `🎙️ Record & Analyze (${Math.min(3, attempts.length + 1)}/3)`}
                </span>
              </button>

              {recordedVoiceUrl && (
                <button
                  type="button"
                  onClick={() =>
                    playRecordedUserAudio(
                      recordedVoiceUrl,
                      elaborated.fieldFrames[0].native,
                      country.langCode
                    )
                  }
                  className="px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold transition flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-ear-listen"></i>
                  <span>Replay My Audio</span>
                </button>
              )}

              <input
                type="text"
                value={customSpokenInput}
                onChange={(e) => setCustomSpokenInput(e.target.value)}
                placeholder={`Or type "${elaborated.fieldFrames[0].native}"...`}
                className="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-500"
              />
              <button
                type="button"
                onClick={() => handleRecordPronunciationAttempt()}
                disabled={attempts.length >= 3}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-40 text-slate-200 text-xs font-extrabold transition"
              >
                Grade Text ({attempts.length + 1}/3)
              </button>
              <button
                type="button"
                data-testid="simulate-native-sublevel-attempt-btn"
                onClick={() =>
                  handleRecordPronunciationAttempt(elaborated.fieldFrames[0].native)
                }
                disabled={attempts.length >= 3}
                className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 disabled:opacity-40 text-emerald-300 text-xs font-bold transition"
              >
                🎙️ Simulate Native Attempt
              </button>
            </div>

            {attempts.length > 0 && (
              <div className="space-y-2">
                {attempts.map((a) => (
                  <div
                    key={a.attemptNumber}
                    className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold text-slate-200">
                      Attempt {a.attemptNumber}/3 · {a.critiqueSummary}
                    </span>
                    <span className="font-mono font-bold text-sky-400">
                      {a.overallAccuracyPct}%
                    </span>
                  </div>
                ))}
              </div>
            )}

            {finalThreeAttemptSummary && (
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 space-y-2 text-xs">
                <div className="font-extrabold text-emerald-300">
                  Final 3-Attempt Average: {finalThreeAttemptSummary.averageAccuracyPct}% · +
                  {finalThreeAttemptSummary.pointsAwarded + elaborated.rewardPoints} ★ Pts
                </div>
                <p className="text-slate-200">{finalThreeAttemptSummary.honestVerdict}</p>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setAttempts([])}
                className="text-xs text-slate-400 hover:text-white underline"
              >
                Reset 3 Attempts
              </button>

              {nextSubDomain && (
                <button
                  type="button"
                  data-testid="advance-next-sublevel-btn"
                  onClick={() => {
                    resetMasteryStateForSubLevel(activeBand.cefr, nextSubDomain.id);
                    setActiveStepTab('overview');
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition"
                >
                  Next Sub-Level ({nextSubDomain.subLevelCode}) →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
