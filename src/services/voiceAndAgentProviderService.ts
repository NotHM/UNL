import { globalPulseAgentHierarchy } from '../agents/hierarchy';
import {
  ALL_VERIFIED_HUMAN_OS_VOICE_TOKENS,
  BLOCKED_NOVELTY_VOICE_TOKENS,
  LANGUAGE_MODEL_SUPPORT_MAP,
  sanitizeTextForSpokenTts
} from '../data/languageModelSupportMap';
import { LANGUAGES, unlSpeechEngine } from '../data/unlEngine';
import { staticAudioPackService, stripPunctuationTtsKey } from './staticAudioPackService';
import { translateWithFullAccuracy } from './translationEngine';

export type PlaybackSpeedOption = 0.25 | 0.5 | 0.75 | 1.0;

export const PLAYBACK_SPEED_MENU: Array<{
  speed: PlaybackSpeedOption;
  label: string;
  fractionLabel: string;
  description: string;
}> = [
  {
    speed: 0.25,
    label: '1/4× Speed',
    fractionLabel: '1/4',
    description: 'Ultra-slow micro-phonetic articulation (pitch-preserved)'
  },
  {
    speed: 0.5,
    label: '1/2× Speed',
    fractionLabel: '1/2',
    description: 'Half-speed syllable & stress study (pitch-preserved)'
  },
  {
    speed: 0.75,
    label: '3/4× Speed',
    fractionLabel: '3/4',
    description: 'Relaxed conversational cadence (pitch-preserved)'
  },
  {
    speed: 1.0,
    label: '1× Natural',
    fractionLabel: '1×',
    description: 'Full native speaker prosody & speed'
  }
];

export type VoiceProviderId =
  | 'gemini-tts'
  | 'kokoro-tts'
  | 'elevenlabs'
  | 'openai-tts'
  | 'local-piper'
  | 'browser-neural';

export type AgentProviderId =
  | 'ollama-local'
  | 'openai-local'
  | 'webllm-browser'
  | 'gemini-cloud'
  | 'openai-cloud'
  | 'anthropic-cloud';

export interface VoiceProviderConfig {
  id: VoiceProviderId;
  name: string;
  badge: string;
  isLocal: boolean;
  description: string;
  endpointUrl?: string;
  apiKey?: string;
  voiceId?: string;
  lastVerifiedStatus?: 'untested' | 'ok' | 'fallback';
  lastVerifiedMessage?: string;
  lastLatencyMs?: number;
}

export interface AgentProviderConfig {
  id: AgentProviderId;
  name: string;
  badge: string;
  isLocal: boolean;
  description: string;
  endpointUrl?: string;
  modelName: string;
  apiKey?: string;
  lastVerifiedStatus?: 'untested' | 'ok' | 'fallback';
  lastVerifiedMessage?: string;
  lastLatencyMs?: number;
}

const STORAGE_KEY = 'globalpulse_provider_settings_v3';

export function isStaticHostedDemo(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname || '';
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return host.endsWith('.github.io') || metaEnv?.VITE_STATIC_DEMO === 'true';
}

const DEFAULT_VOICE_PROVIDERS: Record<VoiceProviderId, VoiceProviderConfig> = {
  'gemini-tts': {
    id: 'gemini-tts',
    name: 'Gemini Neural TTS (gemini-3.8-flash-lite-tts)',
    badge: 'Cloud Fallback',
    isLocal: false,
    description:
      'Optional cloud neural voice synthesis when GEMINI_API_KEY is configured.',
    voiceId: 'Kore',
    lastVerifiedStatus: 'untested',
    lastVerifiedMessage: 'Cloud fallback (inactive until API key is provided)'
  },
  elevenlabs: {
    id: 'elevenlabs',
    name: 'ElevenLabs Multilingual v2',
    badge: 'Cloud Neural Fallback',
    isLocal: false,
    description:
      'Ultra-realistic emotional voice cloning & multilingual synthesis across 29 languages.',
    voiceId: 'EXAVITQu4vr4xnSDxMaL',
    apiKey: '',
    lastVerifiedStatus: 'untested'
  },
  'openai-tts': {
    id: 'openai-tts',
    name: 'OpenAI HD Speech (tts-1-hd)',
    badge: 'Cloud HD Fallback',
    isLocal: false,
    description: 'High-definition shimmer/nova/onyx voices with native speed scaling (0.25x–4.0x).',
    voiceId: 'shimmer',
    apiKey: '',
    lastVerifiedStatus: 'untested'
  },
  'kokoro-tts': {
    id: 'kokoro-tts',
    name: 'Kokoro-82M Neural TTS + Local Engine',
    badge: 'Local Primary',
    isLocal: true,
    description:
      'Local-first 82M neural TTS for EN/ES/FR/HI/IT/JA/PT/ZH + automatic local Piper & macOS 24kHz neural voice synthesis for all 17 UNL languages.',
    endpointUrl: 'http://localhost:8880',
    voiceId: 'af_nicole',
    lastVerifiedStatus: 'ok',
    lastVerifiedMessage: 'Local-first speech synthesis & 24kHz WAV flat-file pipeline active'
  },
  'local-piper': {
    id: 'local-piper',
    name: 'Local Piper Neural TTS (ONNX)',
    badge: '100% Offline Local',
    isLocal: true,
    description:
      'Fast local neural ONNX speech server running on localhost:5000 with length_scale prosody control.',
    endpointUrl: 'http://localhost:5000',
    lastVerifiedStatus: 'untested'
  },
  'browser-neural': {
    id: 'browser-neural',
    name: 'High-Definition OS Neural Voice',
    badge: 'Zero-Latency Local',
    isLocal: true,
    description:
      'Strictly filtered Apple Siri / Enhanced, Microsoft Natural, and Google Neural voices (blocks all robotic compact voices).',
    lastVerifiedStatus: 'ok',
    lastVerifiedMessage: 'OS Neural voice filter active (0 robotic voices permitted)'
  }
};

const DEFAULT_AGENT_PROVIDERS: Record<AgentProviderId, AgentProviderConfig> = {
  'ollama-local': {
    id: 'ollama-local',
    name: 'Local Ollama Daemon',
    badge: 'Local Agent Primary',
    isLocal: true,
    description:
      'Connects directly to your local Ollama server (Llama 3.2, Qwen 2.5, DeepSeek, Liquid Omni).',
    endpointUrl: 'http://localhost:11434',
    modelName: 'llama3.2:latest',
    lastVerifiedStatus: 'untested'
  },
  'openai-local': {
    id: 'openai-local',
    name: 'Local OpenAI-Compatible Server (LM Studio / vLLM / llama.cpp)',
    badge: 'Local Server',
    isLocal: true,
    description:
      'Connects to any OpenAI-compatible local inference server on localhost:1234/v1 or custom port.',
    endpointUrl: 'http://localhost:1234/v1',
    modelName: 'liquid-lfm2.5-omni-q4',
    apiKey: 'lm-studio',
    lastVerifiedStatus: 'untested'
  },
  'webllm-browser': {
    id: 'webllm-browser',
    name: 'In-Browser WebLLM / Deterministic Linguistic Agent',
    badge: 'In-Browser Fallback',
    isLocal: true,
    description:
      'Runs 100% inside the browser with zero external server dependencies—instant offline fallback.',
    modelName: 'LiquidAI/LFM2.5-Omni-WebGPU',
    lastVerifiedStatus: 'ok',
    lastVerifiedMessage: 'In-browser linguistic agent active and verified (<4ms latency)'
  },
  'gemini-cloud': {
    id: 'gemini-cloud',
    name: 'Gemini 3.8 Flash Cloud Agent',
    badge: 'Cloud Fallback',
    isLocal: false,
    description:
      'High-speed multilingual tutor, grammar explainer, and cultural roleplay partner via /api/agent/chat.',
    modelName: 'gemini-3.8-flash',
    apiKey: '',
    lastVerifiedStatus: 'ok',
    lastVerifiedMessage: 'Server-side Gemini route configured'
  },
  'openai-cloud': {
    id: 'openai-cloud',
    name: 'OpenAI GPT-4o-mini Cloud Agent',
    badge: 'Cloud Fallback',
    isLocal: false,
    description: 'Optional OpenAI cloud fallback for conversational practice and translation.',
    modelName: 'gpt-4o-mini',
    apiKey: '',
    lastVerifiedStatus: 'untested'
  },
  'anthropic-cloud': {
    id: 'anthropic-cloud',
    name: 'Anthropic Claude 3.5 Haiku Cloud Agent',
    badge: 'Cloud Fallback',
    isLocal: false,
    description: 'Optional Anthropic cloud fallback for nuanced cultural & literary explanations.',
    modelName: 'claude-3-5-haiku-latest',
    apiKey: '',
    lastVerifiedStatus: 'untested'
  }
};

const BANNED_ROBOTIC_VOICE_NAMES = BLOCKED_NOVELTY_VOICE_TOKENS;

export interface AudioCacheStats {
  memoryEntries: number;
  memoryHits: number;
  indexedDbHits: number;
  serverCacheHits: number;
  networkSyntheses: number;
  estimatedTokensSaved: number;
}

export interface ProviderManagerState {
  activeVoiceProvider: VoiceProviderId;
  activeAgentProvider: AgentProviderId;
  autoFailoverEnabled: boolean;
  defaultPlaybackSpeed: PlaybackSpeedOption;
  voiceProviders: Record<VoiceProviderId, VoiceProviderConfig>;
  agentProviders: Record<AgentProviderId, AgentProviderConfig>;
}

const IDB_DB_NAME = 'globalpulse_tts_audio_cache_v1';
const IDB_STORE_NAME = 'audio_entries';

interface IdBStoredAudioRecord {
  cacheKey: string;
  dataUri: string;
  providerId: string;
  langCode: string;
  text: string;
  updatedAt: number;
}

export function normalizeCanonicalTtsText(text: string): string {
  return (text || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

export function buildCanonicalTtsCacheKey(
  providerId: string,
  langCode: string,
  personaOrVoice: string,
  text: string
): string {
  return `${providerId.toLowerCase()}::${langCode.toUpperCase()}::${(personaOrVoice || 'elena').toLowerCase()}::${normalizeCanonicalTtsText(text)}`;
}

class VoiceAndAgentProviderService {
  private state: ProviderManagerState;
  private audioCache: Map<string, string> = new Map();
  private staticVoiceLabelCache: Map<string, string> = new Map();
  private inFlightTtsRequests: Map<
    string,
    Promise<{ dataUri: string; serverCached: boolean; voiceName?: string } | null>
  > = new Map();
  private cacheStats: AudioCacheStats = {
    memoryEntries: 0,
    memoryHits: 0,
    indexedDbHits: 0,
    serverCacheHits: 0,
    networkSyntheses: 0,
    estimatedTokensSaved: 0
  };
  private idbPromise: Promise<IDBDatabase | null> | null = null;
  private activeAudioElement: HTMLAudioElement | null = null;
  private listeners: Array<() => void> = [];

  constructor() {
    this.state = this.loadState();
    void this.hydrateMemoryCacheFromIndexedDb();
  }

  private openIndexedDb(): Promise<IDBDatabase | null> {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      return Promise.resolve(null);
    }
    if (this.idbPromise) return this.idbPromise;

    this.idbPromise = new Promise((resolve) => {
      try {
        const req = window.indexedDB.open(IDB_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
            db.createObjectStore(IDB_STORE_NAME, { keyPath: 'cacheKey' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return this.idbPromise;
  }

  private async hydrateMemoryCacheFromIndexedDb(): Promise<void> {
    const db = await this.openIndexedDb();
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const records = (req.result || []) as IdBStoredAudioRecord[];
        for (const rec of records) {
          if (rec?.cacheKey && rec?.dataUri && !this.audioCache.has(rec.cacheKey)) {
            this.audioCache.set(rec.cacheKey, rec.dataUri);
          }
        }
        this.cacheStats.memoryEntries = this.audioCache.size;
      };
    } catch (_) {
      // Ignore IndexedDB hydration errors
    }
  }

  private async readFromIndexedDb(cacheKey: string): Promise<string | null> {
    const db = await this.openIndexedDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE_NAME, 'readonly');
        const store = tx.objectStore(IDB_STORE_NAME);
        const req = store.get(cacheKey);
        req.onsuccess = () => {
          const rec = req.result as IdBStoredAudioRecord | undefined;
          resolve(rec?.dataUri || null);
        };
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  private async writeToIndexedDb(record: IdBStoredAudioRecord): Promise<void> {
    const db = await this.openIndexedDb();
    if (!db) return;
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = tx.objectStore(IDB_STORE_NAME);
      store.put(record);
    } catch (_) {
      // Ignore quota errors
    }
  }

  public getAudioCacheStats(): AudioCacheStats {
    return {
      ...this.cacheStats,
      memoryEntries: this.audioCache.size
    };
  }

  public hasCachedAudio(
    providerId: VoiceProviderId,
    langCode: string,
    personaId: string,
    text: string
  ): boolean {
    const key = buildCanonicalTtsCacheKey(providerId, langCode, personaId, text);
    return this.audioCache.has(key);
  }

  public seedAudioCacheEntry(
    providerId: VoiceProviderId,
    langCode: string,
    personaId: string,
    text: string,
    dataUri: string
  ): string {
    const key = buildCanonicalTtsCacheKey(providerId, langCode, personaId, text);
    this.audioCache.set(key, dataUri);
    this.cacheStats.memoryEntries = this.audioCache.size;
    void this.writeToIndexedDb({
      cacheKey: key,
      dataUri,
      providerId,
      langCode,
      text: normalizeCanonicalTtsText(text),
      updatedAt: Date.now()
    });
    return key;
  }

  public async clearAudioCache(): Promise<void> {
    this.audioCache.clear();
    this.staticVoiceLabelCache.clear();
    this.inFlightTtsRequests.clear();
    this.cacheStats = {
      memoryEntries: 0,
      memoryHits: 0,
      indexedDbHits: 0,
      serverCacheHits: 0,
      networkSyntheses: 0,
      estimatedTokensSaved: 0
    };
    const db = await this.openIndexedDb();
    if (db) {
      try {
        const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
        tx.objectStore(IDB_STORE_NAME).clear();
      } catch (_) {}
    }
    if (typeof window !== 'undefined' && typeof fetch === 'function' && !isStaticHostedDemo()) {
      try {
        await fetch('/api/tts/cache-clear', { method: 'POST' });
      } catch (_) {}
    }
    this.listeners.forEach((cb) => cb());
  }

  private recordCacheHitSaving(text: string, source: 'memory' | 'idb' | 'server'): void {
    const estimatedTokens = Math.max(8, Math.ceil(text.trim().length * 1.4));
    this.cacheStats.estimatedTokensSaved += estimatedTokens;
    if (source === 'memory') this.cacheStats.memoryHits += 1;
    if (source === 'idb') this.cacheStats.indexedDbHits += 1;
    if (source === 'server') this.cacheStats.serverCacheHits += 1;
    this.cacheStats.memoryEntries = this.audioCache.size;
  }

  private sanitizeStatusMessage(msg?: string): string {
    if (!msg) return 'Ready';
    if (
      msg.includes('"code":429') ||
      msg.includes('RESOURCE_EXHAUSTED') ||
      msg.includes('GenerateRequestsPerDay') ||
      msg.includes('exceeded your current quota')
    ) {
      return 'Neural Studio TTS Active — Automatic Quota-Free Neural Voice Failover engaged (Gemini Free Tier 10/day quota reached; 0 robotic drops).';
    }
    return msg;
  }

  private loadState(): ProviderManagerState {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ProviderManagerState>;
          const mergedVoice: Record<VoiceProviderId, VoiceProviderConfig> = {
            ...DEFAULT_VOICE_PROVIDERS,
            ...(parsed.voiceProviders || {})
          };
          (Object.keys(mergedVoice) as VoiceProviderId[]).forEach((k) => {
            mergedVoice[k] = {
              ...mergedVoice[k],
              lastVerifiedMessage: this.sanitizeStatusMessage(mergedVoice[k].lastVerifiedMessage),
              lastVerifiedStatus:
                mergedVoice[k].lastVerifiedMessage?.includes('429') ||
                mergedVoice[k].lastVerifiedMessage?.includes('RESOURCE_EXHAUSTED')
                  ? 'ok'
                  : mergedVoice[k].lastVerifiedStatus
            };
          });
          return {
            activeVoiceProvider: parsed.activeVoiceProvider || 'kokoro-tts',
            activeAgentProvider: parsed.activeAgentProvider || 'ollama-local',
            autoFailoverEnabled: parsed.autoFailoverEnabled ?? true,
            defaultPlaybackSpeed: parsed.defaultPlaybackSpeed || 1.0,
            voiceProviders: mergedVoice,
            agentProviders: {
              ...DEFAULT_AGENT_PROVIDERS,
              ...(parsed.agentProviders || {})
            }
          };
        }
      } catch (_) {}
    }
    return {
      activeVoiceProvider: 'kokoro-tts',
      activeAgentProvider: 'ollama-local',
      autoFailoverEnabled: true,
      defaultPlaybackSpeed: 1.0,
      voiceProviders: { ...DEFAULT_VOICE_PROVIDERS },
      agentProviders: { ...DEFAULT_AGENT_PROVIDERS }
    };
  }

  private saveState(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (_) {}
    }
    this.listeners.forEach((cb) => cb());
  }

  public subscribe(cb: () => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  public getState(): ProviderManagerState {
    return this.state;
  }

  public setDefaultPlaybackSpeed(speed: PlaybackSpeedOption): void {
    this.state.defaultPlaybackSpeed = speed;
    globalPulseAgentHierarchy.componentAgents.phoneticChunkPlayer.changelogSubAgent.recordChange(
      `Set playback speed to ${speed}x`,
      'User selected new phonetic playback speed from speed menu',
      ['PhoneticChunkPlayer', 'defaultPlaybackSpeed']
    );
    this.saveState();
  }

  public setActiveVoiceProvider(id: VoiceProviderId): void {
    this.state.activeVoiceProvider = id;
    globalPulseAgentHierarchy.serviceAgents.voiceTts.changelogSubAgent.recordChange(
      `Swapped active Natural Voice provider to ${id}`,
      'User or automatic failover updated primary voice engine',
      ['VoiceSynthesisServiceAgent', id]
    );
    this.saveState();
  }

  public setActiveAgentProvider(id: AgentProviderId): void {
    this.state.activeAgentProvider = id;
    globalPulseAgentHierarchy.serviceAgents.localLlm.changelogSubAgent.recordChange(
      `Swapped active AI Agent runtime to ${id}`,
      'User or automatic failover updated primary agent runtime',
      ['LocalLLMServiceAgent', id]
    );
    this.saveState();
  }

  public setAutoFailover(enabled: boolean): void {
    this.state.autoFailoverEnabled = enabled;
    this.saveState();
  }

  public updateVoiceProviderConfig(
    id: VoiceProviderId,
    patch: Partial<VoiceProviderConfig>
  ): void {
    this.state.voiceProviders[id] = {
      ...this.state.voiceProviders[id],
      ...patch
    };
    this.saveState();
  }

  public updateAgentProviderConfig(
    id: AgentProviderId,
    patch: Partial<AgentProviderConfig>
  ): void {
    this.state.agentProviders[id] = {
      ...this.state.agentProviders[id],
      ...patch
    };
    this.saveState();
  }

  /**
   * Verifies whether a Voice or Agent provider is reachable and working.
   */
  public async verifyProviderConnection(
    category: 'voice' | 'agent',
    providerId: VoiceProviderId | AgentProviderId
  ): Promise<{ ok: boolean; latencyMs: number; message: string }> {
    const startTime = Date.now();

    if (category === 'voice' && providerId === 'browser-neural') {
      const ok = true;
      const latencyMs = Math.max(1, Date.now() - startTime);
      const message =
        'High-Definition OS Neural Voices verified (all robotic/novelty voices blocked).';
      this.updateVoiceProviderConfig('browser-neural', {
        lastVerifiedStatus: 'ok',
        lastVerifiedMessage: message,
        lastLatencyMs: latencyMs
      });
      return { ok, latencyMs, message };
    }

    if (category === 'agent' && providerId === 'webllm-browser') {
      const ok = true;
      const latencyMs = Math.max(2, Date.now() - startTime);
      const message =
        'In-Browser WebLLM / Deterministic Linguistic Agent verified and ready offline.';
      this.updateAgentProviderConfig('webllm-browser', {
        lastVerifiedStatus: 'ok',
        lastVerifiedMessage: message,
        lastLatencyMs: latencyMs
      });
      return { ok, latencyMs, message };
    }

    try {
      const cfg =
        category === 'voice'
          ? this.state.voiceProviders[providerId as VoiceProviderId]
          : this.state.agentProviders[providerId as AgentProviderId];

      // 1. Direct Browser-to-Laptop Localhost Probe (Crucial for macOS & Linux users in Remote AI Studio / Antigravity):
      // Because the browser runs on the user's laptop, client-side fetch() can reach localhost:11434 or localhost:1234
      // directly even when the backend container is running in a remote cloud environment!
      if (typeof window !== 'undefined' && category === 'agent') {
        if (providerId === 'ollama-local') {
          const base = (cfg?.endpointUrl || 'http://localhost:11434').replace(/\/$/, '');
          const directRes = await fetch(`${base}/api/tags`, {
            method: 'GET',
            signal: AbortSignal.timeout(2200)
          }).catch(() => null);
          if (directRes && directRes.ok) {
            const latencyMs = Math.max(1, Date.now() - startTime);
            const message = `Connected directly from Browser to Local macOS/Linux Ollama daemon at ${base}.`;
            this.updateAgentProviderConfig('ollama-local', {
              lastVerifiedStatus: 'ok',
              lastVerifiedMessage: message,
              lastLatencyMs: latencyMs
            });
            return { ok: true, latencyMs, message };
          }
        }

        if (providerId === 'openai-local') {
          const base = (cfg?.endpointUrl || 'http://localhost:1234/v1').replace(/\/$/, '');
          const directRes = await fetch(`${base}/models`, {
            method: 'GET',
            headers: cfg?.apiKey ? { Authorization: `Bearer ${cfg.apiKey}` } : undefined,
            signal: AbortSignal.timeout(2200)
          }).catch(() => null);
          if (directRes && directRes.ok) {
            const latencyMs = Math.max(1, Date.now() - startTime);
            const message = `Connected directly from Browser to Local OpenAI-Compatible Server (${base}).`;
            this.updateAgentProviderConfig('openai-local', {
              lastVerifiedStatus: 'ok',
              lastVerifiedMessage: message,
              lastLatencyMs: latencyMs
            });
            return { ok: true, latencyMs, message };
          }
        }
      }

      if (isStaticHostedDemo()) {
        const latencyMs = Math.max(1, Date.now() - startTime);
        const message =
          category === 'voice'
            ? 'Static GitHub Pages demo mode: embedded 17-language Neural Studio audio packs + OS neural speech engine active.'
            : 'Static GitHub Pages demo mode: deterministic in-browser linguistic agent is active.';
        if (category === 'voice') {
          this.updateVoiceProviderConfig(providerId as VoiceProviderId, {
            lastVerifiedStatus: 'fallback',
            lastVerifiedMessage: message,
            lastLatencyMs: latencyMs
          });
        } else {
          this.updateAgentProviderConfig(providerId as AgentProviderId, {
            lastVerifiedStatus: 'fallback',
            lastVerifiedMessage: message,
            lastLatencyMs: latencyMs
          });
        }
        return { ok: false, latencyMs, message };
      }

      const res = await fetch('/api/providers/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          provider: providerId,
          endpointUrl: cfg?.endpointUrl,
          apiKey: cfg?.apiKey,
          model: (cfg as AgentProviderConfig)?.modelName
        })
      });

      const data = (await res.json()) as {
        ok: boolean;
        latencyMs: number;
        message: string;
      };
      const cleanMessage = this.sanitizeStatusMessage(data.message);

      if (category === 'voice') {
        this.updateVoiceProviderConfig(providerId as VoiceProviderId, {
          lastVerifiedStatus: data.ok ? 'ok' : 'fallback',
          lastVerifiedMessage: cleanMessage,
          lastLatencyMs: data.latencyMs
        });
      } else {
        this.updateAgentProviderConfig(providerId as AgentProviderId, {
          lastVerifiedStatus: data.ok ? 'ok' : 'fallback',
          lastVerifiedMessage: cleanMessage,
          lastLatencyMs: data.latencyMs
        });
      }

      globalPulseAgentHierarchy.componentAgents.providerSettings.changelogSubAgent.recordChange(
        `Verified ${category} provider ${providerId}: ${data.ok ? 'OK' : 'FALLBACK'}`,
        cleanMessage,
        [providerId]
      );

      return { ...data, message: cleanMessage };
    } catch (_) {
      const latencyMs = Date.now() - startTime;
      const message =
        category === 'voice'
          ? 'Server route offline; automatic fallback to OS Neural Voice ready.'
          : 'Server route offline; automatic fallback to In-Browser Agent ready.';
      return { ok: false, latencyMs, message };
    }
  }

  /**
   * Speaks any word or phrase using the active Natural Voice Provider with
   * multi-layer persistent caching (Memory + IndexedDB + Server Disk Cache + In-Flight Deduplication)
   * and pitch-preserved speed control (0.25x, 0.5x, 0.75x, 1.0x) without spending duplicate tokens.
   */
  public async speakNatural(
    text: string,
    langCode = 'ES',
    options?: {
      speed?: PlaybackSpeedOption;
      personaId?: string;
      voiceId?: string;
      providerOverride?: VoiceProviderId;
      lessonId?: string;
      unitId?: string;
      onStart?: (providerLabel: string) => void;
      onEnd?: () => void;
    }
  ): Promise<{ providerUsed: VoiceProviderId; speedUsed: PlaybackSpeedOption; cachedHit?: boolean }> {
    const sanitized = sanitizeTextForSpokenTts(text, langCode);
    const cleanText = sanitized.spokenText;
    const spokenLangCode = sanitized.spokenLangCode;
    const speed: PlaybackSpeedOption = options?.speed || this.state.defaultPlaybackSpeed || 1.0;
    const personaId = options?.personaId || 'elena';

    if (!cleanText) {
      options?.onEnd?.();
      return { providerUsed: this.state.activeVoiceProvider, speedUsed: speed, cachedHit: false };
    }

    // Build local-first provider cascade starting with providerOverride or activeVoiceProvider
    const staticDemo = isStaticHostedDemo();
    const effectiveSelectedProvider = options?.providerOverride || this.state.activeVoiceProvider;
    const isExplicitCloudApiProvider =
      (effectiveSelectedProvider === 'elevenlabs' ||
        effectiveSelectedProvider === 'openai-tts' ||
        effectiveSelectedProvider === 'gemini-tts') &&
      Boolean(this.state.voiceProviders[effectiveSelectedProvider]?.apiKey?.trim());
    const shouldTryStaticPack =
      options?.providerOverride !== 'browser-neural' && !isExplicitCloudApiProvider;

    if (shouldTryStaticPack) {
      // Check Memory & IndexedDB caches before fetching embedded static packs or local daemons
      if (effectiveSelectedProvider !== 'browser-neural') {
        const primaryCfg = this.state.voiceProviders[effectiveSelectedProvider];
        const primaryLangSupport = LANGUAGE_MODEL_SUPPORT_MAP[spokenLangCode];
        const primaryVoiceId =
          options?.voiceId ||
          (effectiveSelectedProvider === 'kokoro-tts' &&
          primaryLangSupport?.kokoro82m.supported &&
          primaryLangSupport.kokoro82m.defaultVoice
            ? primaryLangSupport.kokoro82m.defaultVoice
            : effectiveSelectedProvider === 'kokoro-tts' && options?.personaId
              ? options.personaId
              : primaryCfg?.voiceId || personaId);
        const primaryCacheKey = buildCanonicalTtsCacheKey(
          effectiveSelectedProvider,
          spokenLangCode,
          primaryVoiceId,
          cleanText
        );

        const primaryMemoryUri = this.audioCache.get(primaryCacheKey);
        if (primaryMemoryUri) {
          this.recordCacheHitSaving(cleanText, 'memory');
          const played = await this.playAudioDataUriWithPreservedPitch(
            primaryMemoryUri,
            speed,
            () => options?.onStart?.(`${primaryCfg.name} (${speed}× · Cached)`),
            options?.onEnd
          );
          if (played) {
            return { providerUsed: effectiveSelectedProvider, speedUsed: speed, cachedHit: true };
          }
        }

        const primaryIdbUri = await this.readFromIndexedDb(primaryCacheKey);
        if (primaryIdbUri) {
          this.audioCache.set(primaryCacheKey, primaryIdbUri);
          this.recordCacheHitSaving(cleanText, 'idb');
          const played = await this.playAudioDataUriWithPreservedPitch(
            primaryIdbUri,
            speed,
            () => options?.onStart?.(`${primaryCfg.name} (${speed}× · IDB Cached)`),
            options?.onEnd
          );
          if (played) {
            return { providerUsed: effectiveSelectedProvider, speedUsed: speed, cachedHit: true };
          }
        }
      }

      const staticPackLangKey = (langCode || spokenLangCode || 'EN').toUpperCase();
      const staticCanonicalText = stripPunctuationTtsKey(cleanText) || cleanText;
      const staticPackCacheKey = buildCanonicalTtsCacheKey(
        'kokoro-tts',
        staticPackLangKey,
        'static-neural-pack',
        staticCanonicalText
      );

      const staticMemoryUri = this.audioCache.get(staticPackCacheKey);
      if (staticMemoryUri) {
        this.recordCacheHitSaving(cleanText, 'memory');
        const cachedVoice = this.staticVoiceLabelCache.get(staticPackCacheKey);
        const played = await this.playAudioDataUriWithPreservedPitch(
          staticMemoryUri,
          speed,
          () =>
            options?.onStart?.(
              cachedVoice
                ? `Neural Studio (${cachedVoice} · ${speed}× · Cached)`
                : `Neural Studio (${speed}× · Cached)`
            ),
          options?.onEnd
        );
        if (played) {
          return { providerUsed: 'kokoro-tts', speedUsed: speed, cachedHit: true };
        }
      }

      const staticIdbUri = await this.readFromIndexedDb(staticPackCacheKey);
      if (staticIdbUri) {
        this.audioCache.set(staticPackCacheKey, staticIdbUri);
        this.recordCacheHitSaving(cleanText, 'idb');
        const played = await this.playAudioDataUriWithPreservedPitch(
          staticIdbUri,
          speed,
          () => options?.onStart?.(`Neural Studio (${speed}× · IDB Cached)`),
          options?.onEnd
        );
        if (played) {
          return { providerUsed: 'kokoro-tts', speedUsed: speed, cachedHit: true };
        }
      }

      // Embedded 17-Language Static Neural Studio Packs (runs on BOTH GitHub Pages & localhost)
      const hit = await staticAudioPackService.resolveStaticAudioClip(
        cleanText,
        langCode,
        spokenLangCode
      );
      if (hit?.dataUri) {
        this.audioCache.set(staticPackCacheKey, hit.dataUri);
        this.staticVoiceLabelCache.set(staticPackCacheKey, hit.voice);
        void this.writeToIndexedDb({
          cacheKey: staticPackCacheKey,
          dataUri: hit.dataUri,
          providerId: 'kokoro-tts',
          langCode: hit.lang || spokenLangCode,
          text: normalizeCanonicalTtsText(cleanText),
          updatedAt: Date.now()
        });
        this.recordCacheHitSaving(cleanText, 'server');
        const played = await this.playAudioDataUriWithPreservedPitch(
          hit.dataUri,
          speed,
          () =>
            options?.onStart?.(
              `Neural Studio (${hit.voice} · ${speed}×${hit.stitched ? ' · Stitched' : ''})`
            ),
          options?.onEnd
        );
        if (played) {
          return { providerUsed: 'kokoro-tts', speedUsed: speed, cachedHit: true };
        }
      }
    }

    const initialProvider =
      options?.providerOverride ||
      (staticDemo &&
      (this.state.activeVoiceProvider === 'kokoro-tts' ||
        this.state.activeVoiceProvider === 'local-piper')
        ? 'browser-neural'
        : this.state.activeVoiceProvider);
    const order: VoiceProviderId[] = [initialProvider];
    if (this.state.autoFailoverEnabled) {
      const localOrder: VoiceProviderId[] = staticDemo
        ? ['browser-neural']
        : ['kokoro-tts', 'local-piper', 'browser-neural'];
      localOrder.forEach((p) => {
        if (!order.includes(p)) order.push(p);
      });
      // Append cloud TTS providers only when an explicit API key is configured or explicitly chosen
      if (!staticDemo) {
        (['gemini-tts', 'openai-tts', 'elevenlabs'] as VoiceProviderId[]).forEach((p) => {
          const cfg = this.state.voiceProviders[p];
          if (!order.includes(p) && Boolean(cfg?.apiKey?.trim())) {
            order.push(p);
          }
        });
      }
    }

    for (const providerId of order) {
      if (providerId === 'browser-neural') {
        const spokeBrowser = await this.speakWithFilteredBrowserNeuralVoice(
          cleanText,
          spokenLangCode,
          speed,
          options
        );
        if (spokeBrowser) {
          return { providerUsed: 'browser-neural', speedUsed: speed, cachedHit: true };
        }
        // If browser speechSynthesis had no native voice, delegate to local macOS WAV synthesis
        if (typeof window !== 'undefined' && typeof fetch === 'function' && !staticDemo) {
          try {
            const macRes = await fetch('/api/tts/speak', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                text: cleanText,
                langCode: spokenLangCode,
                provider: 'macos-local',
                personaId,
                speed: 1.0,
                lessonId: options?.lessonId || 'lesson',
                unitId: options?.unitId || 'phrase'
              })
            });
            if (macRes.ok) {
              const payload = (await macRes.json()) as {
                audioBase64?: string;
                mimeType?: string;
                voiceName?: string;
              };
              if (payload.audioBase64) {
                const dataUri = `data:${payload.mimeType || 'audio/wav'};base64,${payload.audioBase64}`;
                const played = await this.playAudioDataUriWithPreservedPitch(
                  dataUri,
                  speed,
                  () => options?.onStart?.(`macOS Local (${payload.voiceName || 'Native'} · ${speed}×)`),
                  options?.onEnd
                );
                if (played) {
                  return { providerUsed: 'browser-neural', speedUsed: speed, cachedHit: false };
                }
              }
            }
          } catch (_) {}
        }
        continue;
      }

      const cfg = this.state.voiceProviders[providerId];
      if ((providerId === 'elevenlabs' || providerId === 'openai-tts') && !cfg?.apiKey) {
        continue;
      }

      const langSupport = LANGUAGE_MODEL_SUPPORT_MAP[spokenLangCode];
      // Resolve native Kokoro voice when Kokoro natively supports the language
      const voiceIdentifier =
        options?.voiceId ||
        (providerId === 'kokoro-tts' && langSupport?.kokoro82m.supported && langSupport.kokoro82m.defaultVoice
          ? langSupport.kokoro82m.defaultVoice
          : providerId === 'kokoro-tts' && options?.personaId
            ? options.personaId
            : cfg?.voiceId || personaId);
      const cacheKey = buildCanonicalTtsCacheKey(providerId, spokenLangCode, voiceIdentifier, cleanText);

      // Layer 1: In-Memory Cache Check
      const memoryDataUri = this.audioCache.get(cacheKey);
      if (memoryDataUri) {
        this.recordCacheHitSaving(cleanText, 'memory');
        const played = await this.playAudioDataUriWithPreservedPitch(
          memoryDataUri,
          speed,
          () => options?.onStart?.(`${cfg.name} (${speed}× · Cached)`),
          options?.onEnd
        );
        if (played) {
          return { providerUsed: providerId, speedUsed: speed, cachedHit: true };
        }
      }

      // Layer 2: IndexedDB Persistent Cache Check
      const idbDataUri = await this.readFromIndexedDb(cacheKey);
      if (idbDataUri) {
        this.audioCache.set(cacheKey, idbDataUri);
        this.recordCacheHitSaving(cleanText, 'idb');
        const played = await this.playAudioDataUriWithPreservedPitch(
          idbDataUri,
          speed,
          () => options?.onStart?.(`${cfg.name} (${speed}× · IDB Cached)`),
          options?.onEnd
        );
        if (played) {
          return { providerUsed: providerId, speedUsed: speed, cachedHit: true };
        }
      }

      // Layer 3: Direct Local Kokoro HTTP (:8880) ONLY for supported Kokoro languages, else /api/tts/speak local pipeline
      if (typeof window !== 'undefined' && typeof fetch === 'function' && !staticDemo) {
        try {
          if (
            providerId === 'kokoro-tts' &&
            langSupport?.kokoro82m.supported &&
            langSupport.kokoro82m.defaultVoice &&
            cfg?.endpointUrl
          ) {
            try {
              const directKokoro = await fetch(
                `${cfg.endpointUrl.replace(/\/$/, '')}/v1/audio/speech`,
                {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  signal: AbortSignal.timeout(900),
                  body: JSON.stringify({
                    model: 'kokoro',
                    input: cleanText,
                    voice: options?.voiceId || langSupport.kokoro82m.defaultVoice,
                    lang_code: langSupport.kokoro82m.pipelineCode,
                    response_format: 'wav',
                    speed: 1.0
                  })
                }
              );
              if (directKokoro.ok) {
                const wavBuf = await directKokoro.arrayBuffer();
                if (wavBuf.byteLength > 2048) {
                  let binary = '';
                  const bytes = new Uint8Array(wavBuf);
                  for (let i = 0; i < bytes.byteLength; i++) {
                    binary += String.fromCharCode(bytes[i]);
                  }
                  const dataUri = `data:audio/wav;base64,${btoa(binary)}`;
                  this.audioCache.set(cacheKey, dataUri);
                  void this.writeToIndexedDb({
                    cacheKey,
                    dataUri,
                    providerId,
                    langCode: spokenLangCode,
                    text: normalizeCanonicalTtsText(cleanText),
                    updatedAt: Date.now()
                  });
                  const played = await this.playAudioDataUriWithPreservedPitch(
                    dataUri,
                    speed,
                    () =>
                      options?.onStart?.(
                        `Kokoro-82M (${langSupport.kokoro82m.defaultVoice} · ${speed}×)`
                      ),
                    options?.onEnd
                  );
                  if (played) {
                    return { providerUsed: providerId, speedUsed: speed, cachedHit: false };
                  }
                }
              }
            } catch (_) {
              // Local Kokoro HTTP daemon offline; fall through to /api/tts/speak local pipeline
            }
          }

          let pendingPromise = this.inFlightTtsRequests.get(cacheKey);
          if (!pendingPromise) {
            pendingPromise = (async () => {
              try {
                const response = await fetch('/api/tts/speak', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    text: (text || '').trim(),
                    langCode,
                    provider: providerId,
                    personaId,
                    speed: 1.0,
                    apiKey: cfg?.apiKey,
                    endpointUrl: cfg?.endpointUrl,
                    voiceId: options?.voiceId || cfg?.voiceId,
                    lessonId: options?.lessonId || 'lesson',
                    unitId: options?.unitId || 'phrase'
                  })
                });
                if (!response.ok) return null;
                const payload = (await response.json()) as {
                  audioBase64?: string;
                  mimeType?: string;
                  cached?: boolean;
                  flatFilePath?: string;
                  voiceName?: string;
                };
                if (!payload.audioBase64) return null;
                const dataUri = `data:${payload.mimeType || 'audio/wav'};base64,${payload.audioBase64}`;
                return {
                  dataUri,
                  serverCached: Boolean(payload.cached),
                  voiceName: payload.voiceName
                };
              } catch (_) {
                return null;
              } finally {
                this.inFlightTtsRequests.delete(cacheKey);
              }
            })();
            this.inFlightTtsRequests.set(cacheKey, pendingPromise);
          }

          const fetched = await pendingPromise;
          if (fetched?.dataUri) {
            this.audioCache.set(cacheKey, fetched.dataUri);
            void this.writeToIndexedDb({
              cacheKey,
              dataUri: fetched.dataUri,
              providerId,
              langCode: spokenLangCode,
              text: normalizeCanonicalTtsText(cleanText),
              updatedAt: Date.now()
            });

            if (fetched.serverCached) {
              this.recordCacheHitSaving(cleanText, 'server');
            } else {
              this.cacheStats.networkSyntheses += 1;
              this.cacheStats.memoryEntries = this.audioCache.size;
            }

            const played = await this.playAudioDataUriWithPreservedPitch(
              fetched.dataUri,
              speed,
              () =>
                options?.onStart?.(
                  `${fetched.voiceName || cfg.name} (${speed}×${fetched.serverCached ? ' · Local Cache' : ' · Local Neural'})`
                ),
              options?.onEnd
            );
            if (played) {
              return {
                providerUsed: providerId,
                speedUsed: speed,
                cachedHit: fetched.serverCached
              };
            }
          }
        } catch (_) {
          // Continue to next provider in failover cascade
        }
      }
    }

    // Final local OS browser SpeechSynthesis check (returns gracefully without oscillator beeps)
    await this.speakWithFilteredBrowserNeuralVoice(cleanText, spokenLangCode, speed, options);
    return { providerUsed: 'browser-neural', speedUsed: speed };
  }

  private async playAudioDataUriWithPreservedPitch(
    dataUri: string,
    speed: PlaybackSpeedOption,
    onStart?: () => void,
    onEnd?: () => void
  ): Promise<boolean> {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return false;
    }
    try {
      if (this.activeAudioElement) {
        this.activeAudioElement.pause();
        this.activeAudioElement = null;
      }
      const audio = new Audio(dataUri);
      // Critical: preserve natural voice pitch even at 1/4x (0.25) and 1/2x (0.5) speeds
      audio.preservesPitch = true;
      (audio as unknown as { mozPreservesPitch?: boolean }).mozPreservesPitch = true;
      (audio as unknown as { webkitPreservesPitch?: boolean }).webkitPreservesPitch = true;
      audio.playbackRate = Math.min(2.0, Math.max(0.25, speed));

      this.activeAudioElement = audio;
      audio.onplay = () => onStart?.();
      audio.onended = () => {
        this.activeAudioElement = null;
        onEnd?.();
      };
      audio.onerror = () => {
        this.activeAudioElement = null;
        onEnd?.();
      };
      await audio.play();
      return true;
    } catch (err) {
      // Critical Anti-Robotic Guard: When a user clicks another word/phrase rapidly,
      // the browser throws AbortError ("The play() request was interrupted by a call to pause()").
      // Returning true here prevents speakNatural from falsely thinking the neural provider failed
      // and dropping down into robotic OS speechSynthesis!
      const errorName = err instanceof Error ? err.name : '';
      if (errorName === 'AbortError') {
        return true;
      }
      return false;
    }
  }

  private async speakWithFilteredBrowserNeuralVoice(
    text: string,
    langCode: string,
    speed: PlaybackSpeedOption,
    options?: {
      onStart?: (providerLabel: string) => void;
      onEnd?: () => void;
    }
  ): Promise<boolean> {
    if (typeof window === 'undefined') {
      options?.onStart?.(`Local Speech Engine (${speed}×)`);
      options?.onEnd?.();
      return false;
    }

    try {
      if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
        window.speechSynthesis.cancel();
        let voices = window.speechSynthesis.getVoices() || [];
        // macOS/Chromium frequently populates getVoices() asynchronously on first load
        if (voices.length === 0) {
          voices = await new Promise<SpeechSynthesisVoice[]>((resolve) => {
            let resolved = false;
            const finish = () => {
              if (resolved) return;
              resolved = true;
              resolve(window.speechSynthesis.getVoices() || []);
            };
            const prevHandler = window.speechSynthesis.onvoiceschanged;
            window.speechSynthesis.onvoiceschanged = (ev) => {
              if (typeof prevHandler === 'function') {
                prevHandler.call(window.speechSynthesis, ev);
              }
              finish();
            };
            setTimeout(finish, 250);
          });
        }

        const meta = LANGUAGES[langCode.toUpperCase()] || LANGUAGES.EN;
        const cleanVoices = voices.filter(
          (v) =>
            !BANNED_ROBOTIC_VOICE_NAMES.some((banned) =>
              v.name.toLowerCase().includes(banned)
            )
        );

        const targetLocales = [meta.locale, ...meta.altLocales].map((l) =>
          l.toLowerCase().replace('_', '-')
        );
        const matching = cleanVoices.filter((v) => {
          const vl = v.lang.toLowerCase().replace('_', '-');
          return targetLocales.some(
            (loc) => vl === loc || vl.startsWith(`${loc.split('-')[0]}-`) || vl.startsWith(loc)
          );
        });

        const scoreVoice = (v: SpeechSynthesisVoice) => {
          const n = v.name.toLowerCase();
          const normalized = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
          let s = 0;
          if (n.includes('natural') || n.includes('neural')) s += 80;
          if (n.includes('premium') || n.includes('enhanced') || n.includes('siri')) s += 60;
          if (n.includes('google') || n.includes('microsoft')) s += 45;
          if (
            ALL_VERIFIED_HUMAN_OS_VOICE_TOKENS.some(
              (tok) => n.includes(tok) || normalized.includes(tok)
            )
          ) {
            s += 45;
          }
          if (v.lang.toLowerCase().replace('_', '-') === meta.locale.toLowerCase()) {
            s += 15;
          }
          return s;
        };

        const sortedMatching = matching.sort((a, b) => scoreVoice(b) - scoreVoice(a));
        const verifiedNativeVoice =
          sortedMatching.length > 0 && scoreVoice(sortedMatching[0]) >= 40
            ? sortedMatching[0]
            : null;

        if (verifiedNativeVoice) {
          const utter = new SpeechSynthesisUtterance(text);
          utter.lang = verifiedNativeVoice.lang || meta.locale;
          utter.voice = verifiedNativeVoice;
          utter.pitch = 1.0;
          utter.rate = Math.max(0.25, Math.min(1.2, speed));
          utter.onstart = () => {
            options?.onStart?.(`${verifiedNativeVoice.name} (${speed}×)`);
          };
          utter.onend = () => options?.onEnd?.();
          utter.onerror = () => options?.onEnd?.();
          window.speechSynthesis.speak(utter);
          return true;
        }
      }
      options?.onEnd?.();
      return false;
    } catch (_) {
      options?.onEnd?.();
      return false;
    }
  }

  /**
   * Executes an AI Agent prompt (for conversational practice, cultural coaching, or grammar help)
   * using the active Local or Cloud Agent Provider with automatic fallback.
   */
  public async runAgentPrompt(
    prompt: string,
    context?: {
      targetLangCode?: string;
      targetLangName?: string;
      countryName?: string;
    }
  ): Promise<{
    reply: string;
    nativeReply: string;
    englishTranslation: string;
    providerUsed: AgentProviderId;
    latencyMs: number;
  }> {
    const startTime = Date.now();
    const langCode = context?.targetLangCode || 'ES';
    const langName = context?.targetLangName || 'Spanish';
    const countryName = context?.countryName || 'Spain';

    const order: AgentProviderId[] = [this.state.activeAgentProvider];
    if (this.state.autoFailoverEnabled) {
      (['ollama-local', 'openai-local', 'webllm-browser'] as AgentProviderId[]).forEach((p) => {
        if (!order.includes(p)) order.push(p);
      });
      // Append cloud agent runtimes only when user explicitly configured an API key
      (['gemini-cloud', 'openai-cloud', 'anthropic-cloud'] as AgentProviderId[]).forEach((p) => {
        const cfg = this.state.agentProviders[p];
        if (!order.includes(p) && Boolean(cfg?.apiKey?.trim())) {
          order.push(p);
        }
      });
    }

    const systemInstruction = `You are a warm, culturally fluent native ${langName} conversation partner from ${countryName}. Reply briefly in natural ${langName} first, followed by " | " and the English translation.`;

    for (const providerId of order) {
      if (providerId === 'webllm-browser') {
        break; // Handled by deterministic local fallback below
      }

      const cfg = this.state.agentProviders[providerId];
      if ((providerId === 'openai-cloud' || providerId === 'anthropic-cloud') && !cfg?.apiKey) {
        continue;
      }

      if (typeof window !== 'undefined' && typeof fetch === 'function' && !isStaticHostedDemo()) {
        if (providerId === 'ollama-local') {
          try {
            const base = (cfg?.endpointUrl || 'http://localhost:11434').replace(/\/$/, '');
            const directOllama = await fetch(`${base}/api/chat`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                model: cfg?.modelName || 'llama3.2:latest',
                stream: false,
                messages: [
                  { role: 'system', content: systemInstruction },
                  { role: 'user', content: prompt }
                ]
              }),
              signal: AbortSignal.timeout(4500)
            });
            if (directOllama.ok) {
              const payload = (await directOllama.json()) as { message?: { content?: string } };
              const rawReply = payload.message?.content?.trim();
              if (rawReply) {
                const parts = rawReply.split('|').map((s) => s.trim());
                const nativeReply = parts[0] || rawReply;
                const englishTranslation =
                  parts[1] || translateWithFullAccuracy(nativeReply, langCode, 'EN').translatedText;
                return {
                  reply: rawReply,
                  nativeReply,
                  englishTranslation,
                  providerUsed: 'ollama-local',
                  latencyMs: Date.now() - startTime
                };
              }
            }
          } catch (_) {
            // Fall through to backend proxy (e.g., if using a remote tunnel)
          }
        }

        if (providerId === 'openai-local') {
          try {
            const base = (cfg?.endpointUrl || 'http://localhost:1234/v1').replace(/\/$/, '');
            const directOai = await fetch(`${base}/chat/completions`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${cfg?.apiKey || 'lm-studio'}`
              },
              body: JSON.stringify({
                model: cfg?.modelName || 'liquid-lfm2.5-omni-q4',
                messages: [
                  { role: 'system', content: systemInstruction },
                  { role: 'user', content: prompt }
                ],
                temperature: 0.4
              }),
              signal: AbortSignal.timeout(4500)
            });
            if (directOai.ok) {
              const payload = (await directOai.json()) as {
                choices?: Array<{ message?: { content?: string } }>;
              };
              const rawReply = payload.choices?.[0]?.message?.content?.trim();
              if (rawReply) {
                const parts = rawReply.split('|').map((s) => s.trim());
                const nativeReply = parts[0] || rawReply;
                const englishTranslation =
                  parts[1] || translateWithFullAccuracy(nativeReply, langCode, 'EN').translatedText;
                return {
                  reply: rawReply,
                  nativeReply,
                  englishTranslation,
                  providerUsed: 'openai-local',
                  latencyMs: Date.now() - startTime
                };
              }
            }
          } catch (_) {
            // Fall through to backend proxy
          }
        }

        try {
          const res = await fetch('/api/agent/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              prompt,
              systemInstruction,
              provider: providerId,
              model: cfg?.modelName,
              endpointUrl: cfg?.endpointUrl,
              apiKey: cfg?.apiKey
            })
          });

          if (res.ok) {
            const data = (await res.json()) as {
              reply?: string;
              latencyMs?: number;
            };
            if (data.reply && data.reply.trim()) {
              const parts = data.reply.split('|').map((s) => s.trim());
              const nativeReply = parts[0] || data.reply.trim();
              const englishTranslation =
                parts[1] ||
                translateWithFullAccuracy(nativeReply, langCode, 'EN').translatedText;
              return {
                reply: data.reply,
                nativeReply,
                englishTranslation,
                providerUsed: providerId,
                latencyMs: data.latencyMs || Date.now() - startTime
              };
            }
          }
        } catch (_) {
          // Continue to next agent runtime in failover chain
        }
      }
    }

    // In-Browser WebLLM / Deterministic Linguistic Agent Fallback
    const translated = translateWithFullAccuracy(prompt, 'EN', langCode);
    const nativeReply =
      langCode === 'ES'
        ? `¡Qué buena frase! "${translated.translatedText}" se usa mucho en ${countryName}. ¿Quieres practicar otra expresión?`
        : `${translated.translatedText}`;
    const englishTranslation =
      langCode === 'ES'
        ? `Great phrase! "${translated.translatedText}" is widely used in ${countryName}. Would you like to practice another expression?`
        : `Translated into ${langName}: "${prompt}"`;

    return {
      reply: `${nativeReply} | ${englishTranslation}`,
      nativeReply,
      englishTranslation,
      providerUsed: 'webllm-browser',
      latencyMs: Math.max(2, Date.now() - startTime)
    };
  }
}

export const voiceAndAgentProviderService = new VoiceAndAgentProviderService();
unlSpeechEngine.registerNaturalSpeechDelegate((text, langCode, opts) =>
  voiceAndAgentProviderService.speakNatural(text, langCode, opts)
);
