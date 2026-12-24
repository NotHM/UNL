import React, { useEffect, useRef, useState } from 'react';
import { LANGUAGE_MODEL_SUPPORT_MAP } from '../data/languageModelSupportMap';
import { LANGUAGES, validateAllLanguageSettings } from '../data/unlEngine';
import {
  localMeshModelService,
  LocalMeshModelShard,
  MODALITY_METADATA,
  ModelModalityType
} from '../services/local-mesh-model/localMeshModelService';
import {
  AppGlobalSettings,
  profileStorageService
} from '../services/profileStorageService';
import {
  AgentProviderId,
  PLAYBACK_SPEED_MENU,
  PlaybackSpeedOption,
  ProviderManagerState,
  voiceAndAgentProviderService,
  VoiceProviderId
} from '../services/voiceAndAgentProviderService';

export interface ModelSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTestSuite?: () => void;
  onShowToast: (msg: string) => void;
}

export const ModelSettingsModal: React.FC<ModelSettingsModalProps> = ({
  isOpen,
  onClose,
  onOpenTestSuite,
  onShowToast
}) => {
  const [activeSettingsTab, setActiveSettingsTab] = useState<
    'general' | 'voice' | 'agents' | 'shards'
  >('general');
  const [appSettings, setAppSettings] = useState<AppGlobalSettings>(() =>
    profileStorageService.getSettings()
  );
  const [providerState, setProviderState] = useState<ProviderManagerState>(() =>
    voiceAndAgentProviderService.getState()
  );
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  // Local shard state
  const [models, setModels] = useState<LocalMeshModelShard[]>(() =>
    localMeshModelService.getModels()
  );
  const [activeByModality, setActiveByModality] = useState<
    Record<ModelModalityType, LocalMeshModelShard>
  >(() => localMeshModelService.getActiveModelsByModality());
  const [selectedModality, setSelectedModality] = useState<ModelModalityType>('text');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsubVoice = voiceAndAgentProviderService.subscribe(() => {
      setProviderState({ ...voiceAndAgentProviderService.getState() });
    });
    const unsubProfile = profileStorageService.subscribe(() => {
      setAppSettings({ ...profileStorageService.getSettings() });
    });
    return () => {
      unsubVoice();
      unsubProfile();
    };
  }, []);

  if (!isOpen) return null;

  const handleVerifyVoice = async (id: VoiceProviderId) => {
    setVerifyingId(id);
    const result = await voiceAndAgentProviderService.verifyProviderConnection('voice', id);
    setVerifyingId(null);
    setProviderState({ ...voiceAndAgentProviderService.getState() });
    onShowToast(`${result.ok ? '✓' : 'ℹ️'} ${result.message}`);
    void voiceAndAgentProviderService.speakNatural('Hola, voz natural verificada', 'ES', {
      speed: providerState.defaultPlaybackSpeed
    });
  };

  const handleVerifyAgent = async (id: AgentProviderId) => {
    setVerifyingId(id);
    const result = await voiceAndAgentProviderService.verifyProviderConnection('agent', id);
    setVerifyingId(null);
    setProviderState({ ...voiceAndAgentProviderService.getState() });
    onShowToast(`${result.ok ? '✓' : 'ℹ️'} ${result.message}`);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const mounted = await localMeshModelService.loadModelFromLocalFile(
      file,
      selectedModality
    );
    setModels(localMeshModelService.getModels());
    setActiveByModality(localMeshModelService.getActiveModelsByModality());
    onShowToast(`📂 Mounted local model "${mounted.name}" (${mounted.totalSizeMb} MB)`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Global App, Voice & Agent Settings"
    >
      <div className="glass-panel border border-slate-800 rounded-3xl max-w-4xl w-full p-6 space-y-5 max-h-[92vh] overflow-y-auto shadow-2xl text-slate-100">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400">
              <i className="fa-solid fa-sliders text-lg"></i>
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white tracking-tight">
                Language, Braille, Natural Voice &amp; Local/Cloud Agent Settings
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Configure your Main Source Language (English default), App-Level Tactile Braille, Natural Voices (1/4×–1×), and Local/Cloud Agents.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-sm transition"
            title="Close Settings"
          >
            ✕
          </button>
        </div>

        {/* Top Category Switcher + Auto-Failover Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'general', label: '🌐 Main Language & Braille' },
              { id: 'voice', label: '🔊 Natural Voices (TTS)' },
              { id: 'agents', label: '🤖 Local & Cloud Agents' },
              { id: 'shards', label: '📦 On-Device Shards' }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                data-testid={`settings-tab-${t.id}`}
                onClick={() =>
                  setActiveSettingsTab(t.id as 'general' | 'voice' | 'agents' | 'shards')
                }
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  activeSettingsTab === t.id
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={providerState.autoFailoverEnabled}
              onChange={(e) =>
                voiceAndAgentProviderService.setAutoFailover(e.target.checked)
              }
              className="rounded border-slate-700 bg-slate-900 text-sky-500"
            />
            <span>Automatic Fallback Cascade</span>
          </label>
        </div>

        {/* ==================== TAB 0: MAIN SOURCE LANGUAGE & APP-LEVEL BRAILLE ==================== */}
        {activeSettingsTab === 'general' && (
          <div className="space-y-4">
            {/* Main / Source Language Setting (Defaults to English 'EN') */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <div className="text-sm font-extrabold text-white">
                  Default Source / Main Language (English Default)
                </div>
                <p className="text-xs text-slate-400">
                  Every curriculum phrase, word chunker, flashcard, and dictionary entry displays its meaning in your Main Language.
                </p>
              </div>

              <select
                aria-label="Main Source Language Select"
                data-testid="main-source-language-select"
                value={appSettings.nativeLanguage || 'EN'}
                onChange={(e) => {
                  const nextLang = e.target.value;
                  profileStorageService.updateSettings({ nativeLanguage: nextLang });
                  onShowToast(`🌐 Main Source Language set to ${nextLang}`);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-emerald-300 focus:outline-none focus:border-sky-500"
              >
                {Object.values(LANGUAGES)
                  .filter((l) => l.code !== 'BRL' && l.code !== 'ASL')
                  .map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.name} ({l.code}) {l.code === 'EN' ? '— Default' : ''}
                    </option>
                  ))}
              </select>
            </div>

            {/* App-Level Tactile Braille Toggle (Hidden everywhere when OFF; Extra-Large when ON) */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg text-amber-400">⠿</span>
                  <span className="text-sm font-extrabold text-white">
                    App-Level Extra-Large Tactile Braille Display
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Controlled globally across the entire app. When disabled (default), all Braille matrices are hidden to keep the UI clean. When enabled, extra-large 6-dot tactile cells and 3XL Unicode Braille appear automatically.
                </p>
              </div>

              <button
                type="button"
                data-testid="global-braille-toggle-btn"
                onClick={() => {
                  const next = !appSettings.brailleEnabled;
                  profileStorageService.setBrailleEnabled(next);
                  onShowToast(
                    next
                      ? '⠿ App-Level Extra-Large Tactile Braille ENABLED across all views'
                      : '⠿ App-Level Tactile Braille HIDDEN across all views'
                  );
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-extrabold border transition flex items-center gap-2 ${
                  appSettings.brailleEnabled
                    ? 'bg-amber-400 text-slate-950 border-amber-500'
                    : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-600'
                }`}
              >
                <span className="font-mono text-base leading-none">⠿</span>
                <span>
                  {appSettings.brailleEnabled
                    ? 'App-Level Braille: ON (Extra-Large)'
                    : 'App-Level Braille: OFF (Hidden)'}
                </span>
              </button>
            </div>

            {/* 17-Language & 15-Country Hub Settings Validator */}
            {(() => {
              const langAudit = validateAllLanguageSettings();
              return (
                <div
                  data-testid="language-settings-validation-panel"
                  className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/35 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-extrabold text-white">
                      {langAudit.valid ? '✓' : '⚠️'} Language Settings &amp; Locale Synchronization Audit
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
                      {langAudit.totalLanguages} Languages · {langAudit.spokenLanguagesCount} Country Hubs Synced
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    All {langAudit.spokenLanguagesCount} spoken languages and {langAudit.modalityLanguagesCount} accessibility modalities ({langAudit.checkedCodes.join(', ')}) have verified BCP-47 TTS locales, acoustic prosody profiles, and bidirectional Country Hub mappings.
                  </p>
                </div>
              );
            })()}
          </div>
        )}

        {/* ==================== TAB 1: NATURAL VOICES & SPEED CONTROL ==================== */}
        {activeSettingsTab === 'voice' && (
          <div className="space-y-4">
            {/* Global Default Speed Selector (1/4x, 1/2x, 3/4x, 1x) */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-extrabold text-white">
                  Default Phonetic Playback Speed (Pitch-Preserved)
                </div>
                <div className="text-[11px] text-slate-400">
                  Slow down any phrase or individual word chunk without robotic pitch distortion.
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {PLAYBACK_SPEED_MENU.map((opt) => {
                  const isSelected = providerState.defaultPlaybackSpeed === opt.speed;
                  return (
                    <button
                      key={opt.speed}
                      type="button"
                      onClick={() =>
                        voiceAndAgentProviderService.setDefaultPlaybackSpeed(
                          opt.speed as PlaybackSpeedOption
                        )
                      }
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition ${
                        isSelected
                          ? 'bg-sky-500 text-slate-950 shadow-sm'
                          : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Persistent Voice API Audio Cache Status (Client IndexedDB + Server Disk Cache) */}
            {(() => {
              const cacheStats = voiceAndAgentProviderService.getAudioCacheStats();
              const totalCacheHits =
                cacheStats.memoryHits +
                cacheStats.indexedDbHits +
                cacheStats.serverCacheHits;
              return (
                <div
                  data-testid="voice-api-cache-panel"
                  className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-white">
                      Persistent Voice API Audio Cache (IndexedDB + Server Disk)
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Canonical 1.0× audio is cached across sessions so repeated words, phrases, and 1/4×–1× speed changes never spend extra API tokens.
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-emerald-300 pt-0.5">
                      <span>Cached Clips: {cacheStats.memoryEntries}</span>
                      <span>·</span>
                      <span>Cache Hits: {totalCacheHits}</span>
                      <span>·</span>
                      <span>Est. Tokens Saved: {cacheStats.estimatedTokensSaved}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid="clear-voice-cache-btn"
                    onClick={async () => {
                      await voiceAndAgentProviderService.clearAudioCache();
                      setProviderState({ ...voiceAndAgentProviderService.getState() });
                      onShowToast('🧹 Cleared client IndexedDB and server Voice API audio cache');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                  >
                    Clear Audio Cache
                  </button>
                </div>
              );
            })()}

            {/* 17-Language Local Model & Voice Support Matrix */}
            <div
              data-testid="language-model-support-matrix"
              className="p-4 rounded-2xl bg-slate-900/90 border border-sky-500/30 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-extrabold text-white">
                    17-Language Local Model &amp; Voice Support Map
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Defaults to 100% local speech (Kokoro-82M / Piper / macOS 24kHz WAV) and local Ollama LLMs before any optional cloud fallback.
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono font-bold">
                  Local-First Active ({Object.keys(LANGUAGE_MODEL_SUPPORT_MAP).length} Languages)
                </span>
              </div>
              <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/70">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="sticky top-0 bg-slate-900 text-slate-300 font-mono">
                    <tr>
                      <th className="py-1.5 px-2.5">Code</th>
                      <th className="py-1.5 px-2.5">Language &amp; Hub</th>
                      <th className="py-1.5 px-2.5">Kokoro-82M</th>
                      <th className="py-1.5 px-2.5">Local Piper / macOS</th>
                      <th className="py-1.5 px-2.5">Local LLMs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-300">
                    {Object.values(LANGUAGE_MODEL_SUPPORT_MAP).map((entry) => (
                      <tr key={entry.code} className="hover:bg-slate-900/50">
                        <td className="py-1.5 px-2.5 font-mono font-bold text-sky-300">
                          {entry.code}
                        </td>
                        <td className="py-1.5 px-2.5">
                          <span className="text-white font-semibold">{entry.nativeName}</span>{' '}
                          <span className="text-slate-400">({entry.countryLabel})</span>
                        </td>
                        <td className="py-1.5 px-2.5 font-mono">
                          {entry.kokoro82m.supported ? (
                            <span className="text-emerald-300">
                              ✓ {entry.kokoro82m.defaultVoice} ({entry.kokoro82m.mode})
                            </span>
                          ) : (
                            <span className="text-amber-300">→ Local Route</span>
                          )}
                        </td>
                        <td className="py-1.5 px-2.5 font-mono text-slate-200">
                          {entry.macosLocalVoice.primaryVoice} ({entry.macosLocalVoice.macLocale})
                        </td>
                        <td className="py-1.5 px-2.5 font-mono text-slate-400">
                          {entry.localLlmSupport.ollamaModels.slice(0, 2).join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Natural Voice Providers List */}
            <div className="space-y-3">
              {(Object.keys(providerState.voiceProviders) as VoiceProviderId[]).map((id) => {
                const cfg = providerState.voiceProviders[id];
                const isActive = providerState.activeVoiceProvider === id;
                const needsApiKey = id === 'elevenlabs' || id === 'openai-tts';
                const needsEndpoint = id === 'local-piper' || id === 'kokoro-tts';

                return (
                  <div
                    key={id}
                    className={`p-4 rounded-2xl border transition space-y-3 ${
                      isActive
                        ? 'bg-sky-950/20 border-sky-500/60'
                        : 'bg-slate-900/70 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-white">{cfg.name}</span>
                          <span className="text-sky-300 text-xs font-mono font-bold">
                            · {cfg.badge}
                          </span>
                          {isActive && (
                            <span className="text-emerald-300 text-xs font-bold">
                              · Active Voice Engine
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{cfg.description}</p>
                        {cfg.lastVerifiedMessage && (
                          <div className="text-[11px] font-mono text-emerald-400">
                            Status: {cfg.lastVerifiedMessage}
                            {cfg.lastLatencyMs ? ` (${cfg.lastLatencyMs}ms)` : ''}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleVerifyVoice(id)}
                          disabled={verifyingId === id}
                          data-testid={`verify-voice-${id}`}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                        >
                          {verifyingId === id ? 'Checking...' : '✓ Test & Verify'}
                        </button>
                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => {
                              voiceAndAgentProviderService.setActiveVoiceProvider(id);
                              onShowToast(`🔊 Swapped active voice provider to ${cfg.name}`);
                            }}
                            data-testid={`swap-voice-${id}`}
                            className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
                          >
                            Use Voice
                          </button>
                        )}
                      </div>
                    </div>

                    {(needsApiKey || needsEndpoint) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800/80">
                        {needsApiKey && (
                          <input
                            type="password"
                            value={cfg.apiKey || ''}
                            onChange={(e) =>
                              voiceAndAgentProviderService.updateVoiceProviderConfig(id, {
                                apiKey: e.target.value
                              })
                            }
                            placeholder={`Fallback ${cfg.name} API Key (optional)...`}
                            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                          />
                        )}
                        {needsEndpoint && (
                          <input
                            type="text"
                            value={cfg.endpointUrl || ''}
                            onChange={(e) =>
                              voiceAndAgentProviderService.updateVoiceProviderConfig(id, {
                                endpointUrl: e.target.value
                              })
                            }
                            placeholder={id === 'kokoro-tts' ? 'http://localhost:8880' : 'http://localhost:5000'}
                            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: LOCAL & CLOUD AI AGENTS ==================== */}
        {activeSettingsTab === 'agents' && (
          <div className="space-y-3">
            {/* macOS & Linux Local Agent Connection Guide (Laptop + Remote AI Studio / Antigravity) */}
            <details className="p-4 rounded-2xl bg-slate-900/90 border border-sky-500/40 text-xs text-slate-300 space-y-3">
              <summary className="cursor-pointer font-extrabold text-sky-300 flex items-center justify-between">
                <span>
                  💻 macOS &amp; Linux Local Agent Connection Guide (Laptop + Remote AI Studio / Antigravity)
                </span>
                <span className="text-[11px] font-mono text-slate-400">Click to expand commands ▾</span>
              </summary>

              <div className="pt-2 border-t border-slate-800 space-y-3 leading-relaxed">
                <p className="text-slate-300">
                  GlobalPulse connects to local agents in two steps: first via{' '}
                  <strong className="text-white">Direct Browser-to-Localhost Fetch</strong> (which reaches your own
                  Mac/Linux laptop even when the app is hosted inside a remote{' '}
                  <strong className="text-sky-300">AI Studio</strong> or{' '}
                  <strong className="text-sky-300">Antigravity</strong> workspace), and second via the backend proxy or
                  an HTTPS tunnel. Complete guide:{' '}
                  <code className="text-sky-300 font-mono">docs/LOCAL_AGENTS_MAC_LINUX_GUIDE.md</code> &amp;{' '}
                  <code className="text-sky-300 font-mono">docs/ISSUES.md</code>.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                    <div className="font-bold text-emerald-300">
                      1A. macOS — Ollama &amp; LM Studio (Allow Browser CORS)
                    </div>
                    <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap bg-slate-900/90 p-2 rounded-lg border border-slate-800">
{`# Ollama (port 11434) with AI Studio / Browser CORS:
launchctl setenv OLLAMA_ORIGINS "*"
OLLAMA_ORIGINS="*" ollama serve
ollama pull llama3.2

# LM Studio CLI (port 1234) with CORS enabled:
lms server start --port 1234 --cors

# llama.cpp server (macOS Apple Silicon Metal):
llama-server -m model.gguf --port 1234 --cors "*"`}
                    </pre>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                    <div className="font-bold text-amber-300">
                      1B. Linux — systemd Ollama, vLLM &amp; llama.cpp
                    </div>
                    <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap bg-slate-900/90 p-2 rounded-lg border border-slate-800">
{`# Linux Ollama systemd service override:
sudo systemctl edit ollama.service
# Add under [Service]:
# Environment="OLLAMA_ORIGINS=*"
# Environment="OLLAMA_HOST=0.0.0.0:11434"
sudo systemctl daemon-reload && sudo systemctl restart ollama

# vLLM OpenAI-compatible server (port 1234):
vllm serve LiquidAI/LFM2.5-1.2B-Instruct \\
  --port 1234 --allowed-origins '["*"]'`}
                    </pre>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="font-bold text-sky-300">
                    2. Remote Cloud Sandboxes (AI Studio / Antigravity / Strict Browser PNA) via HTTPS Tunnel
                  </div>
                  <p className="text-[11px] text-slate-400">
                    If your browser blocks <code className="text-slate-200">https:// → http://localhost</code> Private
                    Network Access inside an iframe, expose your local port over a free ephemeral HTTPS tunnel and paste
                    the <code className="text-emerald-300">https://...</code> URL into{' '}
                    <strong className="text-white">Local Server Endpoint</strong> below:
                  </p>
                  <pre className="text-[11px] font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap bg-slate-900/90 p-2 rounded-lg border border-slate-800">
{`# Option A — Cloudflare Quick Tunnel (Zero account required on macOS & Linux):
cloudflared tunnel --url http://localhost:1234
# -> Paste https://<random-words>.trycloudflare.com/v1 into Local Server Endpoint

# Option B — ngrok or Tailscale Funnel:
ngrok http 1234 --host-header="localhost:1234"
tailscale funnel 1234`}
                  </pre>
                </div>
              </div>
            </details>

            {(Object.keys(providerState.agentProviders) as AgentProviderId[]).map((id) => {
              const cfg = providerState.agentProviders[id];
              const isActive = providerState.activeAgentProvider === id;
              const hasEndpoint = id === 'ollama-local' || id === 'openai-local';
              const hasApiKey =
                id === 'openai-local' || id === 'openai-cloud' || id === 'anthropic-cloud';

              return (
                <div
                  key={id}
                  className={`p-4 rounded-2xl border transition space-y-3 ${
                    isActive
                      ? 'bg-sky-950/20 border-sky-500/60'
                      : 'bg-slate-900/70 border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-white">{cfg.name}</span>
                        <span className="text-sky-300 text-xs font-mono font-bold">
                          · {cfg.badge}
                        </span>
                        {isActive && (
                          <span className="text-emerald-300 text-xs font-bold">
                            · Active Agent Runtime
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{cfg.description}</p>
                      {cfg.lastVerifiedMessage && (
                        <div className="text-[11px] font-mono text-emerald-400">
                          Status: {cfg.lastVerifiedMessage}
                          {cfg.lastLatencyMs ? ` (${cfg.lastLatencyMs}ms)` : ''}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleVerifyAgent(id)}
                        disabled={verifyingId === id}
                        data-testid={`verify-agent-${id}`}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                      >
                        {verifyingId === id ? 'Checking...' : '✓ Test & Verify'}
                      </button>
                      {!isActive && (
                        <button
                          type="button"
                          onClick={() => {
                            voiceAndAgentProviderService.setActiveAgentProvider(id);
                            onShowToast(`🤖 Swapped active agent runtime to ${cfg.name}`);
                          }}
                          data-testid={`swap-agent-${id}`}
                          className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
                        >
                          Use Agent
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800/80">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                        Model ID
                      </label>
                      <input
                        type="text"
                        value={cfg.modelName}
                        onChange={(e) =>
                          voiceAndAgentProviderService.updateAgentProviderConfig(id, {
                            modelName: e.target.value
                          })
                        }
                        className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    {hasEndpoint && (
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                          Local Server Endpoint
                        </label>
                        <input
                          type="text"
                          value={cfg.endpointUrl || ''}
                          onChange={(e) =>
                            voiceAndAgentProviderService.updateAgentProviderConfig(id, {
                              endpointUrl: e.target.value
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    )}
                    {hasApiKey && (
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                          Fallback API Key
                        </label>
                        <input
                          type="password"
                          value={cfg.apiKey || ''}
                          onChange={(e) =>
                            voiceAndAgentProviderService.updateAgentProviderConfig(id, {
                              apiKey: e.target.value
                            })
                          }
                          placeholder="Optional API Key..."
                          className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-mono focus:outline-none focus:border-sky-500"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ==================== TAB 3: ON-DEVICE MODEL SHARDS ==================== */}
        {activeSettingsTab === 'shards' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(['text', 'audio', 'vision', 'tactile'] as ModelModalityType[]).map((mod) => {
                const meta = MODALITY_METADATA[mod];
                const active = activeByModality[mod];
                return (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => setSelectedModality(mod)}
                    className={`p-3 rounded-2xl border text-left transition ${
                      selectedModality === mod
                        ? 'border-sky-500 bg-sky-500/10'
                        : 'border-slate-800 bg-slate-900/70'
                    }`}
                  >
                    <div className="text-[10px] font-extrabold uppercase text-sky-400">
                      {meta.shortLabel}
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-1">
                      {active?.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">
                {MODALITY_METADATA[selectedModality].label}
              </span>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={MODALITY_METADATA[selectedModality].acceptedExtensions}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-xl bg-sky-500 text-slate-950 text-xs font-extrabold"
                >
                  Mount Local File
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {models
                .filter((m) => m.modality === selectedModality)
                .map((m) => {
                  const isCurrent = activeByModality[selectedModality]?.modelId === m.modelId;
                  return (
                    <div
                      key={m.modelId}
                      className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="font-bold text-white">{m.name}</div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {m.fileName} · {m.totalSizeMb} MB · ~{m.avgInferenceLatencyMs}ms
                        </div>
                      </div>
                      {!isCurrent ? (
                        <button
                          type="button"
                          onClick={() => {
                            localMeshModelService.setActiveModelForModality(
                              selectedModality,
                              m.modelId
                            );
                            setActiveByModality(
                              localMeshModelService.getActiveModelsByModality()
                            );
                            onShowToast(`Active shard set to ${m.name}`);
                          }}
                          className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 font-bold"
                        >
                          Activate
                        </button>
                      ) : (
                        <span className="text-emerald-400 font-bold text-[11px]">✓ Active</span>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {onOpenTestSuite && (
          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
            <span>
              All voice &amp; agent pipelines support automatic fallback with zero robotic speech.
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTestSuite();
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs transition"
            >
              🧪 Run Automated Verification Suite
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
