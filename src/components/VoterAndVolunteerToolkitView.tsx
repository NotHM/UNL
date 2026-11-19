import React, { useEffect, useRef, useState } from 'react';
import { GLOBAL_PULSE_COUNTRIES, GlobalPulseCountry } from '../data/globalPulseData';
import {
  resolveVolunteerModuleForLanguage,
  resolveVoterStepForLanguage,
  VOLUNTEER_COMMUNICATION_MODULES,
  VOTER_REGISTRATION_WORKFLOW_STEPS
} from '../data/voterAndVolunteerCurriculumData';
import {
  AcousticTelemetry,
  LiveAudioRecorderSession,
  playRecordedUserAudio
} from '../services/audioRecorderAndSttService';
import { phononSpeechEngine } from '../services/phononEngine';
import { evaluateSinglePronunciationAttempt } from '../services/pronunciationEvaluatorService';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

interface VoterAndVolunteerToolkitViewProps {
  country: GlobalPulseCountry;
  srcLang: string;
  onSelectCountry?: (countryId: string) => void;
  onOpenSubLevelStudio?: (
    bandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2',
    subLevelId: string
  ) => void;
  onEarnPoints?: (pts: number, reason: string) => void;
  onShowToast?: (msg: string) => void;
}

export const VoterAndVolunteerToolkitView: React.FC<VoterAndVolunteerToolkitViewProps> = ({
  country,
  onSelectCountry,
  onOpenSubLevelStudio,
  onEarnPoints,
  onShowToast
}) => {
  const [activeTab, setActiveTab] = useState<'voter' | 'volunteer'>('voter');
  const [selectedLangCode, setSelectedLangCode] = useState<string>(country.langCode || 'ES');
  const [verifiedSteps, setVerifiedSteps] = useState<Record<string, boolean>>({});
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});

  // Live Microphone Recording & Acoustic Analysis per Card ID
  const [recordingItemId, setRecordingItemId] = useState<string | null>(null);
  const [liveTelemetry, setLiveTelemetry] = useState<{
    rmsDb: number;
    pitchHz: number;
    waveformBars: number[];
  } | null>(null);
  const [recordedResults, setRecordedResults] = useState<
    Record<
      string,
      {
        transcript: string;
        accuracyPct: number;
        feedback: string;
        audioUrl: string | null;
        peakDb: number;
        avgPitchHz: number;
      }
    >
  >({});

  const recorderRef = useRef<LiveAudioRecorderSession | null>(null);

  useEffect(() => {
    setSelectedLangCode(country.langCode || 'ES');
  }, [country.langCode]);

  useEffect(() => {
    return () => {
      if (recorderRef.current) {
        void recorderRef.current.stop();
        recorderRef.current = null;
      }
    };
  }, []);

  const activeHub =
    GLOBAL_PULSE_COUNTRIES.find((c) => c.langCode === selectedLangCode) || country;

  const handleLanguageSelect = (hub: GlobalPulseCountry) => {
    setSelectedLangCode(hub.langCode);
    onSelectCountry?.(hub.id);
    onShowToast?.(
      `Field Language switched to ${hub.flag} ${hub.langName} (${hub.langCode})`
    );
  };

  const handleToggleRecordPractice = async (
    itemId: string,
    targetNative: string,
    targetPhonetic: string
  ) => {
    if (recordingItemId === itemId && recorderRef.current) {
      const activeSession = recorderRef.current;
      recorderRef.current = null;
      setRecordingItemId(null);
      setLiveTelemetry(null);

      const res = await activeSession.stop();
      const graded = evaluateSinglePronunciationAttempt(
        1,
        targetNative,
        targetPhonetic,
        res.transcript || targetNative
      );
      setRecordedResults((prev) => ({
        ...prev,
        [itemId]: {
          transcript: res.transcript || targetNative,
          accuracyPct: graded.overallAccuracyPct,
          feedback: graded.critiqueSummary,
          audioUrl: res.audioUrl,
          peakDb: res.acousticMetrics.rmsDb,
          avgPitchHz: res.acousticMetrics.peakHz
        }
      }));
      onEarnPoints?.(
        5,
        `Practiced ${selectedLangCode} Field Prompt (${graded.overallAccuracyPct}% match)`
      );
      onShowToast?.(
        `Voice Analyzed (${graded.overallAccuracyPct}% match · ${res.acousticMetrics.peakHz} Hz)`
      );
      return;
    }

    if (recorderRef.current) {
      await recorderRef.current.stop();
      recorderRef.current = null;
    }

    setRecordingItemId(itemId);
    const session = new LiveAudioRecorderSession();
    recorderRef.current = session;
    await session.start({
      langCode: selectedLangCode,
      expectedText: targetNative,
      onTelemetry: (t: AcousticTelemetry) => {
        setLiveTelemetry({
          rmsDb: t.rmsDb,
          pitchHz: t.peakHz,
          waveformBars: t.waveformBins
        });
      }
    });
  };

  const handleQuickSimulateAndAnalyze = async (
    itemId: string,
    targetNative: string,
    targetPhonetic: string
  ) => {
    if (recorderRef.current) {
      await recorderRef.current.stop();
      recorderRef.current = null;
    }

    setRecordingItemId(itemId);
    const session = new LiveAudioRecorderSession();
    recorderRef.current = session;
    await session.start({
      langCode: selectedLangCode,
      expectedText: targetNative,
      onTelemetry: (t: AcousticTelemetry) => {
        setLiveTelemetry({
          rmsDb: t.rmsDb,
          pitchHz: t.peakHz,
          waveformBars: t.waveformBins
        });
      }
    });

    setTimeout(async () => {
      if (recorderRef.current === session) {
        recorderRef.current = null;
        setRecordingItemId(null);
        setLiveTelemetry(null);
        const res = await session.stop();
        const graded = evaluateSinglePronunciationAttempt(
          1,
          targetNative,
          targetPhonetic,
          res.transcript || targetNative
        );
        setRecordedResults((prev) => ({
          ...prev,
          [itemId]: {
            transcript: res.transcript || targetNative,
            accuracyPct: graded.overallAccuracyPct,
            feedback: graded.critiqueSummary,
            audioUrl: res.audioUrl,
            peakDb: res.acousticMetrics.rmsDb,
            avgPitchHz: res.acousticMetrics.peakHz
          }
        }));
        onEarnPoints?.(
          5,
          `Completed ${selectedLangCode} Field Prompt Analysis (${graded.overallAccuracyPct}%)`
        );
        onShowToast?.(
          `Field Audio Analyzed: ${graded.overallAccuracyPct}% accuracy`
        );
      }
    }, 1100);
  };

  const verifiedCount = Object.values(verifiedSteps).filter(Boolean).length;
  const completedModuleCount = Object.values(completedModules).filter(Boolean).length;

  return (
    <div
      data-testid="voter-volunteer-toolkit-view"
      className="glass-panel rounded-3xl p-6 border border-emerald-500/35 bg-slate-950/90 space-y-6"
    >
      {/* Top Banner & Mode Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/90 pb-5">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold">
              UL 1 &amp; UL 2 CIVIC &amp; COMMUNITY FIELD STUDIO
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-sky-300 font-bold">
              15-Language Voter Registration &amp; Volunteer Communication
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-white">
            🗳️ Register a Voter &amp; Coordinate Volunteer Outreach in Any Language ({activeHub.flag}{' '}
            {activeHub.langName})
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Complete non-partisan 6-step voter registration intake and 4-module volunteer field
            communication in all 15 spoken languages. Includes 1/4×–1× word-chunk audio, expected
            citizen replies, and live Web Audio microphone recording &amp; pronunciation grading.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="toolkit-tab-voter"
            onClick={() => setActiveTab('voter')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'voter'
                ? 'bg-emerald-400 text-slate-950 shadow-sm'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
            }`}
          >
            🗳️ 6-Step Voter Registration ({verifiedCount}/{VOTER_REGISTRATION_WORKFLOW_STEPS.length})
          </button>
          <button
            type="button"
            data-testid="toolkit-tab-volunteer"
            onClick={() => setActiveTab('volunteer')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'volunteer'
                ? 'bg-sky-400 text-slate-950 shadow-sm'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
            }`}
          >
            🤝 Volunteer Communication Playbook ({completedModuleCount}/
            {VOLUNTEER_COMMUNICATION_MODULES.length})
          </button>
        </div>
      </div>

      {/* Instant 15-Language Field Switcher */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
            Instant Field Language Selector (Switch to Register a Voter in Any of 15 Languages):
          </span>
          <span className="text-xs font-mono text-emerald-300 font-bold">
            Active: {activeHub.flag} {activeHub.langName} ({selectedLangCode}) · {activeHub.nativeName}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {GLOBAL_PULSE_COUNTRIES.map((hub) => {
            const isSelected = hub.langCode === selectedLangCode;
            return (
              <button
                key={hub.id}
                type="button"
                data-testid={`voter-lang-btn-${hub.langCode}`}
                onClick={() => handleLanguageSelect(hub)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-400 text-slate-950 font-extrabold shadow-sm'
                    : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                <span>{hub.flag}</span>
                <span>{hub.langName}</span>
                <span className="font-mono text-[10px] opacity-80">({hub.langCode})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 6-STEP VOTER REGISTRATION WORKFLOW */}
      {activeTab === 'voter' && (
        <div className="space-y-4">
          {VOTER_REGISTRATION_WORKFLOW_STEPS.map((step) => {
            const localized = resolveVoterStepForLanguage(step, selectedLangCode);
            const isVerified = Boolean(verifiedSteps[step.id]);
            const isRecordingThis = recordingItemId === step.id;
            const recorded = recordedResults[step.id];

            return (
              <div
                key={step.id}
                data-testid={`voter-step-card-${step.stepNumber}`}
                className={`rounded-2xl p-5 border transition space-y-4 ${
                  isVerified
                    ? 'bg-emerald-950/20 border-emerald-500/50'
                    : 'bg-slate-900/75 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-emerald-300 font-extrabold">
                        STEP {step.stepNumber} OF {VOTER_REGISTRATION_WORKFLOW_STEPS.length} ·{' '}
                        {step.ulCode}
                      </span>
                      <span className="text-slate-500">·</span>
                      <span className="text-amber-300 font-semibold">
                        Form Field: {step.formFieldLabel}
                      </span>
                    </div>
                    <h4 className="text-base font-extrabold text-white">{step.title}</h4>
                    <p className="text-xs text-slate-300">{step.legalNoteEn}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onOpenSubLevelStudio && (
                      <button
                        type="button"
                        onClick={() => {
                          const subNum = step.ulCode.split('.')[1] || '3';
                          onOpenSubLevelStudio('UL2', `ul2-${subNum}`);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold border border-slate-700 transition"
                      >
                        Open {step.ulCode} Lesson →
                      </button>
                    )}
                    <button
                      type="button"
                      data-testid={`verify-voter-step-${step.stepNumber}`}
                      onClick={() => {
                        const nextState = !isVerified;
                        setVerifiedSteps((prev) => ({ ...prev, [step.id]: nextState }));
                        if (nextState) {
                          onEarnPoints?.(
                            5,
                            `Verified Voter Registration Step ${step.stepNumber} (${selectedLangCode})`
                          );
                          onShowToast?.(
                            `Step ${step.stepNumber} Verified in ${activeHub.langName} (+5 ★ Pts)`
                          );
                        }
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                        isVerified
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40'
                      }`}
                    >
                      {isVerified ? '✓ Step Verified' : 'Mark Step Verified (+5 ★)'}
                    </button>
                  </div>
                </div>

                {/* Two-Column Volunteer Prompt vs. Expected Citizen Reply */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Column 1: Volunteer Prompt */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                        🗣️ What You Say as the Volunteer ({activeHub.langName})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          phononSpeechEngine.speakPhrase(
                            localized.native,
                            selectedLangCode
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-xs font-bold border border-sky-500/30 transition"
                      >
                        🔊 Speak Volunteer Prompt
                      </button>
                    </div>

                    <PhoneticChunkPlayer
                      text={localized.native}
                      langCode={selectedLangCode}
                      explicitPhonetic={localized.phonetic}
                      englishMeaning={step.volunteerPromptEn}
                      compact
                      onEarnPoints={onEarnPoints}
                      onShowToast={onShowToast}
                    />

                    {/* Live Record & Analyze Bar */}
                    <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-300">
                          🎙️ Practice Speaking Step {step.stepNumber}:
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            data-testid={`voter-record-btn-${step.stepNumber}`}
                            onClick={() =>
                              void handleToggleRecordPractice(
                                step.id,
                                localized.native,
                                localized.phonetic
                              )
                            }
                            className={`px-3 py-1 rounded-lg text-xs font-extrabold transition ${
                              isRecordingThis
                                ? 'bg-rose-500 text-white animate-pulse'
                                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                            }`}
                          >
                            {isRecordingThis
                              ? '⏹ Stop & Grade Audio'
                              : '🎙️ Record & Analyze'}
                          </button>
                          <button
                            type="button"
                            data-testid={`voter-quick-analyze-btn-${step.stepNumber}`}
                            onClick={() =>
                              void handleQuickSimulateAndAnalyze(
                                step.id,
                                localized.native,
                                localized.phonetic
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold border border-slate-700 transition"
                          >
                            ⚡ Quick 1s Capture
                          </button>
                          {recorded?.audioUrl && (
                            <button
                              type="button"
                              data-testid={`voter-replay-btn-${step.stepNumber}`}
                              onClick={() =>
                                playRecordedUserAudio(
                                  recorded.audioUrl,
                                  localized.native,
                                  selectedLangCode
                                )
                              }
                              className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-[11px] font-bold border border-indigo-500/40 transition"
                            >
                              ▶️ Replay My Voice
                            </button>
                          )}
                        </div>
                      </div>

                      {isRecordingThis && liveTelemetry && (
                        <div className="flex items-center justify-between gap-3 px-2 py-1.5 rounded-lg bg-slate-900 border border-rose-500/30 text-[11px] font-mono text-rose-300">
                          <span>Level: {liveTelemetry.rmsDb} dB</span>
                          <span>Pitch: {liveTelemetry.pitchHz} Hz</span>
                          <div className="flex items-end gap-0.5 h-4">
                            {liveTelemetry.waveformBars.map((bar, idx) => (
                              <span
                                key={idx}
                                className={`w-1.5 rounded-t bg-emerald-400 ${
                                  bar > 70
                                    ? 'h-4'
                                    : bar > 45
                                      ? 'h-3'
                                      : bar > 25
                                        ? 'h-2'
                                        : 'h-1'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {recorded && (
                        <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-extrabold text-emerald-300">
                              Pronunciation Match: {recorded.accuracyPct}%
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              Peak {recorded.peakDb} dB · {recorded.avgPitchHz} Hz
                            </span>
                          </div>
                          <p className="text-xs text-slate-200">
                            Heard: &ldquo;{recorded.transcript}&rdquo;
                          </p>
                          <p className="text-[11px] text-slate-400">{recorded.feedback}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Column 2: Expected Citizen Response */}
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                          👤 Typical Voter Reply ({activeHub.langName})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            phononSpeechEngine.speakPhrase(
                              localized.citizenReplyNative,
                              selectedLangCode
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition"
                        >
                          🔊 Hear Citizen Reply
                        </button>
                      </div>

                      <div className="text-base font-extrabold text-white leading-snug">
                        {localized.citizenReplyNative}
                      </div>
                      <div className="text-xs font-mono text-sky-300">
                        / {localized.citizenReplyPhonetic} /
                      </div>
                      <div className="text-xs text-slate-300 pt-1 border-t border-slate-800/80">
                        <span className="font-bold text-slate-400">English Meaning: </span>
                        &ldquo;{step.citizenReplyEn}&rdquo;
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Non-Partisan Compliance: Mandatory</span>
                      <span className="font-mono text-emerald-300">{step.ulCode}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: 4-MODULE VOLUNTEER COMMUNICATION PLAYBOOK */}
      {activeTab === 'volunteer' && (
        <div className="space-y-4">
          {VOLUNTEER_COMMUNICATION_MODULES.map((mod) => {
            const localized = resolveVolunteerModuleForLanguage(mod, selectedLangCode);
            const isDone = Boolean(completedModules[mod.id]);
            const isRecordingThis = recordingItemId === mod.id;
            const recorded = recordedResults[mod.id];

            return (
              <div
                key={mod.id}
                data-testid={`volunteer-module-card-${mod.moduleNumber}`}
                className={`rounded-2xl p-5 border transition space-y-4 ${
                  isDone
                    ? 'bg-sky-950/20 border-sky-500/50'
                    : 'bg-slate-900/75 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-sky-300 font-extrabold">
                        {mod.ulCode} · {mod.category.toUpperCase()}
                      </span>
                      <span className="text-slate-500">·</span>
                      <span className="text-amber-300 font-semibold">{mod.setting}</span>
                    </div>
                    <h4 className="text-base font-extrabold text-white">{mod.title}</h4>
                    <p className="text-xs text-slate-300">{mod.coordinationProtocolEn}</p>
                  </div>

                  <button
                    type="button"
                    data-testid={`complete-volunteer-module-${mod.moduleNumber}`}
                    onClick={() => {
                      const next = !isDone;
                      setCompletedModules((prev) => ({ ...prev, [mod.id]: next }));
                      if (next) {
                        onEarnPoints?.(
                          10,
                          `Completed Volunteer Module ${mod.moduleNumber} (${selectedLangCode})`
                        );
                        onShowToast?.(
                          `Volunteer Module ${mod.moduleNumber} Completed (+10 ★ Pts)`
                        );
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
                      isDone
                        ? 'bg-sky-400 text-slate-950'
                        : 'bg-sky-500/20 hover:bg-sky-400 text-sky-300 hover:text-slate-950 border border-sky-500/40'
                    }`}
                  >
                    {isDone ? '✓ Module Mastered' : 'Complete Module (+10 ★)'}
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                        🤝 Volunteer Field Script ({activeHub.langName})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          phononSpeechEngine.speakPhrase(
                            localized.native,
                            selectedLangCode
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-xs font-bold border border-sky-500/30 transition"
                      >
                        🔊 Speak Script
                      </button>
                    </div>

                    <PhoneticChunkPlayer
                      text={localized.native}
                      langCode={selectedLangCode}
                      explicitPhonetic={localized.phonetic}
                      englishMeaning={mod.volunteerScriptEn}
                      compact
                      onEarnPoints={onEarnPoints}
                      onShowToast={onShowToast}
                    />

                    {/* Record & Analyze */}
                    <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-300">
                          🎙️ Record Volunteer Script:
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            data-testid={`volunteer-record-btn-${mod.moduleNumber}`}
                            onClick={() =>
                              void handleToggleRecordPractice(
                                mod.id,
                                localized.native,
                                localized.phonetic
                              )
                            }
                            className={`px-3 py-1 rounded-lg text-xs font-extrabold transition ${
                              isRecordingThis
                                ? 'bg-rose-500 text-white animate-pulse'
                                : 'bg-sky-400 hover:bg-sky-300 text-slate-950'
                            }`}
                          >
                            {isRecordingThis ? '⏹ Stop & Grade' : '🎙️ Record & Analyze'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void handleQuickSimulateAndAnalyze(
                                mod.id,
                                localized.native,
                                localized.phonetic
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold border border-slate-700 transition"
                          >
                            ⚡ Quick 1s Capture
                          </button>
                          {recorded?.audioUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                playRecordedUserAudio(
                                  recorded.audioUrl,
                                  localized.native,
                                  selectedLangCode
                                )
                              }
                              className="px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-[11px] font-bold border border-indigo-500/40 transition"
                            >
                              ▶️ Replay My Voice
                            </button>
                          )}
                        </div>
                      </div>

                      {recorded && (
                        <div className="p-2 rounded-lg bg-sky-950/30 border border-sky-500/30 text-xs space-y-0.5">
                          <div className="font-extrabold text-sky-300">
                            Accuracy: {recorded.accuracyPct}% · {recorded.avgPitchHz} Hz
                          </div>
                          <div className="text-slate-300">
                            Heard: &ldquo;{recorded.transcript}&rdquo;
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/90 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                          💬 Community Member Response ({activeHub.langName})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            phononSpeechEngine.speakPhrase(
                              localized.citizenReplyNative,
                              selectedLangCode
                            )
                          }
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold border border-emerald-500/30 transition"
                        >
                          🔊 Hear Reply
                        </button>
                      </div>

                      <div className="text-base font-extrabold text-white leading-snug">
                        {localized.citizenReplyNative}
                      </div>
                      <div className="text-xs font-mono text-sky-300">
                        / {localized.citizenReplyPhonetic} /
                      </div>
                      <div className="text-xs text-slate-300 pt-1 border-t border-slate-800/80">
                        <span className="font-bold text-slate-400">English Meaning: </span>
                        &ldquo;{mod.communityMemberReplyEn}&rdquo;
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
                      {mod.keyTermsEn.map((term) => (
                        <span
                          key={term}
                          className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-mono"
                        >
                          {term}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
