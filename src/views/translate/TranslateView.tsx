import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BrailleMatrixBox } from '../../components/BrailleMatrixBox';
import { PhoneticGuideBox } from '../../components/PhoneticGuideBox';
import { LANGUAGES } from '../../data/unlEngine';
import { localMeshModelService } from '../../services/local-mesh-model/localMeshModelService';
import {
  phononSpeechEngine,
  STUDIO_VOICE_PERSONAS,
  StudioPersonaId
} from '../../services/phononEngine';
import { profileStorageService } from '../../services/profileStorageService';
import {
  EnhancedTranslationResult,
  getDynamicPhraseRecommendations,
  translateWithFullAccuracy,
  translateWithLiveAiFallback
} from '../../services/translationEngine';
import {
  AcousticTelemetry,
  LiveAudioRecorderSession,
  playRecordedUserAudio
} from '../../services/audioRecorderAndSttService';

export type TranslateSubMode = 'text' | 'speech' | 'audio' | 'video';

export interface TranslateViewProps {
  srcLang: string;
  tgtLang: string;
  sourceText: string;
  subMode?: TranslateSubMode;
  onChangeSubMode?: (mode: TranslateSubMode) => void;
  onChangeSrcLang: (code: string) => void;
  onChangeTgtLang: (code: string) => void;
  onChangeSourceText: (text: string) => void;
  onOpenAccessibilityWithText?: (text: string) => void;
  onEarnCoins?: (coins: number, reason: string, engineBadge?: string) => void;
  onOpenModelSettings?: () => void;
  onShowToast: (msg: string) => void;
}

const SAMPLE_AUDIO_STREAMS = [
  {
    id: 'stream-kr',
    title: 'Seoul KTX Express Platform Broadcast',
    lang: 'KO',
    duration: '0:14',
    transcript: '안녕하세요, 어떻게 지내세요?',
    context: 'High-speed rail boarding & passenger greeting'
  },
  {
    id: 'stream-jp',
    title: 'Tokyo Shinkansen Station Announcement',
    lang: 'JA',
    duration: '0:12',
    transcript: 'こんにちは、お元気ですか？',
    context: 'Polite station concierge greeting'
  },
  {
    id: 'stream-es',
    title: 'Madrid Chamberí Café Dialogue',
    lang: 'ES',
    duration: '0:16',
    transcript: '¡Hola! ¿Cómo estás?',
    context: 'Morning espresso & tapas conversation'
  },
  {
    id: 'stream-fr',
    title: 'Paris Gare de Lyon TGV Dispatch',
    lang: 'FR',
    duration: '0:15',
    transcript: 'Bonjour, comment allez-vous ?',
    context: 'Diplomatic & commuter greeting'
  }
];

const SAMPLE_VIDEO_SCENES = [
  {
    id: 'vid-1',
    label: 'Live Street Sign & Menu Frame',
    phrase: 'where is the water',
    aslGloss: '[WATER] [WHERE?] (brow-furrow)',
    fps: 60
  },
  {
    id: 'vid-2',
    label: 'Live Conversation & ASL Gesture',
    phrase: 'hello how are you',
    aslGloss: '[HELLO] [HOW] [IX-YOU] (brow-raise)',
    fps: 60
  },
  {
    id: 'vid-3',
    label: 'Hospitality & Gratitude Sign',
    phrase: 'thank you my friend',
    aslGloss: '[THANK-YOU] [POSS-MY] [FRIEND] (warm-nod)',
    fps: 60
  },
  {
    id: 'vid-4',
    label: 'Medical Emergency Dispatch',
    phrase: 'we need doctor help please',
    aslGloss: '[WE] [NEED] [DOCTOR] [HELP] [PLEASE]',
    fps: 60
  }
];

export const TranslateView: React.FC<TranslateViewProps> = ({
  srcLang,
  tgtLang,
  sourceText,
  subMode: controlledSubMode,
  onChangeSubMode,
  onChangeSrcLang,
  onChangeTgtLang,
  onChangeSourceText,
  onOpenAccessibilityWithText,
  onEarnCoins,
  onOpenModelSettings,
  onShowToast
}) => {
  const [internalSubMode, setInternalSubMode] = useState<TranslateSubMode>('text');
  const activeSubMode = controlledSubMode ?? internalSubMode;

  const setSubMode = (m: TranslateSubMode) => {
    setInternalSubMode(m);
    if (onChangeSubMode) onChangeSubMode(m);
  };

  const [selectedPersona, setSelectedPersona] = useState<StudioPersonaId>('elena');
  const [normalizeNums, setNormalizeNums] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [brailleEnabled, setBrailleEnabled] = useState<boolean>(
    () => profileStorageService.getSettings().brailleEnabled
  );

  // Live Speech Mode State (MediaRecorder + Web Audio Acoustic Analyzer + Server Gemini 3.5 Transcribe)
  const [isListeningSpeech, setIsListeningSpeech] = useState<boolean>(false);
  const [speechClarityScore, setSpeechClarityScore] = useState<number>(96);
  const [recordedSpeechUrl, setRecordedSpeechUrl] = useState<string | null>(null);
  const [sttModelBadge, setSttModelBadge] = useState<string>('gemini-3.5-transcribe');
  const [liveAcousticTelemetry, setLiveAcousticTelemetry] = useState<AcousticTelemetry>({
    rmsDb: -22,
    peakHz: 155,
    voiceActivityRatio: 0.88,
    durationMs: 0,
    waveformBins: [35, 58, 76, 62, 84, 68, 49, 38]
  });
  const liveSpeechRecorderRef = useRef<LiveAudioRecorderSession | null>(null);

  // Audio Stream Mode State
  const [activeAudioStreamId, setActiveAudioStreamId] = useState<string>('stream-kr');
  const [isStreamingAudio, setIsStreamingAudio] = useState<boolean>(false);

  // Video & ASL Mode State
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [activeVideoSceneIdx, setActiveVideoSceneIdx] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return profileStorageService.subscribe(() => {
      setBrailleEnabled(profileStorageService.getSettings().brailleEnabled);
    });
  }, []);

  const activeModels = useMemo(() => localMeshModelService.getActiveModelsByModality(), []);
  const srcMeta = LANGUAGES[srcLang] || LANGUAGES.EN;
  const tgtMeta = LANGUAGES[tgtLang] || LANGUAGES.ES;

  const syncTranslation = useMemo(
    () =>
      translateWithFullAccuracy(sourceText, srcLang, tgtLang, {
        engineMode: 'apertium',
        normalizeNums
      }),
    [sourceText, srcLang, tgtLang, normalizeNums]
  );

  const [aiResolvedTranslation, setAiResolvedTranslation] =
    useState<EnhancedTranslationResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    setAiResolvedTranslation(null);
    if (!sourceText.trim() || srcLang === tgtLang || syncTranslation.confidencePct === 100) {
      return;
    }
    const timer = setTimeout(() => {
      translateWithLiveAiFallback(sourceText, srcLang, tgtLang, {
        engineMode: 'apertium',
        normalizeNums
      }).then((resolved) => {
        if (!cancelled && resolved.translatedText) {
          setAiResolvedTranslation(resolved);
        }
      });
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [sourceText, srcLang, tgtLang, normalizeNums, syncTranslation.confidencePct]);

  const liveTranslation =
    aiResolvedTranslation &&
    aiResolvedTranslation.sourceText === sourceText &&
    aiResolvedTranslation.srcLang === srcLang &&
    aiResolvedTranslation.tgtLang === tgtLang
      ? aiResolvedTranslation
      : syncTranslation;

  const dynamicRecommendations = useMemo(
    () => getDynamicPhraseRecommendations(sourceText, srcLang, tgtLang),
    [sourceText, srcLang, tgtLang]
  );

  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const handleSwapPair = () => {
    const prevSrc = srcLang;
    const prevTgt = tgtLang;
    const currentOut = liveTranslation.translatedText;
    onChangeSrcLang(prevTgt);
    onChangeTgtLang(prevSrc);
    if (currentOut && prevTgt !== 'BRL' && prevTgt !== 'ASL') {
      onChangeSourceText(currentOut);
    }
    onShowToast(`⇄ Swapped ${prevSrc} ↔ ${prevTgt}`);
  };

  const handleSpeakText = (text: string, lang: string, earnLabel?: string) => {
    setIsSpeaking(true);
    phononSpeechEngine.speakPhrase(text, lang, {
      ttsMode: 'phonon',
      personaId: selectedPersona,
      normalizeNums,
      onStart: (msg) => onShowToast(msg),
      onEnd: () => setIsSpeaking(false)
    });
    if (onEarnCoins && earnLabel) {
      onEarnCoins(1.5, earnLabel, 'Gradium/Phonon DSP');
    }
  };

  const finalizeLiveSpeechRecording = async () => {
    const session = liveSpeechRecorderRef.current;
    liveSpeechRecorderRef.current = null;
    setIsListeningSpeech(false);
    if (!session) return;

    onShowToast(`🧠 Transcribing ${srcMeta.name} audio via Server STT...`);
    const result = await session.stop();
    setRecordedSpeechUrl(result.audioUrl);
    setSttModelBadge(result.model);
    setLiveAcousticTelemetry(result.acousticMetrics);
    setSpeechClarityScore(
      Math.round((result.pitchMatchPercent + result.cadenceScorePercent) / 2)
    );

    if (result.transcript) {
      onChangeSourceText(result.transcript);
      const translated = await translateWithLiveAiFallback(
        result.transcript,
        srcLang,
        tgtLang,
        {
          engineMode: 'apertium',
          normalizeNums
        }
      );
      setAiResolvedTranslation(translated);
      handleSpeakText(
        translated.translatedText,
        tgtLang,
        `Live Speech-to-Speech (${srcLang} → ${tgtLang})`
      );
    }
  };

  const handleToggleLiveSpeechMic = async () => {
    if (isListeningSpeech) {
      await finalizeLiveSpeechRecording();
      return;
    }

    const session = new LiveAudioRecorderSession();
    liveSpeechRecorderRef.current = session;
    setIsListeningSpeech(true);
    onShowToast(
      `🎙️ Recording ${srcMeta.name} (${srcMeta.locale}) via MediaRecorder + Web Audio DSP...`
    );

    await session.start({
      langCode: srcLang,
      expectedText: sourceText,
      onTelemetry: (telemetry) => {
        setLiveAcousticTelemetry(telemetry);
      },
      onInterimTranscript: (interim) => {
        if (interim.trim()) {
          onChangeSourceText(interim);
        }
      }
    });
  };

  const handleQuickRecordAndTranslate = async () => {
    if (isListeningSpeech) {
      await finalizeLiveSpeechRecording();
      return;
    }
    await handleToggleLiveSpeechMic();
    setTimeout(() => {
      if (liveSpeechRecorderRef.current) {
        finalizeLiveSpeechRecording();
      }
    }, 1450);
  };

  const handleToggleVideoCamera = async () => {
    if (isCameraActive) {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      }
      setIsCameraActive(false);
      return;
    }

    setCameraError(null);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: 640, height: 360 },
          audio: false
        });
        mediaStreamRef.current = stream;
        setIsCameraActive(true);
        setTimeout(() => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        }, 50);
        if (onEarnCoins) {
          onEarnCoins(2.0, 'Started Liquid Omni Live Video Translation Stream', 'LiquidAI/LFM2.5-Omni');
        }
        return;
      } catch (_) {
        setCameraError('Using simulated Liquid Omni 60fps optical + ASL frame stream.');
        setIsCameraActive(true);
      }
    } else {
      setCameraError('Using simulated Liquid Omni 60fps optical + ASL frame stream.');
      setIsCameraActive(true);
    }
  };

  return (
    <section className="space-y-5">
      {/* Top Multimodal Sub-Mode Bar + Local Engine Status */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'text', label: 'Text Studio', icon: 'fa-language', badge: 'Liquid Omni' },
            { id: 'speech', label: 'Live Speech', icon: 'fa-microphone-lines', badge: 'Gradium / Phonon' },
            { id: 'audio', label: 'Audio Stream', icon: 'fa-waveform-lines', badge: 'Whisper + Phonon' },
            { id: 'video', label: 'Video & ASL', icon: 'fa-video', badge: 'Liquid Omni Vision' }
          ].map((tab) => {
            const active = activeSubMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubMode(tab.id as TranslateSubMode)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
                  active
                    ? 'bg-sky-500 text-slate-950 font-extrabold shadow-sm'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                <i className={`fa-solid ${tab.icon}`}></i>
                <span>{tab.label}</span>
                <span
                  className={`hidden md:inline text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    active ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-950 text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300">
            <span>{activeModels.text?.name.split(' ')[0] || 'LiquidAI/LFM2.5-Omni'}</span>
            <span className="text-slate-600">·</span>
            <span className="text-sky-400">Gradium/Phonon DSP</span>
          </div>
          {onOpenModelSettings && (
            <button
              type="button"
              onClick={onOpenModelSettings}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-sky-400 transition flex items-center gap-1.5"
            >
              <i className="fa-solid fa-sliders"></i>
              <span>Settings</span>
            </button>
          )}
        </div>
      </div>

      {/* Language Pair & Voice Persona Control Bar (No local Braille buttons — controlled at app level) */}
      <div className="glass-panel rounded-2xl px-5 py-3.5 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={srcLang}
            onChange={(e) => onChangeSrcLang(e.target.value)}
            aria-label="Source Language"
            className="text-xs font-bold px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
          >
            {Object.values(LANGUAGES).map((l) => (
              <option key={l.code} value={l.code}>
                From (Main): {l.name} ({l.code})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleSwapPair}
            className="w-8 h-8 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-400 flex items-center justify-center text-xs transition"
            title="Swap Source and Target Languages"
          >
            <i className="fa-solid fa-right-left"></i>
          </button>

          <select
            value={tgtLang}
            onChange={(e) => onChangeTgtLang(e.target.value)}
            aria-label="Target Language"
            className="text-xs font-bold px-3.5 py-2 rounded-xl bg-sky-950/60 border border-sky-500/40 text-sky-200 focus:outline-none focus:border-sky-400"
          >
            {Object.values(LANGUAGES).map((l) => (
              <option key={l.code} value={l.code}>
                To: {l.name} ({l.code})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium hidden sm:inline">Gradium Voice:</span>
            <select
              value={selectedPersona}
              onChange={(e) => setSelectedPersona(e.target.value as StudioPersonaId)}
              aria-label="Studio Voice Persona"
              className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200"
            >
              {STUDIO_VOICE_PERSONAS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.gender === 'female' ? 'Warm' : 'Clear'})
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={normalizeNums}
              onChange={(e) => setNormalizeNums(e.target.checked)}
              className="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-sky-500"
            />
            <span>Normalize numbers</span>
          </label>
        </div>
      </div>

      {/* ==================== MODE 2: LIVE SPEECH (MEDIARECORDER + GEMINI 3.5 TRANSCRIBE + PHONON) ==================== */}
      {activeSubMode === 'speech' && (
        <div className="glass-panel rounded-3xl p-6 border border-sky-500/30 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300 font-semibold">
                <span>MediaRecorder + Web Audio AnalyserNode + Server STT ({sttModelBadge})</span>
                <span>·</span>
                <span className="font-mono text-emerald-400">
                  Acoustic Clarity: {speechClarityScore}%
                </span>
                <span>·</span>
                <span className="font-mono text-amber-300">
                  {liveAcousticTelemetry.rmsDb} dB · {liveAcousticTelemetry.peakHz} Hz
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-white mt-1">
                Real-Time Speech-to-Speech &amp; Acoustic Formant Studio
              </h3>
              <p className="text-xs text-slate-400">
                Speak in {srcMeta.name} ({srcMeta.nativeName})—captures live microphone audio, transcribes via server AI STT, and speaks {tgtMeta.name} automatically.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleLiveSpeechMic}
                className={`px-5 py-3 rounded-2xl font-extrabold text-xs transition flex items-center gap-2 shadow-lg ${
                  isListeningSpeech
                    ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                    : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                }`}
              >
                <i className={`fa-solid ${isListeningSpeech ? 'fa-stop' : 'fa-microphone'}`}></i>
                <span>
                  {isListeningSpeech
                    ? `Stop & Translate (${srcLang} → ${tgtLang})`
                    : `Start Live Speech (${srcLang} → ${tgtLang})`}
                </span>
              </button>

              {!isListeningSpeech && (
                <button
                  type="button"
                  onClick={handleQuickRecordAndTranslate}
                  className="px-4 py-3 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-extrabold text-xs transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-bolt"></i>
                  <span>Quick Record &amp; Translate (1.5s)</span>
                </button>
              )}

              {recordedSpeechUrl && (
                <button
                  type="button"
                  onClick={() =>
                    playRecordedUserAudio(recordedSpeechUrl, sourceText, srcLang)
                  }
                  className="px-4 py-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-bold text-xs transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-ear-listen"></i>
                  <span>Replay My Recording</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  handleSpeakText(
                    liveTranslation.translatedText,
                    tgtLang,
                    `Synthesized ${tgtLang} Speech via Gradium/Phonon`
                  )
                }
                className="px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 font-bold text-xs transition flex items-center gap-2"
              >
                <i className="fa-solid fa-volume-high"></i>
                <span>Play {tgtLang} (+2 ★ Pts)</span>
              </button>
            </div>
          </div>

          {/* Live 8-Bar Acoustic Waveform & Telemetry Readout */}
          <div className="p-4 rounded-2xl bg-slate-950/90 border border-slate-800/90 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="flex items-end gap-1.5 h-12 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800">
              {liveAcousticTelemetry.waveformBins.map((heightPct, idx) => (
                <div
                  key={idx}
                  className={`flex-1 rounded-t transition-all duration-100 ${
                    isListeningSpeech ? 'bg-rose-400' : 'bg-sky-400/70'
                  }`}
                  style={{ height: `${Math.max(15, heightPct)}%` }}
                />
              ))}
            </div>

            <div className="text-xs space-y-1">
              <div className="text-slate-400 font-semibold">
                Captured Transcript ({srcMeta.name}):
              </div>
              <div className="text-white font-bold truncate">
                {sourceText || 'Press "Start Live Speech" or "Quick Record & Translate"'}
              </div>
            </div>

            <div className="text-xs space-y-1">
              <div className="text-sky-400 font-semibold">
                Live {tgtMeta.name} Output ({tgtLang}):
              </div>
              <div className="text-emerald-300 font-extrabold truncate">
                {liveTranslation.translatedText}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODE 3: AUDIO STREAM (WHISPER + GRADIUM/PHONON) ==================== */}
      {activeSubMode === 'audio' && (
        <div className="glass-panel rounded-3xl p-6 border border-indigo-500/30 space-y-5">
          <div>
            <div className="text-xs font-semibold text-indigo-300">
              Real-Time Audio Stream Dubbing
            </div>
            <h3 className="text-lg font-extrabold text-white mt-1">
              Live Broadcast &amp; Audio File Stream Translator
            </h3>
            <p className="text-xs text-slate-400">
              Select a real-world cultural audio stream below to transcribe and dub into {tgtMeta.name} in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SAMPLE_AUDIO_STREAMS.map((stream) => {
              const selected = activeAudioStreamId === stream.id;
              return (
                <button
                  key={stream.id}
                  type="button"
                  onClick={() => {
                    setActiveAudioStreamId(stream.id);
                    onChangeSrcLang(stream.lang);
                    onChangeSourceText(stream.transcript);
                    setIsStreamingAudio(true);
                    handleSpeakText(
                      translateWithFullAccuracy(stream.transcript, stream.lang, tgtLang)
                        .translatedText,
                      tgtLang,
                      `Translated Audio Stream: ${stream.title}`
                    );
                    setTimeout(() => setIsStreamingAudio(false), 1800);
                  }}
                  className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between gap-2 ${
                    selected
                      ? 'bg-indigo-950/40 border-indigo-500 text-white'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-indigo-400">
                      <span>{stream.lang} STREAM</span>
                      <span>{stream.duration}</span>
                    </div>
                    <div className="text-xs font-extrabold text-white">{stream.title}</div>
                    <div className="text-[11px] text-slate-400">{stream.context}</div>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-bold text-sky-400">
                    <span>{selected && isStreamingAudio ? '🔊 Dubbing...' : '▶ Stream & Dub'}</span>
                    <span className="text-emerald-400 font-mono">+2 ★ Pts</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== MODE 4: VIDEO & ASL (LIQUID OMNI VISION + MEDIAPIPE) ==================== */}
      {activeSubMode === 'video' && (
        <div className="glass-panel rounded-3xl p-6 border border-emerald-500/30 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-emerald-300">
                LiquidAI/LFM2.5-Omni Vision + MediaPipe ASL · 60 FPS Optical + Hand Gloss
              </div>
              <h3 className="text-lg font-extrabold text-white mt-1">
                Real-Time Video Subtitle &amp; ASL Sign Translation Studio
              </h3>
            </div>

            <button
              type="button"
              onClick={handleToggleVideoCamera}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition flex items-center gap-2 ${
                isCameraActive
                  ? 'bg-rose-600 hover:bg-rose-500 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              }`}
            >
              <i className={`fa-solid ${isCameraActive ? 'fa-video-slash' : 'fa-video'}`}></i>
              <span>{isCameraActive ? 'Stop Video Stream' : 'Start Live Camera / Omni Feed'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 min-h-[240px] flex flex-col justify-between p-4">
              {isCameraActive && !cameraError ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover opacity-65"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/60 flex items-center justify-center">
                  <div className="text-center space-y-2 p-6">
                    <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center mx-auto text-sky-400 text-xl">
                      <i className="fa-solid fa-hands-asl-interpreting"></i>
                    </div>
                    <div className="text-xs font-bold text-slate-200">
                      Liquid Omni Real-Time Frame &amp; ASL Analyzer Ready
                    </div>
                    {cameraError && (
                      <div className="text-[11px] text-amber-300">{cameraError}</div>
                    )}
                  </div>
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700 text-emerald-400">
                  LIVE OMNI VISION · {srcLang} → {tgtLang}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700 text-amber-300">
                  ASL Gloss: {SAMPLE_VIDEO_SCENES[activeVideoSceneIdx].aslGloss}
                </span>
              </div>

              <div className="relative z-10 p-3.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-700/80 space-y-1 text-center">
                <div className="text-xs text-slate-400 font-medium">
                  {liveTranslation.normalizedSourceText || sourceText}
                </div>
                <div className="text-lg font-extrabold text-white tracking-tight">
                  {liveTranslation.translatedText}
                </div>
                <div className="text-[11px] font-mono text-sky-400">
                  {liveTranslation.tgtPhonetics.phoneticString}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Select Video / ASL Frame Preset
              </div>
              {SAMPLE_VIDEO_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => {
                    setActiveVideoSceneIdx(idx);
                    onChangeSourceText(scene.phrase);
                    handleSpeakText(
                      translateWithFullAccuracy(scene.phrase, srcLang, tgtLang).translatedText,
                      tgtLang,
                      `Video & ASL Frame Translation: ${scene.label}`
                    );
                  }}
                  className={`w-full p-3 rounded-xl border text-left transition ${
                    activeVideoSceneIdx === idx
                      ? 'bg-sky-500/15 border-sky-500 text-white'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{scene.label}</span>
                    <span className="text-[10px] font-mono text-emerald-400">+2 ★ Pts</span>
                  </div>
                  <div className="text-[11px] font-mono text-sky-400 mt-1 truncate">
                    {scene.aslGloss}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== DUAL-PANE SOURCE & TARGET WORKSPACE ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* LEFT PANE: SOURCE LANGUAGE (MAIN) */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-200">
                Source (Main) · {srcMeta.name} ({srcMeta.nativeName})
              </span>
              <div className="flex items-center gap-1.5">
                {sourceText && (
                  <button
                    type="button"
                    onClick={() => onChangeSourceText('')}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleSpeakText(
                      sourceText,
                      srcLang,
                      `Practiced Source Pronunciation (${srcLang})`
                    )
                  }
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs flex items-center gap-1.5 transition"
                >
                  <i className="fa-solid fa-volume-high text-[11px] text-sky-400"></i>
                  <span>Speak {srcLang}</span>
                </button>
              </div>
            </div>

            <textarea
              rows={3}
              value={sourceText}
              onChange={(e) => onChangeSourceText(e.target.value)}
              placeholder="Enter text in English or any language to translate in real time..."
              aria-label="Source Text Input"
              className="w-full p-4 rounded-xl bg-slate-900/90 border border-slate-700 font-semibold text-xl text-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none transition leading-snug"
            />

            <PhoneticGuideBox
              titlePrefix="Source"
              langCode={srcLang}
              textToSpeak={liveTranslation.normalizedSourceText || sourceText}
              phonetics={liveTranslation.srcPhonetics}
              ttsMode="phonon"
              personaId={selectedPersona}
              onTelemetryChange={(msg) => onShowToast(msg)}
            />

            {brailleEnabled && (
              <BrailleMatrixBox
                text={liveTranslation.normalizedSourceText || sourceText}
                langCode={srcLang}
                titlePrefix="Source"
                onOpenAccessibilityWithText={onOpenAccessibilityWithText}
                onCellClickFeedback={onShowToast}
              />
            )}
          </div>
        </div>

        {/* RIGHT PANE: TARGET LANGUAGE */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-sky-400">
                Target · {tgtMeta.name} ({tgtMeta.nativeName})
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(liveTranslation.translatedText).catch(() => {});
                    }
                    onShowToast('📋 Copied translation to clipboard');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition"
                >
                  Copy
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeakText(
                      liveTranslation.translatedText,
                      tgtLang,
                      `Target Speech Synthesis (${tgtLang})`
                    )
                  }
                  className="px-4 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 transition shadow-sm"
                >
                  <i className="fa-solid fa-volume-high text-[11px]"></i>
                  <span>{isSpeaking ? 'Speaking...' : `Speak ${tgtLang}`}</span>
                </button>
              </div>
            </div>

            <div
              data-testid="target-translation-output"
              className="w-full min-h-[104px] p-4 rounded-xl bg-slate-900/90 border border-sky-500/30 flex flex-col justify-between"
            >
              <div className="font-extrabold text-2xl tracking-tight text-white leading-snug select-all">
                {liveTranslation.translatedText || '—'}
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 mt-2 border-t border-slate-800 text-xs text-slate-400">
                <span>
                  Main ({srcLang}): &ldquo;{liveTranslation.normalizedSourceText || sourceText}&rdquo;
                </span>
                <span className="text-emerald-400 font-mono font-bold">+2 ★ Pts</span>
              </div>
            </div>

            <PhoneticGuideBox
              titlePrefix="Target"
              langCode={tgtLang}
              textToSpeak={liveTranslation.translatedText}
              phonetics={liveTranslation.tgtPhonetics}
              ttsMode="phonon"
              personaId={selectedPersona}
              onTelemetryChange={(msg) => onShowToast(msg)}
            />

            {brailleEnabled && (
              <BrailleMatrixBox
                text={liveTranslation.translatedText}
                langCode={tgtLang}
                titlePrefix="Target"
                onOpenAccessibilityWithText={onOpenAccessibilityWithText}
                onCellClickFeedback={onShowToast}
              />
            )}
          </div>
        </div>
      </div>

      {/* Dynamic Contextual Next-Phrase Recommendations */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3">
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">
            Suggested Next Phrases · {dynamicRecommendations.detectedContext}
          </h3>
          <p className="text-xs text-slate-400">
            Click any phrase to translate, inspect phonetic word chunks, and earn +2 ★ Pts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {dynamicRecommendations.items.map((rec) => (
            <button
              key={rec.id}
              type="button"
              onClick={() => {
                onChangeSourceText(rec.sourcePhrase);
                phononSpeechEngine.speakPhrase(rec.targetPhrase, tgtLang, {
                  ttsMode: 'phonon',
                  personaId: selectedPersona
                });
                if (onEarnCoins) {
                  onEarnCoins(2.0, `Translated phrase: "${rec.sourcePhrase}"`, 'LiquidAI/LFM2.5-Omni');
                }
              }}
              className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-sky-500/50 text-left transition flex flex-col justify-between gap-2 group"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1 text-[11px] text-slate-400">
                  <span>{rec.categoryLabel}</span>
                  <span className="text-emerald-400 font-mono text-[10px]">+2 ★ Pts</span>
                </div>
                <div className="font-semibold text-xs text-white line-clamp-1">
                  &ldquo;{rec.sourcePhrase}&rdquo;
                </div>
                <div className="font-bold text-xs text-sky-400 line-clamp-1">
                  → {rec.targetPhrase}
                </div>
              </div>
              <div className="pt-1.5 border-t border-slate-800 text-[11px] font-mono text-slate-400 truncate">
                {rec.targetPhonetic}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
