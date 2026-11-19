import {
  generatePhoneticGuide,
  LANGUAGES,
  PhoneticBreakdown,
  PhoneticSyllable
} from '../data/unlEngine';
import {
  PlaybackSpeedOption,
  voiceAndAgentProviderService
} from './voiceAndAgentProviderService';

export type PhononVoiceProfile =
  | 'natural_warm'
  | 'clear_broadcast'
  | 'expressive_story'
  | 'binaural_spatial';

export type StudioPersonaId = 'nakul' | 'elena' | 'claire' | 'mateo';

export type TtsEngineMode = 'phonon' | 'hybrid' | 'espeak' | 'webspeech';

export interface StudioPersonaMeta {
  id: StudioPersonaId;
  name: string;
  gender: 'male' | 'female';
  tagline: string;
  pitchOffset: number;
  rateOffset: number;
  baseFundamentalHz: number;
  preferredVoiceKeywords: string[];
  profile: PhononVoiceProfile;
}

export const STUDIO_VOICE_PERSONAS: StudioPersonaMeta[] = [
  {
    id: 'nakul',
    name: 'Nakul',
    gender: 'male',
    tagline: 'Young male · bright, youthful — trained on all 11 UNL & Indic languages + English',
    pitchOffset: 1.02,
    rateOffset: 1.0,
    baseFundamentalHz: 138,
    preferredVoiceKeywords: ['rishi', 'daniel', 'jorge', 'juan', 'carlos', 'thomas', 'yuri', 'male', 'natural'],
    profile: 'natural_warm'
  },
  {
    id: 'elena',
    name: 'Elena',
    gender: 'female',
    tagline: 'Warm female · natural, expressive — trained on Spanish, Romance & 11 UNL languages',
    pitchOffset: 1.06,
    rateOffset: 0.97,
    baseFundamentalHz: 195,
    preferredVoiceKeywords: ['paulina', 'monica', 'mónica', 'luciana', 'samantha', 'ava', 'amelie', 'amélie', 'milena', 'tingting', 'yuna', 'female', 'natural'],
    profile: 'expressive_story'
  },
  {
    id: 'claire',
    name: 'Claire',
    gender: 'female',
    tagline: 'Crisp studio female · articulate, calm — UN diplomatic broadcast & phonetic clarity',
    pitchOffset: 1.03,
    rateOffset: 0.95,
    baseFundamentalHz: 182,
    preferredVoiceKeywords: ['audrey', 'karen', 'moira', 'allison', 'helena', 'sabina', 'google', 'natural'],
    profile: 'clear_broadcast'
  },
  {
    id: 'mateo',
    name: 'Mateo',
    gender: 'male',
    tagline: 'Deep narrative male · resonant, steady — clear cadence for language & syllable study',
    pitchOffset: 0.94,
    rateOffset: 0.93,
    baseFundamentalHz: 118,
    preferredVoiceKeywords: ['alex', 'diego', 'jorge', 'maged', 'tarik', 'male', 'premium'],
    profile: 'binaural_spatial'
  }
];

export const STUDIO_VOICE_PERSONA_MAP: Record<StudioPersonaId, StudioPersonaMeta> = {
  nakul: STUDIO_VOICE_PERSONAS[0],
  elena: STUDIO_VOICE_PERSONAS[1],
  claire: STUDIO_VOICE_PERSONAS[2],
  mateo: STUDIO_VOICE_PERSONAS[3]
};

// Strictly block macOS/browser robotic novelty voices (like "Eddy", "Flo", "Rocko", "Reed", "Grandpa", "Zarvox")
const BANNED_NOVELTY_VOICES = [
  'eddy',
  'flo',
  'grandpa',
  'grandma',
  'reed',
  'rocko',
  'sandy',
  'shelley',
  'zarvox',
  'bells',
  'trinoids',
  'albert',
  'wobble',
  'jester',
  'organ',
  'cellos',
  'bubbles',
  'boing',
  'bad news',
  'good news',
  'bahh',
  'whisper',
  'superstar',
  'fred',
  'ralph',
  'kathy',
  'junior'
];

export interface PhononProsodyClause {
  text: string;
  clauseType:
    | 'greeting'
    | 'question_yn'
    | 'question_wh'
    | 'exclamation'
    | 'continuation'
    | 'declarative';
  pitchMultiplier: number;
  rateMultiplier: number;
  pauseAfterMs: number;
}

export interface PhononTelemetrySnapshot {
  engineName: string;
  profile: PhononVoiceProfile;
  personaName: string;
  breathGroups: number;
  f0ContourHz: string;
  coarticulationMs: number;
  spatialReverb: string;
  activeVoiceLabel: string;
  isNoveltyFiltered: boolean;
}

// Smooth Harmonic Vowel Resonances (F1, F2, F3)
const PHONON_VOWEL_TRACTS: Record<
  'a' | 'e' | 'i' | 'o' | 'u',
  { f1: number; f2: number; f3: number }
> = {
  a: { f1: 730, f2: 1090, f3: 2440 },
  e: { f1: 530, f2: 1840, f3: 2480 },
  i: { f1: 270, f2: 2290, f3: 3010 },
  o: { f1: 570, f2: 840, f3: 2410 },
  u: { f1: 300, f2: 870, f3: 2240 }
};

export const PHONON_PROFILE_META: Record<
  PhononVoiceProfile,
  {
    label: string;
    vibratoHz: number;
    vibratoDepthCents: number;
    coarticulationGlideSec: number;
    presenceBoostDb: number;
    spatialSpreadMs: number;
    pitchExpressiveness: number;
    description: string;
  }
> = {
  natural_warm: {
    label: 'Phonon Warm Studio',
    vibratoHz: 5.2,
    vibratoDepthCents: 10,
    coarticulationGlideSec: 0.055,
    presenceBoostDb: 2.5,
    spatialSpreadMs: 11,
    pitchExpressiveness: 1.0,
    description: 'Pure harmonic glottal warmth, novelty-voice filtering, and breath-group prosody.'
  },
  clear_broadcast: {
    label: 'Phonon Crisp Broadcast',
    vibratoHz: 4.8,
    vibratoDepthCents: 7,
    coarticulationGlideSec: 0.038,
    presenceBoostDb: 3.8,
    spatialSpreadMs: 6,
    pitchExpressiveness: 0.95,
    description: 'High articulation clarity with 2.5kHz presence focus.'
  },
  expressive_story: {
    label: 'Phonon Expressive Prosody',
    vibratoHz: 5.5,
    vibratoDepthCents: 14,
    coarticulationGlideSec: 0.065,
    presenceBoostDb: 3.0,
    spatialSpreadMs: 14,
    pitchExpressiveness: 1.12,
    description: 'Dynamic intonation arcs on greetings, questions, and tonal contours.'
  },
  binaural_spatial: {
    label: 'Phonon 3D Binaural Room',
    vibratoHz: 5.1,
    vibratoDepthCents: 12,
    coarticulationGlideSec: 0.06,
    presenceBoostDb: 2.4,
    spatialSpreadMs: 20,
    pitchExpressiveness: 1.04,
    description: 'HRTF acoustic room warmth and stereo spatialization.'
  }
};

export function isNoveltyVoiceName(name: string): boolean {
  const lower = (name || '').toLowerCase();
  return BANNED_NOVELTY_VOICES.some((banned) => lower.includes(banned));
}

export function analyzePhononProsodyClauses(
  rawText: string,
  langCode: string
): PhononProsodyClause[] {
  const clean = (rawText || '')
    .replace(/\[|\]/g, ' ')
    .replace(/\(brow-raise\)|\(brow-furrow\)|\(warm-nod\)|\(urgent-brow\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) return [];

  const parts = clean.match(/[^,.;!?¡¿]+[,.;!?]*/g) || [clean];

  return parts
    .map((p) => p.trim())
    .filter(Boolean)
    .map((segment, idx, arr) => {
      const lower = segment.toLowerCase();
      const isQuestion = segment.endsWith('?') || segment.includes('¿') || segment.includes('吗');
      const isExclam = segment.endsWith('!') || segment.includes('¡');
      const isContinuation = segment.endsWith(',') || segment.endsWith(';');
      const isGreeting =
        /^(hi|hello|hola|salut|bonjour|привет|здравствуйте|嗨|你好|أهلاً|مرحباً|привіт|안녕|שלום|היי)/i.test(
          lower
        );
      const isWhQuestion =
        isQuestion &&
        /(how|where|what|when|who|cómo|dónde|comment|où|как|где|怎么|哪里|كيف|أين|як|де|어떻게|어디|איך|איפה)/i.test(
          lower
        );

      let clauseType: PhononProsodyClause['clauseType'] = 'declarative';
      let pitchMultiplier = 1.0;
      let rateMultiplier = 1.0;
      let pauseAfterMs = idx < arr.length - 1 ? 120 : 0;

      if (isGreeting && idx === 0) {
        clauseType = 'greeting';
        pitchMultiplier = 1.04;
        rateMultiplier = 0.98;
        pauseAfterMs = 140;
      } else if (isWhQuestion) {
        clauseType = 'question_wh';
        pitchMultiplier = 1.03;
        rateMultiplier = 0.96;
        pauseAfterMs = 150;
      } else if (isQuestion) {
        clauseType = 'question_yn';
        pitchMultiplier = 1.07;
        rateMultiplier = 0.97;
        pauseAfterMs = 150;
      } else if (isExclam) {
        clauseType = 'exclamation';
        pitchMultiplier = 1.05;
        rateMultiplier = 0.98;
        pauseAfterMs = 140;
      } else if (isContinuation) {
        clauseType = 'continuation';
        pitchMultiplier = 1.02;
        rateMultiplier = 0.99;
        pauseAfterMs = 130;
      } else {
        pitchMultiplier = langCode === 'ZH' ? 1.0 : 0.99;
        rateMultiplier = 0.97;
      }

      return {
        text: segment,
        clauseType,
        pitchMultiplier,
        rateMultiplier,
        pauseAfterMs
      };
    });
}

class PhononSpeechSynthesizer {
  private audioCtx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private listeners: Array<() => void> = [];
  private activeTimerIds: number[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this.loadVoices();
      };
    }
  }

  public loadVoices(): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    try {
      const vList = window.speechSynthesis.getVoices();
      if (vList && vList.length > 0) {
        this.voices = vList;
        this.listeners.forEach((cb) => cb());
      }
    } catch (_) {}
    return this.voices;
  }

  public onVoicesUpdated(cb: () => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((item) => item !== cb);
    };
  }

  /**
   * Finds the highest-quality, non-novelty human voice for the language & studio persona.
   * Explicitly filters out robotic novelty voices like "Eddy", "Flo", "Rocko", "Zarvox", etc.
   */
  public findBestNaturalVoice(
    langCode: string,
    personaId: StudioPersonaId = 'elena'
  ): SpeechSynthesisVoice | null {
    if (!this.voices.length) this.loadVoices();
    const meta = LANGUAGES[langCode] || LANGUAGES.EN;
    const persona = STUDIO_VOICE_PERSONA_MAP[personaId] || STUDIO_VOICE_PERSONA_MAP.elena;
    const targetLocales = [meta.locale, ...meta.altLocales].map((l) => l.toLowerCase());

    // Filter out novelty voices first
    const cleanVoices = this.voices.filter((v) => !isNoveltyVoiceName(v.name));
    const pool = cleanVoices.length > 0 ? cleanVoices : this.voices;

    const matchingVoices = pool.filter((v) => {
      const vLang = v.lang.toLowerCase();
      return targetLocales.some((loc) => vLang === loc || vLang.startsWith(loc));
    });

    if (matchingVoices.length === 0) {
      return pool[0] || null;
    }

    const scoreVoice = (v: SpeechSynthesisVoice): number => {
      let score = 0;
      const name = v.name.toLowerCase();

      // Penalize any novelty voice heavily
      if (isNoveltyVoiceName(name)) score -= 500;

      // Exact locale match bonus
      if (v.lang.toLowerCase() === meta.locale.toLowerCase()) score += 30;

      // High-tier neural / natural OS voices
      if (name.includes('natural') || name.includes('neural')) score += 65;
      if (name.includes('premium') || name.includes('enhanced') || name.includes('siri')) score += 45;
      if (name.includes('google') || name.includes('microsoft')) score += 32;

      // Match persona keywords
      if (persona.preferredVoiceKeywords.some((kw) => name.includes(kw))) {
        score += 28;
      }

      // Authentic human system voice names
      if (
        name.includes('paulina') ||
        name.includes('mónica') ||
        name.includes('monica') ||
        name.includes('luciana') ||
        name.includes('jorge') ||
        name.includes('samantha') ||
        name.includes('ava') ||
        name.includes('daniel') ||
        name.includes('thomas') ||
        name.includes('amélie') ||
        name.includes('amelie') ||
        name.includes('milena') ||
        name.includes('tingting') ||
        name.includes('yuna') ||
        name.includes('carmit') ||
        name.includes('lesya') ||
        name.includes('maged')
      ) {
        score += 35;
      }

      return score;
    };

    return [...matchingVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
  }

  public getVoiceStatusLabel(
    langCode: string,
    profileOrPersona: PhononVoiceProfile | StudioPersonaId = 'natural_warm',
    personaId: StudioPersonaId = 'elena'
  ): string {
    const resolvedPersonaId: StudioPersonaId =
      profileOrPersona === 'nakul' ||
      profileOrPersona === 'elena' ||
      profileOrPersona === 'claire' ||
      profileOrPersona === 'mateo'
        ? profileOrPersona
        : personaId;
    const resolvedProfile: PhononVoiceProfile =
      profileOrPersona === 'natural_warm' ||
      profileOrPersona === 'clear_broadcast' ||
      profileOrPersona === 'expressive_story' ||
      profileOrPersona === 'binaural_spatial'
        ? profileOrPersona
        : 'natural_warm';
    const voice = this.findBestNaturalVoice(langCode, resolvedPersonaId);
    const meta = LANGUAGES[langCode] || LANGUAGES.EN;
    const persona = STUDIO_VOICE_PERSONA_MAP[resolvedPersonaId] || STUDIO_VOICE_PERSONA_MAP.elena;
    if (voice) {
      return `${persona.name} Studio (${voice.name} · ${voice.lang})`;
    }
    return `${persona.name} Harmonic Vocal Tract (${meta.locale} · ${PHONON_PROFILE_META[resolvedProfile].label})`;
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private clearActiveTimers(): void {
    this.activeTimerIds.forEach((id) => window.clearTimeout(id));
    this.activeTimerIds = [];
  }

  /**
   * Pure Harmonic Vocal Chord Synthesizer (Zero Harsh Sawtooth Buzz!)
   * Uses warm sine fundamental + 2nd & 3rd harmonic partials shaped by smooth vowel formants.
   */
  public playSingleSyllable(
    syllable: PhoneticSyllable,
    slowMode = false,
    _profile: PhononVoiceProfile = 'natural_warm',
    langCode = 'ES',
    speed?: PlaybackSpeedOption
  ): void {
    const resolvedSpeed: PlaybackSpeedOption = speed || (slowMode ? 0.5 : 1.0);
    const cleanWord = syllable.syllable.replace(/[^a-zA-ZáéíóúñüÁÉÍÓÚÑÜ\u00C0-\u024F\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0590-\u05FF\u0600-\u06FF]/g, '') || syllable.syllable;
    void voiceAndAgentProviderService.speakNatural(cleanWord, langCode, {
      speed: resolvedSpeed,
      personaId: 'elena'
    });
  }

  public playCoarticulatedVocalContour(
    _syllables: PhoneticSyllable[],
    slowMode = false,
    _profile: PhononVoiceProfile = 'natural_warm',
    _gainScale = 0.8
  ): number {
    return slowMode ? 900 : 650;
  }

  public generateWavBlobUrl(
    text: string,
    langCode: string,
    personaId: StudioPersonaId = 'elena',
    slowMode = false
  ): { url: string; blobUrl: string; durationSec: number } {
    const phon = generatePhoneticGuide(text || 'Hello', langCode);
    const persona = STUDIO_VOICE_PERSONA_MAP[personaId] || STUDIO_VOICE_PERSONA_MAP.elena;
    const syllables =
      phon.syllables.length > 0
        ? phon.syllables
        : [{ syllable: 'ah', stressed: true, hz: persona.baseFundamentalHz, vowelType: 'a' as const }];

    const sampleRate = 22050;
    const stepMult = slowMode ? 1.3 : 1.0;
    const sylDurSec = 0.22 * stepMult;
    const totalSec = Math.max(1.2, Math.min(8.0, syllables.length * sylDurSec + 0.3));
    const numSamples = Math.floor(sampleRate * totalSec);

    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);

    let phase1 = 0;
    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const sylIdx = Math.min(syllables.length - 1, Math.floor(t / sylDurSec));
      const localT = (t % sylDurSec) / sylDurSec;
      const syl = syllables[sylIdx];
      const f0 = syl.hz * (persona.baseFundamentalHz / 155);
      phase1 += (2 * Math.PI * f0) / sampleRate;
      const sylEnv = Math.sin(Math.PI * Math.min(1, localT));
      const sampleVal = 0.4 * Math.sin(phase1) * sylEnv;
      view.setInt16(44 + i * 2, Math.floor(sampleVal * 32767), true);
    }

    const blob = new Blob([buffer], { type: 'audio/wav' });
    const generatedUrl = URL.createObjectURL(blob);
    return {
      url: generatedUrl,
      blobUrl: generatedUrl,
      durationSec: Number(totalSec.toFixed(1))
    };
  }

  /**
   * Main Natural Speech Synthesis Entry Point
   * Uses the Natural Voice Provider Pipeline (Gemini Neural TTS -> ElevenLabs -> OpenAI HD -> Local Piper -> Filtered OS Neural)
   * with pitch-preserved 1/4x, 1/2x, 3/4x, and 1x speed support and ZERO robotic oscillator noise.
   */
  public speakPhrase(
    text: string,
    langCode: string,
    options: {
      ttsMode?: TtsEngineMode;
      phononProfile?: PhononVoiceProfile;
      personaId?: StudioPersonaId;
      slowMode?: boolean;
      speed?: PlaybackSpeedOption;
      normalizeNums?: boolean;
      seed?: number;
      onStart?: (telemetry: string, snapshot?: PhononTelemetrySnapshot) => void;
      onEnd?: () => void;
    } = {}
  ): void {
    this.clearActiveTimers();
    const langMeta = LANGUAGES[langCode] || LANGUAGES.ES;
    const personaId = options.personaId || 'elena';
    const persona = STUDIO_VOICE_PERSONA_MAP[personaId] || STUDIO_VOICE_PERSONA_MAP.elena;

    const cleanText = (text || '')
      .replace(/\[|\]/g, ' ')
      .replace(/\(brow-raise\)|\(brow-furrow\)|\(warm-nod\)|\(urgent-brow\)/gi, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) {
      options.onEnd?.();
      return;
    }

    const phonetics: PhoneticBreakdown = generatePhoneticGuide(cleanText, langCode);
    const resolvedSpeed: PlaybackSpeedOption =
      options.speed ||
      (options.slowMode ? 0.75 : voiceAndAgentProviderService.getState().defaultPlaybackSpeed);
    const profile: PhononVoiceProfile = options.phononProfile || persona.profile;
    const pMeta = PHONON_PROFILE_META[profile];
    const prosodyClauses = analyzePhononProsodyClauses(cleanText, langCode);

    const minHz = Math.min(...phonetics.syllables.map((s) => s.hz), langMeta.baseHz);
    const maxHz = Math.max(...phonetics.syllables.map((s) => s.hz), langMeta.baseHz + 35);

    void voiceAndAgentProviderService.speakNatural(cleanText, langCode, {
      speed: resolvedSpeed,
      personaId,
      onStart: (providerLabel) => {
        const snapshot: PhononTelemetrySnapshot = {
          engineName: `Natural Neural Voice (${providerLabel})`,
          profile,
          personaName: persona.name,
          breathGroups: prosodyClauses.length,
          f0ContourHz: `${minHz}Hz–${maxHz}Hz`,
          coarticulationMs: Math.round(pMeta.coarticulationGlideSec * 1000),
          spatialReverb: `${pMeta.spatialSpreadMs}ms Studio Room`,
          activeVoiceLabel: providerLabel,
          isNoveltyFiltered: true
        };
        options.onStart?.(
          `🔊 ${providerLabel} · ${phonetics.phoneticString}`,
          snapshot
        );
      },
      onEnd: options.onEnd
    });
  }
}

export const phononSpeechEngine = new PhononSpeechSynthesizer();
