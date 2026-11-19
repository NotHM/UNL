import React, { useEffect, useMemo, useState } from 'react';
import {
  BLOOMS_STAGE_META,
  BloomsAssessmentPack,
  BloomsCognitiveStage,
  getBloomsQuizForLevel,
  getMilestoneMasteryExam,
  MILESTONE_EXAM_DEFINITIONS
} from '../data/bloomsQuizEngine';
import { GlobalPulseCountry } from '../data/globalPulseData';
import { profileStorageService } from '../services/profileStorageService';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

export interface BloomsTaxonomyQuizViewProps {
  country: GlobalPulseCountry;
  initialCefrLevel?: string;
  initialMilestoneId?:
    | 'MILESTONE_UL1_UL2'
    | 'MILESTONE_A1_A2'
    | 'MILESTONE_B1_B2'
    | 'MILESTONE_C1_C2'
    | null;
  onEarnPoints: (points: number, reason: string) => void;
  onShowToast: (msg: string) => void;
}

const ALL_CEFR_LEVELS = ['UL1', 'UL2', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
const ALL_BLOOM_STAGES: BloomsCognitiveStage[] = [
  'Remember',
  'Understand',
  'Apply',
  'Analyze',
  'Evaluate',
  'Create'
];

export type ExamQuestionBlockFilter =
  | 'ALL'
  | 'B1'
  | 'B2'
  | 'B3'
  | 'B4'
  | 'B5'
  | 'UNANSWERED';

export const BloomsTaxonomyQuizView: React.FC<BloomsTaxonomyQuizViewProps> = ({
  country,
  initialCefrLevel = 'A1',
  initialMilestoneId = null,
  onEarnPoints,
  onShowToast
}) => {
  const [quizCategory, setQuizCategory] = useState<'level' | 'milestone'>(
    initialMilestoneId ? 'milestone' : 'level'
  );
  const [selectedLevel, setSelectedLevel] = useState<string>(initialCefrLevel);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<
    'MILESTONE_UL1_UL2' | 'MILESTONE_A1_A2' | 'MILESTONE_B1_B2' | 'MILESTONE_C1_C2'
  >(initialMilestoneId || 'MILESTONE_A1_A2');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [completedPackIds, setCompletedPackIds] = useState<string[]>([]);
  const [blockFilter, setBlockFilter] = useState<ExamQuestionBlockFilter>('ALL');
  const [stageFilter, setStageFilter] = useState<'ALL' | BloomsCognitiveStage>('ALL');

  useEffect(() => {
    setBlockFilter('ALL');
    setStageFilter('ALL');
  }, [country.id, quizCategory, selectedLevel, selectedMilestoneId]);

  const activePack: BloomsAssessmentPack = useMemo(() => {
    if (quizCategory === 'milestone') {
      return getMilestoneMasteryExam(country.id, selectedMilestoneId);
    }
    return getBloomsQuizForLevel(country.id, selectedLevel);
  }, [country.id, quizCategory, selectedLevel, selectedMilestoneId]);

  const visibleQuestionsWithIndex = useMemo(() => {
    return activePack.questions
      .map((q, qIdx) => ({ q, qIdx }))
      .filter(({ q, qIdx }) => {
        if (stageFilter !== 'ALL' && q.stage !== stageFilter) return false;
        if (blockFilter === 'B1') return qIdx >= 0 && qIdx < 10;
        if (blockFilter === 'B2') return qIdx >= 10 && qIdx < 20;
        if (blockFilter === 'B3') return qIdx >= 20 && qIdx < 30;
        if (blockFilter === 'B4') return qIdx >= 30 && qIdx < 40;
        if (blockFilter === 'B5') return qIdx >= 40 && qIdx < 50;
        if (blockFilter === 'UNANSWERED') return selectedAnswers[q.id] === undefined;
        return true;
      });
  }, [activePack.questions, blockFilter, stageFilter, selectedAnswers]);

  const totalQuestions = activePack.questions.length;
  const answeredCount = activePack.questions.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;
  const correctCount = activePack.questions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const accuracyPct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const isPackCompleted = answeredCount === totalQuestions && totalQuestions > 0;
  const isPassing = isPackCompleted && accuracyPct >= activePack.passingPercentage;

  const handleSelectOption = (
    questionId: string,
    optionIdx: number,
    correctIdx: number,
    rewardPts: number,
    stageName: string
  ) => {
    const alreadyAnswered = selectedAnswers[questionId] !== undefined;
    const nextAnswers = {
      ...selectedAnswers,
      [questionId]: optionIdx
    };
    setSelectedAnswers(nextAnswers);

    if (!alreadyAnswered && optionIdx === correctIdx) {
      onEarnPoints(
        rewardPts,
        `Bloom's ${stageName} Correct (${activePack.cefrBand} · ${country.langName})`
      );
    }

    // Check if this completes the entire assessment pack
    const nowAnswered = activePack.questions.filter(
      (q) => nextAnswers[q.id] !== undefined
    ).length;
    if (nowAnswered === totalQuestions && !completedPackIds.includes(activePack.id)) {
      const nowCorrect = activePack.questions.filter(
        (q) => nextAnswers[q.id] === q.correctIndex
      ).length;
      const finalPct = Math.round((nowCorrect / totalQuestions) * 100);

      if (finalPct >= activePack.passingPercentage) {
        setCompletedPackIds((prev) => [...prev, activePack.id]);
        profileStorageService.recordQuizCompletion(
          activePack.id,
          activePack.isMilestoneExam,
          activePack.completionBonusPoints,
          activePack.cefrScoreBoost
        );
        onEarnPoints(
          activePack.completionBonusPoints,
          `Passed ${activePack.title} (${finalPct}% Mastery)`
        );
      } else {
        onShowToast(
          `ℹ️ Scored ${finalPct}% on ${activePack.title}. Reach ${activePack.passingPercentage}%+ across all 6 Bloom stages to claim the diploma bonus!`
        );
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5" data-testid="blooms-taxonomy-quiz-view">
      {/* Header & Mode Switcher: End-of-Level Bloom's Quizzes vs. 2-Level Milestone Mastery Exams */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-sky-400">
              CEFR-Exceeding Bloom&apos;s Taxonomy Assessment Studio · {country.flag} {country.langName}
            </div>
            <h3 className="text-xl font-extrabold text-white">
              {activePack.title}
            </h3>
            <p className="text-xs text-slate-400">
              {activePack.subtitle} · Passing Standard: {activePack.passingPercentage}%
            </p>
          </div>

          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              data-testid="quiz-mode-level-btn"
              onClick={() => setQuizCategory('level')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                quizCategory === 'level'
                  ? 'bg-sky-500 text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              End-of-Level Section Exams (50 Qs)
            </button>
            <button
              type="button"
              data-testid="quiz-mode-milestone-btn"
              onClick={() => setQuizCategory('milestone')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                quizCategory === 'milestone'
                  ? 'bg-amber-400 text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🏆 2-Level Milestone Exams (50 Qs)
            </button>
          </div>
        </div>

        {/* Selector Row */}
        {quizCategory === 'level' ? (
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-800/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              Select 50-Question Section Exam:
            </span>
            {ALL_CEFR_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                data-testid={`select-level-quiz-${lvl}`}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                  selectedLevel === lvl
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                }`}
              >
                {lvl} Exam (50 Qs)
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3 border-t border-slate-800/80">
            {MILESTONE_EXAM_DEFINITIONS.map((m) => {
              const isSelected = selectedMilestoneId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`select-milestone-exam-${m.id}`}
                  onClick={() => setSelectedMilestoneId(m.id)}
                  className={`p-3 rounded-2xl border text-left transition space-y-1 ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-400 text-white'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-amber-300">
                      After {m.levels[0]} + {m.levels[1]}
                    </span>
                    <span className="text-emerald-400">+{m.bonusPoints} ★ Pts</span>
                  </div>
                  <div className="text-xs font-extrabold text-white line-clamp-1">
                    {m.badge}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Live Progress & Score Summary Bar */}
        <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
            <span className="font-bold text-slate-200">
              Progress: {answeredCount}/{totalQuestions} Questions Answered
            </span>
            <span>·</span>
            <span className="text-sky-400">
              Current Score: {correctCount}/{totalQuestions} ({accuracyPct}%)
            </span>
            <span>·</span>
            <span className="text-emerald-400">
              Mastery Bonus: +{activePack.completionBonusPoints} ★ Pts
            </span>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setSelectedAnswers({})}
              className="text-xs font-semibold text-slate-400 hover:text-white transition"
            >
              Reset Exam Answers
            </button>
          )}
        </div>

        {/* 50-Question Block Filter & 6-Stage Bloom Cognitive Filter Bar */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" data-testid="exam-block-filter-bar">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">
              Question Set:
            </span>
            {(
              [
                { id: 'ALL', label: `All (${totalQuestions})` },
                { id: 'B1', label: 'Q1–10' },
                { id: 'B2', label: 'Q11–20' },
                { id: 'B3', label: 'Q21–30' },
                { id: 'B4', label: 'Q31–40' },
                { id: 'B5', label: 'Q41–50' },
                { id: 'UNANSWERED', label: `Unanswered (${totalQuestions - answeredCount})` }
              ] as Array<{ id: ExamQuestionBlockFilter; label: string }>
            ).map((blk) => (
              <button
                key={blk.id}
                type="button"
                data-testid={`exam-block-${blk.id}`}
                onClick={() => setBlockFilter(blk.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono tabular-nums font-bold transition whitespace-nowrap ${
                  blockFilter === blk.id
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                }`}
              >
                {blk.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" data-testid="exam-stage-filter-bar">
            <span className="text-[11px] font-semibold text-slate-400 mr-1">
              Cognitive Stage:
            </span>
            <button
              type="button"
              onClick={() => setStageFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                stageFilter === 'ALL'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All 6 Stages
            </button>
            {ALL_BLOOM_STAGES.map((stg) => (
              <button
                key={stg}
                type="button"
                onClick={() => setStageFilter(stg)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  stageFilter === stg
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {stg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Completion Banner */}
      {isPackCompleted && (
        <div
          className={`p-5 rounded-3xl border space-y-2 ${
            isPassing
              ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100'
              : 'bg-amber-950/30 border-amber-500/50 text-amber-100'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-extrabold">
              {isPassing
                ? `🎉 Passed ${activePack.title} with ${accuracyPct}% Mastery!`
                : `Completed ${activePack.title} (${accuracyPct}% — ${activePack.passingPercentage}% required to pass)`}
            </h4>
            <span className="font-mono text-xs font-bold">
              {isPassing
                ? `+${activePack.completionBonusPoints} ★ Pts & +${activePack.cefrScoreBoost} CEFR Score`
                : 'Review incorrect questions below and retry'}
            </span>
          </div>
        </div>
      )}

      {/* Questions List (50 Questions Across All 10 Sub-Levels & 6 Bloom's Taxonomy Stages) */}
      <div className="space-y-4">
        {visibleQuestionsWithIndex.map(({ q, qIdx }) => {
          const stageMeta = BLOOMS_STAGE_META[q.stage];
          const chosenIdx = selectedAnswers[q.id];
          const isAnswered = chosenIdx !== undefined;
          const isCorrect = chosenIdx === q.correctIndex;

          return (
            <div
              key={q.id}
              data-testid={`blooms-question-${qIdx}`}
              className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-sky-400">
                    {stageMeta.badge}
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="font-mono text-slate-300">Level {q.cefrLevel}</span>
                  <span className="text-slate-500 hidden sm:inline">·</span>
                  <span className="text-slate-400 hidden sm:inline">
                    {stageMeta.description}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  +{q.rewardPoints} ★ Pts
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                Q{qIdx + 1}. {q.prompt}
              </h4>

              {/* Interactive Phonetic Word-Chunking Cue for every quiz question */}
              <PhoneticChunkPlayer
                text={q.nativeCue}
                langCode={country.langCode}
                explicitPhonetic={q.nativePhonetic}
                englishMeaning={q.englishCue}
                compact
                label="Hear Target Cue"
                onShowToast={onShowToast}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oIdx) => {
                  const isSelected = chosenIdx === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        handleSelectOption(
                          q.id,
                          oIdx,
                          q.correctIndex,
                          q.rewardPoints,
                          q.stage
                        )
                      }
                      className={`p-3.5 rounded-2xl border text-left text-xs font-bold transition leading-relaxed ${
                        isSelected
                          ? isCorrect
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200'
                            : 'bg-rose-500/20 border-rose-500 text-rose-200'
                          : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                  }`}
                >
                  <span className="font-extrabold">
                    {isCorrect ? '✓ Correct! ' : '💡 Diagnostic Explanation: '}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
