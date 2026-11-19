import {
  DUTCH_SPECIAL_LETTERS,
  EXTRA_MULTILINGUAL_POS_TEMPLATES,
  HEBREW_ALEFBET_ALPHABET,
  MISSING_HUB_TRANSLATIONS_BY_KEY,
  UKRAINIAN_CYRILLIC_ALPHABET
} from './extendedNativeAlphabetsAndLexicon';
import { EUROPEAN_CULTURAL_BASE_LETTERS } from './languageCulturalAlphabetProfiles';
import {
  COMPLETE_ARABIC_ABJAD_ALPHABET,
  COMPLETE_CHINESE_PINYIN_ALPHABET,
  COMPLETE_JAPANESE_KANA_ALPHABET,
  COMPLETE_RUSSIAN_CYRILLIC_ALPHABET
} from './eastAsianAndCompleteScriptsData';


export type DictionaryPartOfSpeech =
  | 'Noun'
  | 'Verb'
  | 'Adjective'
  | 'Pronoun'
  | 'Adverb'
  | 'Conjunction'
  | 'Preposition'
  | 'Expression'
  | 'Phrase'
  | 'Question';

export const ALL_DICTIONARY_POS_FILTERS: Array<'ALL' | DictionaryPartOfSpeech> = [
  'ALL',
  'Noun',
  'Verb',
  'Adjective',
  'Pronoun',
  'Adverb',
  'Conjunction',
  'Preposition',
  'Expression',
  'Phrase',
  'Question'
];

export type AlphabetLetterCategory =
  | 'consonant'
  | 'double_consonant'
  | 'vowel'
  | 'double_vowel'
  | 'tone_or_special';

export interface AlphabetLetterEntry {
  letter: string;
  uppercase: string;
  lowercase: string;
  letterName: string;
  phoneticName: string;
  ipa: string;
  pronunciationRule: string;
  exampleWordNative: string;
  exampleWordPhonetic: string;
  exampleWordEn: string;
  isSpecialCharacter?: boolean;
  letterCategory?: AlphabetLetterCategory;
  category?: string;
}

export interface SupplementalPosTemplate {
  key: string;
  pos: DictionaryPartOfSpeech;
  cefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category: string;
  en: string;
  grammarNote: string;
  exampleEn: string;
  byLang: Record<
    string,
    {
      native: string;
      phonetic: string;
      ipa: string;
      exampleNative: string;
      examplePhonetic: string;
    }
  >;
}

// ============================================================================
// 1. ENGLISH (SOURCE LANGUAGE A-Z ALPHABET)
// ============================================================================
export const ENGLISH_SOURCE_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'A', uppercase: 'A', lowercase: 'a', letterName: 'ay', phoneticName: 'AY', ipa: '/eɪ/ ~ /æ/', pronunciationRule: 'Long /eɪ/ in "name" or short /æ/ in "apple".', exampleWordNative: 'Address', exampleWordPhonetic: 'AD-res', exampleWordEn: 'Address', letterCategory: 'vowel' },
  { letter: 'B', uppercase: 'B', lowercase: 'b', letterName: 'bee', phoneticName: 'BEE', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop.', exampleWordNative: 'Book', exampleWordPhonetic: 'BOOK', exampleWordEn: 'Book', letterCategory: 'consonant' },
  { letter: 'C', uppercase: 'C', lowercase: 'c', letterName: 'cee', phoneticName: 'SEE', ipa: '/k/ ~ /s/', pronunciationRule: 'Hard /k/ before a, o, u; soft /s/ before e, i, y.', exampleWordNative: 'Coffee', exampleWordPhonetic: 'KAW-fee', exampleWordEn: 'Coffee', letterCategory: 'consonant' },
  { letter: 'D', uppercase: 'D', lowercase: 'd', letterName: 'dee', phoneticName: 'DEE', ipa: '/d/', pronunciationRule: 'Voiced alveolar stop.', exampleWordNative: 'Doctor', exampleWordPhonetic: 'DAHK-ter', exampleWordEn: 'Doctor', letterCategory: 'consonant' },
  { letter: 'E', uppercase: 'E', lowercase: 'e', letterName: 'ee', phoneticName: 'EE', ipa: '/iː/ ~ /ɛ/', pronunciationRule: 'High front /iː/ or mid-front /ɛ/.', exampleWordNative: 'Emergency', exampleWordPhonetic: 'ih-MUR-jen-see', exampleWordEn: 'Emergency', letterCategory: 'vowel' },
  { letter: 'F', uppercase: 'F', lowercase: 'f', letterName: 'ef', phoneticName: 'EF', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative.', exampleWordNative: 'Family', exampleWordPhonetic: 'FAM-lee', exampleWordEn: 'Family', letterCategory: 'consonant' },
  { letter: 'G', uppercase: 'G', lowercase: 'g', letterName: 'gee', phoneticName: 'JEE', ipa: '/ɡ/ ~ /dʒ/', pronunciationRule: 'Hard /ɡ/ in "good" or soft /dʒ/ in "gentle".', exampleWordNative: 'Good', exampleWordPhonetic: 'GOOD', exampleWordEn: 'Good', letterCategory: 'consonant' },
  { letter: 'H', uppercase: 'H', lowercase: 'h', letterName: 'aitch', phoneticName: 'AYCH', ipa: '/h/', pronunciationRule: 'Voiceless glottal aspirate.', exampleWordNative: 'Hello', exampleWordPhonetic: 'heh-LOH', exampleWordEn: 'Hello', letterCategory: 'consonant' },
  { letter: 'I', uppercase: 'I', lowercase: 'i', letterName: 'eye', phoneticName: 'EYE', ipa: '/aɪ/ ~ /ɪ/', pronunciationRule: 'Diphthong /aɪ/ in "time" or short /ɪ/ in "in".', exampleWordNative: 'Information', exampleWordPhonetic: 'in-fer-MAY-shuhn', exampleWordEn: 'Information', letterCategory: 'vowel' },
  { letter: 'J', uppercase: 'J', lowercase: 'j', letterName: 'jay', phoneticName: 'JAY', ipa: '/dʒ/', pronunciationRule: 'Voiced postalveolar affricate.', exampleWordNative: 'Journey', exampleWordPhonetic: 'JUR-nee', exampleWordEn: 'Journey', letterCategory: 'consonant' },
  { letter: 'K', uppercase: 'K', lowercase: 'k', letterName: 'kay', phoneticName: 'KAY', ipa: '/k/', pronunciationRule: 'Aspirated voiceless velar stop.', exampleWordNative: 'Kitchen', exampleWordPhonetic: 'KIH-chen', exampleWordEn: 'Kitchen', letterCategory: 'consonant' },
  { letter: 'L', uppercase: 'L', lowercase: 'l', letterName: 'el', phoneticName: 'EL', ipa: '/l/', pronunciationRule: 'Alveolar lateral approximant.', exampleWordNative: 'Language', exampleWordPhonetic: 'LANG-gwij', exampleWordEn: 'Language', letterCategory: 'consonant' },
  { letter: 'M', uppercase: 'M', lowercase: 'm', letterName: 'em', phoneticName: 'EM', ipa: '/m/', pronunciationRule: 'Bilabial nasal.', exampleWordNative: 'Morning', exampleWordPhonetic: 'MOR-ning', exampleWordEn: 'Morning', letterCategory: 'consonant' },
  { letter: 'N', uppercase: 'N', lowercase: 'n', letterName: 'en', phoneticName: 'EN', ipa: '/n/', pronunciationRule: 'Alveolar nasal.', exampleWordNative: 'Name', exampleWordPhonetic: 'NAYM', exampleWordEn: 'Name', letterCategory: 'consonant' },
  { letter: 'O', uppercase: 'O', lowercase: 'o', letterName: 'oh', phoneticName: 'OH', ipa: '/oʊ/ ~ /ɒ/', pronunciationRule: 'Rounded mid-back vowel.', exampleWordNative: 'Open', exampleWordPhonetic: 'OH-puhn', exampleWordEn: 'Open', letterCategory: 'vowel' },
  { letter: 'P', uppercase: 'P', lowercase: 'p', letterName: 'pee', phoneticName: 'PEE', ipa: '/p/', pronunciationRule: 'Voiceless bilabial stop.', exampleWordNative: 'Please', exampleWordPhonetic: 'PLEEZ', exampleWordEn: 'Please', letterCategory: 'consonant' },
  { letter: 'Q', uppercase: 'Q', lowercase: 'q', letterName: 'cue', phoneticName: 'KYOO', ipa: '/kw/', pronunciationRule: 'Followed by u as /kw/.', exampleWordNative: 'Question', exampleWordPhonetic: 'KWES-chuhn', exampleWordEn: 'Question', letterCategory: 'consonant' },
  { letter: 'R', uppercase: 'R', lowercase: 'r', letterName: 'ar', phoneticName: 'AHR', ipa: '/ɹ/', pronunciationRule: 'Postalveolar approximant.', exampleWordNative: 'Restroom', exampleWordPhonetic: 'REST-room', exampleWordEn: 'Restroom', letterCategory: 'consonant' },
  { letter: 'S', uppercase: 'S', lowercase: 's', letterName: 'ess', phoneticName: 'ES', ipa: '/s/', pronunciationRule: 'Voiceless alveolar sibilant.', exampleWordNative: 'Station', exampleWordPhonetic: 'STAY-shuhn', exampleWordEn: 'Station', letterCategory: 'consonant' },
  { letter: 'T', uppercase: 'T', lowercase: 't', letterName: 'tee', phoneticName: 'TEE', ipa: '/t/', pronunciationRule: 'Voiceless alveolar stop.', exampleWordNative: 'Thank you', exampleWordPhonetic: 'THANGK yoo', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
  { letter: 'U', uppercase: 'U', lowercase: 'u', letterName: 'you', phoneticName: 'YOO', ipa: '/juː/ ~ /ʌ/', pronunciationRule: 'High back rounded vowel or central /ʌ/.', exampleWordNative: 'Understand', exampleWordPhonetic: 'uhn-der-STAND', exampleWordEn: 'Understand', letterCategory: 'vowel' },
  { letter: 'V', uppercase: 'V', lowercase: 'v', letterName: 'vee', phoneticName: 'VEE', ipa: '/v/', pronunciationRule: 'Voiced labiodental fricative.', exampleWordNative: 'Village', exampleWordPhonetic: 'VIL-ij', exampleWordEn: 'Village', letterCategory: 'consonant' },
  { letter: 'W', uppercase: 'W', lowercase: 'w', letterName: 'double-u', phoneticName: 'DUH-buhl-yoo', ipa: '/w/', pronunciationRule: 'Voiced labio-velar approximant.', exampleWordNative: 'Water', exampleWordPhonetic: 'WAW-ter', exampleWordEn: 'Water', letterCategory: 'consonant' },
  { letter: 'X', uppercase: 'X', lowercase: 'x', letterName: 'ex', phoneticName: 'EKS', ipa: '/ks/', pronunciationRule: 'Consonant cluster /ks/.', exampleWordNative: 'Exit', exampleWordPhonetic: 'EG-zit', exampleWordEn: 'Exit', letterCategory: 'consonant' },
  { letter: 'Y', uppercase: 'Y', lowercase: 'y', letterName: 'wy', phoneticName: 'WHY', ipa: '/j/ ~ /aɪ/', pronunciationRule: 'Palatal glide /j/ or vowel.', exampleWordNative: 'Yesterday', exampleWordPhonetic: 'YES-ter-day', exampleWordEn: 'Yesterday', letterCategory: 'consonant' },
  { letter: 'Z', uppercase: 'Z', lowercase: 'z', letterName: 'zee / zed', phoneticName: 'ZEE', ipa: '/z/', pronunciationRule: 'Voiced alveolar sibilant.', exampleWordNative: 'Zero', exampleWordPhonetic: 'ZEE-roh', exampleWordEn: 'Zero', letterCategory: 'consonant' }
];

// ============================================================================
// 2. SPANISH ALPHABET (INCL. CH, LL, Ñ, RR & DIPHTHONG VOWELS)
// ============================================================================
const SPANISH_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'A', uppercase: 'A', lowercase: 'a', letterName: 'a', phoneticName: 'AH', ipa: '/a/', pronunciationRule: 'Always open and pure like "a" in "father".', exampleWordNative: 'Amigo', exampleWordPhonetic: 'ah-MEE-goh', exampleWordEn: 'Friend', letterCategory: 'vowel' },
  { letter: 'B', uppercase: 'B', lowercase: 'b', letterName: 'be', phoneticName: 'BEH', ipa: '/b/ ~ /β/', pronunciationRule: 'Soft bilabial sound identical to Spanish V; softer between vowels.', exampleWordNative: 'Buenos', exampleWordPhonetic: 'BWEH-nohs', exampleWordEn: 'Good (plural)', letterCategory: 'consonant' },
  { letter: 'C', uppercase: 'C', lowercase: 'c', letterName: 'ce', phoneticName: 'SEH', ipa: '/k/ ~ /θ/ ~ /s/', pronunciationRule: 'Hard /k/ before a, o, u (casa); soft /s/ or Castilian /θ/ before e, i (cielo).', exampleWordNative: 'Casa', exampleWordPhonetic: 'KAH-sah', exampleWordEn: 'House', letterCategory: 'consonant' },
  { letter: 'Ch', uppercase: 'Ch', lowercase: 'ch', letterName: 'che (dígrafo)', phoneticName: 'CHEH', ipa: '/tʃ/', pronunciationRule: 'Classic Spanish double-letter digraph pronounced like "ch" in "church".', exampleWordNative: 'Chocolate', exampleWordPhonetic: 'choh-koh-LAH-teh', exampleWordEn: 'Chocolate', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'D', uppercase: 'D', lowercase: 'd', letterName: 'de', phoneticName: 'DEH', ipa: '/d/ ~ /ð/', pronunciationRule: 'Tongue touches upper teeth; softens to voiced "th" (/ð/) between vowels.', exampleWordNative: 'Dónde', exampleWordPhonetic: 'DOHN-deh', exampleWordEn: 'Where', letterCategory: 'consonant' },
  { letter: 'E', uppercase: 'E', lowercase: 'e', letterName: 'e', phoneticName: 'EH', ipa: '/e/', pronunciationRule: 'Crisp, pure vowel like "e" in "met" without a trailing glide.', exampleWordNative: 'Escuela', exampleWordPhonetic: 'ehs-KWEH-lah', exampleWordEn: 'School', letterCategory: 'vowel' },
  { letter: 'F', uppercase: 'F', lowercase: 'f', letterName: 'efe', phoneticName: 'EH-feh', ipa: '/f/', pronunciationRule: 'Labiodental fricative identical to English "f".', exampleWordNative: 'Familia', exampleWordPhonetic: 'fah-MEE-lyah', exampleWordEn: 'Family', letterCategory: 'consonant' },
  { letter: 'G', uppercase: 'G', lowercase: 'g', letterName: 'ge', phoneticName: 'HEH', ipa: '/ɡ/ ~ /x/', pronunciationRule: 'Hard /g/ before a, o, u (gato); breathy /x/ before e, i (gente).', exampleWordNative: 'Gracias', exampleWordPhonetic: 'GRAH-syahs', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
  { letter: 'H', uppercase: 'H', lowercase: 'h', letterName: 'hache', phoneticName: 'AH-cheh', ipa: '/∅/', pronunciationRule: 'Always completely silent in standard Spanish unless part of "ch".', exampleWordNative: 'Hola', exampleWordPhonetic: 'OH-lah', exampleWordEn: 'Hello', letterCategory: 'consonant' },
  { letter: 'I', uppercase: 'I', lowercase: 'i', letterName: 'i', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'Pure high vowel like "ee" in "meet".', exampleWordNative: 'Idioma', exampleWordPhonetic: 'ee-DYOH-mah', exampleWordEn: 'Language', letterCategory: 'vowel' },
  { letter: 'J', uppercase: 'J', lowercase: 'j', letterName: 'jota', phoneticName: 'HOH-tah', ipa: '/x/', pronunciationRule: 'Velar fricative pronounced like a strong English "h" or Scottish "ch".', exampleWordNative: 'Jardín', exampleWordPhonetic: 'hahr-DEEN', exampleWordEn: 'Garden', letterCategory: 'consonant' },
  { letter: 'K', uppercase: 'K', lowercase: 'k', letterName: 'ka', phoneticName: 'KAH', ipa: '/k/', pronunciationRule: 'Unaspirated /k/ sound used primarily in loanwords.', exampleWordNative: 'Kilómetro', exampleWordPhonetic: 'kee-LOH-meh-troh', exampleWordEn: 'Kilometer', letterCategory: 'consonant' },
  { letter: 'L', uppercase: 'L', lowercase: 'l', letterName: 'ele', phoneticName: 'EH-leh', ipa: '/l/', pronunciationRule: 'Clear alveolar lateral with tongue tip against the upper ridge.', exampleWordNative: 'Libro', exampleWordPhonetic: 'LEE-broh', exampleWordEn: 'Book', letterCategory: 'consonant' },
  { letter: 'Ll', uppercase: 'Ll', lowercase: 'll', letterName: 'doble ele (elle)', phoneticName: 'EH-yeh', ipa: '/ʝ/ ~ /ʎ/', pronunciationRule: 'Double-L palatal consonant pronounced like "y" in "yes".', exampleWordNative: 'Llamarse', exampleWordPhonetic: 'yah-MAHR-seh', exampleWordEn: 'To be called', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'M', uppercase: 'M', lowercase: 'm', letterName: 'eme', phoneticName: 'EH-meh', ipa: '/m/', pronunciationRule: 'Bilabial nasal identical to English "m".', exampleWordNative: 'Mañana', exampleWordPhonetic: 'mah-NYAH-nah', exampleWordEn: 'Morning / Tomorrow', letterCategory: 'consonant' },
  { letter: 'N', uppercase: 'N', lowercase: 'n', letterName: 'ene', phoneticName: 'EH-neh', ipa: '/n/', pronunciationRule: 'Alveolar nasal identical to English "n".', exampleWordNative: 'Nosotros', exampleWordPhonetic: 'noh-SOH-trohs', exampleWordEn: 'We / Us', letterCategory: 'consonant' },
  { letter: 'Ñ', uppercase: 'Ñ', lowercase: 'ñ', letterName: 'eñe', phoneticName: 'EH-nyeh', ipa: '/ɲ/', pronunciationRule: 'Distinctive Spanish palatal nasal like "ny" in "canyon".', exampleWordNative: 'Niño', exampleWordPhonetic: 'NEE-nyoh', exampleWordEn: 'Child', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'O', uppercase: 'O', lowercase: 'o', letterName: 'o', phoneticName: 'OH', ipa: '/o/', pronunciationRule: 'Pure rounded vowel without the English /oʊ/ off-glide.', exampleWordNative: 'Ojalá', exampleWordPhonetic: 'oh-hah-LAH', exampleWordEn: 'Hopefully', letterCategory: 'vowel' },
  { letter: 'P', uppercase: 'P', lowercase: 'p', letterName: 'pe', phoneticName: 'PEH', ipa: '/p/', pronunciationRule: 'Crisp unaspirated bilabial stop (no puff of air).', exampleWordNative: 'Por favor', exampleWordPhonetic: 'pohr fah-BOHR', exampleWordEn: 'Please', letterCategory: 'consonant' },
  { letter: 'Q', uppercase: 'Q', lowercase: 'q', letterName: 'cu', phoneticName: 'KOO', ipa: '/k/', pronunciationRule: 'Always followed by silent "u" before e or i (que = /ke/, qui = /ki/).', exampleWordNative: 'Querer', exampleWordPhonetic: 'keh-REHR', exampleWordEn: 'To want / love', letterCategory: 'consonant' },
  { letter: 'R', uppercase: 'R', lowercase: 'r', letterName: 'ere', phoneticName: 'EH-reh', ipa: '/ɾ/ ~ /r/', pronunciationRule: 'Single tap /ɾ/ inside words (pero); rolled trill /r/ at word start.', exampleWordNative: 'Rápido', exampleWordPhonetic: 'RRAH-pee-doh', exampleWordEn: 'Fast / Quickly', letterCategory: 'consonant' },
  { letter: 'Rr', uppercase: 'Rr', lowercase: 'rr', letterName: 'doble erre', phoneticName: 'DOH-bleh EH-rreh', ipa: '/r/', pronunciationRule: 'Multi-tap alveolar double-R trill between vowels (perro vs. pero).', exampleWordNative: 'Perro', exampleWordPhonetic: 'PEH-rroh', exampleWordEn: 'Dog', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'S', uppercase: 'S', lowercase: 's', letterName: 'ese', phoneticName: 'EH-seh', ipa: '/s/', pronunciationRule: 'Crisp voiceless sibilant /s/.', exampleWordNative: 'Siempre', exampleWordPhonetic: 'SYEHM-preh', exampleWordEn: 'Always', letterCategory: 'consonant' },
  { letter: 'T', uppercase: 'T', lowercase: 't', letterName: 'te', phoneticName: 'TEH', ipa: '/t/', pronunciationRule: 'Dental stop with tongue tip against upper teeth, unaspirated.', exampleWordNative: 'Tiempo', exampleWordPhonetic: 'TYEHM-poh', exampleWordEn: 'Time / Weather', letterCategory: 'consonant' },
  { letter: 'U', uppercase: 'U', lowercase: 'u', letterName: 'u', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Pure rounded high back vowel like "oo" in "food".', exampleWordNative: 'Usted', exampleWordPhonetic: 'oos-TEHD', exampleWordEn: 'You (formal)', letterCategory: 'vowel' },
  { letter: 'Ue', uppercase: 'Ue', lowercase: 'ue', letterName: 'diptongo ue', phoneticName: 'WEH', ipa: '/we/', pronunciationRule: 'Rising double-vowel diphthong found in stem-changing words (buenos, cuesta, puedo).', exampleWordNative: 'Buenos días', exampleWordPhonetic: 'BWEH-nohs DEE-ahs', exampleWordEn: 'Good morning', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'Ie', uppercase: 'Ie', lowercase: 'ie', letterName: 'diptongo ie', phoneticName: 'YEH', ipa: '/je/', pronunciationRule: 'Rising double-vowel diphthong (tiempo, siempre, quiero).', exampleWordNative: 'Siempre', exampleWordPhonetic: 'SYEHM-preh', exampleWordEn: 'Always', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'V', uppercase: 'V', lowercase: 'v', letterName: 'uve', phoneticName: 'OO-beh', ipa: '/b/ ~ /β/', pronunciationRule: 'Pronounced identically to Spanish B (soft bilabial).', exampleWordNative: 'Vale', exampleWordPhonetic: 'BAH-leh', exampleWordEn: 'Okay / Agreed', letterCategory: 'consonant' },
  { letter: 'W', uppercase: 'W', lowercase: 'w', letterName: 'uve doble', phoneticName: 'OO-beh DOH-bleh', ipa: '/w/', pronunciationRule: 'Used in international words; pronounced like "w" in "water".', exampleWordNative: 'Wifi', exampleWordPhonetic: 'WEE-fee', exampleWordEn: 'Wi-Fi', letterCategory: 'consonant' },
  { letter: 'X', uppercase: 'X', lowercase: 'x', letterName: 'equis', phoneticName: 'EH-kees', ipa: '/ks/ ~ /x/', pronunciationRule: 'Usually /ks/ (éxito), or /x/ in México (MEH-hee-koh).', exampleWordNative: 'Éxito', exampleWordPhonetic: 'EHK-see-toh', exampleWordEn: 'Success', letterCategory: 'consonant' },
  { letter: 'Y', uppercase: 'Y', lowercase: 'y', letterName: 'ye (i griega)', phoneticName: 'YEH', ipa: '/ʝ/ ~ /i/', pronunciationRule: 'Consonant /ʝ/ before vowels (yo); vowel /i/ when standalone ("y" = and).', exampleWordNative: 'Yo', exampleWordPhonetic: 'YOH', exampleWordEn: 'I (pronoun)', letterCategory: 'consonant' },
  { letter: 'Z', uppercase: 'Z', lowercase: 'z', letterName: 'zeta', phoneticName: 'SEH-tah', ipa: '/θ/ ~ /s/', pronunciationRule: 'Pronounced /θ/ in Spain and /s/ in Latin America.', exampleWordNative: 'Zapatos', exampleWordPhonetic: 'sah-PAH-tohs', exampleWordEn: 'Shoes', letterCategory: 'consonant' }
];

// ============================================================================
// 3. KOREAN HANGUL ALPHABET (한글 자모: 14 BASIC CONSONANTS, 5 DOUBLE CONSONANTS,
//    10 BASIC VOWELS, 11 DOUBLE/COMPOUND VOWELS = 40 COMPLETE JAMO LETTERS)
// ============================================================================
const KOREAN_HANGUL_ALPHABET: AlphabetLetterEntry[] = [
  // 14 Basic Consonants (기본 자음)
  { letter: 'ㄱ', uppercase: 'ㄱ', lowercase: 'ㄱ', letterName: '기역 (Giyeok)', phoneticName: 'gee-YEOK (g/k)', ipa: '/k/ ~ /ɡ/', pronunciationRule: 'Soft unaspirated /k/ at word start; voiced /ɡ/ between vowels.', exampleWordNative: '감사합니다', exampleWordPhonetic: 'gam-sa-ham-ni-da', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
  { letter: 'ㄴ', uppercase: 'ㄴ', lowercase: 'ㄴ', letterName: '니은 (Nieun)', phoneticName: 'nee-EUN (n)', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/ with tongue tip touching upper teeth ridge.', exampleWordNative: '네', exampleWordPhonetic: 'ne', exampleWordEn: 'Yes / I see', letterCategory: 'consonant' },
  { letter: 'ㄷ', uppercase: 'ㄷ', lowercase: 'ㄷ', letterName: '디귿 (Digeut)', phoneticName: 'dee-GEUT (d/t)', ipa: '/t/ ~ /d/', pronunciationRule: 'Unaspirated /t/ initially; voiced /d/ between voiced sounds.', exampleWordNative: '도와주세요', exampleWordPhonetic: 'do-wa-ju-se-yo', exampleWordEn: 'Please help me', letterCategory: 'consonant' },
  { letter: 'ㄹ', uppercase: 'ㄹ', lowercase: 'ㄹ', letterName: '리을 (Rieul)', phoneticName: 'ree-EUL (r/l)', ipa: '/ɾ/ ~ /ɭ/', pronunciationRule: 'Flap /ɾ/ between vowels (like Spanish single r); liquid /l/ at syllable end.', exampleWordNative: '라면', exampleWordPhonetic: 'ra-myeon', exampleWordEn: 'Noodles / Ramen', letterCategory: 'consonant' },
  { letter: 'ㅁ', uppercase: 'ㅁ', lowercase: 'ㅁ', letterName: '미음 (Mieum)', phoneticName: 'mee-EUM (m)', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/ like English "m".', exampleWordNative: '물', exampleWordPhonetic: 'mul', exampleWordEn: 'Water', letterCategory: 'consonant' },
  { letter: 'ㅂ', uppercase: 'ㅂ', lowercase: 'ㅂ', letterName: '비읍 (Bieup)', phoneticName: 'bee-EUP (b/p)', ipa: '/p/ ~ /b/', pronunciationRule: 'Soft unaspirated /p/ initially; voiced /b/ between vowels.', exampleWordNative: '밥', exampleWordPhonetic: 'bap', exampleWordEn: 'Cooked rice / Meal', letterCategory: 'consonant' },
  { letter: 'ㅅ', uppercase: 'ㅅ', lowercase: 'ㅅ', letterName: '시옷 (Siot)', phoneticName: 'shee-OT (s/sh)', ipa: '/s/ ~ /ɕ/', pronunciationRule: 'Gentle /s/; palatalizes to "sh" (/ɕ/) before ㅣ, ㅑ, ㅕ, ㅛ, ㅠ.', exampleWordNative: '사랑', exampleWordPhonetic: 'sa-rang', exampleWordEn: 'Love', letterCategory: 'consonant' },
  { letter: 'ㅇ', uppercase: 'ㅇ', lowercase: 'ㅇ', letterName: '이응 (Ieung)', phoneticName: 'ee-EUNG (silent/ng)', ipa: '/∅/ ~ /ŋ/', pronunciationRule: 'Silent placeholder at syllable start (아 = a); velar nasal "-ng" (/ŋ/) at syllable end (강 = gang).', exampleWordNative: '안녕하세요', exampleWordPhonetic: 'an-nyeong-ha-se-yo', exampleWordEn: 'Hello (polite)', letterCategory: 'consonant' },
  { letter: 'ㅈ', uppercase: 'ㅈ', lowercase: 'ㅈ', letterName: '지읒 (Jieut)', phoneticName: 'jee-EUT (j/ch)', ipa: '/tɕ/ ~ /dʑ/', pronunciationRule: 'Unaspirated alveolo-palatal affricate; voices to /dʑ/ between vowels.', exampleWordNative: '저 (Jeo)', exampleWordPhonetic: 'jeo', exampleWordEn: 'I (humble/polite)', letterCategory: 'consonant' },
  { letter: 'ㅊ', uppercase: 'ㅊ', lowercase: 'ㅊ', letterName: '치읓 (Chieut)', phoneticName: 'chee-EUT (ch)', ipa: '/tɕʰ/', pronunciationRule: 'Strongly aspirated "ch" with a crisp puff of air.', exampleWordNative: '친절한', exampleWordPhonetic: 'cheen-jeol-han', exampleWordEn: 'Kind / Friendly', letterCategory: 'consonant' },
  { letter: 'ㅋ', uppercase: 'ㅋ', lowercase: 'ㅋ', letterName: '키읔 (Kieuk)', phoneticName: 'kee-EUK (k)', ipa: '/kʰ/', pronunciationRule: 'Strongly aspirated /kʰ/ with a clear burst of air.', exampleWordNative: '커피', exampleWordPhonetic: 'keo-pi', exampleWordEn: 'Coffee', letterCategory: 'consonant' },
  { letter: 'ㅌ', uppercase: 'ㅌ', lowercase: 'ㅌ', letterName: '티읕 (Tieut)', phoneticName: 'tee-EUT (t)', ipa: '/tʰ/', pronunciationRule: 'Strongly aspirated /tʰ/.', exampleWordNative: '택시', exampleWordPhonetic: 'taek-si', exampleWordEn: 'Taxi', letterCategory: 'consonant' },
  { letter: 'ㅍ', uppercase: 'ㅍ', lowercase: 'ㅍ', letterName: '피읖 (Pieup)', phoneticName: 'pee-EUP (p)', ipa: '/pʰ/', pronunciationRule: 'Strongly aspirated /pʰ/.', exampleWordNative: '편의점', exampleWordPhonetic: 'pyeon-ui-jeom', exampleWordEn: 'Convenience store', letterCategory: 'consonant' },
  { letter: 'ㅎ', uppercase: 'ㅎ', lowercase: 'ㅎ', letterName: '히읗 (Hieut)', phoneticName: 'hee-EUT (h)', ipa: '/h/', pronunciationRule: 'Breathy glottal fricative /h/; often weakens between vowels.', exampleWordNative: '화장실', exampleWordPhonetic: 'hwa-jang-sil', exampleWordEn: 'Restroom / Bathroom', letterCategory: 'consonant' },

  // 5 Double / Tense Consonants (쌍자음)
  { letter: 'ㄲ', uppercase: 'ㄲ', lowercase: 'ㄲ', letterName: '쌍기역 (Ssang-giyeok)', phoneticName: 'SSANG-gee-yeok (kk)', ipa: '/k͈/', pronunciationRule: 'Tense, glottalized double-k pronounced with stiff vocal cords and zero puff of air.', exampleWordNative: '깨끗하다', exampleWordPhonetic: 'kkae-kkeut-ha-da', exampleWordEn: 'Clean / Spotless', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ㄸ', uppercase: 'ㄸ', lowercase: 'ㄸ', letterName: '쌍디귿 (Ssang-digeut)', phoneticName: 'SSANG-dee-geut (tt)', ipa: '/t͈/', pronunciationRule: 'Tense, glottalized double-t with firm tongue pressure and no aspiration.', exampleWordNative: '따뜻하다', exampleWordPhonetic: 'tta-tteut-ha-da', exampleWordEn: 'Warm / Cozy', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ㅃ', uppercase: 'ㅃ', lowercase: 'ㅃ', letterName: '쌍비읍 (Ssang-bieup)', phoneticName: 'SSANG-bee-eup (pp)', ipa: '/p͈/', pronunciationRule: 'Tense, unaspirated double-p released sharply from closed lips.', exampleWordNative: '오빠 / 빠르다', exampleWordPhonetic: 'o-ppa / ppa-reu-da', exampleWordEn: 'Older brother / Fast', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ㅆ', uppercase: 'ㅆ', lowercase: 'ㅆ', letterName: '쌍시옷 (Ssang-siot)', phoneticName: 'SSANG-shee-ot (ss)', ipa: '/s͈/', pronunciationRule: 'Sharp, tense double-s with high-frequency hiss (contrasts with gentle ㅅ).', exampleWordNative: '비싸다', exampleWordPhonetic: 'bi-ssa-da', exampleWordEn: 'Expensive', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ㅉ', uppercase: 'ㅉ', lowercase: 'ㅉ', letterName: '쌍지읒 (Ssang-jieut)', phoneticName: 'SSANG-jee-eut (jj)', ipa: '/tɕ͈/', pronunciationRule: 'Tense, glottalized double-j released without air puff.', exampleWordNative: '짜다 / 쪽', exampleWordPhonetic: 'jja-da / jjok', exampleWordEn: 'Salty / Direction side', isSpecialCharacter: true, letterCategory: 'double_consonant' },

  // 10 Basic Vowels (기본 모음)
  { letter: 'ㅏ', uppercase: 'ㅏ', lowercase: 'ㅏ', letterName: '아 (A)', phoneticName: 'AH (a)', ipa: '/a/', pronunciationRule: 'Open bright vowel like "a" in "father".', exampleWordNative: '아침', exampleWordPhonetic: 'a-chim', exampleWordEn: 'Morning / Breakfast', letterCategory: 'vowel' },
  { letter: 'ㅑ', uppercase: 'ㅑ', lowercase: 'ㅑ', letterName: '야 (Ya)', phoneticName: 'YAH (ya)', ipa: '/ja/', pronunciationRule: 'Palatal glide /j/ + open /a/ ("yah").', exampleWordNative: '약국', exampleWordPhonetic: 'yak-guk', exampleWordEn: 'Pharmacy', letterCategory: 'vowel' },
  { letter: 'ㅓ', uppercase: 'ㅓ', lowercase: 'ㅓ', letterName: '어 (Eo)', phoneticName: 'EO (uh/aw)', ipa: '/ʌ/', pronunciationRule: 'Open-mid back unrounded vowel like "u" in "cup" with relaxed lips.', exampleWordNative: '어디', exampleWordPhonetic: 'eo-di', exampleWordEn: 'Where', letterCategory: 'vowel' },
  { letter: 'ㅕ', uppercase: 'ㅕ', lowercase: 'ㅕ', letterName: '여 (Yeo)', phoneticName: 'YEO (yuh)', ipa: '/jʌ/', pronunciationRule: 'Glide /j/ + /ʌ/ like "yuh" in "young".', exampleWordNative: '역 (Yeok)', exampleWordPhonetic: 'yeok', exampleWordEn: 'Train / Subway station', letterCategory: 'vowel' },
  { letter: 'ㅗ', uppercase: 'ㅗ', lowercase: 'ㅗ', letterName: '오 (O)', phoneticName: 'OH (o)', ipa: '/o/', pronunciationRule: 'Pure rounded mid-back vowel with pursed lips.', exampleWordNative: '오늘', exampleWordPhonetic: 'o-neul', exampleWordEn: 'Today', letterCategory: 'vowel' },
  { letter: 'ㅛ', uppercase: 'ㅛ', lowercase: 'ㅛ', letterName: '요 (Yo)', phoneticName: 'YOH (yo)', ipa: '/jo/', pronunciationRule: 'Polite sentence ending and vowel "yo".', exampleWordNative: '요리', exampleWordPhonetic: 'yo-ri', exampleWordEn: 'Cooking / Cuisine', letterCategory: 'vowel' },
  { letter: 'ㅜ', uppercase: 'ㅜ', lowercase: 'ㅜ', letterName: '우 (U)', phoneticName: 'OO (u)', ipa: '/u/', pronunciationRule: 'High back rounded vowel like "oo" in "moon".', exampleWordNative: '우리', exampleWordPhonetic: 'u-ri', exampleWordEn: 'We / Our', letterCategory: 'vowel' },
  { letter: 'ㅠ', uppercase: 'ㅠ', lowercase: 'ㅠ', letterName: '유 (Yu)', phoneticName: 'YOO (yu)', ipa: '/ju/', pronunciationRule: 'Palatal glide + high rounded /u/ ("yoo").', exampleWordNative: '우유', exampleWordPhonetic: 'u-yu', exampleWordEn: 'Milk', letterCategory: 'vowel' },
  { letter: 'ㅡ', uppercase: 'ㅡ', lowercase: 'ㅡ', letterName: '으 (Eu)', phoneticName: 'EU (eu)', ipa: '/ɯ/', pronunciationRule: 'Close back unrounded vowel: pull corners of lips wide while saying "oo".', exampleWordNative: '음식', exampleWordPhonetic: 'eum-sik', exampleWordEn: 'Food', letterCategory: 'vowel' },
  { letter: 'ㅣ', uppercase: 'ㅣ', lowercase: 'ㅣ', letterName: '이 (I)', phoneticName: 'EE (i)', ipa: '/i/', pronunciationRule: 'High front vowel like "ee" in "see".', exampleWordNative: '이름', exampleWordPhonetic: 'i-reum', exampleWordEn: 'Name', letterCategory: 'vowel' },

  // 11 Double / Compound Diphthong Vowels (복모음)
  { letter: 'ㅐ', uppercase: 'ㅐ', lowercase: 'ㅐ', letterName: '애 (Ae)', phoneticName: 'AE (eh)', ipa: '/ɛ/', pronunciationRule: 'Compound vowel (ㅏ+ㅣ) pronounced like "e" in "bet".', exampleWordNative: '매일', exampleWordPhonetic: 'mae-il', exampleWordEn: 'Every day', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅒ', uppercase: 'ㅒ', lowercase: 'ㅒ', letterName: '얘 (Yae)', phoneticName: 'YAE (yeh)', ipa: '/jɛ/', pronunciationRule: 'Double-stroke compound vowel pronounced "yeh".', exampleWordNative: '얘기', exampleWordPhonetic: 'yae-gi', exampleWordEn: 'Story / Conversation', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅔ', uppercase: 'ㅔ', lowercase: 'ㅔ', letterName: '에 (E)', phoneticName: 'EH (e)', ipa: '/e/', pronunciationRule: 'Compound vowel (ㅓ+ㅣ) pronounced as a crisp mid-front "eh".', exampleWordNative: '네 (Ne)', exampleWordPhonetic: 'ne', exampleWordEn: 'Yes', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅖ', uppercase: 'ㅖ', lowercase: 'ㅖ', letterName: '예 (Ye)', phoneticName: 'YEH (ye)', ipa: '/je/', pronunciationRule: 'Compound diphthong pronounced "yeh" (used in polite 예 = Yes).', exampleWordNative: '예약', exampleWordPhonetic: 'ye-yak', exampleWordEn: 'Reservation', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅘ', uppercase: 'ㅘ', lowercase: 'ㅘ', letterName: '와 (Wa)', phoneticName: 'WAH (wa)', ipa: '/wa/', pronunciationRule: 'Double vowel (ㅗ+ㅏ) gliding from rounded /o/ to open /a/ ("wah").', exampleWordNative: '화장실 / 과일', exampleWordPhonetic: 'hwa-jang-sil / gwa-il', exampleWordEn: 'Restroom / Fruit', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅙ', uppercase: 'ㅙ', lowercase: 'ㅙ', letterName: '왜 (Wae)', phoneticName: 'WAE (weh)', ipa: '/wɛ/', pronunciationRule: 'Double vowel (ㅗ+ㅐ) pronounced "weh".', exampleWordNative: '괜찮아요 / 왜', exampleWordPhonetic: 'gwaen-chan-a-yo / wae', exampleWordEn: 'It is okay / Why', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅚ', uppercase: 'ㅚ', lowercase: 'ㅚ', letterName: '외 (Oe)', phoneticName: 'WEH (oe/we)', ipa: '/we/ ~ /ø/', pronunciationRule: 'Compound vowel (ㅗ+ㅣ) pronounced "weh" in modern Seoul Korean.', exampleWordNative: '회의', exampleWordPhonetic: 'hoe-ui', exampleWordEn: 'Meeting / Conference', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅝ', uppercase: 'ㅝ', lowercase: 'ㅝ', letterName: '워 (Wo)', phoneticName: 'WEO (wo)', ipa: '/wʌ/', pronunciationRule: 'Double vowel (ㅜ+ㅓ) gliding from /u/ to /ʌ/ ("wuh").', exampleWordNative: '원 (Won) / 병원', exampleWordPhonetic: 'won / byeong-won', exampleWordEn: 'Korean Won / Hospital', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅞ', uppercase: 'ㅞ', lowercase: 'ㅞ', letterName: '웨 (We)', phoneticName: 'WEH (we)', ipa: '/we/', pronunciationRule: 'Double vowel (ㅜ+ㅔ) pronounced "weh".', exampleWordNative: '웨이터', exampleWordPhonetic: 'we-i-teo', exampleWordEn: 'Waiter', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅟ', uppercase: 'ㅟ', lowercase: 'ㅟ', letterName: '위 (Wi)', phoneticName: 'WEE (wi)', ipa: '/wi/ ~ /y/', pronunciationRule: 'Double vowel (ㅜ+ㅣ) pronounced like English "we".', exampleWordNative: '위험 / 위치', exampleWordPhonetic: 'wi-heom / wi-chi', exampleWordEn: 'Danger / Location', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ㅢ', uppercase: 'ㅢ', lowercase: 'ㅢ', letterName: '의 (Ui)', phoneticName: 'UI (eu-ee)', ipa: '/ɰi/', pronunciationRule: 'Compound vowel (ㅡ+ㅣ); glide from unrounded /ɯ/ to /i/.', exampleWordNative: '의사 / 편의점', exampleWordPhonetic: 'ui-sa / pyeon-ui-jeom', exampleWordEn: 'Doctor / Convenience store', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];

// ============================================================================
// 4. JAPANESE KANA ALPHABET (HIRAGANA GOJŪON + VOICED DAKUON + DOUBLE SOKUON/YŌON)
// ============================================================================
const JAPANESE_KANA_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'あ', uppercase: 'あ', lowercase: 'ア', letterName: 'あ / ア (A)', phoneticName: 'AH', ipa: '/ä/', pronunciationRule: 'Pure open vowel "ah".', exampleWordNative: 'ありがとう', exampleWordPhonetic: 'a-ri-ga-tō', exampleWordEn: 'Thank you', letterCategory: 'vowel' },
  { letter: 'い', uppercase: 'い', lowercase: 'イ', letterName: 'い / イ (I)', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'Crisp high front vowel "ee".', exampleWordNative: 'いくらですか', exampleWordPhonetic: 'i-ku-ra de-su ka', exampleWordEn: 'How much is it?', letterCategory: 'vowel' },
  { letter: 'う', uppercase: 'う', lowercase: 'ウ', letterName: 'う / ウ (U)', phoneticName: 'OO', ipa: '/ɯ/', pronunciationRule: 'Unrounded high back vowel "oo".', exampleWordNative: 'うれしい', exampleWordPhonetic: 'u-re-shii', exampleWordEn: 'Happy / Glad', letterCategory: 'vowel' },
  { letter: 'え', uppercase: 'え', lowercase: 'エ', letterName: 'え / エ (E)', phoneticName: 'EH', ipa: '/e/', pronunciationRule: 'Pure mid-front vowel "eh".', exampleWordNative: '駅 (えき)', exampleWordPhonetic: 'e-ki', exampleWordEn: 'Train station', letterCategory: 'vowel' },
  { letter: 'お', uppercase: 'お', lowercase: 'オ', letterName: 'お / オ (O)', phoneticName: 'OH', ipa: '/o/', pronunciationRule: 'Pure mid-back vowel "oh".', exampleWordNative: 'お願いします', exampleWordPhonetic: 'o-ne-ga-i-shi-ma-su', exampleWordEn: 'Please (request)', letterCategory: 'vowel' },
  { letter: 'か', uppercase: 'か', lowercase: 'カ', letterName: 'か行 (Ka-row)', phoneticName: 'KAH', ipa: '/ka/', pronunciationRule: 'Voiceless velar /k/ + vowel (か き く け こ).', exampleWordNative: '家族 (かぞく)', exampleWordPhonetic: 'ka-zo-ku', exampleWordEn: 'Family', letterCategory: 'consonant' },
  { letter: 'さ', uppercase: 'さ', lowercase: 'サ', letterName: 'さ行 (Sa-row)', phoneticName: 'SAH', ipa: '/sa/', pronunciationRule: 'Sibilant row (さ し す せ そ; し is pronounced "shi").', exampleWordNative: 'すみません', exampleWordPhonetic: 'su-mi-ma-sen', exampleWordEn: 'Excuse me / Sorry', letterCategory: 'consonant' },
  { letter: 'た', uppercase: 'た', lowercase: 'タ', letterName: 'た行 (Ta-row)', phoneticName: 'TAH', ipa: '/ta/', pronunciationRule: 'Alveolar row (た ち つ て と; ち="chi", つ="tsu").', exampleWordNative: '助けて (たすけて)', exampleWordPhonetic: 'ta-su-ke-te', exampleWordEn: 'Help!', letterCategory: 'consonant' },
  { letter: 'な', uppercase: 'な', lowercase: 'ナ', letterName: 'な行 (Na-row)', phoneticName: 'NAH', ipa: '/na/', pronunciationRule: 'Nasal row (な に ぬ ね の).', exampleWordNative: '名前 (なまえ)', exampleWordPhonetic: 'na-ma-e', exampleWordEn: 'Name', letterCategory: 'consonant' },
  { letter: 'は', uppercase: 'は', lowercase: 'ハ', letterName: 'は行 (Ha-row)', phoneticName: 'HAH', ipa: '/ha/', pronunciationRule: 'Glottal row (は ひ ふ へ ほ; pronounced "wa" as topic particle).', exampleWordNative: 'はい (Hai)', exampleWordPhonetic: 'ha-i', exampleWordEn: 'Yes', letterCategory: 'consonant' },
  { letter: 'ま', uppercase: 'ま', lowercase: 'マ', letterName: 'ま行 (Ma-row)', phoneticName: 'MAH', ipa: '/ma/', pronunciationRule: 'Bilabial nasal row (ま み む め も).', exampleWordNative: '水 (みず)', exampleWordPhonetic: 'mi-zu', exampleWordEn: 'Water', letterCategory: 'consonant' },
  { letter: 'や', uppercase: 'や', lowercase: 'ヤ', letterName: 'や行 (Ya-row)', phoneticName: 'YAH', ipa: '/ja/', pronunciationRule: 'Palatal glide row (や ゆ よ).', exampleWordNative: 'ゆっくり', exampleWordPhonetic: 'yuk-ku-ri', exampleWordEn: 'Slowly', letterCategory: 'consonant' },
  { letter: 'ら', uppercase: 'ら', lowercase: 'ラ', letterName: 'ら行 (Ra-row)', phoneticName: 'RAH', ipa: '/ɾa/', pronunciationRule: 'Alveolar tap between English "r" and "l" (ら り る れ ろ).', exampleWordNative: '来週 (らいしゅう)', exampleWordPhonetic: 'rai-shū', exampleWordEn: 'Next week', letterCategory: 'consonant' },
  { letter: 'わ', uppercase: 'わ', lowercase: 'ワ', letterName: 'わ・ん (Wa / N)', phoneticName: 'WAH / N', ipa: '/wa/ ~ /ɴ/', pronunciationRule: 'Labio-velar わ and moraic nasal ん.', exampleWordNative: '私 (わたし)', exampleWordPhonetic: 'wa-ta-shi', exampleWordEn: 'I / Me', letterCategory: 'consonant' },
  { letter: 'が', uppercase: 'が', lowercase: 'ガ', letterName: '濁音 (Dakuon Voiced)', phoneticName: 'GA / ZA / DA / BA', ipa: '/ɡa/', pronunciationRule: 'Dakuten (゛) voices か→が, さ→ざ, た→だ, は→ば.', exampleWordNative: 'ごちそうさま', exampleWordPhonetic: 'go-chi-sō-sa-ma', exampleWordEn: 'Thanks for the meal', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'っ', uppercase: 'っ', lowercase: 'ッ', letterName: '促音 (Sokuon Double Consonant)', phoneticName: 'Double Stop (kk/tt/pp)', ipa: '/Q/', pronunciationRule: 'Small っ holds the following consonant for one full mora beat (gemination).', exampleWordNative: 'きっぷ (Kippu)', exampleWordPhonetic: 'kip-pu', exampleWordEn: 'Ticket', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'きゃ', uppercase: 'きゃ', lowercase: 'キャ', letterName: '拗音 (Yōon Contracted Glide)', phoneticName: 'KYA / SHA / CHA', ipa: '/kʲa/', pronunciationRule: 'Combines an i-column kana with small ゃ, ゅ, ょ into a single palatalized syllable.', exampleWordNative: 'お茶 (おちゃ)', exampleWordPhonetic: 'o-cha', exampleWordEn: 'Green tea', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];

// ============================================================================
// 5. CHINESE PINYIN INITIALS, DOUBLE/COMPOUND FINALS & 4 TONES (汉语拼音)
// ============================================================================
const CHINESE_PINYIN_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'ā', uppercase: 'Ā', lowercase: 'ā', letterName: '第一声 (1st Tone · High Level)', phoneticName: 'AH (high flat)', ipa: '/a˥/', pronunciationRule: 'High, steady, flat pitch (55).', exampleWordNative: '妈 (Mā)', exampleWordPhonetic: 'mā', exampleWordEn: 'Mother', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'á', uppercase: 'Á', lowercase: 'á', letterName: '第二声 (2nd Tone · Rising)', phoneticName: 'AH? (rising)', ipa: '/a˧˥/', pronunciationRule: 'Rises from mid to high pitch (35) like asking "What?".', exampleWordNative: '茶 (Chá)', exampleWordPhonetic: 'chá', exampleWordEn: 'Tea', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ǎ', uppercase: 'Ǎ', lowercase: 'ǎ', letterName: '第三声 (3rd Tone · Dipping)', phoneticName: 'AH (low dip)', ipa: '/a˨˩˦/', pronunciationRule: 'Dips low and rises (214).', exampleWordNative: '你好 (Nǐ hǎo)', exampleWordPhonetic: 'nǐ hǎo', exampleWordEn: 'Hello', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'à', uppercase: 'À', lowercase: 'à', letterName: '第四声 (4th Tone · Falling)', phoneticName: 'AH! (falling)', ipa: '/a˥˩/', pronunciationRule: 'Sharp, decisive fall from high to low (51).', exampleWordNative: '谢谢 (Xièxie)', exampleWordPhonetic: 'xiè-xie', exampleWordEn: 'Thank you', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'b', uppercase: 'B', lowercase: 'b', letterName: '声母 b / p / m / f', phoneticName: 'BO', ipa: '/p/', pronunciationRule: 'Labial initials.', exampleWordNative: '不客气 (Bù kèqi)', exampleWordPhonetic: 'bù kè-qi', exampleWordEn: 'You are welcome', letterCategory: 'consonant' },
  { letter: 'd', uppercase: 'D', lowercase: 'd', letterName: '声母 d / t / n / l', phoneticName: 'DE', ipa: '/t/', pronunciationRule: 'Alveolar initials.', exampleWordNative: '多少钱 (Duōshao qián)', exampleWordPhonetic: 'duō-shao qián', exampleWordEn: 'How much does it cost?', letterCategory: 'consonant' },
  { letter: 'g', uppercase: 'G', lowercase: 'g', letterName: '声母 g / k / h', phoneticName: 'GE', ipa: '/k/', pronunciationRule: 'Velar initials.', exampleWordNative: '关系 (Guānxi)', exampleWordPhonetic: 'guān-xi', exampleWordEn: 'Relationship / Network', letterCategory: 'consonant' },
  { letter: 'j', uppercase: 'J', lowercase: 'j', letterName: '声母 j / q / x', phoneticName: 'JI', ipa: '/tɕ/', pronunciationRule: 'Alveolo-palatal initials pronounced with tongue tip behind lower teeth.', exampleWordNative: '今天 (Jīntiān)', exampleWordPhonetic: 'jīn-tiān', exampleWordEn: 'Today', letterCategory: 'consonant' },
  { letter: 'zh', uppercase: 'Zh', lowercase: 'zh', letterName: '翘舌音 zh / ch / sh / r', phoneticName: 'ZHI (retroflex)', ipa: '/ʈʂ/', pronunciationRule: 'Retroflex double-letter consonant initials with curled tongue tip.', exampleWordNative: '中国 (Zhōngguó)', exampleWordPhonetic: 'zhōng-guó', exampleWordEn: 'China', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ch', uppercase: 'Ch', lowercase: 'ch', letterName: '翘舌音 ch', phoneticName: 'CHI (retroflex)', ipa: '/ʈʂʰ/', pronunciationRule: 'Aspirated retroflex digraph ch.', exampleWordNative: '吃饭 (Chīfàn)', exampleWordPhonetic: 'chī-fàn', exampleWordEn: 'To eat a meal', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'sh', uppercase: 'Sh', lowercase: 'sh', letterName: '翘舌音 sh', phoneticName: 'SHI (retroflex)', ipa: '/ʂ/', pronunciationRule: 'Retroflex fricative sh.', exampleWordNative: '水 (Shuǐ)', exampleWordPhonetic: 'shuǐ', exampleWordEn: 'Water', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ang', uppercase: 'Ang', lowercase: 'ang', letterName: '复韵母 ang / eng / ing / ong', phoneticName: 'AHNG', ipa: '/ɑŋ/', pronunciationRule: 'Compound nasal finals.', exampleWordNative: '帮忙 (Bāngmáng)', exampleWordPhonetic: 'bāng-máng', exampleWordEn: 'To help', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'uang', uppercase: 'Uang', lowercase: 'uang', letterName: '复韵母 uang / iang / uan', phoneticName: 'WAHNG', ipa: '/wɑŋ/', pronunciationRule: 'Compound glide + nasal vowel.', exampleWordNative: '洗手间 (Xǐshǒujiān)', exampleWordPhonetic: 'xǐ-shǒu-jiān', exampleWordEn: 'Restroom', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];

// ============================================================================
// 6. ARABIC ABJAD (الأبجدية العربية + SHADDA DOUBLE CONSONANT & LONG VOWELS)
// ============================================================================
const ARABIC_ABJAD_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'ا', uppercase: 'ا', lowercase: 'أ', letterName: 'ألف (Alif)', phoneticName: 'AA / A', ipa: '/aː/ ~ /ʔ/', pronunciationRule: 'Long open vowel /aː/ or glottal stop hamza carrier.', exampleWordNative: 'أهلاً وسهلاً', exampleWordPhonetic: 'AH-lan wa SAH-lan', exampleWordEn: 'Welcome', letterCategory: 'vowel' },
  { letter: 'ب', uppercase: 'ب', lowercase: 'ب', letterName: 'باء (Bā’)', phoneticName: 'BAA', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop /b/.', exampleWordNative: 'بكم هذا؟', exampleWordPhonetic: 'bi-KAM HAA-dhaa', exampleWordEn: 'How much is this?', letterCategory: 'consonant' },
  { letter: 'ت', uppercase: 'ت', lowercase: 'ت', letterName: 'تاء (Tā’)', phoneticName: 'TAA', ipa: '/t/', pronunciationRule: 'Light dental /t/.', exampleWordNative: 'تذكرة', exampleWordPhonetic: 'tadh-KA-rah', exampleWordEn: 'Ticket', letterCategory: 'consonant' },
  { letter: 'ج', uppercase: 'ج', lowercase: 'ج', letterName: 'جيم (Jīm)', phoneticName: 'JEEM', ipa: '/dʒ/', pronunciationRule: 'Voiced postalveolar affricate /dʒ/.', exampleWordNative: 'جميل', exampleWordPhonetic: 'ja-MEEL', exampleWordEn: 'Beautiful', letterCategory: 'consonant' },
  { letter: 'ح', uppercase: 'ح', lowercase: 'ح', letterName: 'حاء (Ḥā’)', phoneticName: 'HAA (pharyngeal)', ipa: '/ħ/', pronunciationRule: 'Deep voiceless pharyngeal fricative from the throat.', exampleWordNative: 'حمام', exampleWordPhonetic: 'ham-MAAM', exampleWordEn: 'Bathroom', letterCategory: 'consonant' },
  { letter: 'خ', uppercase: 'خ', lowercase: 'خ', letterName: 'خاء (Khā’)', phoneticName: 'KHAA', ipa: '/x/', pronunciationRule: 'Voiceless uvular fricative like Scottish "loch".', exampleWordNative: 'خبز', exampleWordPhonetic: 'KHUBZ', exampleWordEn: 'Bread', letterCategory: 'consonant' },
  { letter: 'د', uppercase: 'د', lowercase: 'د', letterName: 'دال (Dāl)', phoneticName: 'DAAL', ipa: '/d/', pronunciationRule: 'Voiced dental stop.', exampleWordNative: 'دواء', exampleWordPhonetic: 'da-WAA', exampleWordEn: 'Medicine', letterCategory: 'consonant' },
  { letter: 'ر', uppercase: 'ر', lowercase: 'ر', letterName: 'راء (Rā’)', phoneticName: 'RAA', ipa: '/r/', pronunciationRule: 'Alveolar tap or trill.', exampleWordNative: 'رمضان', exampleWordPhonetic: 'ra-ma-DAAN', exampleWordEn: 'Ramadan', letterCategory: 'consonant' },
  { letter: 'س', uppercase: 'س', lowercase: 'س', letterName: 'سين (Sīn)', phoneticName: 'SEEN', ipa: '/s/', pronunciationRule: 'Clear non-emphatic /s/.', exampleWordNative: 'سلام', exampleWordPhonetic: 'sa-LAAM', exampleWordEn: 'Peace', letterCategory: 'consonant' },
  { letter: 'ش', uppercase: 'ش', lowercase: 'ش', letterName: 'شين (Shīn)', phoneticName: 'SHEEN', ipa: '/ʃ/', pronunciationRule: 'Postalveolar /ʃ/ ("sh").', exampleWordNative: 'شكراً جزيلاً', exampleWordPhonetic: 'SHUK-ran ja-ZEE-lan', exampleWordEn: 'Thank you very much', letterCategory: 'consonant' },
  { letter: 'ص', uppercase: 'ص', lowercase: 'ص', letterName: 'صاد (Ṣād)', phoneticName: 'SAAD (emphatic)', ipa: '/sˤ/', pronunciationRule: 'Emphatic pharyngealized /sˤ/.', exampleWordNative: 'صباح الخير', exampleWordPhonetic: 'sa-BAAH al-KHAYR', exampleWordEn: 'Good morning', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ع', uppercase: 'ع', lowercase: 'ع', letterName: 'عين (‘Ayn)', phoneticName: 'AYN', ipa: '/ʕ/', pronunciationRule: 'Signature Arabic voiced pharyngeal approximant.', exampleWordNative: 'عفواً', exampleWordPhonetic: 'AF-wan', exampleWordEn: 'Excuse me / You are welcome', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ف', uppercase: 'ف', lowercase: 'ف', letterName: 'فاء (Fā’)', phoneticName: 'FAA', ipa: '/f/', pronunciationRule: 'Voiceless labiodental /f/.', exampleWordNative: 'فندق', exampleWordPhonetic: 'FUN-duq', exampleWordEn: 'Hotel', letterCategory: 'consonant' },
  { letter: 'ق', uppercase: 'ق', lowercase: 'ق', letterName: 'قاف (Qāf)', phoneticName: 'QAAF', ipa: '/q/', pronunciationRule: 'Deep uvular stop /q/.', exampleWordNative: 'قهوة', exampleWordPhonetic: 'QAH-wah', exampleWordEn: 'Coffee', letterCategory: 'consonant' },
  { letter: 'ك', uppercase: 'ك', lowercase: 'ك', letterName: 'كاف (Kāf)', phoneticName: 'KAAF', ipa: '/k/', pronunciationRule: 'Velar stop /k/.', exampleWordNative: 'كرم', exampleWordPhonetic: 'KA-ram', exampleWordEn: 'Generosity', letterCategory: 'consonant' },
  { letter: 'ل', uppercase: 'ل', lowercase: 'ل', letterName: 'لام (Lām)', phoneticName: 'LAAM', ipa: '/l/', pronunciationRule: 'Alveolar lateral /l/.', exampleWordNative: 'لطيف', exampleWordPhonetic: 'la-TEEF', exampleWordEn: 'Kind / Friendly', letterCategory: 'consonant' },
  { letter: 'م', uppercase: 'م', lowercase: 'م', letterName: 'ميم (Mīm)', phoneticName: 'MEEM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'ماء / مرحباً', exampleWordPhonetic: 'MAA / MAR-ha-ban', exampleWordEn: 'Water / Hello', letterCategory: 'consonant' },
  { letter: 'ن', uppercase: 'ن', lowercase: 'ن', letterName: 'نون (Nūn)', phoneticName: 'NOON', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/.', exampleWordNative: 'نعم / نحن', exampleWordPhonetic: 'na-AM / NAH-nu', exampleWordEn: 'Yes / We', letterCategory: 'consonant' },
  { letter: 'و', uppercase: 'و', lowercase: 'و', letterName: 'واو (Wāw)', phoneticName: 'WAAW', ipa: '/w/ ~ /uː/', pronunciationRule: 'Long vowel /uː/ or consonant glide /w/.', exampleWordNative: 'واجب', exampleWordPhonetic: 'WAA-jib', exampleWordEn: 'Hospitality duty', letterCategory: 'vowel' },
  { letter: 'ي', uppercase: 'ي', lowercase: 'ي', letterName: 'ياء (Yā’)', phoneticName: 'YAA', ipa: '/j/ ~ /iː/', pronunciationRule: 'Long vowel /iː/ or palatal glide /j/.', exampleWordNative: 'يسار / يمين', exampleWordPhonetic: 'ya-SAAR / ya-MEEN', exampleWordEn: 'Left / Right', letterCategory: 'vowel' },
  { letter: 'ّ', uppercase: 'شدّة (ّ)', lowercase: 'ّ', letterName: 'شدّة (Shadda · Double Consonant)', phoneticName: 'Geminated Double', ipa: '/ː/', pronunciationRule: 'Doubles (geminates) the consonant it sits above for two full beats (e.g., تفضّل tafaddal).', exampleWordNative: 'تفضّل', exampleWordPhonetic: 'ta-FAD-dal', exampleWordEn: 'Please come in / Go ahead', isSpecialCharacter: true, letterCategory: 'double_consonant' }
];

// ============================================================================
// 7. HINDI DEVANAGARI ALPHABET (देवनागरी वर्णमाला: VOWELS, DIPHTHONGS & CONJUNCTS)
// ============================================================================
const HINDI_DEVANAGARI_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'अ', uppercase: 'अ', lowercase: 'अ', letterName: 'अ (Short A)', phoneticName: 'UH', ipa: '/ə/', pronunciationRule: 'Inherent short central vowel /ə/.', exampleWordNative: 'अतिथि (Atithi)', exampleWordPhonetic: 'a-TI-thi', exampleWordEn: 'Guest', letterCategory: 'vowel' },
  { letter: 'आ', uppercase: 'आ', lowercase: 'आ', letterName: 'आ (Long Ā)', phoneticName: 'AA', ipa: '/aː/', pronunciationRule: 'Long open vowel held twice as long as अ.', exampleWordNative: 'आप (Aap)', exampleWordPhonetic: 'AAP', exampleWordEn: 'You (formal)', letterCategory: 'double_vowel' },
  { letter: 'इ', uppercase: 'इ', lowercase: 'इ', letterName: 'इ / ई (I / Ī)', phoneticName: 'IH / EE', ipa: '/ɪ/ ~ /iː/', pronunciationRule: 'Short and long high front vowels.', exampleWordNative: 'इलाज (Ilaaj)', exampleWordPhonetic: 'i-LAAJ', exampleWordEn: 'Medical treatment', letterCategory: 'vowel' },
  { letter: 'उ', uppercase: 'उ', lowercase: 'उ', letterName: 'उ / ऊ (U / Ū)', phoneticName: 'OO', ipa: '/ʊ/ ~ /uː/', pronunciationRule: 'Short and long rounded back vowels.', exampleWordNative: 'उत्तर (Uttar)', exampleWordPhonetic: 'UT-tar', exampleWordEn: 'North / Answer', letterCategory: 'vowel' },
  { letter: 'ए', uppercase: 'ए', lowercase: 'ए', letterName: 'ए / ऐ (E / Ai Diphthong)', phoneticName: 'EH / AY', ipa: '/eː/ ~ /ɛː/', pronunciationRule: 'Mid-front vowel ए and compound diphthong ऐ.', exampleWordNative: 'एक (Ek)', exampleWordPhonetic: 'EK', exampleWordEn: 'One', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ओ', uppercase: 'ओ', lowercase: 'ओ', letterName: 'ओ / औ (O / Au Diphthong)', phoneticName: 'OH / AW', ipa: '/oː/ ~ /ɔː/', pronunciationRule: 'Rounded vowel ओ and compound diphthong औ.', exampleWordNative: 'और (Aur)', exampleWordPhonetic: 'AWR', exampleWordEn: 'And / More', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'क', uppercase: 'क', lowercase: 'क', letterName: 'क / ख (Ka / Kha)', phoneticName: 'KAH / KHAH', ipa: '/k/ ~ /kʰ/', pronunciationRule: 'Unaspirated क vs. aspirated ख velar stops.', exampleWordNative: 'कृपया / क्या', exampleWordPhonetic: 'KRI-pa-yaa / KYAA', exampleWordEn: 'Please / What', letterCategory: 'consonant' },
  { letter: 'ग', uppercase: 'ग', lowercase: 'ग', letterName: 'ग / घ (Ga / Gha)', phoneticName: 'GAH / GHAH', ipa: '/ɡ/ ~ /ɡʱ/', pronunciationRule: 'Voiced unaspirated ग vs. breathy-voiced घ.', exampleWordNative: 'गर्म (Garm)', exampleWordPhonetic: 'GARM', exampleWordEn: 'Hot / Warm', letterCategory: 'consonant' },
  { letter: 'च', uppercase: 'च', lowercase: 'च', letterName: 'च / ज (Cha / Ja)', phoneticName: 'CHAH / JAH', ipa: '/tʃ/ ~ /dʒ/', pronunciationRule: 'Palatal affricates.', exampleWordNative: 'चाय / जी हाँ', exampleWordPhonetic: 'CHAAY / JEE haan', exampleWordEn: 'Spiced tea / Yes (respectful)', letterCategory: 'consonant' },
  { letter: 'त', uppercase: 'त', lowercase: 'त', letterName: 'त / द / ध (Ta / Da / Dha)', phoneticName: 'TAH / DAH / DHAH', ipa: '/t̪/ ~ /d̪ʱ/', pronunciationRule: 'Dental stops with tongue tip against upper teeth.', exampleWordNative: 'धन्यवाद (Dhanyavaad)', exampleWordPhonetic: 'dhan-ya-VAAD', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
  { letter: 'न', uppercase: 'न', lowercase: 'न', letterName: 'न (Na)', phoneticName: 'NAH', ipa: '/n/', pronunciationRule: 'Dental/alveolar nasal.', exampleWordNative: 'नमस्ते (Namaste)', exampleWordPhonetic: 'na-mas-TEH', exampleWordEn: 'Hello / Greetings', letterCategory: 'consonant' },
  { letter: 'प', uppercase: 'प', lowercase: 'प', letterName: 'प / ब / भ / म (Labials)', phoneticName: 'PAH / BAH / MAH', ipa: '/p/ ~ /m/', pronunciationRule: 'Bilabial stops and nasal.', exampleWordNative: 'पानी / मैं', exampleWordPhonetic: 'PAA-nee / MAYN', exampleWordEn: 'Water / I', letterCategory: 'consonant' },
  { letter: 'स', uppercase: 'स', lowercase: 'स', letterName: 'स / श / ह (Sibilants & Ha)', phoneticName: 'SAH / SHAH / HAH', ipa: '/s/ ~ /ɦ/', pronunciationRule: 'Sibilants and voiced glottal fricative.', exampleWordNative: 'सेवा / हम', exampleWordPhonetic: 'SEH-vaa / HUM', exampleWordEn: 'Selfless service / We', letterCategory: 'consonant' },
  { letter: 'क्ष', uppercase: 'क्ष', lowercase: 'क्ष', letterName: 'संयुक्त व्यंजन (Conjuncts क्ष / त्र / ज्ञ)', phoneticName: 'KSHA / TRA / GYA', ipa: '/kʂə/', pronunciationRule: 'Compound double-consonant ligatures in Devanagari.', exampleWordNative: 'क्षमा करें', exampleWordPhonetic: 'KSHA-maa ka-ren', exampleWordEn: 'Excuse me / Pardon me', isSpecialCharacter: true, letterCategory: 'double_consonant' }
];

// ============================================================================
// 8. RUSSIAN CYRILLIC ALPHABET (РУССКИЙ АЛФАВИТ: А–Я + IOTATED VOWELS)
// ============================================================================
const RUSSIAN_CYRILLIC_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'А', uppercase: 'А', lowercase: 'а', letterName: 'А (A)', phoneticName: 'AH', ipa: '/a/', pronunciationRule: 'Open /a/ when stressed; reduces to /ɐ/ when unstressed.', exampleWordNative: 'Аптека', exampleWordPhonetic: 'ap-TYE-ka', exampleWordEn: 'Pharmacy', letterCategory: 'vowel' },
  { letter: 'Б', uppercase: 'Б', lowercase: 'б', letterName: 'Бэ (Be)', phoneticName: 'BEH', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop.', exampleWordNative: 'Большое спасибо', exampleWordPhonetic: 'bal-SHO-ye spa-SEE-ba', exampleWordEn: 'Thank you very much', letterCategory: 'consonant' },
  { letter: 'В', uppercase: 'В', lowercase: 'в', letterName: 'Вэ (Ve)', phoneticName: 'VEH', ipa: '/v/', pronunciationRule: 'Voiced labiodental /v/.', exampleWordNative: 'Вода', exampleWordPhonetic: 'va-DAH', exampleWordEn: 'Water', letterCategory: 'consonant' },
  { letter: 'Г', uppercase: 'Г', lowercase: 'г', letterName: 'Гэ (Ge)', phoneticName: 'GEH', ipa: '/ɡ/', pronunciationRule: 'Voiced velar /ɡ/.', exampleWordNative: 'Где', exampleWordPhonetic: 'GDYE', exampleWordEn: 'Where', letterCategory: 'consonant' },
  { letter: 'Д', uppercase: 'Д', lowercase: 'д', letterName: 'Дэ (De)', phoneticName: 'DEH', ipa: '/d/', pronunciationRule: 'Voiced dental /d/.', exampleWordNative: 'Да / Душа', exampleWordPhonetic: 'DAH / doo-SHAH', exampleWordEn: 'Yes / Soul', letterCategory: 'consonant' },
  { letter: 'Е', uppercase: 'Е', lowercase: 'е', letterName: 'Е / Ё (Ye / Yo Iotated)', phoneticName: 'YEH / YOH', ipa: '/je/ ~ /jo/', pronunciationRule: 'Palatalizing compound vowels /je/ and /jo/.', exampleWordNative: 'Если', exampleWordPhonetic: 'YES-lee', exampleWordEn: 'If', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'Ж', uppercase: 'Ж', lowercase: 'ж', letterName: 'Жэ (Zhe)', phoneticName: 'ZHEH', ipa: '/ʐ/', pronunciationRule: 'Retroflex voiced fricative like "s" in "treasure".', exampleWordNative: 'Жизнь', exampleWordPhonetic: 'ZHEEZN', exampleWordEn: 'Life', letterCategory: 'consonant' },
  { letter: 'З', uppercase: 'З', lowercase: 'з', letterName: 'Зэ (Ze)', phoneticName: 'ZEH', ipa: '/z/', pronunciationRule: 'Voiced alveolar /z/.', exampleWordNative: 'Здравствуйте', exampleWordPhonetic: 'ZDRA-stvooy-tye', exampleWordEn: 'Hello (formal)', letterCategory: 'consonant' },
  { letter: 'И', uppercase: 'И', lowercase: 'и', letterName: 'И / Й (I / Kratkoye)', phoneticName: 'EE / Y', ipa: '/i/ ~ /j/', pronunciationRule: 'High front vowel И and palatal glide Й.', exampleWordNative: 'Извините', exampleWordPhonetic: 'eez-vee-NEE-tye', exampleWordEn: 'Excuse me', letterCategory: 'vowel' },
  { letter: 'К', uppercase: 'К', lowercase: 'к', letterName: 'Ка (Ka)', phoneticName: 'KAH', ipa: '/k/', pronunciationRule: 'Unaspirated /k/.', exampleWordNative: 'Как дела?', exampleWordPhonetic: 'kak dye-LAH', exampleWordEn: 'How are you?', letterCategory: 'consonant' },
  { letter: 'Л', uppercase: 'Л', lowercase: 'л', letterName: 'Эль (El)', phoneticName: 'EL', ipa: '/ɫ/ ~ /lʲ/', pronunciationRule: 'Dark velarized /ɫ/ or soft palatalized /lʲ/.', exampleWordNative: 'Люди', exampleWordPhonetic: 'LYU-dee', exampleWordEn: 'People', letterCategory: 'consonant' },
  { letter: 'М', uppercase: 'М', lowercase: 'м', letterName: 'Эм (Em)', phoneticName: 'EM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'Мы / Медленно', exampleWordPhonetic: 'MY / MYED-lyen-na', exampleWordEn: 'We / Slowly', letterCategory: 'consonant' },
  { letter: 'Н', uppercase: 'Н', lowercase: 'н', letterName: 'Эн (En)', phoneticName: 'EN', ipa: '/n/', pronunciationRule: 'Dental nasal /n/.', exampleWordNative: 'Нам нужна помощь', exampleWordPhonetic: 'nam noozh-NAH PO-mashch', exampleWordEn: 'We need help', letterCategory: 'consonant' },
  { letter: 'О', uppercase: 'О', lowercase: 'о', letterName: 'О (O)', phoneticName: 'OH', ipa: '/o/', pronunciationRule: 'Pronounced /o/ when stressed; reduces to /a/ when unstressed (akanye).', exampleWordNative: 'Очень', exampleWordPhonetic: 'O-chen', exampleWordEn: 'Very', letterCategory: 'vowel' },
  { letter: 'П', uppercase: 'П', lowercase: 'п', letterName: 'Пэ (Pe)', phoneticName: 'PEH', ipa: '/p/', pronunciationRule: 'Unaspirated bilabial /p/.', exampleWordNative: 'Пожалуйста', exampleWordPhonetic: 'pa-ZHAH-loo-sta', exampleWordEn: 'Please / You are welcome', letterCategory: 'consonant' },
  { letter: 'Р', uppercase: 'Р', lowercase: 'р', letterName: 'Эр (Er)', phoneticName: 'ER', ipa: '/r/', pronunciationRule: 'Rolled alveolar trill /r/.', exampleWordNative: 'Россия', exampleWordPhonetic: 'ra-SEE-ya', exampleWordEn: 'Russia', letterCategory: 'consonant' },
  { letter: 'С', uppercase: 'С', lowercase: 'с', letterName: 'Эс (Es)', phoneticName: 'ES', ipa: '/s/', pronunciationRule: 'Voiceless dental sibilant /s/.', exampleWordNative: 'Спасибо', exampleWordPhonetic: 'spa-SEE-ba', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
  { letter: 'Т', uppercase: 'Т', lowercase: 'т', letterName: 'Тэ (Te)', phoneticName: 'TEH', ipa: '/t/', pronunciationRule: 'Unaspirated dental /t/.', exampleWordNative: 'Туалет', exampleWordPhonetic: 'too-a-LYET', exampleWordEn: 'Restroom', letterCategory: 'consonant' },
  { letter: 'У', uppercase: 'У', lowercase: 'у', letterName: 'У (U)', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Rounded high back /u/.', exampleWordNative: 'Улица', exampleWordPhonetic: 'OO-lee-tsa', exampleWordEn: 'Street', letterCategory: 'vowel' },
  { letter: 'Ч', uppercase: 'Ч', lowercase: 'ч', letterName: 'Че / Ш / Щ (Sibilants)', phoneticName: 'CHEH / SHAH / SHCHAH', ipa: '/tɕ/ ~ /ɕː/', pronunciationRule: 'Palatal affricate Ч, retroflex Ш, and long soft double fricative Щ (/ɕː/).', exampleWordNative: 'Что / Чай', exampleWordPhonetic: 'SHTO / CHAY', exampleWordEn: 'What / Tea', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'Ю', uppercase: 'Ю', lowercase: 'ю', letterName: 'Ю / Я (Yu / Ya Iotated)', phoneticName: 'YOO / YAH', ipa: '/ju/ ~ /ja/', pronunciationRule: 'Iotated double-sound vowels /ju/ and /ja/.', exampleWordNative: 'Я (Ya)', exampleWordPhonetic: 'YAH', exampleWordEn: 'I (pronoun)', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];

const SPECIAL_ALPHABET_ADDITIONS_BY_LANG: Record<string, AlphabetLetterEntry[]> = {
  DE: [
    { letter: 'Ä', uppercase: 'Ä', lowercase: 'ä', letterName: 'Ä (Umlaut)', phoneticName: 'EH', ipa: '/ɛː/', pronunciationRule: 'Open front vowel like "e" in "bed" held longer.', exampleWordNative: 'Ärztin', exampleWordPhonetic: 'EHRTS-tin', exampleWordEn: 'Doctor (female)', isSpecialCharacter: true, letterCategory: 'double_vowel' },
    { letter: 'Ö', uppercase: 'Ö', lowercase: 'ö', letterName: 'Ö (Umlaut)', phoneticName: 'OE', ipa: '/øː/', pronunciationRule: 'Say "eh" while rounding your lips into an "o" shape.', exampleWordNative: 'Schön', exampleWordPhonetic: 'SHURN', exampleWordEn: 'Beautiful / Nice', isSpecialCharacter: true, letterCategory: 'double_vowel' },
    { letter: 'Ü', uppercase: 'Ü', lowercase: 'ü', letterName: 'Ü (Umlaut)', phoneticName: 'UE', ipa: '/yː/', pronunciationRule: 'Say "ee" while rounding your lips into an "oo" shape.', exampleWordNative: 'Für', exampleWordPhonetic: 'FYOOR', exampleWordEn: 'For', isSpecialCharacter: true, letterCategory: 'double_vowel' },
    { letter: 'ß', uppercase: 'ẞ', lowercase: 'ß', letterName: 'Eszett (scharfes S)', phoneticName: 'ehs-TSET', ipa: '/s/', pronunciationRule: 'Voiceless sharp double-s sound after long vowels and diphthongs.', exampleWordNative: 'Straße', exampleWordPhonetic: 'SHTRAH-suh', exampleWordEn: 'Street', isSpecialCharacter: true, letterCategory: 'double_consonant' },
    { letter: 'Sch', uppercase: 'Sch', lowercase: 'sch', letterName: 'Sch (Trigraph)', phoneticName: 'SH', ipa: '/ʃ/', pronunciationRule: 'German consonant cluster pronounced like English "sh".', exampleWordNative: 'Schule / Schön', exampleWordPhonetic: 'SHOO-luh / SHURN', exampleWordEn: 'School / Nice', isSpecialCharacter: true, letterCategory: 'double_consonant' },
    { letter: 'Ei', uppercase: 'Ei', lowercase: 'ei', letterName: 'Diphthong Ei / Eu', phoneticName: 'EYE / OY', ipa: '/aɪ/ ~ /ɔʏ/', pronunciationRule: 'German "ei" is always pronounced "eye" (/aɪ/); "eu/äu" is pronounced "oy" (/ɔʏ/).', exampleWordNative: 'Eins / Freund', exampleWordPhonetic: 'AYNS / FROYNT', exampleWordEn: 'One / Friend', isSpecialCharacter: true, letterCategory: 'double_vowel' }
  ],
  FR: [
    { letter: 'Ç', uppercase: 'Ç', lowercase: 'ç', letterName: 'C cédille', phoneticName: 'seh seh-DEE', ipa: '/s/', pronunciationRule: 'Forces C to sound like a soft /s/ before a, o, u.', exampleWordNative: 'Français', exampleWordPhonetic: 'frahn-SEH', exampleWordEn: 'French', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
    { letter: 'É', uppercase: 'É', lowercase: 'é', letterName: 'E accent aigu', phoneticName: 'eh ak-sahn teh-GYU', ipa: '/e/', pronunciationRule: 'Closed crisp /e/ like "ay" in "say" without glide.', exampleWordNative: 'Café', exampleWordPhonetic: 'ka-FEH', exampleWordEn: 'Coffee / Café', isSpecialCharacter: true, letterCategory: 'vowel' },
    { letter: 'È', uppercase: 'È', lowercase: 'è', letterName: 'E accent grave', phoneticName: 'eh ak-sahn GRAHV', ipa: '/ɛ/', pronunciationRule: 'Open /ɛ/ vowel like "e" in "bet".', exampleWordNative: 'Très', exampleWordPhonetic: 'TREH', exampleWordEn: 'Very', isSpecialCharacter: true, letterCategory: 'vowel' },
    { letter: 'Œ', uppercase: 'Œ', lowercase: 'œ', letterName: 'E dans l’O', phoneticName: 'uh dahn LOH', ipa: '/œ/', pronunciationRule: 'Rounded mid-front vowel ligature.', exampleWordNative: 'Cœur', exampleWordPhonetic: 'KUR', exampleWordEn: 'Heart', isSpecialCharacter: true, letterCategory: 'double_vowel' },
    { letter: 'Ou', uppercase: 'Ou', lowercase: 'ou', letterName: 'Digraphe Ou / Eau', phoneticName: 'OO / OH', ipa: '/u/ ~ /o/', pronunciationRule: 'French vowel digraphs: "ou" = /u/ (bonjour), "eau/au" = /o/ (eau).', exampleWordNative: 'Bonjour / Où', exampleWordPhonetic: 'bohn-ZHOOR / OO', exampleWordEn: 'Hello / Where', isSpecialCharacter: true, letterCategory: 'double_vowel' }
  ],
  IT: [
    { letter: 'Gli', uppercase: 'Gli', lowercase: 'gli', letterName: 'Trigramma Gli', phoneticName: 'LYEE', ipa: '/ʎ/', pronunciationRule: 'Palatal lateral approximant like "lli" in "million".', exampleWordNative: 'Famiglia', exampleWordPhonetic: 'fah-MEE-lyah', exampleWordEn: 'Family', isSpecialCharacter: true, letterCategory: 'double_consonant' },
    { letter: 'Gn', uppercase: 'Gn', lowercase: 'gn', letterName: 'Digramma Gn', phoneticName: 'NYEH', ipa: '/ɲ/', pronunciationRule: 'Palatal nasal identical to Spanish Ñ.', exampleWordNative: 'Bagno / Ogni', exampleWordPhonetic: 'BAH-nyoh / OH-nyee', exampleWordEn: 'Bathroom / Every', isSpecialCharacter: true, letterCategory: 'double_consonant' },
    { letter: 'Zz', uppercase: 'Zz', lowercase: 'zz', letterName: 'Doppie Consonanti (tt / ll / zz)', phoneticName: 'Geminate Double', ipa: '/tː/ ~ /tsː/', pronunciationRule: 'Italian double consonants are held distinctly longer than single consonants (pizza, bello, tutto).', exampleWordNative: 'Grazie / Bello', exampleWordPhonetic: 'GRAH-tsyeh / BEHL-loh', exampleWordEn: 'Thank you / Beautiful', isSpecialCharacter: true, letterCategory: 'double_consonant' }
  ],
  PT: [
    { letter: 'Ã', uppercase: 'Ã', lowercase: 'ã', letterName: 'A til / Õ til (Nasal Diphthongs)', phoneticName: 'AHNG / OWNG', ipa: '/ɐ̃/ ~ /ɐ̃w̃/', pronunciationRule: 'Nasalized vowels and diphthongs (ão, õe) signature of Portuguese.', exampleWordNative: 'Manhã / Não', exampleWordPhonetic: 'mah-NYAHNG / NOWNG', exampleWordEn: 'Morning / No', isSpecialCharacter: true, letterCategory: 'double_vowel' },
    { letter: 'Ç', uppercase: 'Ç', lowercase: 'ç', letterName: 'C cedilha', phoneticName: 'seh seh-DEE-lyah', ipa: '/s/', pronunciationRule: 'Pronounced as /s/ before a, o, u.', exampleWordNative: 'Coração', exampleWordPhonetic: 'koh-rah-SOWNG', exampleWordEn: 'Heart', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
    { letter: 'Nh', uppercase: 'Nh', lowercase: 'nh', letterName: 'Dígrafo Nh / Lh', phoneticName: 'NYEH / LYEH', ipa: '/ɲ/ ~ /ʎ/', pronunciationRule: 'Portuguese palatal digraphs "nh" (/ɲ/) and "lh" (/ʎ/).', exampleWordNative: 'Banheiro / Obrigado', exampleWordPhonetic: 'bah-NYAY-roo', exampleWordEn: 'Bathroom', isSpecialCharacter: true, letterCategory: 'double_consonant' }
  ],
  NL: DUTCH_SPECIAL_LETTERS
};

// ============================================================================
// HANGUL UNICODE SYLLABIC DECOMPOSITION HELPERS (FOR KOREAN ALPHABET FILTERING)
// ============================================================================
const HANGUL_INITIALS = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];
const HANGUL_VOWELS = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'
];
const HANGUL_FINALS = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];

export function decomposeHangulChar(ch: string): {
  initial: string;
  vowel: string;
  final: string;
} | null {
  if (!ch) return null;
  const code = ch.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return null;
  const offset = code - 0xac00;
  const initialIdx = Math.floor(offset / 588);
  const vowelIdx = Math.floor((offset % 588) / 28);
  const finalIdx = offset % 28;
  return {
    initial: HANGUL_INITIALS[initialIdx] || '',
    vowel: HANGUL_VOWELS[vowelIdx] || '',
    final: HANGUL_FINALS[finalIdx] || ''
  };
}

/**
 * Checks if a dictionary entry's native word (or English word when in Source Mode)
 * matches the selected script letter—including Ukrainian Cyrillic (А–Я + Ґ Є І Ї ДЖ ДЗ),
 * Korean Hangul initial/medial/final Jamo, Hebrew Alef-Bet, Japanese Kana rows, etc.
 */
export function doesWordMatchAlphabetLetter(
  wordText: string,
  selectedLetter: string,
  langCode: string,
  mode: 'target' | 'source' = 'target'
): boolean {
  if (!selectedLetter || selectedLetter === 'ALL') return true;
  const cleaned = (wordText || '').replace(/^[¡!¿?.,;:"“”'()[\]\s]+/, '').trim();
  if (!cleaned) return false;

  if (mode === 'source' || langCode.toUpperCase() === 'EN') {
    const tokens = cleaned
      .split(/[\s/,()-]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    return (
      cleaned.charAt(0).toUpperCase() === selectedLetter.toUpperCase() ||
      tokens.some((tok) => tok.charAt(0).toUpperCase() === selectedLetter.toUpperCase())
    );
  }

  const code = langCode.toUpperCase();

  // Korean Hangul Jamo matching (matches initial consonant of first syllable OR any syllable containing that Jamo)
  if (code === 'KO') {
    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i];
      if (ch === selectedLetter) return true;
      const dec = decomposeHangulChar(ch);
      if (dec) {
        if (i === 0 && (dec.initial === selectedLetter || dec.vowel === selectedLetter)) {
          return true;
        }
        if (
          dec.initial === selectedLetter ||
          dec.vowel === selectedLetter ||
          dec.final === selectedLetter
        ) {
          return true;
        }
      }
    }
    return false;
  }

  // Japanese Kana / Kanji phonetic matching (matches Hiragana or paired Katakana)
  if (code === 'JA') {
    if (cleaned.includes(selectedLetter)) return true;
    const kanaEntry = COMPLETE_JAPANESE_KANA_ALPHABET.find(
      (k) => k.letter === selectedLetter || k.lowercase === selectedLetter
    );
    if (
      kanaEntry &&
      (cleaned.includes(kanaEntry.letter) ||
        cleaned.includes(kanaEntry.lowercase) ||
        cleaned.includes(kanaEntry.exampleWordNative.split(' ')[0]))
    ) {
      return true;
    }
    return false;
  }

  // Chinese Pinyin / Tone / Character matching
  if (code === 'ZH') {
    const cleanTarget = selectedLetter.replace(/\s*\(.*?\)\s*/g, '').toLowerCase();
    return cleaned.toLowerCase().includes(cleanTarget);
  }

  // Arabic Abjad & Shadda matching
  if (code === 'AR') {
    if (selectedLetter === 'ا' && ['أ', 'إ', 'آ', 'ا'].includes(cleaned.charAt(0))) {
      return true;
    }
    return cleaned.includes(selectedLetter);
  }

  // Hebrew Alef-Bet matching
  if (code === 'HE' || code === 'IL') {
    return (
      cleaned.startsWith(selectedLetter) ||
      cleaned.includes(selectedLetter)
    );
  }

  // Ukrainian Cyrillic (А–Я + Ґ, Є, І, Ї, Щ, Ь + digraphs ДЖ, ДЗ) & Russian/Hindi
  if (code === 'UK' || code === 'UA' || code === 'HI' || code === 'RU') {
    const upperCleaned = cleaned.toUpperCase();
    const upperTarget = selectedLetter.toUpperCase();
    if (upperTarget.length > 1 || upperTarget === 'Ь' || upperTarget === 'Ъ' || upperTarget === 'Ы') {
      return upperCleaned.includes(upperTarget);
    }
    const wordTokens = upperCleaned
      .split(/[\s/,()-]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    return (
      upperCleaned.startsWith(upperTarget) ||
      wordTokens.some((tok) => tok.startsWith(upperTarget)) ||
      upperCleaned.includes(upperTarget)
    );
  }

  // European multi-character digraphs/diphthongs (Ch, Ll, Rr, Ue, Ie, Sch, Ei, Ou, Gli, Gn, Zz, Nh, IJ, Oe, Ui, Eu)
  if (
    selectedLetter.length > 1 ||
    ['Ñ', 'Ä', 'Ö', 'Ü', 'ß', 'Ç', 'É', 'È', 'Œ', 'Ã'].includes(selectedLetter)
  ) {
    return cleaned.toLowerCase().includes(selectedLetter.toLowerCase());
  }

  const firstUpper = cleaned.charAt(0).toUpperCase();
  const normalizedFirst =
    ['Á', 'À', 'Â'].includes(firstUpper)
      ? 'A'
      : ['É', 'È', 'Ê'].includes(firstUpper) && code !== 'FR'
        ? 'E'
        : ['Í', 'Ì', 'Î'].includes(firstUpper)
          ? 'I'
          : ['Ó', 'Ò', 'Ô'].includes(firstUpper)
            ? 'O'
            : ['Ú', 'Ù', 'Û'].includes(firstUpper)
              ? 'U'
              : firstUpper;

  return normalizedFirst === selectedLetter.toUpperCase();
}

/**
 * Returns the authentic native-script alphabet (including double consonants & compound vowels)
 * for any of the GlobalPulse languages (including Ukrainian UK, Hebrew HE, Korean KO, etc.),
 * or the English Source A–Z alphabet when requested.
 */
export function getLanguageAlphabet(
  langCode: string,
  mode: 'target' | 'source' = 'target'
): AlphabetLetterEntry[] {
  if (mode === 'source') {
    return ENGLISH_SOURCE_ALPHABET;
  }

  const code = (langCode || 'ES').toUpperCase();
  if (code === 'EN') return ENGLISH_SOURCE_ALPHABET;
  if (code === 'ES') return SPANISH_ALPHABET;
  if (code === 'UK' || code === 'UA') return UKRAINIAN_CYRILLIC_ALPHABET;
  if (code === 'HE' || code === 'IL') return HEBREW_ALEFBET_ALPHABET;
  if (code === 'KO') return KOREAN_HANGUL_ALPHABET;
  if (code === 'JA') return COMPLETE_JAPANESE_KANA_ALPHABET;
  if (code === 'ZH') return COMPLETE_CHINESE_PINYIN_ALPHABET;
  if (code === 'AR') return COMPLETE_ARABIC_ABJAD_ALPHABET;
  if (code === 'HI') return HINDI_DEVANAGARI_ALPHABET;
  if (code === 'RU') return COMPLETE_RUSSIAN_CYRILLIC_ALPHABET;

  // European Latin-script languages (FR, DE, IT, PT, NL) with their authentic native letter names, culturally relevant words, digraphs, umlauts & double vowels/consonants
  const culturalBase =
    EUROPEAN_CULTURAL_BASE_LETTERS[code as keyof typeof EUROPEAN_CULTURAL_BASE_LETTERS];
  const baseLetters: AlphabetLetterEntry[] = culturalBase
    ? culturalBase.map((l) => ({
        letter: l.letter,
        uppercase: l.letter.toUpperCase(),
        lowercase: l.letter.toLowerCase(),
        letterName: l.letterName,
        phoneticName: l.phoneticName,
        ipa: l.ipa,
        pronunciationRule: l.pronunciationRule,
        exampleWordNative: l.exampleWordNative,
        exampleWordPhonetic: l.exampleWordPhonetic,
        exampleWordEn: l.exampleWordEn,
        letterCategory: l.letterCategory
      }))
    : SPANISH_ALPHABET.filter((l) => !l.isSpecialCharacter).map((l) => ({
        ...l,
        pronunciationRule: `${code} standard phonetic articulation for letter ${l.uppercase}.`
      }));

  const specials = SPECIAL_ALPHABET_ADDITIONS_BY_LANG[code] || [];
  return [...baseLetters, ...specials];
}

/**
 * Comprehensive multi-POS lexicon templates so EVERY language hub has rich offline entries across
 * Noun, Verb, Adjective, Pronoun, Adverb, Conjunction, Preposition, Expression, Phrase, and Question,
 * including words with double consonants and compound vowels.
 */
const BASE_SUPPLEMENTAL_POS_TEMPLATES: SupplementalPosTemplate[] = [
  // PRONOUNS
  {
    key: 'pronoun-i',
    pos: 'Pronoun',
    cefr: 'A1',
    category: 'Core Pronouns',
    en: 'I (first-person singular subject pronoun)',
    grammarNote: 'Subject pronoun; often omitted in pro-drop languages like Spanish and Italian unless adding emphasis.',
    exampleEn: 'I speak a little more every day.',
    byLang: {
      ES: { native: 'Yo', phonetic: 'YOH', ipa: '/ʝo/', exampleNative: 'Yo hablo un poco más cada día.', examplePhonetic: 'YOH AH-bloh oon POH-koh mahs KAH-dah DEE-ah' },
      FR: { native: 'Je', phonetic: 'ZHUH', ipa: '/ʒə/', exampleNative: 'Je parle un peu plus chaque jour.', examplePhonetic: 'zhuh PARL uhn puh ploo shahk ZHOOR' },
      DE: { native: 'Ich', phonetic: 'IKH', ipa: '/ɪç/', exampleNative: 'Ich spreche jeden Tag ein bisschen mehr.', examplePhonetic: 'ikh SHPREH-kheh YEH-den tahk ayn BIS-khen mehr' },
      IT: { native: 'Io', phonetic: 'EE-oh', ipa: '/ˈi.o/', exampleNative: 'Io parlo un po’ di più ogni giorno.', examplePhonetic: 'EE-oh PAHR-loh oon poh dee pyoo OH-nyee JOHR-noh' },
      PT: { native: 'Eu', phonetic: 'EH-oo', ipa: '/ew/', exampleNative: 'Eu falo um pouco mais todos os dias.', examplePhonetic: 'eh-oo FAH-loo oong POH-koo mahys TOH-dooz ooz JEE-ahs' },
      JA: { native: '私 (わたし)', phonetic: 'wah-TAH-shee', ipa: '/wa.ta.ɕi/', exampleNative: '私は毎日少しずつ話します。', examplePhonetic: 'wah-tah-shee wah mahy-nee-chee soo-koh-shee zoo-tsoo hah-nah-shee-mahs' },
      KO: { native: '저 (Jeo)', phonetic: 'JEO', ipa: '/tɕʌ/', exampleNative: '저는 매일 조금씩 더 말해요.', examplePhonetic: 'jeo-neun mae-il jo-geum-ssik deo mal-hae-yo' },
      ZH: { native: '我 (Wǒ)', phonetic: 'WOH', ipa: '/wɔ˨˩˦/', exampleNative: '我每天多说一点。', examplePhonetic: 'wǒ měi-tiān duō shuō yī-diǎn' },
      AR: { native: 'أنا (Ana)', phonetic: 'AH-na', ipa: '/ˈʔa.naː/', exampleNative: 'أنا أتحدث قليلاً أكثر كل يوم.', examplePhonetic: 'AH-na a-ta-HAD-dath qa-LEE-lan AK-thar kul yawm' },
      HI: { native: 'मैं (Main)', phonetic: 'MAYN', ipa: '/mɛ̃ː/', exampleNative: 'मैं हर दिन थोड़ा और बोलता हूँ।', examplePhonetic: 'mayn har din THOH-rah awr BOHL-tah hoon' },
      RU: { native: 'Я (Ya)', phonetic: 'YAH', ipa: '/ja/', exampleNative: 'Я говорю немного больше каждый день.', examplePhonetic: 'yah ga-va-RYU neem-NO-ga BOL-she KAZH-dyy dyen' }
    }
  },
  {
    key: 'pronoun-we',
    pos: 'Pronoun',
    cefr: 'A1',
    category: 'Core Pronouns',
    en: 'We / Us (first-person plural pronoun)',
    grammarNote: 'Used for inclusive group actions and collaborative statements.',
    exampleEn: 'We are learning the local language and culture.',
    byLang: {
      ES: { native: 'Nosotros', phonetic: 'noh-SOH-trohs', ipa: '/noˈso.tɾos/', exampleNative: 'Nosotros aprendemos el idioma y la cultura local.', examplePhonetic: 'noh-SOH-trohs ah-prehn-DEH-mohs ehl ee-DYOH-mah ee lah kool-TOO-rah loh-KAHL' },
      FR: { native: 'Nous', phonetic: 'NOO', ipa: '/nu/', exampleNative: 'Nous apprenons la langue et la culture locales.', examplePhonetic: 'noo za-pruh-NOHN lah lahng eh lah kool-TOOR loh-KAHL' },
      DE: { native: 'Wir', phonetic: 'VEER', ipa: '/viːɐ̯/', exampleNative: 'Wir lernen die lokale Sprache und Kultur.', examplePhonetic: 'veer LEHR-nen dee loh-KAH-luh SHPRAH-khuh oont kool-TOOR' },
      IT: { native: 'Noi', phonetic: 'NOY', ipa: '/noi/', exampleNative: 'Noi impariamo la lingua e la cultura locale.', examplePhonetic: 'noy eem-pah-RYAH-moh lah LEEN-gwah eh lah kool-TOO-rah loh-KAH-leh' },
      PT: { native: 'Nós', phonetic: 'NOHSH', ipa: '/nɔs/', exampleNative: 'Nós aprendemos a língua e a cultura local.', examplePhonetic: 'nohsh ah-prehn-DEH-moosh ah LEEN-gwah ee ah kool-TOO-rah loh-KAHL' },
      JA: { native: '私たち (わたしたち)', phonetic: 'wah-tah-shee-TAH-chee', ipa: '/wa.ta.ɕi.ta.tɕi/', exampleNative: '私たちは現地の言語と文化を学んでいます。', examplePhonetic: 'wah-tah-shee-tah-chee wah gen-chee noh gen-goh toh boon-kah oh mah-nahn-deh ee-mahs' },
      KO: { native: '우리 (Uri)', phonetic: 'OO-ree', ipa: '/u.ɾi/', exampleNative: '우리는 현지 언어와 문화를 배우고 있습니다.', examplePhonetic: 'oo-ree-neun hyeon-ji eon-eo-wa mun-hwa-reul bae-oo-go eet-seum-ni-da' },
      ZH: { native: '我们 (Wǒmen)', phonetic: 'WOH-men', ipa: '/wɔ˨˩.mən/', exampleNative: '我们正在学习当地的语言和文化。', examplePhonetic: 'wǒ-men zhèng-zài xué-xí dāng-dì de yǔ-yán hé wén-huà' },
      AR: { native: 'نحن (Nahnu)', phonetic: 'NAH-nu', ipa: '/ˈnaħ.nu/', exampleNative: 'نحن نتعلم اللغة والثقافة المحلية.', examplePhonetic: 'NAH-nu na-ta-AL-lam al-LU-ghah wal-tha-QAA-fah al-ma-hal-LEE-yah' },
      HI: { native: 'हम (Ham)', phonetic: 'HUM', ipa: '/ɦəm/', exampleNative: 'हम स्थानीय भाषा और संस्कृति सीख रहे हैं।', examplePhonetic: 'hum sthaa-NEE-ya BHAA-shaa awr sans-KRI-ti seekh ra-heh hayn' },
      RU: { native: 'Мы (My)', phonetic: 'MY', ipa: '/mɨ/', exampleNative: 'Мы изучаем местный язык и культуру.', examplePhonetic: 'my ee-zoo-CHA-yem MYEST-nyy ya-ZYK ee kool-TOO-roo' }
    }
  },
  {
    key: 'pronoun-you-polite',
    pos: 'Pronoun',
    cefr: 'A1',
    category: 'Core Pronouns',
    en: 'You (formal / respectful address)',
    grammarNote: 'Essential in formal hospitality, elders, and professional interactions.',
    exampleEn: 'Do you need any assistance today?',
    byLang: {
      ES: { native: 'Usted', phonetic: 'oos-TEHD', ipa: '/usˈteð/', exampleNative: '¿Necesita usted ayuda hoy?', examplePhonetic: 'neh-seh-SEE-tah oos-TEHD ah-YOO-dah oy' },
      FR: { native: 'Vous', phonetic: 'VOO', ipa: '/vu/', exampleNative: 'Avez-vous besoin d’aide aujourd’hui ?', examplePhonetic: 'ah-veh voo buh-ZWAN dehd oh-zhoor-DWEE' },
      DE: { native: 'Sie', phonetic: 'ZEE', ipa: '/ziː/', exampleNative: 'Brauchen Sie heute Hilfe?', examplePhonetic: 'BROW-khen zee HOY-tuh HIL-fuh' },
      IT: { native: 'Lei', phonetic: 'LAY', ipa: '/ˈlɛi/', exampleNative: 'Ha bisogno di aiuto oggi?', examplePhonetic: 'ah bee-ZOH-nyoh dee ah-YOO-toh OH-jee' },
      PT: { native: 'O senhor / A senhora', phonetic: 'oo see-NYOHR', ipa: '/u siˈɲoɾ/', exampleNative: 'O senhor precisa de ajuda hoje?', examplePhonetic: 'oo see-NYOHR preh-SEE-zah dee ah-ZHOO-dah OH-zhee' },
      JA: { native: 'あなた (お客様)', phonetic: 'o-kya-ku-sa-ma', ipa: '/o.kʲa.kɯ.sa.ma/', exampleNative: '本日何かお手伝いしましょうか？', examplePhonetic: 'hon-ji-tsu na-ni-ka o-te-tsu-da-i shi-ma-shō ka' },
      KO: { native: '선생님 / 고객님', phonetic: 'seon-saeng-nim', ipa: '/sʌn.sɛŋ.nim/', exampleNative: '오늘 도움이 필요하신가요?', examplePhonetic: 'o-neul do-um-i pil-yo-ha-sin-ga-yo' },
      ZH: { native: '您 (Nín)', phonetic: 'NEEN', ipa: '/nin˧˥/', exampleNative: '您今天需要帮助吗？', examplePhonetic: 'nín jīn-tiān xū-yào bāng-zhù ma' },
      AR: { native: 'حضرتك (Ḥaḍratuk)', phonetic: 'had-RA-tuk', ipa: '/ħadˤ.ra.tuk/', exampleNative: 'هل تحتاج حضرتك إلى مساعدة اليوم؟', examplePhonetic: 'hal tah-TAAJ had-ra-tuk i-laa mu-SAA-a-dah al-yawm' },
      HI: { native: 'आप (Aap)', phonetic: 'AAP', ipa: '/aːp/', exampleNative: 'क्या आपको आज किसी सहायता की आवश्यकता है?', examplePhonetic: 'kyaa AAP-koh aaj ki-see sa-HAA-ya-taa kee aa-vash-yak-taa hay' },
      RU: { native: 'Вы (Vy)', phonetic: 'VY', ipa: '/vɨ/', exampleNative: 'Вам нужна помощь сегодня?', examplePhonetic: 'vam noozh-NAH PO-mashch sye-VOD-nya' }
    }
  },
  // ADJECTIVES (INCLUDING KOREAN DOUBLE CONSONANTS ㄲ, ㄸ, ㅃ, ㅆ, ㅉ)
  {
    key: 'adj-important',
    pos: 'Adjective',
    cefr: 'A2',
    category: 'Descriptions',
    en: 'Kind / Friendly / Welcoming',
    grammarNote: 'Agrees in gender and number with the noun modified in Romance and Slavic languages.',
    exampleEn: 'The people in this neighborhood are very friendly.',
    byLang: {
      ES: { native: 'Amable', phonetic: 'ah-MAH-bleh', ipa: '/aˈma.βle/', exampleNative: 'La gente de este barrio es muy amable.', examplePhonetic: 'lah HEHN-teh deh EHS-teh BAH-rryoh ehs mwee ah-MAH-bleh' },
      FR: { native: 'Aimable', phonetic: 'eh-MAH-bluh', ipa: '/ɛ.mabl/', exampleNative: 'Les gens de ce quartier sont très aimables.', examplePhonetic: 'leh zhahn duh suh kar-TYEH sohn treh zeh-MAH-bluh' },
      DE: { native: 'Freundlich', phonetic: 'FROYNT-likh', ipa: '/ˈfʁɔʏnt.lɪç/', exampleNative: 'Die Menschen in diesem Viertel sind sehr freundlich.', examplePhonetic: 'dee MEN-shen in DEE-zem FEER-tel zint zehr FROYNT-likh' },
      IT: { native: 'Gentile', phonetic: 'jehn-TEE-leh', ipa: '/dʒenˈti.le/', exampleNative: 'Le persone in questo quartiere sono molto gentili.', examplePhonetic: 'leh pehr-SOH-neh een KWEHS-toh kwahr-TYEH-reh SOH-noh MOHL-toh jehn-TEE-lee' },
      PT: { native: 'Amigável', phonetic: 'ah-mee-GAH-vehl', ipa: '/a.miˈɡa.vɛw/', exampleNative: 'As pessoas deste bairro são muito amigáveis.', examplePhonetic: 'ahsh peh-SOH-ahsh DEHSH-tee BAHY-rroo sowng MWEEN-too ah-mee-GAH-vaysh' },
      JA: { native: '親切 (しんせつ)', phonetic: 'sheen-SEH-tsoo', ipa: '/ɕiɴ.se.tsɯ/', exampleNative: 'この街の人々はとても親切です。', examplePhonetic: 'koh-noh mah-chee noh hee-toh-bee-toh wah toh-teh-moh sheen-seh-tsoo dehs' },
      KO: { native: '친절한 (Chinjeolhan)', phonetic: 'cheen-JEOL-hahn', ipa: '/tɕʰin.dʑʌl.han/', exampleNative: '이 동네 사람들은 매우 친절합니다.', examplePhonetic: 'ee dong-neh sa-ram-deul-eun mae-oo cheen-jeol-ham-ni-da' },
      ZH: { native: '友好 (Yǒuhǎo)', phonetic: 'YOH-how', ipa: '/joʊ˨˩.xaʊ˨˩˦/', exampleNative: '这个社区的人们非常友好。', examplePhonetic: 'zhè-ge shè-qū de rén-men fēi-cháng yǒu-hǎo' },
      AR: { native: 'لطيف (Lateef)', phonetic: 'la-TEEF', ipa: '/la.ˈtˤiːf/', exampleNative: 'الناس في هذا الحي لطيفون جداً.', examplePhonetic: 'al-NAAS fee HAA-dhaa al-hayy la-tee-FOON JID-dan' },
      HI: { native: 'दयालु (Dayalu)', phonetic: 'dah-YAA-loo', ipa: '/d̪ə.jaː.lʊ/', exampleNative: 'इस मोहल्ले के लोग बहुत दयालु हैं।', examplePhonetic: 'is moh-HAL-leh keh lohg bah-HOOT dah-YAA-loo hayn' },
      RU: { native: 'Доброжелательный', phonetic: 'da-bra-zhe-LAH-tyel-nyy', ipa: '/də.brə.ʐɨ.ˈla.tʲɪlʲ.nɨj/', exampleNative: 'Люди в этом районе очень доброжелательные.', examplePhonetic: 'LYU-dee v EH-tam ra-YO-nye O-chen da-bra-zhe-LAH-tyel-ny-ye' }
    }
  },
  {
    key: 'adj-warm-double-consonant',
    pos: 'Adjective',
    cefr: 'A1',
    category: 'Sensory & Double Consonants',
    en: 'Warm / Cozy / Welcoming',
    grammarNote: 'Showcases tense double consonants in Korean (따뜻하다 · ㄸ) and pure vowels in Romance languages.',
    exampleEn: 'Please drink some warm tea and rest.',
    byLang: {
      ES: { native: 'Cálido / Caliente', phonetic: 'KAH-lee-doh', ipa: '/ˈka.li.ðo/', exampleNative: 'Por favor tome un té caliente y descanse.', examplePhonetic: 'pohr fah-BOHR TOH-meh oon teh kah-LYEHN-teh ee dehs-KAHN-seh' },
      FR: { native: 'Chaud', phonetic: 'SHOH', ipa: '/ʃo/', exampleNative: 'Prenez un thé chaud et reposez-vous.', examplePhonetic: 'pruh-NEH uhn teh shoh eh ruh-poh-zeh VOO' },
      DE: { native: 'Warm', phonetic: 'VAHRM', ipa: '/vaʁm/', exampleNative: 'Trinken Sie bitte einen warmen Tee.', examplePhonetic: 'TRING-ken zee BI-tuh EYE-nen VAHR-men teh' },
      IT: { native: 'Caldo', phonetic: 'KAHL-doh', ipa: '/ˈkal.do/', exampleNative: 'Prenda un tè caldo e si riposi.', examplePhonetic: 'PREHN-dah oon teh KAHL-doh eh see ree-POH-zee' },
      PT: { native: 'Quente', phonetic: 'KEHN-chee', ipa: '/ˈkẽ.tʃi/', exampleNative: 'Por favor, tome um chá quente e descanse.', examplePhonetic: 'pohr fah-VOHR TOH-mee oong shah KEHN-chee' },
      JA: { native: '温かい (あたたかい)', phonetic: 'a-ta-ta-KA-i', ipa: '/a.ta.ta.ka.i/', exampleNative: '温かいお茶を飲んで休んでください。', examplePhonetic: 'a-ta-ta-ka-i o-cha o non-de ya-sun-de ku-da-sa-i' },
      KO: { native: '따뜻하다 (Ttatteuthada)', phonetic: 'TTA-tteut-ha-da', ipa: '/t͈a.t͈ɯ.tʰa.da/', exampleNative: '따뜻한 차를 마시고 편히 쉬세요.', examplePhonetic: 'tta-tteut-han cha-reul ma-si-go pyeon-hi swi-se-yo' },
      ZH: { native: '温暖 (Wēnnuǎn)', phonetic: 'WEN-nwan', ipa: '/wən˥.nwan˨˩˦/', exampleNative: '请喝杯热茶休息一下。', examplePhonetic: 'qǐng hē bēi rè chá xiū-xi yī-xià' },
      AR: { native: 'دافئ (Dāfi’)', phonetic: 'DAA-fi', ipa: '/daː.fiʔ/', exampleNative: 'تفضل بشرب شاي دافئ واسترح.', examplePhonetic: 'ta-FAD-dal bi-shurb shaay DAA-fi was-ta-RIH' },
      HI: { native: 'गर्म (Garm)', phonetic: 'GARM', ipa: '/ɡəɾm/', exampleNative: 'कृपया गर्म चाय पिएँ और आराम करें।', examplePhonetic: 'KRI-pa-yaa garm chaay pee-yen awr aa-RAAM ka-ren' },
      RU: { native: 'Тёплый (Tyoplyy)', phonetic: 'TYOP-lyy', ipa: '/ˈtʲɵp.ɫɨj/', exampleNative: 'Пожалуйста, выпейте тёплого чаю и отдохните.', examplePhonetic: 'pa-ZHAH-loo-sta VY-pyey-tye TYOP-la-va CHA-yu' }
    }
  },
  {
    key: 'adj-clean-spotless',
    pos: 'Adjective',
    cefr: 'UL1',
    category: 'Sanitation & Double Consonants',
    en: 'Clean / Sanitary / Spotless',
    grammarNote: 'Essential UL 1 shelter and clinic hygiene adjective; features Korean ㄲ (쌍기역).',
    exampleEn: 'Here are clean towels and fresh drinking water.',
    byLang: {
      ES: { native: 'Limpio', phonetic: 'LEEM-pyoh', ipa: '/ˈlim.pjo/', exampleNative: 'Aquí tiene toallas limpias y agua potable fresca.', examplePhonetic: 'ah-KEE TYEH-neh toh-AH-yahs LEEM-pyahs ee AH-gwah poh-TAH-bleh' },
      FR: { native: 'Propre', phonetic: 'PROH-pruh', ipa: '/pʁɔpʁ/', exampleNative: 'Voici des serviettes propres et de l’eau potable.', examplePhonetic: 'vwah-SEE deh sehr-VYEHT proh-pruh' },
      DE: { native: 'Sauber', phonetic: 'ZOW-ber', ipa: '/ˈzaʊ.bɐ/', exampleNative: 'Hier sind saubere Handtücher und frisches Trinkwasser.', examplePhonetic: 'heer zint ZOW-buh-ruh HAHNT-too-kher' },
      IT: { native: 'Pulito', phonetic: 'poo-LEE-toh', ipa: '/puˈli.to/', exampleNative: 'Ecco asciugamani puliti e acqua potabile fresca.', examplePhonetic: 'EHK-koh ah-shoo-gah-MAH-nee poo-LEE-tee' },
      PT: { native: 'Limpo', phonetic: 'LEEM-poo', ipa: '/ˈlĩ.pu/', exampleNative: 'Aqui estão toalhas limpas e água potável fresca.', examplePhonetic: 'ah-KEE ehs-TOWNG toh-AH-lyahsh LEEM-pahsh' },
      JA: { native: '清潔 (せいけつ)', phonetic: 'sei-KE-tsu', ipa: '/seː.ke.tsɯ/', exampleNative: '清潔なタオルと飲み水があります。', examplePhonetic: 'sei-ke-tsu na ta-o-ru to no-mi-mi-zu ga a-ri-ma-su' },
      KO: { native: '깨끗하다 (Kkaekkeuthada)', phonetic: 'KKAE-kkeut-ha-da', ipa: '/k͈ɛ.k͈ɯ.tʰa.da/', exampleNative: '깨끗한 수건과 마실 물이 여기 있습니다.', examplePhonetic: 'kkae-kkeut-han su-geon-gwa ma-sil mul-i yeo-gi it-seum-ni-da' },
      ZH: { native: '干净 (Gānjìng)', phonetic: 'GAHN-jeeng', ipa: '/kan˥.tɕiŋ˥˩/', exampleNative: '这里有干净的毛巾和饮用水。', examplePhonetic: 'zhè-lǐ yǒu gān-jìng de máo-jīn hé yǐn-yòng-shuǐ' },
      AR: { native: 'نظيف (Naẓīf)', phonetic: 'na-ZEEF', ipa: '/na.ˈðˤiːf/', exampleNative: 'إليك مناشف نظيفة ومياه شرب نقية.', examplePhonetic: 'i-LAY-ka ma-NAA-shif na-ZEE-fah wa mi-YAAH shurb' },
      HI: { native: 'स्वच्छ / साफ़ (Saaf)', phonetic: 'SAAF', ipa: '/saːf/', exampleNative: 'यहाँ साफ़ तौलिए और पीने का पानी है।', examplePhonetic: 'ya-HAAN saaf taw-li-ye awr PEE-neh kaa PAA-nee hay' },
      RU: { native: 'Чистый (Chistyy)', phonetic: 'CHEES-tyy', ipa: '/ˈtɕis.tɨj/', exampleNative: 'Вот чистые полотенца и питьевая вода.', examplePhonetic: 'vot CHEES-ty-ye pa-la-TYEN-tsa ee peet-ye-VA-ya va-DAH' }
    }
  },
  {
    key: 'adj-expensive-double-s',
    pos: 'Adjective',
    cefr: 'A2',
    category: 'Shopping & Markets',
    en: 'Expensive / High-priced',
    grammarNote: 'Used in comparative shopping and market negotiations; features Korean ㅆ (쌍시옷).',
    exampleEn: 'This coat is too expensive; do you have a cheaper one?',
    byLang: {
      ES: { native: 'Caro', phonetic: 'KAH-roh', ipa: '/ˈka.ɾo/', exampleNative: 'Este abrigo es demasiado caro; ¿tiene uno más barato?', examplePhonetic: 'EHS-teh ah-BREE-goh ehs deh-mah-SYAH-doh KAH-roh' },
      FR: { native: 'Cher', phonetic: 'SHEHR', ipa: '/ʃɛʁ/', exampleNative: 'Ce manteau est trop cher ; en avez-vous un moins cher ?', examplePhonetic: 'suh mahn-TOH eh troh shehr' },
      DE: { native: 'Teuer', phonetic: 'TOY-er', ipa: '/ˈtɔʏ.ɐ/', exampleNative: 'Dieser Mantel ist zu teuer; haben Sie einen günstigeren?', examplePhonetic: 'DEE-zer MAHN-tel ist tsoo TOY-er' },
      IT: { native: 'Costoso', phonetic: 'kohs-TOH-zoh', ipa: '/kosˈto.zo/', exampleNative: 'Questo cappotto è troppo costoso; ne ha uno più economico?', examplePhonetic: 'KWEHS-toh kahp-POHT-toh eh TROHP-poh kohs-TOH-zoh' },
      PT: { native: 'Caro', phonetic: 'KAH-roo', ipa: '/ˈka.ɾu/', exampleNative: 'Este casaco é muito caro; tem um mais barato?', examplePhonetic: 'EESH-tee kah-ZAH-koo eh MWEEN-too KAH-roo' },
      JA: { native: '高い (たかい)', phonetic: 'ta-KA-i', ipa: '/ta.ka.i/', exampleNative: 'このコートは高すぎます。もっと安いものはありますか？', examplePhonetic: 'ko-no kō-to wa ta-ka-su-gi-ma-su' },
      KO: { native: '비싸다 (Bissada)', phonetic: 'bee-SSA-da', ipa: '/pi.s͈a.da/', exampleNative: '이 코트는 너무 비싸요. 더 저렴한 것이 있나요?', examplePhonetic: 'i ko-teu-neun neo-mu bi-ssa-yo deo jeo-ryeom-han geo-si in-na-yo' },
      ZH: { native: '贵 (Guì)', phonetic: 'GWAY', ipa: '/kweɪ˥˩/', exampleNative: '这件外套太贵了，有便宜一点的吗？', examplePhonetic: 'zhè jiàn wài-tào tài guì le' },
      AR: { native: 'غالي (Ghālī)', phonetic: 'GHAA-lee', ipa: '/ɣaː.liː/', exampleNative: 'هذا المعطف غالٍ جداً، هل لديكم شيء أرخص؟', examplePhonetic: 'HAA-dhaa al-MI-taf GHAA-lin JID-dan' },
      HI: { native: 'महँगा (Mahanga)', phonetic: 'ma-HAN-gaa', ipa: '/mə.ɦɛ̃.ɡaː/', exampleNative: 'यह कोट बहुत महँगा है, क्या आपके पास कोई सस्ता है?', examplePhonetic: 'yah koht ba-HOOT ma-HAN-gaa hay' },
      RU: { native: 'Дорогой (Dorogoy)', phonetic: 'da-ra-GOY', ipa: '/də.rɐ.ˈɡoj/', exampleNative: 'Это пальто слишком дорогое; есть ли подешевле?', examplePhonetic: 'EH-ta pal-TO SLEESH-kam da-ra-GO-ye' }
    }
  },
  // ADVERBS
  {
    key: 'adv-slowly',
    pos: 'Adverb',
    cefr: 'A1',
    category: 'Pace & Clarity',
    en: 'Slowly / At a measured pace',
    grammarNote: 'Modifies verbs of speaking or moving; essential when asking native speakers to slow down.',
    exampleEn: 'Could you speak more slowly, please?',
    byLang: {
      ES: { native: 'Despacio', phonetic: 'dehs-PAH-syoh', ipa: '/desˈpa.θjo/', exampleNative: '¿Podría hablar más despacio, por favor?', examplePhonetic: 'poh-DREE-ah ah-BLAHR mahs dehs-PAH-syoh pohr fah-BOHR' },
      FR: { native: 'Lentement', phonetic: 'lahnt-MAHN', ipa: '/lɑ̃t.mɑ̃/', exampleNative: 'Pourriez-vous parler plus lentement, s’il vous plaît ?', examplePhonetic: 'poo-ryeh voo par-LEH ploo lahnt-MAHN seel voo PLEH' },
      DE: { native: 'Langsam', phonetic: 'LAHNG-zahm', ipa: '/ˈlaŋ.zaːm/', exampleNative: 'Könnten Sie bitte langsamer sprechen?', examplePhonetic: 'KURN-ten zee BI-tuh LAHNG-zah-mer SHPREH-khen' },
      IT: { native: 'Lentamente', phonetic: 'lehn-tah-MEHN-teh', ipa: '/len.taˈmen.te/', exampleNative: 'Potrebbe parlare più lentamente, per favore?', examplePhonetic: 'poh-TREHB-beh pahr-LAH-reh pyoo lehn-tah-MEHN-teh pehr fah-VOH-reh' },
      PT: { native: 'Devagar', phonetic: 'deh-vah-GAHR', ipa: '/dɨ.vɐˈɣaɾ/', exampleNative: 'Poderia falar mais devagar, por favor?', examplePhonetic: 'poh-deh-REE-ah fah-LAHR mahys deh-vah-GAHR pohr fah-VOHR' },
      JA: { native: 'ゆっくり (Yukkuri)', phonetic: 'yook-KOO-ree', ipa: '/jɯk.kɯ.ɾi/', exampleNative: 'もう少しゆっくり話していただけますか？', examplePhonetic: 'moh soo-koh-shee yook-koo-ree hah-nah-shee-teh ee-tah-dah-keh-mahs kah' },
      KO: { native: '천천히 (Cheoncheonhi)', phonetic: 'cheon-CHEON-hee', ipa: '/tɕʰʌn.tɕʰʌn.hi/', exampleNative: '조금 더 천천히 말씀해 주시겠어요?', examplePhonetic: 'jo-geum deo cheon-cheon-hee mal-sseum-hae joo-see-get-seo-yo' },
      ZH: { native: '慢一点 (Màn yīdiǎn)', phonetic: 'mahn ee-dyen', ipa: '/man˥˩ i˥.tjɛn˨˩˦/', exampleNative: '请您说慢一点好吗？', examplePhonetic: 'qǐng nín shuō màn yī-diǎn hǎo ma' },
      AR: { native: 'ببطء (Bi-but’)', phonetic: 'bi-BUT', ipa: '/bi.ˈbutˤʔ/', exampleNative: 'هل يمكنك التحدث ببطء أكثر من فضلك؟', examplePhonetic: 'hal YUM-ki-nu-ka al-ta-HAD-duth bi-BUT AK-thar min FAD-lak' },
      HI: { native: 'धीरे-धीरे (Dheere-dheere)', phonetic: 'DHEE-reh DHEE-reh', ipa: '/d̪ʱiː.ɾeː d̪ʱiː.ɾeː/', exampleNative: 'क्या आप कृपया थोड़ा धीरे बोल सकते हैं?', examplePhonetic: 'kyaa aap KRI-pa-yaa THOH-raa DHEE-reh bohl SAK-teh hayn' },
      RU: { native: 'Медленно (Medlenno)', phonetic: 'MYED-lyen-na', ipa: '/ˈmʲed.lʲɪ.nə/', exampleNative: 'Не могли бы вы говорить помедленнее, пожалуйста?', examplePhonetic: 'nye mag-LEE by vy ga-va-REET pa-MYED-lyen-nye-ye pa-ZHAH-loo-sta' }
    }
  },
  {
    key: 'adv-quickly-double-p',
    pos: 'Adverb',
    cefr: 'A1',
    category: 'Pace & Urgency',
    en: 'Quickly / Fast / Promptly',
    grammarNote: 'Demonstrates Korean tense double-p (빨리 · ㅃ) and Spanish proparoxytone stress (rápidamente).',
    exampleEn: 'Please come quickly; the train is departing.',
    byLang: {
      ES: { native: 'Rápidamente / Rápido', phonetic: 'RRAH-pee-doh', ipa: '/ˈra.pi.ðo/', exampleNative: 'Por favor venga rápido; el tren está saliendo.', examplePhonetic: 'pohr fah-BOHR BEHN-gah RRAH-pee-doh' },
      FR: { native: 'Rapidement / Vite', phonetic: 'VEET', ipa: '/vit/', exampleNative: 'Venez vite s’il vous plaît, le train part.', examplePhonetic: 'vuh-NEH veet seel voo PLEH' },
      DE: { native: 'Schnell', phonetic: 'SHNEL', ipa: '/ʃnɛl/', exampleNative: 'Bitte kommen Sie schnell, der Zug fährt ab.', examplePhonetic: 'BI-tuh KOH-men zee shnel' },
      IT: { native: 'Velocemente / Presto', phonetic: 'PREHS-toh', ipa: '/ˈprɛs.to/', exampleNative: 'Venga presto per favore, il treno sta partendo.', examplePhonetic: 'VEHN-gah PREHS-toh pehr fah-VOH-reh' },
      PT: { native: 'Rápido / Depressa', phonetic: 'deh-PREH-sah', ipa: '/dɨˈpɾɛ.sɐ/', exampleNative: 'Venha depressa por favor, o trem está saindo.', examplePhonetic: 'VEH-nyah deh-PREH-sah' },
      JA: { native: '早く (はやく)', phonetic: 'ha-YA-ku', ipa: '/ha.ja.kɯ/', exampleNative: '早く来てください、電車が出발します。', examplePhonetic: 'ha-ya-ku ki-te ku-da-sa-i' },
      KO: { native: '빨리 (Ppalli)', phonetic: 'PPAL-lee', ipa: '/p͈al.li/', exampleNative: '빨리 오세요, 기차가 출발하고 있어요.', examplePhonetic: 'ppal-li o-se-yo gi-cha-ga chul-bal-ha-go it-seo-yo' },
      ZH: { native: '快点 (Kuài diǎn)', phonetic: 'KWHY dyen', ipa: '/kʰwaɪ˥˩ tjɛn˨˩˦/', exampleNative: '请快点来，火车马上就要开了。', examplePhonetic: 'qǐng kuài diǎn lái' },
      AR: { native: 'بسرعة (Bi-sur‘ah)', phonetic: 'bi-SUR-ah', ipa: '/bi.sur.ʕah/', exampleNative: 'من فضلك تعال بسرعة، القطار يغادر.', examplePhonetic: 'min FAD-lik ta-AAL bi-SUR-ah' },
      HI: { native: 'जल्दी (Jaldi)', phonetic: 'JAL-dee', ipa: '/dʒəl.d̪iː/', exampleNative: 'कृपया जल्दी आइए, ट्रेन छूट रही है।', examplePhonetic: 'KRI-pa-yaa JAL-dee aa-i-ye' },
      RU: { native: 'Быстро (Bystro)', phonetic: 'BYS-tra', ipa: '/ˈbɨs.trə/', exampleNative: 'Пожалуйста, идите быстрее, поезд отправляется.', examplePhonetic: 'pa-ZHAH-loo-sta ee-DEE-tye bys-TREH-ye' }
    }
  },
  // CONJUNCTIONS
  {
    key: 'conj-because',
    pos: 'Conjunction',
    cefr: 'A2',
    category: 'Discourse & Logic',
    en: 'Because / Since (causal conjunction)',
    grammarNote: 'Links a main clause with its reason or motivation; essential for B1/B2 opinion justification.',
    exampleEn: 'I practice every day because I love the culture.',
    byLang: {
      ES: { native: 'Porque', phonetic: 'POHR-keh', ipa: '/ˈpoɾ.ke/', exampleNative: 'Practico cada día porque me encanta la cultura.', examplePhonetic: 'prahk-TEE-koh KAH-dah DEE-ah POHR-keh meh ehn-KAHN-tah lah kool-TOO-rah' },
      FR: { native: 'Parce que', phonetic: 'pars KUH', ipa: '/paʁs kə/', exampleNative: 'Je pratique chaque jour parce que j’aime la culture.', examplePhonetic: 'zhuh prah-TEEK shahk ZHOOR pars kuh zhehm lah kool-TOOR' },
      DE: { native: 'Weil', phonetic: 'VAHYL', ipa: '/vaɪl/', exampleNative: 'Ich übe jeden Tag, weil ich die Kultur liebe.', examplePhonetic: 'ikh OO-buh YEH-den tahk vahyl ikh dee kool-TOOR LEE-buh' },
      IT: { native: 'Perché', phonetic: 'pehr-KEH', ipa: '/perˈke/', exampleNative: 'Mi esercito ogni giorno perché amo la cultura.', examplePhonetic: 'mee eh-ZEHR-chee-toh OH-nyee JOHR-noh pehr-KEH AH-moh lah kool-TOO-rah' },
      PT: { native: 'Porque', phonetic: 'pohr-KEH', ipa: '/poɾˈke/', exampleNative: 'Pratico todos os dias porque adoro a cultura.', examplePhonetic: 'prah-TEE-koo TOH-dooz ooz JEE-ahs pohr-KEH ah-DOH-roo ah kool-TOO-rah' },
      JA: { native: 'なぜなら (Nazenara)', phonetic: 'nah-zeh-NAH-rah', ipa: '/na.ze.na.ɾa/', exampleNative: '文化が大好きだから毎日練習しています。', examplePhonetic: 'boon-kah gah dahy-soo-kee dah-kah-rah mahy-nee-chee rehn-shoo shee-teh ee-mahs' },
      KO: { native: '왜냐하면 (Waenyahamyeon)', phonetic: 'wae-nya-HA-myeon', ipa: '/wɛ.nja.ha.mjʌn/', exampleNative: '문화를 사랑하기 때문에 매일 연습합니다.', examplePhonetic: 'mun-hwa-reul sa-rang-ha-gi ttae-mun-eh mae-il yeon-seup-ham-ni-da' },
      ZH: { native: '因为 (Yīnwèi)', phonetic: 'YEEN-way', ipa: '/in˥.weɪ˥˩/', exampleNative: '我每天练习，因为我热爱这里的文化。', examplePhonetic: 'wǒ měi-tiān liàn-xí yīn-wèi wǒ rè-ài zhè-lǐ de wén-huà' },
      AR: { native: 'لأن (Li’anna)', phonetic: 'li-AN-na', ipa: '/li.ˈʔan.na/', exampleNative: 'أتدرب كل يوم لأنني أحب الثقافة.', examplePhonetic: 'a-ta-DAR-rab kul yawm li-AN-na-nee u-HIBB al-tha-QAA-fah' },
      HI: { native: 'क्योंकि (Kyonki)', phonetic: 'KYOHN-kee', ipa: '/kjõː.kɪ/', exampleNative: 'मैं हर दिन अभ्यास करता हूँ क्योंकि मुझे संस्कृति से प्यार है।', examplePhonetic: 'mayn har din abh-YAAS kar-taa hoon KYOHN-kee MOO-jheh sans-KRI-ti seh pyaar hay' },
      RU: { native: 'Потому что (Potomu chto)', phonetic: 'pa-ta-MOO shto', ipa: '/pə.tɐ.ˈmu ʂtə/', exampleNative: 'Я практикуюсь каждый день, потому что люблю культуру.', examplePhonetic: 'yah prak-tee-KOO-yus KAZH-dyy dyen pa-ta-MOO shto lyu-BLYU kool-TOO-roo' }
    }
  },
  {
    key: 'conj-although',
    pos: 'Conjunction',
    cefr: 'B1',
    category: 'Discourse & Concession',
    en: 'Although / Even though / However',
    grammarNote: 'Concessive connector central to B1/B2 argumentation.',
    exampleEn: 'Although it is raining, the cultural festival continues.',
    byLang: {
      ES: { native: 'Aunque / Sin embargo', phonetic: 'OWN-keh', ipa: '/ˈaʊŋ.ke/', exampleNative: 'Aunque llueve hoy, el festival cultural continúa.', examplePhonetic: 'OWN-keh YWEH-beh oy ehl fehs-tee-BAHL kool-too-RAHL kohn-tee-NOO-ah' },
      FR: { native: 'Bien que / Cependant', phonetic: 'byahn KUH', ipa: '/bjɛ̃ kə/', exampleNative: 'Bien qu’il pleuve, le festival culturel continue.', examplePhonetic: 'byahn keel pluhv luh fehs-tee-VAHL' },
      DE: { native: 'Obwohl / Jedoch', phonetic: 'ohp-VOHL', ipa: '/ɔpˈvoːl/', exampleNative: 'Obwohl es regnet, geht das Kulturfestival weiter.', examplePhonetic: 'ohp-VOHL ehs REHG-net' },
      IT: { native: 'Sebbene / Tuttavia', phonetic: 'sehb-BEH-neh', ipa: '/sebˈbɛ.ne/', exampleNative: 'Sebbene piova, il festival culturale continua.', examplePhonetic: 'sehb-BEH-neh PYOH-vah' },
      PT: { native: 'Embora / Contudo', phonetic: 'ehm-BOH-rah', ipa: '/ẽˈbɔ.ɾɐ/', exampleNative: 'Embora esteja chovendo, o festival cultural continua.', examplePhonetic: 'ehm-BOH-rah ehs-TEH-zhah shoh-VEHN-doo' },
      JA: { native: 'けれども / しかし', phonetic: 'ke-re-do-mo', ipa: '/ke.ɾe.do.mo/', exampleNative: '雨が降っていますが、文化祭は続いています。', examplePhonetic: 'a-me ga fut-te i-ma-su ga bun-ka-sai wa tsu-zu-i-te i-ma-su' },
      KO: { native: '비록 ~지만 / 하지만', phonetic: 'ha-ji-man', ipa: '/ha.dʑi.man/', exampleNative: '비가 오고 있지만 문화 축제는 계속됩니다.', examplePhonetic: 'bi-ga o-go it-ji-man mun-hwa chuk-je-neun gye-sok-doem-ni-da' },
      ZH: { native: '虽然……但是 (Suīrán... dànshì)', phonetic: 'SWAY-rahn DAHN-shih', ipa: '/sweɪ˥.ʐan˧˥/', exampleNative: '虽然下雨了，但是文化节仍在继续。', examplePhonetic: 'suī-rán xià-yǔ le dàn-shì wén-huà-jié réng zài jì-xù' },
      AR: { native: 'على الرغم من (Ala al-raghm min)', phonetic: 'a-laa al-RAGHM min', ipa: '/ʕa.laː al.raɣm/', exampleNative: 'على الرغم من المطر، يستمر المهرجان الثقافي.', examplePhonetic: 'a-laa al-raghm min al-MA-tar yas-ta-MIRR al-mah-ra-JAAN' },
      HI: { native: 'हालाँकि / फिर भी (Haalaanki)', phonetic: 'haa-LAAN-ki', ipa: '/ɦaː.laːŋ.kɪ/', exampleNative: 'हालाँकि बारिश हो रही है, फिर भी सांस्कृतिक उत्सव जारी है।', examplePhonetic: 'haa-LAAN-ki BAA-rish hoh ra-hee hay' },
      RU: { native: 'Хотя / Однако (Khotya)', phonetic: 'kha-TYAH', ipa: '/xɐˈtʲa/', exampleNative: 'Хотя идёт дождь, культурный фестиваль продолжается.', examplePhonetic: 'kha-TYAH ee-DYOT dozhd' }
    }
  },
  // PREPOSITIONS
  {
    key: 'prep-across-from',
    pos: 'Preposition',
    cefr: 'UL2',
    category: 'Spatial Navigation',
    en: 'Across from / Opposite / Next to',
    grammarNote: 'Essential spatial preposition for UL 2 street directions and clinic/transit routing.',
    exampleEn: 'The pharmacy is across from the train station.',
    byLang: {
      ES: { native: 'Frente a / Al lado de', phonetic: 'FREHN-teh ah', ipa: '/ˈfɾen.te a/', exampleNative: 'La farmacia está frente a la estación de tren.', examplePhonetic: 'lah fahr-MAH-syah ehs-TAH FREHN-teh ah lah ehs-tah-SYOHN deh trehn' },
      FR: { native: 'En face de / À côté de', phonetic: 'ahn FAHS duh', ipa: '/ɑ̃ fas də/', exampleNative: 'La pharmacie est en face de la gare.', examplePhonetic: 'lah far-mah-SEE eh tahn fahs duh lah GAHR' },
      DE: { native: 'Gegenüber / Neben', phonetic: 'geh-gen-OO-ber', ipa: '/ɡeːɡn̩ˈʔyːbɐ/', exampleNative: 'Die Apotheke ist gegenüber dem Bahnhof.', examplePhonetic: 'dee ah-poh-TEH-kuh ist geh-gen-OO-ber dehm BAHN-hohf' },
      IT: { native: 'Di fronte a / Accanto a', phonetic: 'dee FROHN-teh ah', ipa: '/di ˈfron.te a/', exampleNative: 'La farmacia è di fronte alla stazione ferroviaria.', examplePhonetic: 'lah fahr-mah-CHEE-ah eh dee FROHN-teh AHL-lah stah-TSYOH-neh' },
      PT: { native: 'Em frente a / Ao lado de', phonetic: 'ayng FREHN-chee ah', ipa: '/ẽj̃ ˈfɾẽ.tʃi a/', exampleNative: 'A farmácia fica em frente à estação de trem.', examplePhonetic: 'ah fahr-MAH-syah FEE-kah ayng FREHN-chee ah ehs-tah-SOWNG' },
      JA: { native: '〜の向かい / 〜の隣 (Tonari)', phonetic: 'no mu-ka-i / to-na-ri', ipa: '/to.na.ɾi/', exampleNative: '薬局は駅の向かいにあります。', examplePhonetic: 'yak-kyo-ku wa e-ki no mu-ka-i ni a-ri-ma-su' },
      KO: { native: '맞은편에 / 옆에 (Majeunpyeone)', phonetic: 'ma-jeun-PYEO-neh', ipa: '/ma.dʑɯn.pʰjʌ.ne/', exampleNative: '약국은 기차역 맞은편에 있습니다.', examplePhonetic: 'yak-guk-eun gi-cha-yeok ma-jeun-pyeo-ne it-seum-ni-da' },
      ZH: { native: '在……对面 / 旁边 (Duìmiàn)', phonetic: 'DWAY-myen', ipa: '/tweɪ˥˩.mjɛn˥˩/', exampleNative: '药店在火车站对面。', examplePhonetic: 'yào-diàn zài huǒ-chē-zhàn duì-miàn' },
      AR: { native: 'مقابل / بجانب (Muqābil)', phonetic: 'mu-QAA-bil', ipa: '/mu.ˈqaː.bil/', exampleNative: 'الصيدلية تقع مقابل محطة القطار.', examplePhonetic: 'al-say-da-LEE-yah TA-qa mu-QAA-bil ma-HAT-tat al-qi-TAAR' },
      HI: { native: 'के सामने / के बगल में (Ke saamne)', phonetic: 'keh SAAM-neh', ipa: '/keː saːm.neː/', exampleNative: 'दवाखाना रेलवे स्टेशन के सामने है।', examplePhonetic: 'da-vaa-KHAA-naa REHL-veh STEH-shan keh SAAM-neh hay' },
      RU: { native: 'Напротив / Рядом с (Naprotiv)', phonetic: 'na-PRO-teev', ipa: '/nɐˈpro.tʲɪf/', exampleNative: 'Аптека находится напротив вокзала.', examplePhonetic: 'ap-TYE-ka na-KHO-dee-tsa na-PRO-teev vak-ZAH-la' }
    }
  },
  // COMPOUND VOWEL & DOUBLE CONSONANT SHOWCASE WORDS (KOREAN ㅘ, ㅙ, ㅚ, ㅝ, ㅢ + ALL 12 HUBS)
  {
    key: 'expr-it-is-okay-gwaenchanayo',
    pos: 'Expression',
    cefr: 'A1',
    category: 'Courtesy & Compound Vowels',
    en: 'It is okay / No problem / You are fine',
    grammarNote: 'Demonstrates Korean compound vowel ㅙ (왜) in 괜찮아요 (gwaen-chan-a-yo).',
    exampleEn: 'It is okay, please take your time.',
    byLang: {
      ES: { native: 'Está bien / No pasa nada', phonetic: 'ehs-TAH byehn', ipa: '/esˈta βjen/', exampleNative: 'Está bien, tómese su tiempo por favor.', examplePhonetic: 'ehs-TAH byehn TOH-meh-seh soo TYEHM-poh' },
      FR: { native: 'Ça va / Ce n’est pas grave', phonetic: 'sah VAH', ipa: '/sa va/', exampleNative: 'Ce n’est pas grave, prenez votre temps.', examplePhonetic: 'suh neh pah GRAHV pruh-neh voh-truh TAHN' },
      DE: { native: 'Alles in Ordnung / Kein Problem', phonetic: 'kayn proh-BLEHM', ipa: '/kaɪn pʁoˈbleːm/', exampleNative: 'Kein Problem, lassen Sie sich bitte Zeit.', examplePhonetic: 'kayn proh-BLEHM LAH-sen zee zikh tsahyt' },
      IT: { native: 'Va bene / Non c’è problema', phonetic: 'vah BEH-neh', ipa: '/va ˈbɛ.ne/', exampleNative: 'Va bene, si prenda tutto il tempo necessario.', examplePhonetic: 'vah BEH-neh see PREHN-dah TOOT-toh eel TEHM-poh' },
      PT: { native: 'Tudo bem / Não faz mal', phonetic: 'TOO-doo bayng', ipa: '/ˈtu.du bẽj̃/', exampleNative: 'Tudo bem, pode ir com calma.', examplePhonetic: 'TOO-doo bayng POH-jee eer kohng KAHL-mah' },
      JA: { native: '大丈夫です (だいじょうぶです)', phonetic: 'dai-JŌ-bu de-su', ipa: '/da.i.dʑoː.bɯ/', exampleNative: '大丈夫ですよ、ゆっくりで構いません。', examplePhonetic: 'dai-jō-bu de-su yo yuk-ku-ri de ka-ma-i-ma-sen' },
      KO: { native: '괜찮아요 (Gwaenchanayo)', phonetic: 'gwaen-CHA-na-yo', ipa: '/kwɛn.tɕʰa.na.jo/', exampleNative: '괜찮아요, 천천히 하셔도 됩니다.', examplePhonetic: 'gwaen-cha-na-yo cheon-cheon-hi ha-syeo-do doem-ni-da' },
      ZH: { native: '没关系 (Méi guānxi)', phonetic: 'MAY gwan-shee', ipa: '/meɪ˧˥ kwan˥.ɕi/', exampleNative: '没关系，请您慢慢来。', examplePhonetic: 'méi guān-xi qǐng nín màn-màn lái' },
      AR: { native: 'لا بأس (Lā ba’s)', phonetic: 'laa BAS', ipa: '/laː baʔs/', exampleNative: 'لا بأس، خذ وقتك من فضلك.', examplePhonetic: 'laa bas khudh WAQ-tak min FAD-lak' },
      HI: { native: 'कोई बात नहीं (Koi baat nahin)', phonetic: 'KOH-ee baat na-heen', ipa: '/koː.iː baːt̪ nə.ɦĩː/', exampleNative: 'कोई बात नहीं, कृपया अपना समय लें।', examplePhonetic: 'KOH-ee baat na-heen KRI-pa-yaa AP-naa SA-may len' },
      RU: { native: 'Всё в порядке / Ничего страшного', phonetic: 'vsyo v pa-RYAD-kye', ipa: '/fsʲɵ f pɐˈrʲat.kʲɪ/', exampleNative: 'Всё в порядке, пожалуйста, не торопитесь.', examplePhonetic: 'vsyo v pa-RYAD-kye pa-ZHAH-loo-sta nye ta-ra-PEE-tyes' }
    }
  },
  {
    key: 'noun-doctor-clinic-uisa',
    pos: 'Noun',
    cefr: 'UL1',
    category: 'Medical & Compound Vowels',
    en: 'Doctor / Physician / Medical Specialist',
    grammarNote: 'Demonstrates Korean compound vowel ㅢ in 의사 (ui-sa) and German Umlaut Ä in Ärztin.',
    exampleEn: 'I need to see a doctor at the clinic today.',
    byLang: {
      ES: { native: 'Médico / Doctora', phonetic: 'MEH-dee-koh', ipa: '/ˈme.ði.ko/', exampleNative: 'Necesito ver a un médico en la clínica hoy.', examplePhonetic: 'neh-seh-SEE-toh behr ah oon MEH-dee-koh ehn lah KLEE-nee-kah oy' },
      FR: { native: 'Médecin / Docteur', phonetic: 'mehd-SAHN', ipa: '/med.sɛ̃/', exampleNative: 'J’ai besoin de voir un médecin à la clinique aujourd’hui.', examplePhonetic: 'zheh buh-ZWAN duh vwahr uhn mehd-SAHN' },
      DE: { native: 'Arzt / Ärztin', phonetic: 'AHRTST / EHRTS-tin', ipa: '/aːɐ̯tst/', exampleNative: 'Ich muss heute eine Ärztin in der Klinik sehen.', examplePhonetic: 'ikh moos HOY-tuh EYE-nuh EHRTS-tin in dehr KLEE-nik ZEH-en' },
      IT: { native: 'Medico / Dottore', phonetic: 'MEH-dee-koh', ipa: '/ˈmɛ.di.ko/', exampleNative: 'Ho bisogno di vedere un medico in clinica oggi.', examplePhonetic: 'oh bee-ZOH-nyoh dee veh-DEH-reh oon MEH-dee-koh' },
      PT: { native: 'Médico / Médica', phonetic: 'MEH-jee-koo', ipa: '/ˈmɛ.dʒi.ku/', exampleNative: 'Preciso consultar um médico na clínica hoje.', examplePhonetic: 'preh-SEE-zoo kohn-sool-TAHR oong MEH-jee-koo' },
      JA: { native: '医者 / 先生 (いしゃ)', phonetic: 'i-SHA', ipa: '/i.ɕa/', exampleNative: '今日クリニックで医者に診てもらう必要があります。', examplePhonetic: 'kyō ku-ri-nik-ku de i-sha ni mi-te mo-ra-u hi-tsu-yō ga a-ri-ma-su' },
      KO: { native: '의사 (Uisa)', phonetic: 'UI-sa', ipa: '/ɰi.sa/', exampleNative: '오늘 병원에서 의사 선생님을 만나야 합니다.', examplePhonetic: 'o-neul byeong-won-e-seo ui-sa seon-saeng-nim-eul man-na-ya ham-ni-da' },
      ZH: { native: '医生 (Yīshēng)', phonetic: 'EE-sheng', ipa: '/i˥.ʂəŋ˥/', exampleNative: '我今天需要去诊所看医生。', examplePhonetic: 'wǒ jīn-tiān xū-yào qù zhěn-suǒ kàn yī-shēng' },
      AR: { native: 'طبيب (Ṭabīb)', phonetic: 'ta-BEEB', ipa: '/tˤa.ˈbiːb/', exampleNative: 'أحتاج إلى زيارة طبيب في العيادة اليوم.', examplePhonetic: 'ah-TAAJ i-laa zi-YAA-rat ta-BEEB fee al-i-YAA-dah al-yawm' },
      HI: { native: 'डॉक्टर / चिकित्सक (Chikitsak)', phonetic: 'chi-KIT-sak', ipa: '/tʃɪ.kɪt̪.sək/', exampleNative: 'मुझे आज क्लिनिक में डॉक्टर को दिखाना है।', examplePhonetic: 'MOO-jheh aaj KLI-nik men DAWK-tar koh di-KHAA-naa hay' },
      RU: { native: 'Врач / Доктор (Vrach)', phonetic: 'VRACH', ipa: '/vratɕ/', exampleNative: 'Мне нужно сегодня показаться врачу в клинике.', examplePhonetic: 'mnye NOOZH-na sye-VOD-nya pa-ka-ZAT-sya vra-CHOO' }
    }
  },
  {
    key: 'noun-hospital-pharmacy-won',
    pos: 'Noun',
    cefr: 'UL1',
    category: 'Emergency & Health',
    en: 'Hospital / Medical Clinic',
    grammarNote: 'Demonstrates Korean compound vowel ㅝ in 병원 (byeong-won).',
    exampleEn: 'Where is the nearest hospital or pharmacy?',
    byLang: {
      ES: { native: 'Hospital / Clínica', phonetic: 'ohs-pee-TAHL', ipa: '/os.piˈtal/', exampleNative: '¿Dónde está el hospital o la farmacia más cercana?', examplePhonetic: 'DOHN-deh ehs-TAH ehl ohs-pee-TAHL oh lah fahr-MAH-syah' },
      FR: { native: 'Hôpital / Clinique', phonetic: 'oh-pee-TAHL', ipa: '/o.pi.tal/', exampleNative: 'Où se trouve l’hôpital ou la pharmacie la plus proche ?', examplePhonetic: 'oo suh troov loh-pee-TAHL' },
      DE: { native: 'Krankenhaus / Klinik', phonetic: 'KRAHNG-ken-hows', ipa: '/ˈkʁaŋ.kn̩.haʊs/', exampleNative: 'Wo ist das nächste Krankenhaus oder die Apotheke?', examplePhonetic: 'voh ist dahs NEHK-stuh KRAHNG-ken-hows' },
      IT: { native: 'Ospedale / Clinica', phonetic: 'ohs-peh-DAH-leh', ipa: '/os.peˈda.le/', exampleNative: 'Dov’è l’ospedale o la farmacia più vicina?', examplePhonetic: 'doh-VEH lohs-peh-DAH-leh' },
      PT: { native: 'Hospital / Clínica', phonetic: 'ohsh-pee-TAHW', ipa: '/ɔʃ.piˈtaw/', exampleNative: 'Onde fica o hospital ou a farmácia mais próxima?', examplePhonetic: 'OHN-jee FEE-kah oo ohsh-pee-TAHW' },
      JA: { native: '病院 (びょういん)', phonetic: 'BYŌ-in', ipa: '/bʲoː.iɴ/', exampleNative: '一番近い病院か薬局はどこですか？', examplePhonetic: 'i-chi-ban chi-ka-i byō-in ka yak-kyo-ku wa do-ko de-su ka' },
      KO: { native: '병원 (Byeongwon)', phonetic: 'byeong-WON', ipa: '/pjʌŋ.wʌn/', exampleNative: '가장 가까운 병원이나 약국이 어디에 있나요?', examplePhonetic: 'ga-jang ga-kka-un byeong-won-i-na yak-guk-i eo-di-e in-na-yo' },
      ZH: { native: '医院 (Yīyuàn)', phonetic: 'EE-ywen', ipa: '/i˥.ɥɛn˥˩/', exampleNative: '最近的医院或药店在哪里？', examplePhonetic: 'zuì-jìn de yī-yuàn huò yào-diàn zài nǎ-lǐ' },
      AR: { native: 'مستشفى (Mustashfā)', phonetic: 'mus-TASH-faa', ipa: '/mus.ˈtaʃ.faː/', exampleNative: 'أين أقرب مستشفى أو صيدلية؟', examplePhonetic: 'AY-na AQ-rab mus-TASH-faa aw say-da-LEE-yah' },
      HI: { native: 'अस्पताल (Aspataal)', phonetic: 'as-pa-TAAL', ipa: '/əs.pə.t̪aːl/', exampleNative: 'सबसे नज़दीकी अस्पताल या दवाखाना कहाँ है?', examplePhonetic: 'SAB-seh naz-DEE-kee as-pa-TAAL ka-HAAN hay' },
      RU: { native: 'Больница (Bol’nitsa)', phonetic: 'bal-NEE-tsa', ipa: '/bɐlʲˈnʲi.tsə/', exampleNative: 'Где находится ближайшая больница или аптека?', examplePhonetic: 'gdye na-KHO-dee-tsa blee-ZHAY-sha-ya bal-NEE-tsa' }
    }
  },
  {
    key: 'verb-understand-comprehend',
    pos: 'Verb',
    cefr: 'A1',
    category: 'Core Verbs',
    en: 'To understand / comprehend',
    grammarNote: 'Foundational communication check verb across all CEFR levels.',
    exampleEn: 'I understand a little, could you repeat that slowly?',
    byLang: {
      ES: { native: 'Entender / Comprender', phonetic: 'ehn-tehn-DEHR', ipa: '/en.tenˈdeɾ/', exampleNative: 'Entiendo un poco; ¿podría repetirlo despacio, por favor?', examplePhonetic: 'ehn-TYEHN-doh oon POH-koh poh-DREE-ah rreh-peh-TEER-loh dehs-PAH-syoh' },
      FR: { native: 'Comprendre', phonetic: 'kohm-PRAHN-druh', ipa: '/kɔ̃.pʁɑ̃dʁ/', exampleNative: 'Je comprends un peu, pourriez-vous répéter lentement ?', examplePhonetic: 'zhuh kohm-PRAHN uhn puh poo-ryeh voo reh-peh-TEH lahnt-MAHN' },
      DE: { native: 'Verstehen', phonetic: 'fehr-SHTEH-en', ipa: '/fɛɐ̯ˈʃteːən/', exampleNative: 'Ich verstehe ein bisschen; könnten Sie das langsam wiederholen?', examplePhonetic: 'ikh fehr-SHTEH-uh ayn BIS-khen' },
      IT: { native: 'Capire / Comprendere', phonetic: 'kah-PEE-reh', ipa: '/kaˈpi.re/', exampleNative: 'Capisco un po’, potrebbe ripetere lentamente per favore?', examplePhonetic: 'kah-PEES-koh oon poh poh-TREHB-beh ree-PEH-teh-reh' },
      PT: { native: 'Entender / Compreender', phonetic: 'ayng-tehn-DEHR', ipa: '/ẽ.tẽˈdeɾ/', exampleNative: 'Entendo um pouco; poderia repetir devagar, por favor?', examplePhonetic: 'ayng-TEHN-doo oong POH-koo' },
      JA: { native: '分かる / 理解する (わかる)', phonetic: 'wa-KA-ru', ipa: '/wa.ka.ɾɯ/', exampleNative: '少し分かります。ゆっくり繰り返していただけますか？', examplePhonetic: 'su-ko-shi wa-ka-ri-ma-su yuk-ku-ri ku-ri-ka-e-shi-te' },
      KO: { native: '이해하다 (Ihaehada)', phonetic: 'ee-HAE-ha-da', ipa: '/i.hɛ.ha.da/', exampleNative: '조금 이해해요. 천천히 다시 말씀해 주시겠어요?', examplePhonetic: 'jo-geum i-hae-hae-yo cheon-cheon-hi da-si mal-sseum-hae' },
      ZH: { native: '明白 / 听懂 (Míngbai)', phonetic: 'MEENG-bahy', ipa: '/miŋ˧˥.paɪ/', exampleNative: '我听懂一点，请您慢一点再说一遍好吗？', examplePhonetic: 'wǒ tīng-dǒng yī-diǎn qǐng nín màn yī-diǎn zài shuō yī-biàn' },
      AR: { native: 'يفهم (Yafham)', phonetic: 'YAF-ham', ipa: '/jaf.ham/', exampleNative: 'أفهم قليلاً، هل يمكنك الإعادة ببطء من فضلك؟', examplePhonetic: 'AF-ham qa-LEE-lan hal YUM-ki-nu-ka al-i-AA-dah bi-BUT' },
      HI: { native: 'समझना (Samajhna)', phonetic: 'sa-MAJH-naa', ipa: '/sə.mədʒʱ.naː/', exampleNative: 'मैं थोड़ा समझता हूँ, क्या आप इसे धीरे से दोहरा सकते हैं?', examplePhonetic: 'mayn THOH-raa sa-MAJH-taa hoon' },
      RU: { native: 'Понимать (Ponimat’)', phonetic: 'pa-nee-MAT', ipa: '/pə.nʲɪˈmatʲ/', exampleNative: 'Я немного понимаю, повторите, пожалуйста, медленно.', examplePhonetic: 'yah neem-NO-ga pa-nee-MA-yu paf-ta-REE-tye MYED-lyen-na' }
    }
  }
];

export const SUPPLEMENTAL_POS_TEMPLATES: SupplementalPosTemplate[] = [
  ...BASE_SUPPLEMENTAL_POS_TEMPLATES.map((tpl) => ({
    ...tpl,
    byLang: {
      ...tpl.byLang,
      ...(MISSING_HUB_TRANSLATIONS_BY_KEY[tpl.key] || {})
    }
  })),
  ...EXTRA_MULTILINGUAL_POS_TEMPLATES
];

