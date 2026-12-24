import React, { useEffect, useRef, useState } from 'react';
import {
  DETAILED_CEFR_CURRICULUM,
  resolveElaboratedSubLevel
} from '../data/cefrCurriculumData';
import { GLOBAL_PULSE_COUNTRIES } from '../data/globalPulseData';
import { LANGUAGES } from '../data/unlEngine';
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
  formatAudioPackSize,
  getStaticPackStatus,
  preloadLanguagePack,
  StaticAudioPackStatus
} from '../services/staticAudioPackService';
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

function getSampleHumanVoicePhrase(langCode: string): string {
  const a1Band = DETAILED_CEFR_CURRICULUM[2] || DETAILED_CEFR_CURRICULUM[0];
  const a1Sub = a1Band?.subDomains[0];
  if (a1Band && a1Sub) {
    const resolved = resolveElaboratedSubLevel(a1Sub, a1Band, langCode);
    if (resolved.fieldFrames[0]?.native) {
      return resolved.fieldFrames[0].native;
    }
  }
  return 'Hola, me llamo Carlos, soy de Madrid y trabajo como profesor.';
}

export const ModelSettingsModal: React.FC<ModelSettingsModalProps> = ({
  isOpen,
  onClose,
  onOpenTestSuite,
  onShowToast
}) => {
  const [appSettings, setAppSettings] = useState<AppGlobalSettings>(() =>
    profileStorageService.getSettings()
  );
  const [providerState, setProviderState] = useState<ProviderManagerState>(() =>
    voiceAndAgentProviderService.getState()
  );
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [testingVoice, setTestingVoice] = useState<boolean>(false);

  const resolveActiveTargetLangCode = (): string => {
    const activeCountryId = profileStorageService.getActiveProfile()?.activeCountryId || 'es';
    return GLOBAL_PULSE_COUNTRIES.find((c) => c.id === activeCountryId)?.langCode || 'ES';
  };
  const [selectedPackLang, setSelectedPackLang] = useState<string>(() =>
    resolveActiveTargetLangCode()
  );
  const [staticPackStatus, setStaticPackStatus] = useState<StaticAudioPackStatus | null>(null);
  const [loadingPackStatus, setLoadingPackStatus] = useState<boolean>(false);
  const [downloadingPack, setDownloadingPack] = useState<boolean>(false);
  const [packDownloadPct, setPackDownloadPct] = useState<number>(0);

  // Advanced local shard mount state
  const [models, setModels] = useState<LocalMeshModelShard[]>(() =>
    localMeshModelService.getModels()
  );
  const [selectedModality, setSelectedModality] = useState<ModelModalityType>('text');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsubVoice = voiceAndAgentProviderService.subscribe(() => {
      setProviderState({ ...voiceAndAgentProviderService.getState() });
    });
    const unsubProfile = profileStorageService.subscribe(() => {
      setAppSettings({ ...profileStorageService.getSettings() });
      setSelectedPackLang(resolveActiveTargetLangCode());
    });
    return () => {
      unsubVoice();
      unsubProfile();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setLoadingPackStatus(true);
    void getStaticPackStatus(selectedPackLang).then((status) => {
      if (!cancelled) {
        setStaticPackStatus(status);
        setLoadingPackStatus(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, selectedPackLang]);

  if (!isOpen) return null;

  const handleTestHumanVoice = () => {
    const samplePhrase = getSampleHumanVoicePhrase(selectedPackLang);
    setTestingVoice(true);
    void voiceAndAgentProviderService.speakNatural(samplePhrase, selectedPackLang, {
      speed: providerState.defaultPlaybackSpeed,
      onStart: (label) => {
        onShowToast(`🔊 ${label}`);
      },
      onEnd: () => {
        setTestingVoice(false);
      }
    });
  };

  const handleDownloadOfflinePack = async () => {
    if (downloadingPack) return;
    setDownloadingPack(true);
    setPackDownloadPct(0);
    const result = await preloadLanguagePack(selectedPackLang, (pct) => {
      setPackDownloadPct(pct);
    });
    const refreshed = await getStaticPackStatus(selectedPackLang);
    setStaticPackStatus(refreshed);
    setDownloadingPack(false);
    if (result.ok) {
      onShowToast(
        `📦 Saved ${selectedPackLang} offline pack (${result.voice} · ${result.clips.toLocaleString()} clips · ${formatAudioPackSize(result.bytes)})`
      );
    } else {
      onShowToast(`ℹ️ Static neural audio pack for ${selectedPackLang} is not bundled yet.`);
    }
  };

  const handleVerifyVoice = async (id: VoiceProviderId) => {
    setVerifyingId(id);
    const result = await voiceAndAgentProviderService.verifyProviderConnection('voice', id);
    setVerifyingId(null);
    setProviderState({ ...voiceAndAgentProviderService.getState() });
    onShowToast(`${result.ok ? '✓' : 'ℹ️'} ${result.message}`);
    void voiceAndAgentProviderService.speakNatural(
      getSampleHumanVoicePhrase(selectedPackLang),
      selectedPackLang,
      { speed: providerState.defaultPlaybackSpeed }
    );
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
    const mounted = await localMeshModelService.loadModelFromLocalFile(file, selectedModality);
    setModels(localMeshModelService.getModels());
    onShowToast(`📂 Mounted local model "${mounted.name}" (${mounted.totalSizeMb} MB)`);
  };

  const cacheStats = voiceAndAgentProviderService.getAudioCacheStats();
  const totalCacheHits =
    cacheStats.memoryHits + cacheStats.indexedDbHits + cacheStats.serverCacheHits;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
    >
      <div className="glass-panel border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl text-slate-100">
        {/* Compact Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-extrabold text-white tracking-tight">Settings</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Human Neural Voice, Playback Speed &amp; Learning Preferences
            </p>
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

        {/* ==================== 1. VOICE & SPEED ==================== */}
        <section
          data-testid="static-audio-pack-card"
          className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/35 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-white">Voice &amp; Speed</span>
              {staticPackStatus?.available ? (
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border ${
                    staticPackStatus.offlineCached
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                      : 'bg-sky-500/15 border-sky-500/40 text-sky-300'
                  }`}
                >
                  {staticPackStatus.offlineCached ? '✓ Offline Ready' : '✓ Neural Studio'}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-slate-400 bg-slate-800">
                  {loadingPackStatus ? 'Checking...' : 'Auto Voice'}
                </span>
              )}
            </div>

            <select
              aria-label="Active Language Voice Pack"
              data-testid="static-audio-pack-lang-select"
              value={selectedPackLang}
              onChange={(e) => setSelectedPackLang(e.target.value)}
              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono font-bold text-sky-300 focus:outline-none focus:border-sky-500"
            >
              {Object.values(LANGUAGES).map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.code} · {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Human Neural Voice Summary */}
          <div className="text-xs text-slate-300">
            {staticPackStatus?.available ? (
              <div className="font-mono text-emerald-300">
                {staticPackStatus.voice} · {staticPackStatus.clips.toLocaleString()} clips ·{' '}
                {formatAudioPackSize(staticPackStatus.totalBytes)}
              </div>
            ) : (
              <div className="text-slate-400">
                {loadingPackStatus
                  ? `Loading ${selectedPackLang} neural voice pack info...`
                  : `Human Neural Studio voice pack (${selectedPackLang})`}
              </div>
            )}
          </div>

          {/* 1-Click Actions: Test Human Voice + Download Offline Pack */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="test-human-voice-btn"
              onClick={handleTestHumanVoice}
              className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition"
            >
              {testingVoice ? '🔊 Playing...' : '🔊 Test Human Voice'}
            </button>
            <button
              type="button"
              data-testid="download-offline-audio-pack-btn"
              disabled={downloadingPack}
              onClick={handleDownloadOfflinePack}
              className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 text-xs font-extrabold transition"
            >
              {downloadingPack
                ? `Downloading ${packDownloadPct}%...`
                : staticPackStatus?.offlineCached
                  ? '✓ Offline Pack Saved'
                  : 'Download Offline Pack'}
            </button>
          </div>

          {downloadingPack && (
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-150"
                style={{ width: `${Math.max(4, packDownloadPct)}%` }}
              />
            </div>
          )}

          {/* Playback Speed Pills (1/4x, 1/2x, 3/4x, 1x) */}
          <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-300">Playback Speed</span>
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
                    {opt.fractionLabel}×
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== 2. LEARNING PREFERENCES ==================== */}
        <section className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 divide-y divide-slate-800/80">
          <div className="pb-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold text-white">Native Source Language</div>
              <div className="text-[11px] text-slate-400">
                Language used for translations and meanings.
              </div>
            </div>
            <select
              aria-label="Main Source Language Select"
              data-testid="main-source-language-select"
              value={appSettings.nativeLanguage || 'EN'}
              onChange={(e) => {
                const nextLang = e.target.value;
                profileStorageService.updateSettings({ nativeLanguage: nextLang });
                onShowToast(`🌐 Native language set to ${nextLang}`);
              }}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-emerald-300 focus:outline-none focus:border-sky-500"
            >
              {Object.values(LANGUAGES)
                .filter((l) => l.code !== 'BRL' && l.code !== 'ASL')
                .map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name} ({l.code})
                  </option>
                ))}
            </select>
          </div>

          <div className="pt-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold text-white">Tactile Braille Display</div>
              <div className="text-[11px] text-slate-400">
                Show extra-large 6-dot Braille matrices across lessons.
              </div>
            </div>
            <button
              type="button"
              data-testid="global-braille-toggle-btn"
              onClick={() => {
                const next = !appSettings.brailleEnabled;
                profileStorageService.setBrailleEnabled(next);
                onShowToast(next ? '⠿ Tactile Braille enabled' : '⠿ Tactile Braille hidden');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition flex items-center gap-2 ${
                appSettings.brailleEnabled
                  ? 'bg-amber-400 text-slate-950 border-amber-500'
                  : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-600'
              }`}
            >
              <span className="font-mono text-sm leading-none">⠿</span>
              <span>{appSettings.brailleEnabled ? 'Braille: ON' : 'Braille: OFF'}</span>
            </button>
          </div>
        </section>

        {/* ==================== 3. COLLAPSED ADVANCED DRAWER ==================== */}
        <details
          data-testid="advanced-settings-drawer"
          className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 text-xs"
        >
          <summary className="cursor-pointer font-bold text-slate-300 hover:text-white flex items-center justify-between select-none">
            <span>Advanced: Local Daemons &amp; Cloud API Keys</span>
            <span className="text-[11px] font-mono text-slate-500">Expand ▾</span>
          </summary>

          <div className="pt-4 mt-3 border-t border-slate-800 space-y-4">
            {/* Auto-Failover & Audio Cache */}
            <div
              data-testid="voice-api-cache-panel"
              className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800"
            >
              <div className="space-y-1">
                <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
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
                <div className="text-[11px] font-mono text-slate-400">
                  Cached Clips: {cacheStats.memoryEntries} · Hits: {totalCacheHits}
                </div>
              </div>
              <button
                type="button"
                data-testid="clear-voice-cache-btn"
                onClick={async () => {
                  await voiceAndAgentProviderService.clearAudioCache();
                  setProviderState({ ...voiceAndAgentProviderService.getState() });
                  onShowToast('🧹 Cleared audio cache');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
              >
                Clear Audio Cache
              </button>
            </div>

            {/* Custom Voice Engines (Kokoro / Piper / Gemini / OpenAI / ElevenLabs / OS) */}
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Voice Engines (Optional Overrides)
              </div>
              {(Object.keys(providerState.voiceProviders) as VoiceProviderId[]).map((id) => {
                const cfg = providerState.voiceProviders[id];
                const isActive = providerState.activeVoiceProvider === id;
                const needsApiKey =
                  id === 'gemini-tts' || id === 'elevenlabs' || id === 'openai-tts';
                const needsEndpoint = id === 'local-piper' || id === 'kokoro-tts';

                return (
                  <div
                    key={id}
                    className={`p-3 rounded-xl border space-y-2 ${
                      isActive
                        ? 'bg-sky-950/20 border-sky-500/50'
                        : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-bold text-white">{cfg.name}</span>
                        {isActive && (
                          <span className="ml-2 text-[10px] font-mono text-emerald-300">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleVerifyVoice(id)}
                          disabled={verifyingId === id}
                          data-testid={`verify-voice-${id}`}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold"
                        >
                          {verifyingId === id ? 'Checking...' : 'Test & Verify'}
                        </button>
                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => {
                              voiceAndAgentProviderService.setActiveVoiceProvider(id);
                              onShowToast(`🔊 Active voice engine: ${cfg.name}`);
                            }}
                            data-testid={`swap-voice-${id}`}
                            className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-[11px] font-extrabold"
                          >
                            Use
                          </button>
                        )}
                      </div>
                    </div>
                    {(needsApiKey || needsEndpoint) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {needsEndpoint && (
                          <input
                            type="text"
                            value={cfg.endpointUrl || ''}
                            onChange={(e) =>
                              voiceAndAgentProviderService.updateVoiceProviderConfig(id, {
                                endpointUrl: e.target.value
                              })
                            }
                            placeholder={
                              id === 'kokoro-tts'
                                ? 'http://localhost:8880'
                                : 'http://localhost:5000'
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-white font-mono focus:outline-none focus:border-sky-500"
                          />
                        )}
                        {needsApiKey && (
                          <input
                            type="password"
                            value={cfg.apiKey || ''}
                            onChange={(e) =>
                              voiceAndAgentProviderService.updateVoiceProviderConfig(id, {
                                apiKey: e.target.value
                              })
                            }
                            placeholder={`${cfg.name} API Key (optional)...`}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-white font-mono focus:outline-none focus:border-sky-500"
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Custom AI Agent Providers (Ollama / LM Studio / WebLLM / Gemini / OpenAI / Anthropic) */}
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                AI Conversation Agents (Local Daemons &amp; Cloud Keys)
              </div>
              {(Object.keys(providerState.agentProviders) as AgentProviderId[]).map((id) => {
                const cfg = providerState.agentProviders[id];
                const isActive = providerState.activeAgentProvider === id;
                const hasEndpoint = id === 'ollama-local' || id === 'openai-local';
                const hasApiKey =
                  id === 'openai-local' ||
                  id === 'gemini-cloud' ||
                  id === 'openai-cloud' ||
                  id === 'anthropic-cloud';

                return (
                  <div
                    key={id}
                    className={`p-3 rounded-xl border space-y-2 ${
                      isActive
                        ? 'bg-sky-950/20 border-sky-500/50'
                        : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-bold text-white">{cfg.name}</span>
                        {isActive && (
                          <span className="ml-2 text-[10px] font-mono text-emerald-300">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleVerifyAgent(id)}
                          disabled={verifyingId === id}
                          data-testid={`verify-agent-${id}`}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold"
                        >
                          {verifyingId === id ? 'Checking...' : 'Test & Verify'}
                        </button>
                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => {
                              voiceAndAgentProviderService.setActiveAgentProvider(id);
                              onShowToast(`🤖 Active AI agent: ${cfg.name}`);
                            }}
                            data-testid={`swap-agent-${id}`}
                            className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-[11px] font-extrabold"
                          >
                            Use
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={cfg.modelName}
                        onChange={(e) =>
                          voiceAndAgentProviderService.updateAgentProviderConfig(id, {
                            modelName: e.target.value
                          })
                        }
                        placeholder="Model ID"
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-white font-mono focus:outline-none focus:border-sky-500"
                      />
                      {hasEndpoint && (
                        <input
                          type="text"
                          value={cfg.endpointUrl || ''}
                          onChange={(e) =>
                            voiceAndAgentProviderService.updateAgentProviderConfig(id, {
                              endpointUrl: e.target.value
                            })
                          }
                          placeholder="Local endpoint URL"
                          className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-white font-mono focus:outline-none focus:border-sky-500"
                        />
                      )}
                      {hasApiKey && (
                        <input
                          type="password"
                          value={cfg.apiKey || ''}
                          onChange={(e) =>
                            voiceAndAgentProviderService.updateAgentProviderConfig(id, {
                              apiKey: e.target.value
                            })
                          }
                          placeholder="API Key (optional)"
                          className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-white font-mono focus:outline-none focus:border-sky-500"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Local File Mount + Diagnostics */}
            <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <select
                  aria-label="Local model modality"
                  value={selectedModality}
                  onChange={(e) => setSelectedModality(e.target.value as ModelModalityType)}
                  className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300"
                >
                  {(['text', 'audio', 'vision', 'tactile'] as ModelModalityType[]).map((m) => (
                    <option key={m} value={m}>
                      {MODALITY_METADATA[m].shortLabel} ({models.filter((x) => x.modality === m).length})
                    </option>
                  ))}
                </select>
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
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold"
                >
                  Mount Local Model File
                </button>
              </div>

              {onOpenTestSuite && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTestSuite();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-[11px] transition"
                >
                  🧪 Run Verification Suite
                </button>
              )}
            </div>
          </div>
        </details>
      </div>
    </div>
  );
};
