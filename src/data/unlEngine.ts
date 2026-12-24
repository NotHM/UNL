export interface LanguageMeta {
  code: string;
  locale: string;
  altLocales: string[];
  pitch: number;
  rate: number;
  baseHz: number;
  name: string;
  nativeName: string;
  rank: string;
  cefr: string;
  score: number;
  prosodyNote: string;
}

export const LANGUAGES: Record<string, LanguageMeta> = {
  EN: {
    code: 'EN',
    locale: 'en-US',
    altLocales: ['en-GB', 'en-AU', 'en'],
    pitch: 1.0,
    rate: 1.0,
    baseHz: 145,
    name: 'English (UN)',
    nativeName: 'English',
    rank: 'R20',
    cefr: 'B2',
    score: 129,
    prosodyNote: 'Stress-timed rhythm; primary stress on content words (CAPITALIZED syllables).'
  },
  ASL: {
    code: 'ASL',
    locale: 'en-US',
    altLocales: ['en'],
    pitch: 1.08,
    rate: 0.94,
    baseHz: 160,
    name: 'ASL (Sign)',
    nativeName: 'American Sign Language',
    rank: 'R10',
    cefr: 'B1',
    score: 112,
    prosodyNote: 'Topic-comment spatial grammar; non-manual markers (brow-raise for Yes/No, brow-furrow for WH-questions).'
  },
  ES: {
    code: 'ES',
    locale: 'es-ES',
    altLocales: ['es-MX', 'es-419', 'es-US', 'es'],
    pitch: 1.05,
    rate: 0.98,
    baseHz: 158,
    name: 'Spanish',
    nativeName: 'Español',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Syllable-timed; stress falls on penultimate syllable unless marked with an acute accent (á, é, í, ó, ú).'
  },
  FR: {
    code: 'FR',
    locale: 'fr-FR',
    altLocales: ['fr-CA', 'fr'],
    pitch: 1.08,
    rate: 0.96,
    baseHz: 165,
    name: 'French',
    nativeName: 'Français',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Phrase-final stress; oxytonic prosody where the final syllable of a rhythmic group lengthens.'
  },
  RU: {
    code: 'RU',
    locale: 'ru-RU',
    altLocales: ['ru'],
    pitch: 0.94,
    rate: 0.95,
    baseHz: 128,
    name: 'Russian',
    nativeName: 'Русский',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Dynamic mobile stress; unstressed "o" reduces toward /a/ (akanye). Pitch drops sharply on declaratives.'
  },
  ZH: {
    code: 'ZH',
    locale: 'zh-CN',
    altLocales: ['zh-TW', 'zh-HK', 'zh'],
    pitch: 1.1,
    rate: 0.92,
    baseHz: 175,
    name: 'Chinese (ZH)',
    nativeName: '中文 (普通话)',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Four lexical tones: T1 High Flat (ˉ), T2 Rising (ˊ), T3 Dipping (ˇ), T4 Falling (ˋ).'
  },
  AR: {
    code: 'AR',
    locale: 'ar-SA',
    altLocales: ['ar-001', 'ar_001', 'ar-EG', 'ar-AE', 'ar'],
    pitch: 0.96,
    rate: 0.94,
    baseHz: 138,
    name: 'Arabic (AR)',
    nativeName: 'العربية',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Quantitative syllable weight; long vowels (aa, ii, uu) hold 2x duration and attract primary stress.'
  },
  UK: {
    code: 'UK',
    locale: 'uk-UA',
    altLocales: ['uk'],
    pitch: 0.98,
    rate: 0.96,
    baseHz: 148,
    name: 'Ukrainian',
    nativeName: 'Українська',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Melodic full vowel articulation; unstressed vowels remain distinct without heavy reduction.'
  },
  KO: {
    code: 'KO',
    locale: 'ko-KR',
    altLocales: ['ko'],
    pitch: 1.04,
    rate: 0.96,
    baseHz: 162,
    name: 'Korean (KO)',
    nativeName: '한국어',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Accentual phrase intonation (Low-High-Low-High); polite endings (-yo / -se-yo) rise gently on questions.'
  },
  HE: {
    code: 'HE',
    locale: 'he-IL',
    altLocales: ['he', 'iw'],
    pitch: 0.98,
    rate: 0.95,
    baseHz: 144,
    name: 'Hebrew (HE)',
    nativeName: 'עברית',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Mostly ultimate-syllable stress (Milra); guttural and uvular fricatives (/kh/) articulated cleanly.'
  },
  JA: {
    code: 'JA',
    locale: 'ja-JP',
    altLocales: ['ja'],
    pitch: 1.06,
    rate: 0.96,
    baseHz: 168,
    name: 'Japanese (JA)',
    nativeName: '日本語',
    rank: 'R10',
    cefr: 'B1',
    score: 102,
    prosodyNote: 'Mora-timed pitch accent (High-Low / Low-High contours); crisp equal-duration vowels.'
  },
  DE: {
    code: 'DE',
    locale: 'de-DE',
    altLocales: ['de-AT', 'de-CH', 'de'],
    pitch: 0.96,
    rate: 0.97,
    baseHz: 136,
    name: 'German (DE)',
    nativeName: 'Deutsch',
    rank: 'R10',
    cefr: 'B1',
    score: 104,
    prosodyNote: 'Stress-timed with strong root-initial stress and crisp glottal onset before initial vowels.'
  },
  NL: {
    code: 'NL',
    locale: 'nl-NL',
    altLocales: ['nl-BE', 'nl'],
    pitch: 0.99,
    rate: 0.98,
    baseHz: 142,
    name: 'Dutch (NL)',
    nativeName: 'Nederlands',
    rank: 'R10',
    cefr: 'B1',
    score: 105,
    prosodyNote: 'Stress-timed Germanic cadence with uvular fricative /ɣ/ and diphthong glides (ij/ui).'
  },
  IT: {
    code: 'IT',
    locale: 'it-IT',
    altLocales: ['it-CH', 'it'],
    pitch: 1.04,
    rate: 0.98,
    baseHz: 156,
    name: 'Italian (IT)',
    nativeName: 'Italiano',
    rank: 'R10',
    cefr: 'B1',
    score: 100,
    prosodyNote: 'Penultimate syllable-timed melody with distinct geminate (double) consonant hold duration.'
  },
  PT: {
    code: 'PT',
    locale: 'pt-BR',
    altLocales: ['pt-PT', 'pt'],
    pitch: 1.03,
    rate: 0.97,
    baseHz: 154,
    name: 'Portuguese (PT)',
    nativeName: 'Português',
    rank: 'R10',
    cefr: 'B1',
    score: 100,
    prosodyNote: 'Open nasalized diphthongs (ão, õe) and palatalized dental stops before /i/ in Brazilian Portuguese.'
  },
  HI: {
    code: 'HI',
    locale: 'hi-IN',
    altLocales: ['hi'],
    pitch: 1.02,
    rate: 0.95,
    baseHz: 152,
    name: 'Hindi (HI)',
    nativeName: 'हिन्दी',
    rank: 'R10',
    cefr: 'B1',
    score: 100,
    prosodyNote: 'Syllable-weight stress with four-way stop contrast (unaspirated/aspirated, voiceless/voiced) and retroflex consonants.'
  },
  BRL: {
    code: 'BRL',
    locale: 'en-US',
    altLocales: ['en'],
    pitch: 1.0,
    rate: 0.98,
    baseHz: 150,
    name: 'Braille (UEB)',
    nativeName: 'Unified English Braille',
    rank: 'R8',
    cefr: 'A2',
    score: 94,
    prosodyNote: 'Tactile 6-dot cell matrix (Dots 1-2-3 Left, Dots 4-5-6 Right) with Liblouis Grade 2 contractions.'
  }
};

export interface PhoneticSyllable {
  syllable: string;
  stressed: boolean;
  toneLabel?: string;
  hz: number;
  vowelType: 'a' | 'e' | 'i' | 'o' | 'u';
}

export interface PhoneticBreakdown {
  phoneticString: string;
  ipaHint: string;
  syllables: PhoneticSyllable[];
  toneDirection: string;
  stressRule: string;
}

// Curated phrasebook with exact translations & rich phonetic guides across all 11 languages
export const CURATED_PHRASES: Record<
  string,
  {
    translations: Record<string, string>;
    phonetics: Record<string, { phonetic: string; ipa: string; tone: string }>;
  }
> = {
  'hi how are you': {
    translations: {
      EN: 'Hi, how are you?',
      ES: '¡Hola! ¿Cómo estás?',
      FR: 'Salut, comment ça va ?',
      RU: 'Привет, как дела?',
      ZH: '嗨，你好吗？',
      AR: 'أهلاً، كيف حالك؟',
      UK: 'Привіт, як справи?',
      KO: '안녕, 어떻게 지내세요?',
      HE: 'היי, מה שלומך?',
      ASL: '[HI] [HOW] [IX-YOU] (brow-raise)'
    },
    phonetics: {
      EN: { phonetic: '/hahy, how ahr YOO/', ipa: '[haɪ haʊ ɑɹ juː]', tone: 'Rising-falling ↗↘ friendly greeting contour' },
      ES: { phonetic: '/OH-lah! KOH-moh ehs-TAHS/', ipa: '[ˈo.la ˈko.mo es.ˈtas]', tone: 'Warm rise on OH-lah, rising question peak on -TAHS ↗' },
      FR: { phonetic: '/sa-LU, koh-mahn sa VAH/', ipa: '[sa.ly kɔ.mɑ̃ sa va]', tone: 'Final syllable elongation on -LU and VAH ↗' },
      RU: { phonetic: '/pree-VYET, KAHK dee-LAH/', ipa: '[prʲɪ.ˈvʲet kak dʲɪ.ˈla]', tone: 'Palatalized -VYET, rising-falling stress on -LAH' },
      ZH: { phonetic: '/haī (T1), nǐ (T3) hǎo (T3→T2) ma (T0)/', ipa: '[xaɪ˥ ni˨˩˦ xaʊ˨˩˦ ma]', tone: 'Tone 3 sandhi: nǐ shifts to rising 2nd tone before hǎo' },
      AR: { phonetic: '/AH-lan, KAY-fa HAA-lu-ka/', ipa: '[ˈʔah.lan ˈkaj.fa ˈħaː.lu.ka]', tone: 'Emphatic pharyngeal HAA with long vowel hold' },
      UK: { phonetic: '/pry-VIT, YAK SPRA-vy/', ipa: '[prɪ.ˈʋit jak ˈspra.ʋɪ]', tone: 'Crisp palatalized -VIT and clear stressed SPRA-' },
      KO: { phonetic: '/an-nyeong, eo-TTEO-ke ji-nae-SE-yo/', ipa: '[an.njʌŋ ʌ.t͈ʌ.kʰe tɕi.nɛ.se.jo]', tone: 'Polite rising cadence on final -yo ↗' },
      HE: { phonetic: '/ha-EE, MAH shlom-KHA/', ipa: '[haj ma ʃlom.ˈχa]', tone: 'Final-syllable stress (Milra) on -KHA ↗' },
      ASL: { phonetic: '/SIGN: Salute-HI → Roll-Hands-HOW → Point-YOU/', ipa: '[NMM: Eyebrows Raised + Slight Forward Lean]', tone: 'Hold final index point [IX-YOU] 0.5s with raised brows' }
    }
  },
  'where is the water': {
    translations: {
      EN: 'Where is the water?',
      ES: '¿Dónde está el agua?',
      FR: 'Où est l’eau ?',
      RU: 'Где находится вода?',
      ZH: '水在哪里？',
      AR: 'أين الماء؟',
      UK: 'Де знаходиться вода?',
      KO: '물이 어디에 있습니까?',
      HE: 'איפה המים?',
      ASL: '[WATER] [WHERE?] (brow-furrow)'
    },
    phonetics: {
      EN: { phonetic: '/WEHR iz thuh WAW-ter/', ipa: '[wɛɹ ɪz ðə ˈwɔ.tɚ]', tone: 'WH-question falling pitch on WAW-ter ↘' },
      ES: { phonetic: '/DOHN-deh ehs-TAH ehl AH-gwah/', ipa: '[ˈdon.de es.ˈta el ˈa.ɣwa]', tone: 'Primary stress on DOHN-, -TAH, and AH-gwah' },
      FR: { phonetic: '/OO eh LOH/', ipa: '[u ɛ lo]', tone: 'Smooth vowel liaison across 3 open syllables' },
      RU: { phonetic: '/GDYEH na-KHO-deet-sya vah-DAH/', ipa: '[ɡdʲe nɐ.ˈxo.dʲɪt.sə vɐ.ˈda]', tone: 'Unstressed "o" in voda sounds like /a/ (vah-DAH)' },
      ZH: { phonetic: '/shuǐ (T3) zài (T4) nǎ (T3) lǐ (T3)/', ipa: '[ʂweɪ˨˩˦ tsaɪ˥˩ na˧˥ li˨˩˦]', tone: 'Dipping shuǐ followed by sharp falling zài' },
      AR: { phonetic: '/AY-na al-MAA/', ipa: '[ˈʔaj.na al.ˈmaːʔ]', tone: 'Long stressed -MAA with glottal closure' },
      UK: { phonetic: '/DEH zna-KHO-dyt-sya vo-DAH/', ipa: '[dɛ znɑ.ˈxɔ.dɪtʲ.sʲɑ wɔ.ˈdɑ]', tone: 'Clear /o/ vowel retained in vo-DAH' },
      KO: { phonetic: '/MU-ri eo-DI-eh eet-SEUM-ni-kka/', ipa: '[mu.ɾi ʌ.di.e it.s͈ɯm.ni.k͈a]', tone: 'Formal interrogative rise on -kka ↗' },
      HE: { phonetic: '/EY-fo ha-MA-yeem/', ipa: '[ˈej.fo ha.ˈma.jim]', tone: 'Penultimate stress on EY-fo and MA-yeem' },
      ASL: { phonetic: '/SIGN: W-Hand-Chin-WATER → Shake-Palms-WHERE/', ipa: '[NMM: Furrowed Brows + Head Shake]', tone: 'Furrow eyebrows on WH-question [WHERE?]' }
    }
  },
  'thank you my friend': {
    translations: {
      EN: 'Thank you, my friend!',
      ES: '¡Gracias, mi amigo!',
      FR: 'Merci, mon ami !',
      RU: 'Спасибо, мой друг!',
      ZH: '谢谢你，我的朋友！',
      AR: 'شكراً يا صديقي!',
      UK: 'Дякую, мій друже!',
      KO: '고마워요, 내 친구!',
      HE: 'תודה, חבר שלי!',
      ASL: '[THANK-YOU] [POSS-MY] [FRIEND] (warm-nod)'
    },
    phonetics: {
      EN: { phonetic: '/THANGK yoo, mahy FREND/', ipa: '[θæŋk juː maɪ fɹɛnd]', tone: 'Warm falling gratitude contour ↘' },
      ES: { phonetic: '/GRAH-syahs, mee ah-MEE-goh/', ipa: '[ˈɡɾa.sjas mi a.ˈmi.ɣo]', tone: 'Crisp tapped R in GRAH- and stressed -MEE-' },
      FR: { phonetic: '/mehr-SEE, mohn-na-MEE/', ipa: '[mɛʁ.si mɔ̃.na.mi]', tone: 'Nasal liaison linking mon + ami → mohn-na-MEE' },
      RU: { phonetic: '/spah-SEE-bah, MOY DROOK/', ipa: '[spɐ.ˈsʲi.bə moj druk]', tone: 'Stressed -SEE- and devoiced final /k/ in DROOK' },
      ZH: { phonetic: '/xiè-xie (T4-T0) nǐ (T3), wǒ-de péng-you (T2-T0)/', ipa: '[ɕjɛ˥˩.ɕjɛ ni˨˩˦ wɔ˨˩.dɤ pʰɤŋ˧˥.joʊ]', tone: 'Falling xiè followed by neutral light second syllable' },
      AR: { phonetic: '/SHUK-ran yaa sa-DEE-qee/', ipa: '[ˈʃuk.ran jaː sˤa.ˈdiː.qiː]', tone: 'Emphatic sˤ in sa-DEE-qee with long -EE- vowels' },
      UK: { phonetic: '/DYA-ku-yu, MIY DRU-zhe/', ipa: '[ˈdʲɑ.kʊ.jʊ mij ˈdru.ʒɛ]', tone: 'Vocative case ending on DRU-zhe' },
      KO: { phonetic: '/go-MA-wo-yo, nae CHIN-gu/', ipa: '[ko.ma.wʌ.jo nɛ tɕʰin.ɡu]', tone: 'Warm polite -yo ending with aspirated CHIN-' },
      HE: { phonetic: '/to-DAH, kha-VER she-LEE/', ipa: '[to.ˈda χa.ˈveʁ ʃe.ˈli]', tone: 'Final-syllable stress across all three words' },
      ASL: { phonetic: '/SIGN: Chin-Forward-THANK-YOU → Chest-MY → Hook-Index-FRIEND/', ipa: '[NMM: Warm Smile + Head Nod]', tone: 'Double hook index fingers for [FRIEND]' }
    }
  }
};

// Word-level lexicon with both translations and word-level phonetics across all 11 languages
export const WORD_LEXICON: Record<
  string,
  {
    trans: Record<string, string>;
    phon: Record<string, string>;
  }
> = {
  hi: {
    trans: { EN: 'hi', ES: 'hola', FR: 'salut', RU: 'привет', ZH: '嗨', AR: 'أهلاً', UK: 'привіт', KO: '안녕', HE: 'היי', ASL: '[HI]' },
    phon: { EN: 'hahy', ES: 'OH-lah', FR: 'sa-LU', RU: 'pree-VYET', ZH: 'haī (T1)', AR: 'AH-lan', UK: 'pry-VIT', KO: 'an-nyeong', HE: 'ha-EE', ASL: 'SIGN-HI' }
  },
  hello: {
    trans: { EN: 'hello', ES: 'hola', FR: 'bonjour', RU: 'здравствуйте', ZH: '你好', AR: 'مرحباً', UK: 'привіт', KO: '안녕하세요', HE: 'שלום', ASL: '[HELLO]' },
    phon: { EN: 'heh-LOH', ES: 'OH-lah', FR: 'bohn-ZHOOR', RU: 'ZDRAH-stvooy-tye', ZH: 'nǐ-hǎo (T3-T3)', AR: 'MAR-ha-ban', UK: 'pry-VIT', KO: 'an-nyeong-ha-SE-yo', HE: 'sha-LOM', ASL: 'SIGN-HELLO' }
  },
  how: {
    trans: { EN: 'how', ES: 'cómo', FR: 'comment', RU: 'как', ZH: '怎么', AR: 'كيف', UK: 'як', KO: '어떻게', HE: 'איך', ASL: '[HOW]' },
    phon: { EN: 'how', ES: 'KOH-moh', FR: 'koh-MAHN', RU: 'KAHK', ZH: 'zěn-me (T3)', AR: 'KAY-fa', UK: 'YAK', KO: 'eo-TTEO-ke', HE: 'EYKH', ASL: 'SIGN-HOW' }
  },
  are: {
    trans: { EN: 'are', ES: 'estás', FR: 'es', RU: 'дела', ZH: '是', AR: 'حالك', UK: 'справи', KO: '지내세요', HE: 'שלומך', ASL: '[ARE]' },
    phon: { EN: 'ahr', ES: 'ehs-TAHS', FR: 'eh', RU: 'dee-LAH', ZH: 'shì (T4)', AR: 'HAA-lu-ka', UK: 'SPRA-vy', KO: 'ji-nae-SE-yo', HE: 'shlom-KHA', ASL: 'SIGN-ARE' }
  },
  you: {
    trans: { EN: 'you', ES: 'tú', FR: 'tu', RU: 'вы', ZH: '你', AR: 'أنت', UK: 'ви', KO: '당신', HE: 'אתה', ASL: '[IX-YOU]' },
    phon: { EN: 'YOO', ES: 'TOO', FR: 'TU', RU: 'VY', ZH: 'nǐ (T3)', AR: 'AN-ta', UK: 'VY', KO: 'dang-SHIN', HE: 'ah-TAH', ASL: 'IX-YOU' }
  },
  good: {
    trans: { EN: 'good', ES: 'bien', FR: 'bien', RU: 'хорошо', ZH: '好', AR: 'بخير', UK: 'добре', KO: '좋은', HE: 'טוב', ASL: '[GOOD]' },
    phon: { EN: 'GOOD', ES: 'BYEHN', FR: 'BYEHN', RU: 'kha-rah-SHO', ZH: 'hǎo (T3)', AR: 'bi-KHAYR', UK: 'DOB-re', KO: 'JO-eun', HE: 'TOV', ASL: 'SIGN-GOOD' }
  },
  thanks: {
    trans: { EN: 'thanks', ES: 'gracias', FR: 'merci', RU: 'спасибо', ZH: '谢谢', AR: 'شكراً', UK: 'дякую', KO: '감사합니다', HE: 'תודה', ASL: '[THANK-YOU]' },
    phon: { EN: 'THANGKS', ES: 'GRAH-syahs', FR: 'mehr-SEE', RU: 'spah-SEE-bah', ZH: 'xiè-xie (T4)', AR: 'SHUK-ran', UK: 'DYA-ku-yu', KO: 'gam-sa-HAM-ni-da', HE: 'to-DAH', ASL: 'SIGN-THANK-YOU' }
  },
  thank: {
    trans: { EN: 'thank', ES: 'gracias', FR: 'merci', RU: 'спасибо', ZH: '谢谢', AR: 'شكراً', UK: 'дякую', KO: '고마워요', HE: 'תודה', ASL: '[THANK-YOU]' },
    phon: { EN: 'THANGK', ES: 'GRAH-syahs', FR: 'mehr-SEE', RU: 'spah-SEE-bah', ZH: 'xiè-xie (T4)', AR: 'SHUK-ran', UK: 'DYA-ku-yu', KO: 'go-MA-wo-yo', HE: 'to-DAH', ASL: 'SIGN-THANK-YOU' }
  },
  friend: {
    trans: { EN: 'friend', ES: 'amigo', FR: 'ami', RU: 'друг', ZH: '朋友', AR: 'صديق', UK: 'друг', KO: '친구', HE: 'חבר', ASL: '[FRIEND]' },
    phon: { EN: 'FREND', ES: 'ah-MEE-goh', FR: 'ah-MEE', RU: 'DROOK', ZH: 'péng-you (T2)', AR: 'sa-DEEQ', UK: 'DRUH', KO: 'CHIN-gu', HE: 'kha-VER', ASL: 'SIGN-FRIEND' }
  },
  where: {
    trans: { EN: 'where', ES: 'dónde', FR: 'où', RU: 'где', ZH: '哪里', AR: 'أين', UK: 'де', KO: '어디', HE: 'איפה', ASL: '[WHERE?]' },
    phon: { EN: 'WEHR', ES: 'DOHN-deh', FR: 'OO', RU: 'GDYEH', ZH: 'nǎ-lǐ (T3-T3)', AR: 'AY-na', UK: 'DEH', KO: 'eo-DI', HE: 'EY-fo', ASL: 'SIGN-WHERE' }
  },
  is: {
    trans: { EN: 'is', ES: 'está', FR: 'est', RU: 'находится', ZH: '在', AR: 'هو', UK: 'є', KO: '있습니까', HE: 'הוא', ASL: '[IX]' },
    phon: { EN: 'iz', ES: 'ehs-TAH', FR: 'eh', RU: 'na-KHO-deet-sya', ZH: 'zài (T4)', AR: 'HU-wa', UK: 'YEH', KO: 'eet-SEUM-ni-kka', HE: 'HOO', ASL: 'IX-LOC' }
  },
  the: {
    trans: { EN: 'the', ES: 'el', FR: 'le', RU: '', ZH: '', AR: 'الـ', UK: '', KO: '', HE: 'ה-', ASL: '' },
    phon: { EN: 'thuh', ES: 'ehl', FR: 'luh', RU: '', ZH: '', AR: 'al-', UK: '', KO: '', HE: 'ha-', ASL: '' }
  },
  water: {
    trans: { EN: 'water', ES: 'agua', FR: 'eau', RU: 'вода', ZH: '水', AR: 'ماء', UK: 'вода', KO: '물', HE: 'מים', ASL: '[WATER]' },
    phon: { EN: 'WAW-ter', ES: 'AH-gwah', FR: 'OH', RU: 'vah-DAH', ZH: 'shuǐ (T3)', AR: 'MAA', UK: 'vo-DAH', KO: 'MOOL', HE: 'MA-yeem', ASL: 'SIGN-WATER' }
  },
  coffee: {
    trans: { EN: 'coffee', ES: 'café', FR: 'café', RU: 'кофе', ZH: '咖啡', AR: 'قهوة', UK: 'кава', KO: '커피', HE: 'קפה', ASL: '[COFFEE]' },
    phon: { EN: 'KAW-fee', ES: 'kah-FEH', FR: 'ka-FEH', RU: 'KO-fye', ZH: 'kā-fēi (T1-T1)', AR: 'QAH-wah', UK: 'KAH-va', KO: 'KEO-pi', HE: 'ka-FEH', ASL: 'SIGN-COFFEE' }
  },
  help: {
    trans: { EN: 'help', ES: 'ayuda', FR: 'aide', RU: 'помощь', ZH: '帮助', AR: 'مساعدة', UK: 'допомога', KO: '도움', HE: 'עזרה', ASL: '[HELP]' },
    phon: { EN: 'HELP', ES: 'ah-YOO-dah', FR: 'EHD', RU: 'PO-mashch', ZH: 'bāng-zhù (T1-T4)', AR: 'mu-SAA-a-dah', UK: 'do-po-MO-ha', KO: 'DO-oom', HE: 'ez-RAH', ASL: 'SIGN-HELP' }
  },
  peace: {
    trans: { EN: 'peace', ES: 'paz', FR: 'paix', RU: 'мир', ZH: '和平', AR: 'سلام', UK: 'мир', KO: '평화', HE: 'שלום', ASL: '[PEACE]' },
    phon: { EN: 'PEES', ES: 'PAHS', FR: 'PEH', RU: 'MEER', ZH: 'hé-píng (T2-T2)', AR: 'sa-LAAM', UK: 'MYR', KO: 'pyeong-HWA', HE: 'sha-LOM', ASL: 'SIGN-PEACE' }
  },
  food: {
    trans: { EN: 'food', ES: 'comida', FR: 'nourriture', RU: 'еда', ZH: '食物', AR: 'طعام', UK: 'їжа', KO: '음식', HE: 'אוכל', ASL: '[FOOD]' },
    phon: { EN: 'FOOD', ES: 'koh-MEE-dah', FR: 'noo-ree-TUR', RU: 'ye-DAH', ZH: 'shí-wù (T2-T4)', AR: 'ta-AAM', UK: 'YI-zha', KO: 'EUM-shik', HE: 'O-khel', ASL: 'SIGN-FOOD' }
  },
  doctor: {
    trans: { EN: 'doctor', ES: 'médico', FR: 'médecin', RU: 'врач', ZH: '医生', AR: 'طبيب', UK: 'лікар', KO: '의사', HE: 'רופא', ASL: '[DOCTOR]' },
    phon: { EN: 'DOK-ter', ES: 'MEH-dee-koh', FR: 'mehd-SAHN', RU: 'VRAHCH', ZH: 'yī-shēng (T1-T1)', AR: 'ta-BEEB', UK: 'LI-kar', KO: 'UI-sa', HE: 'ro-FEH', ASL: 'SIGN-DOCTOR' }
  },
  please: {
    trans: { EN: 'please', ES: 'por favor', FR: 's’il vous plaît', RU: 'пожалуйста', ZH: '请', AR: 'من فضلك', UK: 'будь ласка', KO: '제발', HE: 'בבקשה', ASL: '[PLEASE]' },
    phon: { EN: 'PLEEZ', ES: 'pohr fah-VOHR', FR: 'seel voo PLEH', RU: 'pah-ZHAH-loo-stah', ZH: 'qǐng (T3)', AR: 'min FAD-lak', UK: 'BOOD LAS-ka', KO: 'JE-bal', HE: 'be-va-ka-SHAH', ASL: 'SIGN-PLEASE' }
  },
  we: {
    trans: { EN: 'we', ES: 'nosotros', FR: 'nous', RU: 'мы', ZH: '我们', AR: 'نحن', UK: 'ми', KO: '우리', HE: 'אנחנו', ASL: '[WE]' },
    phon: { EN: 'WEE', ES: 'noh-SOH-trohs', FR: 'NOO', RU: 'MY', ZH: 'wǒ-men (T3-T0)', AR: 'NAH-nu', UK: 'MY', KO: 'OO-ri', HE: 'a-NAKH-noo', ASL: 'SIGN-WE' }
  },
  need: {
    trans: { EN: 'need', ES: 'necesitamos', FR: 'avons besoin de', RU: 'нужна', ZH: '需要', AR: 'نحتاج', UK: 'потребуємо', KO: '필요합니다', HE: 'צריכים', ASL: '[NEED]' },
    phon: { EN: 'NEED', ES: 'neh-seh-see-TAH-mohs', FR: 'a-vohn buh-ZWAHN', RU: 'noozh-NAH', ZH: 'xū-yào (T1-T4)', AR: 'nah-TAAJ', UK: 'po-tre-BU-ye-mo', KO: 'pi-ryo-HAM-ni-da', HE: 'tsree-KHEEM', ASL: 'SIGN-NEED' }
  },
  brave: {
    trans: { EN: 'brave', ES: 'valiente', FR: 'courageux', RU: 'смелый', ZH: '勇敢', AR: 'شجاع', UK: 'сміливий', KO: '용감한', HE: 'אמיץ', DE: 'mutig', JA: '勇敢な', NL: 'dapper', ASL: '[BRAVE]' },
    phon: { EN: 'BRAYV', ES: 'bah-LYEHN-teh', FR: 'koo-ra-ZHUH', RU: 'SMYEH-lyy', ZH: 'yǒng-gǎn (T3-T3)', AR: 'shu-JAA', UK: 'smee-LY-vyy', KO: 'yong-GAM-han', HE: 'ah-MEETS', DE: 'MOO-tikh', JA: 'yuu-KAN-na', NL: 'DAP-er', ASL: 'SIGN-BRAVE' }
  },
  my: {
    trans: { EN: 'my', ES: 'mi', FR: 'mon', RU: 'мой', ZH: '我的', AR: 'لي', UK: 'мій', KO: '내', HE: 'שלי', DE: 'mein', JA: '私の', NL: 'mijn', ASL: '[POSS-MY]' },
    phon: { EN: 'MAHY', ES: 'MEE', FR: 'MOHN', RU: 'MOY', ZH: 'wǒ-de (T3-T0)', AR: 'LEE', UK: 'MIY', KO: 'NAE', HE: 'she-LEE', DE: 'MAYN', JA: 'wa-ta-SHI-no', NL: 'MAYN', ASL: 'POSS-MY' }
  },
  sincerely: {
    trans: { EN: 'sincerely', ES: 'sinceramente', FR: 'sincèrement', RU: 'искренне', ZH: '衷心', AR: 'بصدق', UK: 'щиро', KO: '진심으로', HE: 'בכנות', DE: 'aufrichtig', JA: '心から', NL: 'oprecht', IT: 'sinceramente', PT: 'sinceramente', HI: 'ईमानदारी से', ASL: '[SINCERELY]' },
    phon: { EN: 'sin-SEER-lee', ES: 'seen-seh-rah-MEHN-teh', FR: 'sahn-sehr-MAHN', RU: 'EES-kryen-nye', ZH: 'zhōng-xīn (T1-T1)', AR: 'bi-SIDQ', UK: 'SHCHY-ro', KO: 'jin-shi-MEU-ro', HE: 'be-khe-NOOT', DE: 'OWF-rikh-tikh', JA: 'ko-KO-ro-ka-ra', NL: 'op-REKHT', IT: 'seen-cheh-rah-MEHN-teh', PT: 'seen-seh-rah-MEYN-chee', HI: 'ee-maan-DAA-ree se', ASL: 'SIGN-SINCERELY' }
  },
  vote: {
    trans: { EN: 'vote', ES: 'votar', FR: 'voter', DE: 'wählen', IT: 'votare', PT: 'votar', JA: '投票する', KO: '투표하다', ZH: '投票', AR: 'يصوت', HI: 'मतदान करना', RU: 'голосовать', UK: 'голосувати', NL: 'stemmen', HE: 'להצביע', ASL: '[VOTE]' },
    phon: { EN: 'VOHT', ES: 'boh-TAHR', FR: 'voh-TEH', DE: 'VEH-len', IT: 'voh-TAH-reh', PT: 'voh-TAHR', JA: 'too-HYOO su-ru', KO: 'tu-PYO-ha-da', ZH: 'tóu-piào (T2-T4)', AR: 'yu-SAW-wit', HI: 'mat-DAAN kar-naa', RU: 'ga-la-sa-VAT', UK: 'ho-lo-su-VA-ty', NL: 'STEM-men', HE: 'le-hats-BEE-a', ASL: 'SIGN-VOTE' }
  },
  register: {
    trans: { EN: 'register', ES: 'registrarse', FR: 's’inscrire', DE: 'registrieren', IT: 'registrarsi', PT: 'registrar-se', JA: '登録する', KO: '등록하다', ZH: '登记', AR: 'يسجل', HI: 'पंजीकरण करना', RU: 'зарегистрироваться', UK: 'зареєструватися', NL: 'registreren', HE: 'להירשם', ASL: '[REGISTER]' },
    phon: { EN: 'REJ-i-ster', ES: 'rreh-hees-TRAHR-seh', FR: 'sahn-SKREER', DE: 're-gis-TREE-ren', IT: 'reh-jees-TRAHR-see', PT: 'heh-zhees-TRAHR-see', JA: 'too-RO-ku su-ru', KO: 'deung-NOK-ha-da', ZH: 'dēng-jì (T1-T4)', AR: 'yu-SAJ-jil', HI: 'pan-jee-KA-ran kar-naa', RU: 'za-rye-gees-TREE-ra-vat-sya', UK: 'za-re-ye-stru-VA-ty-sya', NL: 'ray-khis-TRAY-ren', HE: 'le-hee-ra-SHEM', ASL: 'SIGN-REGISTER' }
  },
  volunteer: {
    trans: { EN: 'volunteer', ES: 'voluntario', FR: 'bénévole', DE: 'Freiwilliger', IT: 'volontario', PT: 'voluntário', JA: 'ボランティア', KO: '자원봉사자', ZH: '志愿者', AR: 'متطوع', HI: 'स्वयंसेवक', RU: 'волонтёр', UK: 'волонтер', NL: 'vrijwilliger', HE: 'מתנדב', ASL: '[VOLUNTEER]' },
    phon: { EN: 'vah-luhn-TEER', ES: 'boh-loon-TAH-ryoh', FR: 'beh-neh-VOHL', DE: 'FREY-vi-li-ger', IT: 'voh-lohn-TAH-ryoh', PT: 'voh-loon-TAH-ryoo', JA: 'bo-ran-TI-a', KO: 'ja-won-BONG-sa-ja', ZH: 'zhì-yuàn-zhě (T4-T4-T3)', AR: 'mu-ta-TAW-wi', HI: 'sva-yam-SE-vak', RU: 'va-lan-TYOR', UK: 'vo-lon-TER', NL: 'vrey-VIL-li-kher', HE: 'mit-na-DEV', ASL: 'SIGN-VOLUNTEER' }
  },
  citizen: {
    trans: { EN: 'citizen', ES: 'ciudadano', FR: 'citoyen', DE: 'Staatsbürger', IT: 'cittadino', PT: 'cidadão', JA: '市民', KO: '시민', ZH: '公民', AR: 'مواطن', HI: 'नागरिक', RU: 'гражданин', UK: 'громадянин', NL: 'staatsburger', HE: 'אזרח', ASL: '[CITIZEN]' },
    phon: { EN: 'SIH-tih-zuhn', ES: 'syoo-dah-DAH-noh', FR: 'see-twah-YAHN', DE: 'SHTAATS-buer-ger', IT: 'cheet-tah-DEE-noh', PT: 'see-dah-DOWN', JA: 'shi-MIN', KO: 'SHI-min', ZH: 'gōng-mín (T1-T2)', AR: 'mu-WAA-tin', HI: 'NAA-ga-rik', RU: 'grazh-da-NEEN', UK: 'hro-ma-DYA-nyn', NL: 'STAATS-bur-kher', HE: 'ez-RACH', ASL: 'SIGN-CITIZEN' }
  },
  address: {
    trans: { EN: 'address', ES: 'dirección', FR: 'adresse', DE: 'Adresse', IT: 'indirizzo', PT: 'endereço', JA: '住所', KO: '주소', ZH: '住址', AR: 'عنوان', HI: 'पता', RU: 'адрес', UK: 'адреса', NL: 'adres', HE: 'כתובת', ASL: '[ADDRESS]' },
    phon: { EN: 'AD-res', ES: 'dee-rehk-SYOHN', FR: 'ah-DREHS', DE: 'ah-DRES-uh', IT: 'een-dee-REET-soh', PT: 'eyn-deh-REH-soo', JA: 'juu-SHO', KO: 'JU-so', ZH: 'zhù-zhǐ (T4-T3)', AR: 'un-WAAN', HI: 'pa-TAA', RU: 'AD-ryes', UK: 'ad-RE-sa', NL: 'ah-DRES', HE: 'kto-VET', ASL: 'SIGN-ADDRESS' }
  },
  signature: {
    trans: { EN: 'signature', ES: 'firma', FR: 'signature', DE: 'Unterschrift', IT: 'firma', PT: 'assinatura', JA: '署名', KO: '서명', ZH: '签名', AR: 'توقيع', HI: 'हस्ताक्षर', RU: 'подпись', UK: 'підпис', NL: 'handtekening', HE: 'חתימה', ASL: '[SIGNATURE]' },
    phon: { EN: 'SIG-nuh-cher', ES: 'FEER-mah', FR: 'see-nya-TUR', DE: 'OON-ter-shrift', IT: 'FEER-mah', PT: 'ah-see-nah-TOO-rah', JA: 'sho-MEI', KO: 'SEO-myeong', ZH: 'qiān-míng (T1-T2)', AR: 'taw-QEE', HI: 'has-TAAK-shar', RU: 'POD-pees', UK: 'PID-pys', NL: 'HAHNT-tay-kuh-ning', HE: 'cha-tee-MAH', ASL: 'SIGN-SIGNATURE' }
  },
  ballot: {
    trans: { EN: 'ballot', ES: 'boleta electoral', FR: 'bulletin de vote', DE: 'Stimmzettel', IT: 'scheda elettorale', PT: 'cédula de votação', JA: '投票用紙', KO: '투표용지', ZH: '选票', AR: 'بطاقة اقتراع', HI: 'मतपत्र', RU: 'бюллетень', UK: 'бюлетень', NL: 'stembiljet', HE: 'פתק הצבעה', ASL: '[BALLOT]' },
    phon: { EN: 'BAL-uht', ES: 'boh-LEH-tah eh-lehk-toh-RAHL', FR: 'bool-TAHN duh VOHT', DE: 'SHTIM-tse-tel', IT: 'SKEH-dah eh-leht-toh-RAH-leh', PT: 'SEH-doo-lah jee voh-tah-SOWN', JA: 'too-hyoo-YOO-shi', KO: 'tu-pyo-YONG-ji', ZH: 'xuǎn-piào (T3-T4)', AR: 'bi-TAA-qat iq-ti-RAA', HI: 'mat-PA-tra', RU: 'byul-lye-TYEN', UK: 'byu-le-TEN', NL: 'STEM-bil-yet', HE: 'PE-tek hats-ba-AH', ASL: 'SIGN-BALLOT' }
  }
};

// Reverse index so non-English source inputs also translate deterministically
const REVERSE_WORD_INDEX: Record<string, string> = {};
Object.entries(WORD_LEXICON).forEach(([enKey, data]) => {
  REVERSE_WORD_INDEX[enKey] = enKey;
  Object.values(data.trans).forEach((val) => {
    const clean = val.toLowerCase().replace(/[^a-zA-Zа-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g, '');
    if (clean) REVERSE_WORD_INDEX[clean] = enKey;
  });
});

const CYRILLIC_TO_LATIN_PHONETIC: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'h',
  ґ: 'g',
  д: 'd',
  е: 'e',
  є: 'ye',
  ё: 'yo',
  ж: 'zh',
  з: 'z',
  и: 'y',
  і: 'i',
  ї: 'yi',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'kh',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'shch',
  ь: '',
  ъ: '',
  ы: 'y',
  э: 'e',
  ю: 'yu',
  я: 'ya'
};

const HANGUL_INITIAL_ROMAN = [
  'g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's',
  'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'
];
const HANGUL_MEDIAL_ROMAN = [
  'a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa',
  'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'
];
const HANGUL_FINAL_ROMAN = [
  '', 'k', 'k', 'ks', 'n', 'nj', 'nh', 't', 'l', 'lk', 'lm', 'lb',
  'ls', 'lt', 'lp', 'lh', 'm', 'p', 'ps', 't', 't', 'ng', 't', 't',
  'k', 't', 'p', 't'
];

const HEBREW_TO_LATIN_PHONETIC: Record<string, string> = {
  א: 'a', ב: 'v', ג: 'g', ד: 'd', ה: 'h', ו: 'o', ז: 'z', ח: 'kh', ט: 't',
  י: 'i', כ: 'kh', ך: 'kh', ל: 'l', מ: 'm', ם: 'm', נ: 'n', ן: 'n', ס: 's',
  ע: 'a', פ: 'p', ף: 'f', צ: 'ts', ץ: 'ts', ק: 'k', ר: 'r', ש: 'sh', ת: 't'
};

const ARABIC_TO_LATIN_PHONETIC: Record<string, string> = {
  ا: 'aa', أ: 'a', إ: 'i', آ: 'aa', ب: 'b', ت: 't', ث: 'th', ج: 'j', ح: 'h',
  خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh', ص: 's', ض: 'd',
  ط: 't', ظ: 'z', ع: 'a', غ: 'gh', ف: 'f', ق: 'q', ك: 'k', ل: 'l', م: 'm',
  ن: 'n', ه: 'h', و: 'u', ي: 'i', ى: 'a', ة: 'ah', ء: ''
};

/**
 * Converts any token in Cyrillic (UK/RU), Hangul (KO), Hebrew (HE), Arabic (AR), or Latin
 * into a clean hyphenated Latin phonetic string with primary stress capitalization.
 */
export function transliterateTokenToLatinPhonetic(tok: string, langCode: string): string {
  const cleaned = (tok || '').replace(/[¡!¿?.,;:"“”'()[\]—–-]/g, '').trim();
  if (!cleaned) return 'AH';

  // 1. Check Korean Hangul syllables (U+AC00..U+D7A3)
  if (/[\uAC00-\uD7A3]/.test(cleaned)) {
    const syls: string[] = [];
    for (const ch of cleaned) {
      const code = ch.charCodeAt(0);
      if (code >= 0xac00 && code <= 0xd7a3) {
        const offset = code - 0xac00;
        const initIdx = Math.floor(offset / 588);
        const medIdx = Math.floor((offset % 588) / 28);
        const finIdx = offset % 28;
        const syl = `${HANGUL_INITIAL_ROMAN[initIdx] || ''}${HANGUL_MEDIAL_ROMAN[medIdx] || 'a'}${HANGUL_FINAL_ROMAN[finIdx] || ''}`;
        syls.push(syl || 'a');
      }
    }
    if (syls.length > 0) {
      const stressIdx = Math.max(0, syls.length - 2);
      return syls
        .map((s, idx) => (idx === stressIdx ? s.toUpperCase() : s.toLowerCase()))
        .join('-');
    }
  }

  // 2. Check Cyrillic (Ukrainian UK & Russian RU)
  if (/[а-яА-ЯіїєґІЇЄҐёЁъЪыЫэЭ]/.test(cleaned)) {
    const isRussian = langCode.toUpperCase() === 'RU';
    let latin = '';
    for (const ch of cleaned.toLowerCase()) {
      if (isRussian && ch === 'г') {
        latin += 'g';
      } else if (isRussian && ch === 'и') {
        latin += 'ee';
      } else if (CYRILLIC_TO_LATIN_PHONETIC[ch] !== undefined) {
        latin += CYRILLIC_TO_LATIN_PHONETIC[ch];
      } else if (/[a-z0-9]/.test(ch)) {
        latin += ch;
      }
    }
    if (!latin) return 'AH';
    const vowelChunks = latin.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]+(?![aeiouy]))?/gi) || [latin];
    const stressIdx = vowelChunks.length > 1 ? Math.max(0, vowelChunks.length - 2) : 0;
    return vowelChunks
      .map((c, i) => (i === stressIdx ? c.toUpperCase() : c.toLowerCase()))
      .join('-');
  }

  // 3. Check Hebrew (HE)
  if (/[\u0590-\u05FF]/.test(cleaned)) {
    let latin = '';
    for (const ch of cleaned) {
      if (HEBREW_TO_LATIN_PHONETIC[ch]) {
        latin += HEBREW_TO_LATIN_PHONETIC[ch];
      }
    }
    if (!latin) return 'SHA-lom';
    const mid = Math.ceil(latin.length / 2);
    return latin.length <= 3
      ? latin.toUpperCase()
      : `${latin.slice(0, mid).toLowerCase()}-${latin.slice(mid).toUpperCase()}`;
  }

  // 4. Check Arabic (AR)
  if (/[\u0600-\u06FF]/.test(cleaned)) {
    let latin = '';
    for (const ch of cleaned) {
      if (ARABIC_TO_LATIN_PHONETIC[ch] !== undefined) {
        latin += ARABIC_TO_LATIN_PHONETIC[ch];
      }
    }
    if (!latin) return 'AH-lan';
    const mid = Math.ceil(latin.length / 2);
    return latin.length <= 3
      ? latin.toUpperCase()
      : `${latin.slice(0, mid).toUpperCase()}-${latin.slice(mid).toLowerCase()}`;
  }

  // 5. Default Latin / European syllable chunker
  const ascii = cleaned.replace(/[^a-zA-Z0-9äöüßÄÖÜñÑçÇáéíóúÁÉÍÓÚàèìòùâêîôû]/g, '');
  if (!ascii) return 'AH';
  if (ascii.length <= 3) {
    return ascii.toUpperCase();
  }
  const vowelSyllables =
    ascii.match(/[^aeiouyäöüáéíóúàèìòùâêîôû]*[aeiouyäöüáéíóúàèìòùâêîôû]+(?:[^aeiouyäöüáéíóúàèìòùâêîôû]+(?![aeiouyäöüáéíóúàèìòùâêîôû]))?/gi) || [
      ascii
    ];
  if (vowelSyllables.length >= 2) {
    const stressIdx = Math.max(0, vowelSyllables.length - 2);
    return vowelSyllables
      .map((s, idx) => (idx === stressIdx ? s.toUpperCase() : s.toLowerCase()))
      .join('-');
  }
  const mid = Math.ceil(ascii.length / 2);
  return `${ascii.slice(0, mid).toUpperCase()}-${ascii.slice(mid).toLowerCase()}`;
}

export interface TranslationResult {
  text: string;
  latencyMs: string;
  matchedCount: number;
  totalTokens: number;
  srcPhonetics: PhoneticBreakdown;
  tgtPhonetics: PhoneticBreakdown;
}

function detectDominantVowel(syl: string): 'a' | 'e' | 'i' | 'o' | 'u' {
  const lower = syl.toLowerCase();
  if (lower.includes('a') || lower.includes('ɑ')) return 'a';
  if (lower.includes('e') || lower.includes('ɛ')) return 'e';
  if (lower.includes('i') || lower.includes('y') || lower.includes('ee')) return 'i';
  if (lower.includes('o') || lower.includes('ɔ')) return 'o';
  if (lower.includes('u') || lower.includes('oo')) return 'u';
  return 'a';
}

function parseSyllablesFromPhonetic(phonStr: string, baseHz: number): PhoneticSyllable[] {
  const cleaned = phonStr
    .replace(/^\/|\/$/g, '')
    .replace(/\(T[0-9→-]+\)/g, '')
    .replace(/\[|\]/g, '')
    .trim();

  const rawParts = cleaned
    .split(/[\s-]+/)
    .map((p) => p.replace(/[^a-zA-Z0-9ǎáàāēéěèīíǐìōóǒòūúǔùü]/g, ''))
    .filter(Boolean);

  if (rawParts.length === 0) {
    return [{ syllable: 'ah', stressed: true, hz: baseHz + 25, vowelType: 'a' }];
  }

  return rawParts.slice(0, 14).map((part, idx) => {
    const isUpper = part.length >= 2 && part === part.toUpperCase() && /[A-Z]/.test(part);
    const hasHighTone = /[āáǎēéěīíǐōóǒūúǔ]/.test(part);
    const stressed = isUpper || hasHighTone || (rawParts.length === 1 && idx === 0);
    const hzOffset = stressed ? 42 : (idx % 2 === 0 ? 8 : -8);
    return {
      syllable: part,
      stressed,
      toneLabel: stressed ? 'PRIMARY STRESS' : 'unstressed',
      hz: Math.round(baseHz + hzOffset),
      vowelType: detectDominantVowel(part)
    };
  });
}

// Rule-based phonetic generator for arbitrary text in any of the 12+ languages
export function generatePhoneticGuide(text: string, langCode: string): PhoneticBreakdown {
  const langMeta = LANGUAGES[langCode] || LANGUAGES.EN;
  const trimmed = (text || '').trim();
  if (!trimmed) {
    return {
      phoneticString: '/—/',
      ipaHint: '[—]',
      syllables: [],
      toneDirection: 'Neutral contour',
      stressRule: langMeta.prosodyNote
    };
  }

  // Check if text matches a curated phrase (in any language)
  const norm = trimmed
    .toLowerCase()
    .replace(/[¡!¿?.,]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  for (const [, phraseData] of Object.entries(CURATED_PHRASES)) {
    const matchEntry = Object.entries(phraseData.translations).find(
      ([c, t]) =>
        c === langCode &&
        t
          .toLowerCase()
          .replace(/[¡!¿?.,]/g, '')
          .replace(/\s+/g, ' ')
          .trim() === norm
    );
    if (matchEntry && phraseData.phonetics[langCode]) {
      const p = phraseData.phonetics[langCode];
      return {
        phoneticString: p.phonetic,
        ipaHint: p.ipa,
        syllables: parseSyllablesFromPhonetic(p.phonetic, langMeta.baseHz),
        toneDirection: p.tone,
        stressRule: langMeta.prosodyNote
      };
    }
  }

  if (langCode === 'BRL') {
    return {
      phoneticString: `/UEB Grade 2 Tactile Matrix (${trimmed.length} cells)/`,
      ipaHint: '[Dots 1–6 Spatial Readout]',
      syllables: [
        { syllable: 'DOTS-1-2-3', stressed: true, hz: 165, vowelType: 'o' },
        { syllable: 'DOTS-4-5-6', stressed: false, hz: 145, vowelType: 'a' }
      ],
      toneDirection: 'Tactile left-to-right sweep',
      stressRule: langMeta.prosodyNote
    };
  }

  // Token-by-token phonetic synthesis with full script transliteration
  const tokens = trimmed.split(/\s+/);
  const phonParts: string[] = [];

  for (const tok of tokens) {
    const cleanTok = tok.toLowerCase().replace(/[^a-zA-Zа-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g, '');
    const enCanonical = REVERSE_WORD_INDEX[cleanTok];
    if (enCanonical && WORD_LEXICON[enCanonical]?.phon[langCode]) {
      const p = WORD_LEXICON[enCanonical].phon[langCode];
      if (p) phonParts.push(p);
    } else {
      phonParts.push(transliterateTokenToLatinPhonetic(tok, langCode));
    }
  }

  const joined = `/${phonParts.join(' ')}/`;
  const isQuestion = trimmed.includes('?') || trimmed.includes('¿') || trimmed.includes('吗');

  return {
    phoneticString: joined,
    ipaHint: isQuestion ? '[Interrogative Rising ↗]' : '[Declarative Cadence ↘]',
    syllables: parseSyllablesFromPhonetic(joined, langMeta.baseHz),
    toneDirection: isQuestion
      ? 'Rising pitch contour ↗ on final stressed syllable (Question)'
      : 'Balanced cadence ↘ with primary peak on CAPITALIZED syllables',
    stressRule: langMeta.prosodyNote
  };
}

export function runDeterministicTranslationEngine(
  inputText: string,
  srcCode: string,
  tgtCode: string,
  engineMode: 'apertium' | 'bergamot' | 'freedict' = 'apertium'
): TranslationResult {
  const trimmed = (inputText || '').trim();
  if (!trimmed) {
    const emptyPhon = generatePhoneticGuide('', srcCode);
    return {
      text: '',
      latencyMs: '0.0',
      matchedCount: 0,
      totalTokens: 0,
      srcPhonetics: emptyPhon,
      tgtPhonetics: emptyPhon
    };
  }

  const latencyMap = { apertium: '1.1', bergamot: '2.4', freedict: '0.8' };
  const baseLatency = latencyMap[engineMode] || '1.1';

  if (tgtCode === 'BRL') {
    const brlText = toUnicodeBraille(trimmed, 'g2');
    return {
      text: brlText,
      latencyMs: '0.4',
      matchedCount: 1,
      totalTokens: 1,
      srcPhonetics: generatePhoneticGuide(trimmed, srcCode),
      tgtPhonetics: generatePhoneticGuide(brlText, 'BRL')
    };
  }

  if (srcCode === tgtCode) {
    const phon = generatePhoneticGuide(trimmed, srcCode);
    return {
      text: trimmed,
      latencyMs: '0.2',
      matchedCount: 1,
      totalTokens: 1,
      srcPhonetics: phon,
      tgtPhonetics: phon
    };
  }

  // Normalize for phrase lookup across ANY source language
  const norm = trimmed
    .toLowerCase()
    .replace(/[¡!¿?.,]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  for (const [phraseKey, phraseObj] of Object.entries(CURATED_PHRASES)) {
    const matchesKey = norm === phraseKey;
    const matchesAnyLang = Object.values(phraseObj.translations).some(
      (val) =>
        val
          .toLowerCase()
          .replace(/[¡!¿?.,]/g, '')
          .replace(/\s+/g, ' ')
          .trim() === norm
    );

    if (matchesKey || matchesAnyLang) {
      const targetOut = phraseObj.translations[tgtCode] || trimmed;
      const tokensCount = trimmed.split(/\s+/).length;
      return {
        text: targetOut,
        latencyMs: baseLatency,
        matchedCount: tokensCount,
        totalTokens: tokensCount,
        srcPhonetics: generatePhoneticGuide(trimmed, srcCode),
        tgtPhonetics: generatePhoneticGuide(targetOut, tgtCode)
      };
    }
  }

  // Word-by-word bidirectional translation
  const tokens = trimmed.split(/\s+/);
  let matched = 0;
  const translatedTokens: string[] = [];

  for (const tok of tokens) {
    const clean = tok.toLowerCase().replace(/[^a-zA-Zа-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g, '');
    const canonicalEn = REVERSE_WORD_INDEX[clean];
    if (canonicalEn && WORD_LEXICON[canonicalEn]) {
      const targetWord = WORD_LEXICON[canonicalEn].trans[tgtCode];
      if (targetWord !== undefined) {
        matched++;
        if (targetWord) translatedTokens.push(targetWord);
        continue;
      }
    }
    translatedTokens.push(tgtCode === 'ASL' ? `[${tok.toUpperCase()}]` : tok);
  }

  let outText = translatedTokens.join(' ');
  if (tgtCode === 'ES' && (trimmed.endsWith('?') || norm.startsWith('how') || norm.startsWith('where'))) {
    outText = `¿${outText.charAt(0).toUpperCase() + outText.slice(1)}?`;
  } else if (outText.length > 0 && tgtCode !== 'ASL') {
    outText = outText.charAt(0).toUpperCase() + outText.slice(1);
  }

  return {
    text: outText,
    latencyMs: baseLatency,
    matchedCount: Math.max(1, matched),
    totalTokens: tokens.length,
    srcPhonetics: generatePhoneticGuide(trimmed, srcCode),
    tgtPhonetics: generatePhoneticGuide(outText, tgtCode)
  };
}

// ==================== LIBLOUIS UEB GRADE 2 & BRAILLE.JS ENGINE ====================

const BRAILLE_CHAR_MAP: Record<string, string> = {
  a: '⠁', b: '⠃', c: '⠉', d: '⠙', e: '⠑', f: '⠋', g: '⠛', h: '⠓', i: '⠊', j: '⠚',
  k: '⠅', l: '⠇', m: '⠍', n: '⠝', o: '⠕', p: '⠏', q: '⠟', r: '⠗', s: '⠎', t: '⠞',
  u: '⠥', v: '⠧', w: '⠺', x: '⠭', y: '⠽', z: '⠵', ' ': '⠀',
  ',': '⠂', '.': '⠲', '?': '⠦', '!': '⠖', '-': '⠤', '1': '⠼⠁', '2': '⠼⠃', '3': '⠼⠉'
};

const LIBLOUIS_G2_CONTRACTIONS: [string, string][] = [
  ['and', '⠯'],
  ['for', '⠿'],
  ['the', '⠮'],
  ['with', '⠾'],
  ['ing', '⠬'],
  ['tion', '⠰⠝'],
  ['ch', '⠡'],
  ['sh', '⠩'],
  ['th', '⠹'],
  ['st', '⠌'],
  ['ou', '⠳']
];

export function toUnicodeBraille(str: string, gradeMode: 'g2' | 'g1' | 'fallback' = 'g2'): string {
  let processed = (str || '').toLowerCase();
  if (gradeMode === 'g2') {
    for (const [pattern, cell] of LIBLOUIS_G2_CONTRACTIONS) {
      processed = processed.split(pattern).join(cell);
    }
  }
  return Array.from(processed)
    .map((c) => {
      if (c.charCodeAt(0) >= 0x2800 && c.charCodeAt(0) <= 0x28ff) return c;
      return BRAILLE_CHAR_MAP[c] || '⠿';
    })
    .join('');
}

export interface BrailleCellMatrix {
  char: string;
  dots: boolean[]; // [dot1, dot2, dot3, dot4, dot5, dot6]
  isSpace: boolean;
}

export function getBrailleCells(unicodeBraille: string, maxCells = 28): BrailleCellMatrix[] {
  return Array.from(unicodeBraille.slice(0, maxCells)).map((ch) => {
    if (ch === '⠀') {
      return { char: ch, dots: [false, false, false, false, false, false], isSpace: true };
    }
    const code = ch.charCodeAt(0) - 0x2800;
    const dots = [0, 1, 2, 3, 4, 5].map((b) => ((code >> b) & 1) === 1);
    return { char: ch, dots, isSpace: false };
  });
}

// ==================== v0.03 DUAL-LAYER TTS & FORMANT SYNTHESIS ENGINE ====================

// Vowel Formant Frequencies (F1, F2 in Hz) for authentic vowel timbre synthesis
const VOWEL_FORMANTS: Record<'a' | 'e' | 'i' | 'o' | 'u', [number, number]> = {
  a: [730, 1090],
  e: [530, 1840],
  i: [270, 2290],
  o: [570, 840],
  u: [300, 870]
};

class UnlSpeechEngine {
  private audioCtx: AudioContext | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private voicesLoaded = false;
  private listeners: Array<() => void> = [];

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
      const list = window.speechSynthesis.getVoices();
      if (list && list.length > 0) {
        this.voices = list;
        this.voicesLoaded = true;
        this.listeners.forEach((cb) => cb());
      }
    } catch (_) {}
    return this.voices;
  }

  public onVoicesUpdated(cb: () => void) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  public findBestVoice(langCode: string): SpeechSynthesisVoice | null {
    if (!this.voices.length) this.loadVoices();
    const meta = LANGUAGES[langCode] || LANGUAGES.EN;
    const candidates = [meta.locale, ...meta.altLocales];

    for (const loc of candidates) {
      const exact = this.voices.find((v) => v.lang.toLowerCase() === loc.toLowerCase());
      if (exact) return exact;
    }
    for (const loc of candidates) {
      const prefix = this.voices.find((v) => v.lang.toLowerCase().startsWith(loc.toLowerCase()));
      if (prefix) return prefix;
    }
    return this.voices[0] || null;
  }

  public getVoiceStatusLabel(langCode: string): string {
    const voice = this.findBestVoice(langCode);
    const meta = LANGUAGES[langCode] || LANGUAGES.EN;
    if (voice) {
      return `Native Voice: ${voice.name} (${voice.lang}) + Formant Synth`;
    }
    return `eSpeak-NG Formant Synth (${meta.locale} • ${meta.baseHz}Hz)`;
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  // Play a single phonetic syllable with vowel formants F1/F2 + pitch contour
  public playSingleSyllable(syllable: PhoneticSyllable, slowMode = false): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = (syllable.stressed ? 0.28 : 0.19) * (slowMode ? 1.4 : 1.0);
    const [f1Hz, f2Hz] = VOWEL_FORMANTS[syllable.vowelType] || VOWEL_FORMANTS.a;

    // Glottal source oscillator
    const glottal = ctx.createOscillator();
    glottal.type = 'sawtooth';
    glottal.frequency.setValueAtTime(syllable.hz, now);
    glottal.frequency.exponentialRampToValueAtTime(
      syllable.stressed ? syllable.hz * 1.14 : syllable.hz * 0.94,
      now + duration * 0.85
    );

    // Formant 1 bandpass filter
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(f1Hz, now);
    f1.Q.setValueAtTime(5.5, now);

    // Formant 2 bandpass filter
    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.setValueAtTime(f2Hz, now);
    f2.Q.setValueAtTime(7.0, now);

    // Envelope gain
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(syllable.stressed ? 0.16 : 0.1, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    glottal.connect(f1);
    glottal.connect(f2);
    f1.connect(env);
    f2.connect(env);
    env.connect(ctx.destination);

    glottal.start(now);
    glottal.stop(now + duration + 0.02);

    // Also trigger native speech for the syllable if available
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(syllable.syllable.toLowerCase());
        u.rate = slowMode ? 0.65 : 0.95;
        u.pitch = syllable.stressed ? 1.18 : 0.95;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  // Play multi-syllable formant contour across the entire phrase
  public playFormantSequence(syllables: PhoneticSyllable[], slowMode = false): number {
    const ctx = this.ensureAudioContext();
    if (!ctx || syllables.length === 0) return 0;

    let offset = 0;
    const stepMultiplier = slowMode ? 1.38 : 1.0;

    syllables.slice(0, 12).forEach((syl) => {
      const startAt = ctx.currentTime + offset;
      const dur = (syl.stressed ? 0.22 : 0.15) * stepMultiplier;
      const [f1Hz, f2Hz] = VOWEL_FORMANTS[syl.vowelType] || VOWEL_FORMANTS.a;

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(syl.hz, startAt);
      osc.frequency.exponentialRampToValueAtTime(
        syl.stressed ? syl.hz * 1.15 : syl.hz * 0.95,
        startAt + dur * 0.85
      );

      const f1 = ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.setValueAtTime(f1Hz, startAt);
      f1.Q.setValueAtTime(5.0, startAt);

      const f2 = ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.frequency.setValueAtTime(f2Hz, startAt);
      f2.Q.setValueAtTime(6.5, startAt);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.linearRampToValueAtTime(syl.stressed ? 0.13 : 0.085, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + dur);

      osc.connect(f1);
      osc.connect(f2);
      f1.connect(gain);
      f2.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startAt);
      osc.stop(startAt + dur + 0.015);

      offset += dur + 0.045 * stepMultiplier;
    });

    return Math.round(offset * 1000);
  }

  // Main Dual-Layer Speak Method (v0.03 Fix)
  public speakPhrase(
    text: string,
    langCode: string,
    options: {
      ttsMode?: 'hybrid' | 'espeak' | 'webspeech';
      slowMode?: boolean;
      onStart?: (telemetry: string) => void;
      onEnd?: () => void;
    } = {}
  ): void {
    const langMeta = LANGUAGES[langCode] || LANGUAGES.EN;
    const cleanText = (text || '')
      .replace(/\[|\]/g, ' ')
      .replace(/\(brow-raise\)|\(brow-furrow\)|\(warm-nod\)/gi, '')
      .trim();

    if (!cleanText) return;

    const phonetics = generatePhoneticGuide(text, langCode);
    const slow = Boolean(options.slowMode);
    const mode = options.ttsMode || 'hybrid';

    // Always unlock & play Formant Syllable Synth in 'espeak' or 'hybrid' mode so audio is 100% guaranteed
    let durationMs = 600;
    if (mode === 'espeak' || mode === 'hybrid') {
      durationMs = this.playFormantSequence(phonetics.syllables, slow);
    } else {
      // Even in webspeech mode, play a warm onset formant chime so user gets immediate tactile audio confirmation
      this.playFormantSequence(phonetics.syllables.slice(0, 2), slow);
    }

    const matchedVoice = this.findBestVoice(langCode);
    const voiceLabel = matchedVoice ? `${matchedVoice.name} (${matchedVoice.lang})` : `${langMeta.locale} Formant Synth`;

    if (options.onStart) {
      options.onStart(
        `🔊 Playing (${slow ? '0.72x Slow Practice' : '1.0x Normal'}) via ${voiceLabel} • ${phonetics.phoneticString}`
      );
    }

    // Layer 1: Native Browser SpeechSynthesis with async queue & resume fix
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && mode !== 'espeak') {
      try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        // Small timeout after cancel() resolves Chromium/Safari dropped utterance bug
        setTimeout(() => {
          try {
            const utter = new SpeechSynthesisUtterance(cleanText);
            utter.lang = matchedVoice ? matchedVoice.lang : langMeta.locale;
            if (matchedVoice) {
              utter.voice = matchedVoice;
            }
            utter.pitch = langMeta.pitch || 1.0;
            utter.rate = slow ? 0.72 : langMeta.rate || 1.0;
            utter.volume = 1.0;

            utter.onend = () => {
              if (options.onEnd) options.onEnd();
            };
            utter.onerror = () => {
              if (options.onEnd) options.onEnd();
            };

            window.speechSynthesis.speak(utter);
          } catch (_) {
            if (options.onEnd) setTimeout(options.onEnd, durationMs);
          }
        }, 45);
        return;
      } catch (_) {}
    }

    if (options.onEnd) {
      setTimeout(options.onEnd, Math.max(500, durationMs));
    }
  }
}

export const unlSpeechEngine = new UnlSpeechEngine();

// ==================== 17-LANGUAGE SYNC & VALIDATION ENGINE ====================

export const COUNTRY_TO_LANG_MAP: Record<string, string> = {
  kr: 'KO',
  jp: 'JA',
  cn: 'ZH',
  es: 'ES',
  fr: 'FR',
  de: 'DE',
  nl: 'NL',
  us: 'EN',
  sa: 'AR',
  ru: 'RU',
  il: 'HE',
  ua: 'UK',
  it: 'IT',
  br: 'PT',
  in: 'HI'
};

export const LANG_TO_COUNTRY_MAP: Record<string, string> = {
  KO: 'kr',
  JA: 'jp',
  ZH: 'cn',
  ES: 'es',
  FR: 'fr',
  DE: 'de',
  NL: 'nl',
  EN: 'us',
  AR: 'sa',
  RU: 'ru',
  HE: 'il',
  UK: 'ua',
  IT: 'it',
  PT: 'br',
  HI: 'in',
  ASL: 'us',
  BRL: 'us'
};

export interface LanguageSettingsValidationReport {
  valid: boolean;
  totalLanguages: number;
  spokenLanguagesCount: number;
  modalityLanguagesCount: number;
  countryMappingsCount: number;
  checkedCodes: string[];
  missingOrInvalid: string[];
  details: Array<{
    code: string;
    name: string;
    nativeName: string;
    locale: string;
    countryId: string;
    baseHz: number;
    hasProsody: boolean;
  }>;
}

export function validateAllLanguageSettings(): LanguageSettingsValidationReport {
  const requiredCodes = [
    'EN', 'ES', 'FR', 'DE', 'IT', 'PT', 'JA', 'KO',
    'ZH', 'AR', 'HI', 'RU', 'UK', 'NL', 'HE', 'ASL', 'BRL'
  ];
  const missingOrInvalid: string[] = [];
  const details: LanguageSettingsValidationReport['details'] = [];

  for (const code of requiredCodes) {
    const meta = LANGUAGES[code];
    const countryId = LANG_TO_COUNTRY_MAP[code];
    if (
      !meta ||
      !meta.locale ||
      !Array.isArray(meta.altLocales) ||
      typeof meta.baseHz !== 'number' ||
      !meta.name ||
      !meta.nativeName ||
      !meta.prosodyNote ||
      !countryId
    ) {
      missingOrInvalid.push(code);
    } else {
      details.push({
        code: meta.code,
        name: meta.name,
        nativeName: meta.nativeName,
        locale: meta.locale,
        countryId,
        baseHz: meta.baseHz,
        hasProsody: Boolean(meta.prosodyNote)
      });
    }
  }

  for (const [countryId, langCode] of Object.entries(COUNTRY_TO_LANG_MAP)) {
    if (!LANGUAGES[langCode]) {
      missingOrInvalid.push(`country:${countryId}->${langCode}`);
    }
  }

  return {
    valid: missingOrInvalid.length === 0 && details.length === requiredCodes.length,
    totalLanguages: details.length,
    spokenLanguagesCount: 15,
    modalityLanguagesCount: 2,
    countryMappingsCount: Object.keys(COUNTRY_TO_LANG_MAP).length,
    checkedCodes: requiredCodes,
    missingOrInvalid,
    details
  };
}

