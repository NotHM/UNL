/**
 * Canonical 17-Language Local Model, Voice, and Script Support Map for UNL / GlobalPulse.
 * Covers all 15 spoken languages plus 2 visual/tactile modality languages (ASL, BRL).
 */

export interface KokoroLanguageSupport {
  supported: boolean;
  pipelineCode?: string;
  defaultVoice?: string;
  voices: string[];
  mode: 'native' | 'en-gloss' | 'unsupported';
  note: string;
}

export interface LocalPiperSupport {
  supported: boolean;
  modelId: string;
  mode: 'native' | 'en-gloss';
}

export interface MacOsLocalVoiceSupport {
  supported: boolean;
  primaryVoice: string;
  macLocale: string;
  fallbackVoices: string[];
}

export interface LocalLlmSupport {
  ollamaModels: string[];
  note: string;
}

export interface LanguageModelSupportEntry {
  code: string;
  name: string;
  nativeName: string;
  countryHub: string;
  countryLabel: string;
  script: string;
  locale: string;
  modality: 'spoken' | 'sign-gloss' | 'tactile-gloss';
  kokoro82m: KokoroLanguageSupport;
  localPiper: LocalPiperSupport;
  macosLocalVoice: MacOsLocalVoiceSupport;
  localLlmSupport: LocalLlmSupport;
}

export const LANGUAGE_MODEL_SUPPORT_MAP: Record<string, LanguageModelSupportEntry> = {
  EN: {
    code: 'EN',
    name: 'English (EN)',
    nativeName: 'English',
    countryHub: 'us',
    countryLabel: 'United States',
    script: 'Latin',
    locale: 'en-US',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'a',
      defaultVoice: 'af_nicole',
      voices: ['af_nicole', 'am_michael', 'bf_emma', 'bm_george'],
      mode: 'native',
      note: 'Native Kokoro-82M American/British English G2P pipeline.'
    },
    localPiper: {
      supported: true,
      modelId: 'en_US-lessac-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Samantha',
      macLocale: 'en_US',
      fallbackVoices: ['Daniel', 'Karen', 'Moira', 'Rishi', 'Tessa']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native support across all local Ollama instruct models.'
    }
  },
  ES: {
    code: 'ES',
    name: 'Spanish (ES)',
    nativeName: 'Español',
    countryHub: 'es',
    countryLabel: 'Spain / LatAm',
    script: 'Latin',
    locale: 'es-ES',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'e',
      defaultVoice: 'ef_dora',
      voices: ['ef_dora', 'em_alex', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M Spanish G2P pipeline (`ef_dora` / `em_alex`).'
    },
    localPiper: {
      supported: true,
      modelId: 'es_ES-davefx-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Paulina',
      macLocale: 'es_MX',
      fallbackVoices: ['Mónica', 'Monica']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native support in Qwen 2.5, Llama 3.2, and Gemma 2.'
    }
  },
  FR: {
    code: 'FR',
    name: 'French (FR)',
    nativeName: 'Français',
    countryHub: 'fr',
    countryLabel: 'France',
    script: 'Latin',
    locale: 'fr-FR',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'f',
      defaultVoice: 'ff_siwis',
      voices: ['ff_siwis', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M French G2P pipeline (`ff_siwis`).'
    },
    localPiper: {
      supported: true,
      modelId: 'fr_FR-siwis-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Amélie',
      macLocale: 'fr_CA',
      fallbackVoices: ['Thomas', 'Jacques']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native support in Qwen 2.5, Llama 3.2, and Gemma 2.'
    }
  },
  DE: {
    code: 'DE',
    name: 'German (DE)',
    nativeName: 'Deutsch',
    countryHub: 'de',
    countryLabel: 'Germany',
    script: 'Latin',
    locale: 'de-DE',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to Local Piper / macOS Anna (de_DE).'
    },
    localPiper: {
      supported: true,
      modelId: 'de_DE-thorsten-high',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Anna',
      macLocale: 'de_DE',
      fallbackVoices: ['Anna']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native support in Qwen 2.5, Llama 3.2, and Gemma 2.'
    }
  },
  IT: {
    code: 'IT',
    name: 'Italian (IT)',
    nativeName: 'Italiano',
    countryHub: 'it',
    countryLabel: 'Italy',
    script: 'Latin',
    locale: 'it-IT',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'i',
      defaultVoice: 'if_sara',
      voices: ['if_sara', 'im_nicola', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M Italian G2P pipeline (`if_sara` / `im_nicola`).'
    },
    localPiper: {
      supported: true,
      modelId: 'it_IT-riccardo-x_low',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Alice',
      macLocale: 'it_IT',
      fallbackVoices: ['Alice']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native support in Qwen 2.5, Llama 3.2, and Gemma 2.'
    }
  },
  PT: {
    code: 'PT',
    name: 'Portuguese (PT)',
    nativeName: 'Português',
    countryHub: 'br',
    countryLabel: 'Brazil / Portugal',
    script: 'Latin',
    locale: 'pt-BR',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'p',
      defaultVoice: 'pf_dora',
      voices: ['pf_dora', 'pm_alex', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M Portuguese G2P pipeline (`pf_dora` / `pm_alex`).'
    },
    localPiper: {
      supported: true,
      modelId: 'pt_BR-faber-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Luciana',
      macLocale: 'pt_BR',
      fallbackVoices: ['Joana']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native support in Qwen 2.5, Llama 3.2, and Gemma 2.'
    }
  },
  JA: {
    code: 'JA',
    name: 'Japanese (JA)',
    nativeName: '日本語',
    countryHub: 'jp',
    countryLabel: 'Japan',
    script: 'Kanji / Hiragana / Katakana',
    locale: 'ja-JP',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'j',
      defaultVoice: 'jf_alpha',
      voices: ['jf_alpha', 'jm_kumo', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M Japanese G2P pipeline (`jf_alpha` / `jm_kumo`).'
    },
    localPiper: {
      supported: true,
      modelId: 'ja_JP-local-fallback',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Kyoko',
      macLocale: 'ja_JP',
      fallbackVoices: ['Kyoko']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Strong Japanese fluency on Qwen 2.5 and Gemma 2.'
    }
  },
  KO: {
    code: 'KO',
    name: 'Korean (KO)',
    nativeName: '한국어',
    countryHub: 'kr',
    countryLabel: 'South Korea',
    script: 'Hangul',
    locale: 'ko-KR',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to macOS Yuna (ko_KR) / Local Piper.'
    },
    localPiper: {
      supported: true,
      modelId: 'ko_KR-local-fallback',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Yuna',
      macLocale: 'ko_KR',
      fallbackVoices: ['Yuna']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Strong Korean fluency on Qwen 2.5 and Gemma 2.'
    }
  },
  ZH: {
    code: 'ZH',
    name: 'Mandarin Chinese (ZH)',
    nativeName: '中文',
    countryHub: 'cn',
    countryLabel: 'China',
    script: 'Simplified Hanzi',
    locale: 'zh-CN',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'z',
      defaultVoice: 'zf_xiaobei',
      voices: ['zf_xiaobei', 'zm_yunjian', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M Mandarin G2P pipeline (`zf_xiaobei` / `zm_yunjian`).'
    },
    localPiper: {
      supported: true,
      modelId: 'zh_CN-huayan-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Tingting',
      macLocale: 'zh_CN',
      fallbackVoices: ['Meijia', 'Sinji']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'First-class Mandarin Chinese fluency in Qwen 2.5.'
    }
  },
  AR: {
    code: 'AR',
    name: 'Arabic (AR)',
    nativeName: 'العربية',
    countryHub: 'sa',
    countryLabel: 'Saudi Arabia / MENA',
    script: 'Arabic (RTL)',
    locale: 'ar-SA',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to Local Piper / macOS Majed (ar_001).'
    },
    localPiper: {
      supported: true,
      modelId: 'ar_JO-kareem-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Majed',
      macLocale: 'ar_001',
      fallbackVoices: ['Majed']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Modern Standard Arabic supported on Qwen 2.5 and Gemma 2.'
    }
  },
  HI: {
    code: 'HI',
    name: 'Hindi (HI)',
    nativeName: 'हिन्दी',
    countryHub: 'in',
    countryLabel: 'India',
    script: 'Devanagari',
    locale: 'hi-IN',
    modality: 'spoken',
    kokoro82m: {
      supported: true,
      pipelineCode: 'h',
      defaultVoice: 'hf_alpha',
      voices: ['hf_alpha', 'hm_omega', 'am_michael', 'af_nicole'],
      mode: 'native',
      note: 'Native Kokoro-82M Hindi G2P pipeline (`hf_alpha` / `hm_omega`).'
    },
    localPiper: {
      supported: true,
      modelId: 'hi_IN-pratham-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Lekha',
      macLocale: 'hi_IN',
      fallbackVoices: ['Lekha']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Devanagari Hindi supported on Gemma 2 and Qwen 2.5.'
    }
  },
  RU: {
    code: 'RU',
    name: 'Russian (RU)',
    nativeName: 'Русский',
    countryHub: 'ru',
    countryLabel: 'Russia',
    script: 'Cyrillic',
    locale: 'ru-RU',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to Local Piper / macOS Milena (ru_RU).'
    },
    localPiper: {
      supported: true,
      modelId: 'ru_RU-dmitri-medium',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Milena',
      macLocale: 'ru_RU',
      fallbackVoices: ['Milena']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Full Russian Cyrillic support in Qwen 2.5 and Gemma 2.'
    }
  },
  UK: {
    code: 'UK',
    name: 'Ukrainian (UK)',
    nativeName: 'Українська',
    countryHub: 'ua',
    countryLabel: 'Ukraine',
    script: 'Cyrillic (Ukrainian)',
    locale: 'uk-UA',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to Local Piper / macOS Lesya (uk_UA).'
    },
    localPiper: {
      supported: true,
      modelId: 'uk_UA-lada-x_low',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Lesya',
      macLocale: 'uk_UA',
      fallbackVoices: ['Lesya']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Ukrainian Cyrillic supported on Qwen 2.5 and Gemma 2.'
    }
  },
  NL: {
    code: 'NL',
    name: 'Dutch (NL)',
    nativeName: 'Nederlands',
    countryHub: 'nl',
    countryLabel: 'Netherlands',
    script: 'Latin',
    locale: 'nl-NL',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to Local Piper / macOS Xander (nl_NL) & Ellen (nl_BE).'
    },
    localPiper: {
      supported: true,
      modelId: 'nl_NL-mls_5809-low',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Xander',
      macLocale: 'nl_NL',
      fallbackVoices: ['Ellen']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest', 'gemma2:9b'],
      note: 'Full native Dutch support in Qwen 2.5, Llama 3.2, and Gemma 2.'
    }
  },
  HE: {
    code: 'HE',
    name: 'Hebrew (HE)',
    nativeName: 'עברית',
    countryHub: 'il',
    countryLabel: 'Israel',
    script: 'Hebrew (RTL)',
    locale: 'he-IL',
    modality: 'spoken',
    kokoro82m: {
      supported: false,
      voices: [],
      mode: 'unsupported',
      note: 'Outside Kokoro-82M v1.0 G2P table; routes automatically to macOS Carmit (he_IL) / Local Piper.'
    },
    localPiper: {
      supported: true,
      modelId: 'he_IL-local-fallback',
      mode: 'native'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Carmit',
      macLocale: 'he_IL',
      fallbackVoices: ['Carmit']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'gemma2:9b'],
      note: 'Hebrew script supported on Gemma 2 and Qwen 2.5.'
    }
  },
  ASL: {
    code: 'ASL',
    name: 'Sign Language (ASL)',
    nativeName: 'ASL Gloss + Fingerspell',
    countryHub: 'us',
    countryLabel: 'United States (Visual Modality)',
    script: 'ASL Gloss / Visual 3D',
    locale: 'en-US',
    modality: 'sign-gloss',
    kokoro82m: {
      supported: true,
      pipelineCode: 'a',
      defaultVoice: 'af_nicole',
      voices: ['af_nicole', 'am_michael'],
      mode: 'en-gloss',
      note: 'Speaks sanitized English ASL glosses via Kokoro-82M English voice alongside 3D signing guides.'
    },
    localPiper: {
      supported: true,
      modelId: 'en_US-lessac-medium',
      mode: 'en-gloss'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Samantha',
      macLocale: 'en_US',
      fallbackVoices: ['Daniel', 'Karen']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest'],
      note: 'Generates ASL Gloss notation + fingerspelling + 3D spatial hand cues via English prompting.'
    }
  },
  BRL: {
    code: 'BRL',
    name: 'Braille (UEB)',
    nativeName: 'Unified English Braille',
    countryHub: 'us',
    countryLabel: 'United States (Tactile Modality)',
    script: 'Unicode Braille Patterns (U+2800–U+28FF)',
    locale: 'en-US',
    modality: 'tactile-gloss',
    kokoro82m: {
      supported: true,
      pipelineCode: 'a',
      defaultVoice: 'af_nicole',
      voices: ['af_nicole', 'am_michael'],
      mode: 'en-gloss',
      note: 'Decodes UEB Grade-2 Unicode Braille back to spoken English via Kokoro-82M English voice.'
    },
    localPiper: {
      supported: true,
      modelId: 'en_US-lessac-medium',
      mode: 'en-gloss'
    },
    macosLocalVoice: {
      supported: true,
      primaryVoice: 'Samantha',
      macLocale: 'en_US',
      fallbackVoices: ['Daniel', 'Karen']
    },
    localLlmSupport: {
      ollamaModels: ['qwen2.5:7b', 'llama3.2:latest'],
      note: 'Produces English meaning + Liblouis UEB Grade-2 tactile dot descriptions locally.'
    }
  }
};

/**
 * Verified natural human OS/browser neural voice tokens (macOS Ventura/Sonoma/Sequoia + Chromium/Edge).
 * Lowercased & diacritic-folded tokens used for strict voice scoring.
 */
export const ALL_VERIFIED_HUMAN_OS_VOICE_TOKENS: string[] = [
  'samantha',
  'daniel',
  'karen',
  'moira',
  'rishi',
  'tessa',
  'paulina',
  'mónica',
  'monica',
  'amélie',
  'amelie',
  'thomas',
  'jacques',
  'anna',
  'alice',
  'luciana',
  'joana',
  'kyoko',
  'yuna',
  'tingting',
  'meijia',
  'sinji',
  'majed',
  'lekha',
  'milena',
  'lesya',
  'xander',
  'ellen',
  'carmit',
  'neural',
  'natural',
  'enhanced',
  'premium',
  'online',
  'google'
];

/**
 * Hard-blocked macOS/browser novelty, robotic, compact, and legacy concatenative voices.
 */
export const BLOCKED_NOVELTY_VOICE_TOKENS: string[] = [
  'albert',
  'bad news',
  'bahh',
  'bells',
  'boing',
  'bubbles',
  'cello',
  'cellos',
  'compact',
  'deranged',
  'eddy',
  'eloquence',
  'flo',
  'fred',
  'good news',
  'grandma',
  'grandpa',
  'hysterical',
  'jester',
  'junior',
  'kathy',
  'organ',
  'pipe organ',
  'ralph',
  'reed',
  'robotic',
  'rocko',
  'sandy',
  'shelley',
  'superstar',
  'trinoids',
  'whisper',
  'wobble',
  'zarvox',
  'espeak',
  'mbrola',
  'festival'
];

const BRAILLE_REVERSE_CHAR_MAP: Record<string, string> = {
  '⠁': 'a',
  '⠃': 'b',
  '⠉': 'c',
  '⠙': 'd',
  '⠑': 'e',
  '⠋': 'f',
  '⠛': 'g',
  '⠓': 'h',
  '⠊': 'i',
  '⠚': 'j',
  '⠅': 'k',
  '⠇': 'l',
  '⠍': 'm',
  '⠝': 'n',
  '⠕': 'o',
  '⠏': 'p',
  '⠟': 'q',
  '⠗': 'r',
  '⠎': 's',
  '⠞': 't',
  '⠥': 'u',
  '⠧': 'v',
  '⠺': 'w',
  '⠭': 'x',
  '⠽': 'y',
  '⠵': 'z',
  '⠀': ' ',
  '⠂': ',',
  '⠲': '.',
  '⠦': '?',
  '⠖': '!',
  '⠤': '-'
};

const BRAILLE_G2_REVERSE_CONTRACTIONS: Array<[string, string]> = [
  ['⠰⠝', 'tion'],
  ['⠯', 'and'],
  ['⠿', 'for'],
  ['⠮', 'the'],
  ['⠾', 'with'],
  ['⠬', 'ing'],
  ['⠡', 'ch'],
  ['⠩', 'sh'],
  ['⠹', 'th'],
  ['⠌', 'st'],
  ['⠳', 'ou']
];

const BRAILLE_DIGIT_MAP: Record<string, string> = {
  '⠁': '1',
  '⠃': '2',
  '⠉': '3',
  '⠙': '4',
  '⠑': '5',
  '⠋': '6',
  '⠛': '7',
  '⠓': '8',
  '⠊': '9',
  '⠚': '0'
};

/**
 * Decodes Unicode Braille patterns (`U+2800–U+28FF`) produced by `toUnicodeBraille()`
 * back into readable English text suitable for local speech synthesis.
 */
export function fromUnicodeBrailleToEnglish(input: string): string {
  const raw = (input || '').trim();
  if (!raw) return '';

  // If the text already carries an explicit parenthetical English gloss after Braille cells, prefer the gloss.
  const parenMatch = raw.match(/^[\u2800-\u28FF\s]+\(([^()]{2,})\)\s*$/);
  if (parenMatch && parenMatch[1]) {
    return parenMatch[1].trim();
  }

  let working = raw;
  for (const [cell, expansion] of BRAILLE_G2_REVERSE_CONTRACTIONS) {
    working = working.split(cell).join(expansion);
  }

  let out = '';
  let numberMode = false;
  for (const ch of Array.from(working)) {
    if (ch === '⠼') {
      numberMode = true;
      continue;
    }
    const code = ch.charCodeAt(0);
    if (code >= 0x2800 && code <= 0x28ff) {
      if (ch === '⠀') {
        numberMode = false;
        out += ' ';
      } else if (numberMode && BRAILLE_DIGIT_MAP[ch]) {
        out += BRAILLE_DIGIT_MAP[ch];
      } else {
        numberMode = false;
        out += BRAILLE_REVERSE_CHAR_MAP[ch] ?? ' ';
      }
    } else {
      numberMode = false;
      out += ch;
    }
  }

  return out.replace(/\s+/g, ' ').trim();
}

function stripEmojiAndDecorators(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, ' ')
    .replace(/[|•·→←↗↘↳✓✔✕✖]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Sanitizes utterance text before local TTS synthesis so that tactile Braille symbols
 * (`BRL`), ASL gloss notation (`ASL`), and stray UI emojis become clear, natural speech.
 */
export function sanitizeTextForSpokenTts(
  text: string,
  langCode: string
): {
  spokenText: string;
  spokenLangCode: string;
  wasTransformed: boolean;
} {
  const upper = (langCode || 'EN').toUpperCase();
  const original = (text || '').trim();
  if (!original) {
    return { spokenText: '', spokenLangCode: upper, wasTransformed: false };
  }

  if (upper === 'BRL') {
    const hasBrailleChars = /[\u2800-\u28FF]/.test(original);
    let cleaned = original;
    // Strip UEB label prefixes and keep readable English phrase when embedded
    const labeledEnglish = original.match(
      /(?:UEB(?:\s+Grade[- ]?2)?\s*Braille\s*:|Braille\s*gloss\s*:)\s*([^\u2800-\u28FF]+)/i
    );
    if (labeledEnglish && labeledEnglish[1] && /[a-zA-Z]{2,}/.test(labeledEnglish[1])) {
      cleaned = labeledEnglish[1];
    } else if (hasBrailleChars) {
      // Remove pure Braille blocks when readable English gloss text follows them, else decode Braille cells
      const withoutBraille = stripEmojiAndDecorators(original.replace(/[\u2800-\u28FF]+/g, ' '));
      if (/[a-zA-Z]{2,}/.test(withoutBraille) && !/^[\s()"':;.,!?-]+$/.test(withoutBraille)) {
        cleaned = withoutBraille.replace(/^\((.+)\)$/, '$1');
      } else {
        cleaned = fromUnicodeBrailleToEnglish(original);
      }
    }
    const finalBrl = stripEmojiAndDecorators(cleaned).replace(/["“”]/g, '').trim() || 'Braille tactile cell';
    return {
      spokenText: finalBrl,
      spokenLangCode: 'EN',
      wasTransformed: true
    };
  }

  if (upper === 'ASL') {
    let cleaned = stripEmojiAndDecorators(original);
    // Remove leading stage directions like "SIGN:" or "ASL:"
    cleaned = cleaned.replace(/^(?:ASL\s*(?:GLOSS)?|SIGN)\s*:\s*/i, '');
    // Convert classifier / pointing tokens like [IX:ME], [CL:5], [YOU] -> readable words
    cleaned = cleaned.replace(/\[(?:IX[-:])?([^\]]+)\]/gi, ' $1 ');
    // Collapse fingerspelled hyphenated names like E-L-E-N-A or M-A-R-I-A into single spoken words if >=3 letters
    cleaned = cleaned.replace(/\b([A-Z])(?:-([A-Z])){2,}\b/g, (match) =>
      match.replace(/-/g, '').toLowerCase()
    );
    // Replace underscores and remaining hyphens between gloss tokens with spaces
    cleaned = cleaned.replace(/[_-]+/g, ' ');
    // Lowercase ALL-CAPS multi-letter gloss tokens so OS TTS does not spell them letter-by-letter
    cleaned = cleaned.replace(/\b[A-Z]{2,}\b/g, (word) => word.toLowerCase());
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    if (cleaned.length > 0) {
      cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }
    return {
      spokenText: cleaned || 'American Sign Language sign',
      spokenLangCode: 'EN',
      wasTransformed: true
    };
  }

  const cleanedSpoken = stripEmojiAndDecorators(original);
  return {
    spokenText: cleanedSpoken,
    spokenLangCode: upper,
    wasTransformed: cleanedSpoken !== original
  };
}
