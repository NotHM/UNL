import { generatePhoneticGuide } from './unlEngine';
import { GLOBAL_PULSE_COUNTRIES } from './globalPulseData';
import { translateWithFullAccuracy } from '../services/translationEngine';
import {
  decomposeHangulChar,
  DictionaryPartOfSpeech,
  SUPPLEMENTAL_POS_TEMPLATES
} from './alphabetAndLexiconData';
import {
  CEFR_DETAILED_CURRICULUM,
  resolveLocalizedCurriculumPhrase
} from './cefrCurriculumData';

export interface RichDictionaryEntry {
  id: string;
  langCode: string;
  native: string;
  phonetic: string;
  ipa: string;
  syllables: string[];
  en: string;
  pos: DictionaryPartOfSpeech;
  cefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category: string;
  startingLetter: string;
  grammarNote: string;
  exampleNative: string;
  examplePhonetic: string;
  exampleEn: string;
  culturalTip?: string;
}

export interface PhoneticWordChunk {
  index: number;
  word: string;
  cleanWord: string;
  phonetic: string;
  ipa: string;
  syllables: string[];
  meaning: string;
}

export function extractStartingLetter(nativeText: string, langCode: string): string {
  const cleaned = (nativeText || '').replace(/^[¡!¿?.,;:"“”'()[\]\s]+/, '').trim();
  if (!cleaned) return 'A';
  const upperLang = (langCode || 'ES').toUpperCase();

  if (upperLang === 'KO') {
    const firstCh = cleaned.charAt(0);
    const decomp = decomposeHangulChar(firstCh);
    if (decomp) return decomp.initial;
    return firstCh;
  }

  const upper = cleaned.toUpperCase();
  if (upperLang === 'ES') {
    if (upper.startsWith('CH')) return 'Ch';
    if (upper.startsWith('LL')) return 'Ll';
    if (upper.startsWith('Ñ')) return 'Ñ';
  }
  if (upperLang === 'UK' || upperLang === 'UA') {
    if (upper.startsWith('ДЖ')) return 'ДЖ';
    if (upper.startsWith('ДЗ')) return 'ДЗ';
    return cleaned.charAt(0).toUpperCase();
  }
  if (upperLang === 'NL') {
    if (upper.startsWith('IJ')) return 'IJ';
  }
  if (upperLang === 'HE' || upperLang === 'IL') {
    return cleaned.charAt(0);
  }
  const firstChar = cleaned.charAt(0).toUpperCase();
  // Normalize accented Latin vowels except Ñ, Ä, Ö, Ü, Ç
  if (['Á', 'À', 'Â'].includes(firstChar)) return 'A';
  if (['É', 'È', 'Ê'].includes(firstChar) && upperLang !== 'FR') return 'E';
  if (['Í', 'Ì', 'Î'].includes(firstChar)) return 'I';
  if (['Ó', 'Ò', 'Ô'].includes(firstChar)) return 'O';
  if (['Ú', 'Ù', 'Û'].includes(firstChar)) return 'U';
  return firstChar;
}

const SPANISH_EXPANDED_ENTRIES: Array<Omit<RichDictionaryEntry, 'startingLetter'>> = [
  {
    id: 'es-hola',
    langCode: 'ES',
    native: 'Hola',
    phonetic: 'OH-lah',
    ipa: '/ˈo.la/',
    syllables: ['OH', 'lah'],
    en: 'Hello / Hi',
    pos: 'Expression',
    cefr: 'A1',
    category: 'Greetings',
    grammarNote: 'The initial "h" in Spanish is always silent. Used across all formal and informal contexts.',
    exampleNative: '¡Hola! ¿Cómo estás hoy?',
    examplePhonetic: 'OH-lah KOH-moh ehs-TAHS oy',
    exampleEn: 'Hello! How are you today?',
    culturalTip: 'In Spain and Latin America, greeting shopkeepers with "Hola, buenos días" upon entering is essential etiquette.'
  },
  {
    id: 'es-buenos-dias',
    langCode: 'ES',
    native: 'Buenos días',
    phonetic: 'BWEH-nohs DEE-ahs',
    ipa: '/ˈbwe.noz ˈði.as/',
    syllables: ['BWEH', 'nohs', 'DEE', 'ahs'],
    en: 'Good morning',
    pos: 'Phrase',
    cefr: 'A1',
    category: 'Greetings',
    grammarNote: 'Masculine plural greeting used until midday or lunch (~2:00 PM in Spain).',
    exampleNative: 'Buenos días, un café con leche, por favor.',
    examplePhonetic: 'BWEH-nohs DEE-ahs oon kah-FEH kohn LEH-cheh pohr fah-BOHR',
    exampleEn: 'Good morning, a coffee with milk, please.',
    culturalTip: 'In Spain, lunch starts around 14:00, so "Buenos días" is naturally used until 1:30–2:00 PM.'
  },
  {
    id: 'es-gracias',
    langCode: 'ES',
    native: 'Muchas gracias',
    phonetic: 'MOO-chahs GRAH-syahs',
    ipa: '/ˈmu.tʃas ˈɣɾa.θjas/',
    syllables: ['MOO', 'chahs', 'GRAH', 'syahs'],
    en: 'Thank you very much',
    pos: 'Expression',
    cefr: 'A1',
    category: 'Courtesy',
    grammarNote: 'Always feminine plural ("muchas") agreeing with "gracias". Respond with "De nada" or "Con mucho gusto".',
    exampleNative: 'Muchas gracias por su ayuda tan amable.',
    examplePhonetic: 'MOO-chahs GRAH-syahs pohr soo ah-YOO-dah tahn ah-MAH-bleh',
    exampleEn: 'Thank you very much for your kind help.'
  },
  {
    id: 'es-por-favor',
    langCode: 'ES',
    native: 'Por favor',
    phonetic: 'pohr fah-BOHR',
    ipa: '/poɾ faˈβoɾ/',
    syllables: ['pohr', 'fah', 'BOHR'],
    en: 'Please / Excuse me (to get attention)',
    pos: 'Expression',
    cefr: 'A1',
    category: 'Courtesy',
    grammarNote: 'Spanish "v" is pronounced identically to a soft bilabial "b" (/β/) between vowels.',
    exampleNative: 'La cuenta, por favor.',
    examplePhonetic: 'lah KWEHN-tah pohr fah-BOHR',
    exampleEn: 'The bill, please.'
  },
  {
    id: 'es-agua',
    langCode: 'ES',
    native: 'Agua potable',
    phonetic: 'AH-gwah poh-TAH-bleh',
    ipa: '/ˈa.ɣwa poˈta.βle/',
    syllables: ['AH', 'gwah', 'poh', 'TAH', 'bleh'],
    en: 'Drinking water',
    pos: 'Noun',
    cefr: 'UL1',
    category: 'Survival & Dining',
    grammarNote: 'Takes singular article "el agua" for phonetic reasons (stressed initial /a/), though feminine ("agua fría").',
    exampleNative: '¿Dónde está el agua potable, por favor?',
    examplePhonetic: 'DOHN-deh ehs-TAH ehl AH-gwah poh-TAH-bleh pohr fah-BOHR',
    exampleEn: 'Where is the drinking water, please?'
  },
  {
    id: 'es-necesito',
    langCode: 'ES',
    native: 'Necesito ayuda',
    phonetic: 'neh-seh-SEE-toh ah-YOO-dah',
    ipa: '/ne.θeˈsi.to aˈʝu.ða/',
    syllables: ['neh', 'seh', 'SEE', 'toh', 'ah', 'YOO', 'dah'],
    en: 'I need help',
    pos: 'Phrase',
    cefr: 'UL1',
    category: 'Emergency',
    grammarNote: '1st-person singular present indicative of "necesitar" + noun or infinitive verb.',
    exampleNative: 'Disculpe, necesito ayuda para encontrar la estación.',
    examplePhonetic: 'dees-KOOL-peh neh-seh-SEE-toh ah-YOO-dah PAH-rah ehn-kohn-TRAHR lah ehs-tah-SYOHN',
    exampleEn: 'Excuse me, I need help finding the station.'
  },
  {
    id: 'es-cuanto-cuesta',
    langCode: 'ES',
    native: '¿Cuánto cuesta esto?',
    phonetic: 'KWAHN-toh KWEHS-tah EHS-toh',
    ipa: '/ˈkwan.to ˈkwes.ta ˈes.to/',
    syllables: ['KWAHN', 'toh', 'KWEHS', 'tah', 'EHS', 'toh'],
    en: 'How much does this cost?',
    pos: 'Question',
    cefr: 'A1',
    category: 'Shopping',
    grammarNote: 'Stem-changing verb "costar" (o → ue in present tense: cuesta / cuestan).',
    exampleNative: 'Disculpe, ¿cuánto cuesta este boleto de tren?',
    examplePhonetic: 'dees-KOOL-peh KWAHN-toh KWEHS-tah EHS-teh boh-LEH-toh deh trehn',
    exampleEn: 'Excuse me, how much does this train ticket cost?'
  },
  {
    id: 'es-donde-esta',
    langCode: 'ES',
    native: '¿Dónde está el baño?',
    phonetic: 'DOHN-deh ehs-TAH ehl BAH-nyoh',
    ipa: '/ˈdon.de esˈta el ˈba.ɲo/',
    syllables: ['DOHN', 'deh', 'ehs', 'TAH', 'ehl', 'BAH', 'nyoh'],
    en: 'Where is the bathroom?',
    pos: 'Question',
    cefr: 'A1',
    category: 'Navigation',
    grammarNote: 'Uses "estar" (está) rather than "ser" because physical location of people and places always takes "estar".',
    exampleNative: 'Perdón, ¿dónde está el baño o el servicio?',
    examplePhonetic: 'pehr-DOHN DOHN-deh ehs-TAH ehl BAH-nyoh oh ehl sehr-BEE-syoh',
    exampleEn: 'Pardon me, where is the restroom?'
  },
  {
    id: 'es-sobremesa',
    langCode: 'ES',
    native: 'Sobremesa',
    phonetic: 'soh-breh-MEH-sah',
    ipa: '/so.βɾeˈme.sa/',
    syllables: ['soh', 'breh', 'MEH', 'sah'],
    en: 'Unrushed post-meal table conversation',
    pos: 'Noun',
    cefr: 'B1',
    category: 'Culture',
    grammarNote: 'Compound feminine noun ("sobre" + "mesa") unique to Hispanic dining culture.',
    exampleNative: 'Disfrutamos de una larga sobremesa con amigos en Madrid.',
    examplePhonetic: 'dees-froo-TAH-mohs deh OO-nah LAHR-gah soh-breh-MEH-sah kohn ah-MEE-gohs ehn mah-DREED',
    exampleEn: 'We enjoyed a long after-meal conversation with friends in Madrid.',
    culturalTip: 'Waiters in Spain will never bring the check until you explicitly ask ("La cuenta, por favor") out of respect for your sobremesa.'
  },
  {
    id: 'es-madrugar',
    langCode: 'ES',
    native: 'Madrugar',
    phonetic: 'mah-droo-GAHR',
    ipa: '/ma.ðɾuˈɣaɾ/',
    syllables: ['mah', 'droo', 'GAHR'],
    en: 'To wake up at dawn / rise early',
    pos: 'Verb',
    cefr: 'B1',
    category: 'Daily Life',
    grammarNote: 'Regular -ar verb (spell-changes g → gu before "e" in preterite: madrugué).',
    exampleNative: 'Mañana tengo que madrugar para tomar el tren de alta velocidad.',
    examplePhonetic: 'mah-NYAH-nah TEHN-goh keh mah-droo-GAHR PAH-rah toh-MAHR ehl trehn deh AHL-tah beh-loh-see-DAHD',
    exampleEn: 'Tomorrow I have to wake up early to catch the high-speed train.'
  },
  {
    id: 'es-ojala',
    langCode: 'ES',
    native: 'Ojalá',
    phonetic: 'oh-hah-LAH',
    ipa: '/o.xaˈla/',
    syllables: ['oh', 'hah', 'LAH'],
    en: 'Hopefully / I truly hope so',
    pos: 'Expression',
    cefr: 'B2',
    category: 'Grammar & Mood',
    grammarNote: 'Always triggers the subjunctive mood (present subjunctive for likely hope, imperfect subjunctive for counterfactual wishes).',
    exampleNative: '¡Ojalá tengamos buen tiempo durante el viaje a Sevilla!',
    examplePhonetic: 'oh-hah-LAH tehn-GAH-mohs bwehn TYEHM-poh doo-RAHN-teh ehl BYAH-heh ah seh-BEE-yah',
    exampleEn: 'Hopefully we have good weather during the trip to Seville!'
  },
  {
    id: 'es-empadronamiento',
    langCode: 'ES',
    native: 'Empadronamiento',
    phonetic: 'ehm-pah-droh-nah-MYEHN-toh',
    ipa: '/em.pa.ðɾo.naˈmjen.to/',
    syllables: ['ehm', 'pah', 'droh', 'nah', 'MYEHN', 'toh'],
    en: 'Municipal residency registration',
    pos: 'Noun',
    cefr: 'C1',
    category: 'Civic & Legal',
    grammarNote: 'Masculine administrative noun required for healthcare cards, schooling, and long-term housing in Spain.',
    exampleNative: 'Solicité la cita previa para el certificado de empadronamiento.',
    examplePhonetic: 'soh-lee-see-TEH lah SEE-tah PREH-byah PAH-rah ehl sehr-tee-fee-KAH-doh deh ehm-pah-droh-nah-MYEHN-toh',
    exampleEn: 'I requested an appointment for the municipal registration certificate.'
  },
  {
    id: 'es-ñandú-nino',
    langCode: 'ES',
    native: 'Niño / Niña',
    phonetic: 'NEE-nyoh / NEE-nyah',
    ipa: '/ˈni.ɲo/',
    syllables: ['NEE', 'nyoh'],
    en: 'Child (boy / girl)',
    pos: 'Noun',
    cefr: 'A1',
    category: 'Family & People',
    grammarNote: 'Demonstrates the palatal nasal letter Ñ (/ɲ/), distinct from N (/n/).',
    exampleNative: 'El niño habla español e inglés con fluidez.',
    examplePhonetic: 'ehl NEE-nyoh AH-blah ehs-pah-NYOHL eh een-GLEHS kohn floo-ee-DEHS',
    exampleEn: 'The child speaks Spanish and English fluently.'
  },
  {
    id: 'es-llamar',
    langCode: 'ES',
    native: 'Llamarse',
    phonetic: 'yah-MAHR-seh',
    ipa: '/ʝaˈmaɾ.se/',
    syllables: ['yah', 'MAHR', 'seh'],
    en: 'To be called / named (reflexive verb)',
    pos: 'Verb',
    cefr: 'A1',
    category: 'Identity',
    grammarNote: 'Reflexive verb conjugated with me, te, se, nos, os, se (Me llamo Carlos = My name is Carlos).',
    exampleNative: 'Hola, me llamo Carlos y soy profesor.',
    examplePhonetic: 'OH-lah meh YAH-moh KAHR-lohs ee soy proh-feh-SOHR',
    exampleEn: 'Hello, my name is Carlos and I am a teacher.'
  },
  {
    id: 'es-chocolate',
    langCode: 'ES',
    native: 'Chocolate con churros',
    phonetic: 'choh-koh-LAH-teh kohn CHOO-rrohs',
    ipa: '/tʃo.koˈla.te kon ˈtʃu.ros/',
    syllables: ['choh', 'koh', 'LAH', 'teh', 'kohn', 'CHOO', 'rrohs'],
    en: 'Thick hot chocolate with crispy pastry churros',
    pos: 'Noun',
    cefr: 'A1',
    category: 'Gastronomy',
    grammarNote: 'Illustrates both the digraph "Ch" (/tʃ/) and rolled "Rr" (/r/).',
    exampleNative: 'Desayunamos chocolate con churros en Madrid.',
    examplePhonetic: 'deh-sah-yoo-NAH-mohs choh-koh-LAH-teh kohn CHOO-rrohs ehn mah-DREED',
    exampleEn: 'We had hot chocolate with churros for breakfast in Madrid.'
  }
];

const WORD_LEVEL_GLOSS_MAP: Record<string, { phonetic: string; ipa: string; meaning: string }> = {
  hola: { phonetic: 'OH-lah', ipa: '/ˈo.la/', meaning: 'hello' },
  me: { phonetic: 'meh', ipa: '/me/', meaning: 'myself' },
  llamo: { phonetic: 'YAH-moh', ipa: '/ˈʝa.mo/', meaning: 'I call / am named' },
  carlos: { phonetic: 'KAHR-lohs', ipa: '/ˈkaɾ.los/', meaning: 'Carlos' },
  soy: { phonetic: 'soy', ipa: '/soj/', meaning: 'I am' },
  de: { phonetic: 'deh', ipa: '/de/', meaning: 'from / of' },
  madrid: { phonetic: 'mah-DREED', ipa: '/maˈðɾið/', meaning: 'Madrid' },
  y: { phonetic: 'ee', ipa: '/i/', meaning: 'and' },
  trabajo: { phonetic: 'trah-BAH-hoh', ipa: '/tɾaˈβa.xo/', meaning: 'I work' },
  como: { phonetic: 'KOH-moh', ipa: '/ˈko.mo/', meaning: 'as / how' },
  cómo: { phonetic: 'KOH-moh', ipa: '/ˈko.mo/', meaning: 'how' },
  profesor: { phonetic: 'proh-feh-SOHR', ipa: '/pɾo.feˈsoɾ/', meaning: 'teacher' },
  estas: { phonetic: 'ehs-TAHS', ipa: '/esˈtas/', meaning: 'are you' },
  estás: { phonetic: 'ehs-TAHS', ipa: '/esˈtas/', meaning: 'are you' },
  hoy: { phonetic: 'oy', ipa: '/oj/', meaning: 'today' },
  buenos: { phonetic: 'BWEH-nohs', ipa: '/ˈbwe.nos/', meaning: 'good (pl.)' },
  dias: { phonetic: 'DEE-ahs', ipa: '/ˈdi.as/', meaning: 'days / morning' },
  días: { phonetic: 'DEE-ahs', ipa: '/ˈdi.as/', meaning: 'days / morning' },
  muchas: { phonetic: 'MOO-chahs', ipa: '/ˈmu.tʃas/', meaning: 'many' },
  gracias: { phonetic: 'GRAH-syahs', ipa: '/ˈɡɾa.sjas/', meaning: 'thanks' },
  por: { phonetic: 'pohr', ipa: '/poɾ/', meaning: 'for / by' },
  favor: { phonetic: 'fah-BOHR', ipa: '/faˈβoɾ/', meaning: 'favor (please)' },
  donde: { phonetic: 'DOHN-deh', ipa: '/ˈdon.de/', meaning: 'where' },
  dónde: { phonetic: 'DOHN-deh', ipa: '/ˈdon.de/', meaning: 'where' },
  esta: { phonetic: 'ehs-TAH', ipa: '/esˈta/', meaning: 'is (located)' },
  está: { phonetic: 'ehs-TAH', ipa: '/esˈta/', meaning: 'is (located)' },
  el: { phonetic: 'ehl', ipa: '/el/', meaning: 'the (masc.)' },
  la: { phonetic: 'lah', ipa: '/la/', meaning: 'the (fem.)' },
  agua: { phonetic: 'AH-gwah', ipa: '/ˈa.ɣwa/', meaning: 'water' },
  baño: { phonetic: 'BAH-nyoh', ipa: '/ˈba.ɲo/', meaning: 'bathroom' },
  necesito: { phonetic: 'neh-seh-SEE-toh', ipa: '/ne.seˈsi.to/', meaning: 'I need' },
  ayuda: { phonetic: 'ah-YOO-dah', ipa: '/aˈʝu.ða/', meaning: 'help' },
  cuanto: { phonetic: 'KWAHN-toh', ipa: '/ˈkwan.to/', meaning: 'how much' },
  cuánto: { phonetic: 'KWAHN-toh', ipa: '/ˈkwan.to/', meaning: 'how much' },
  cuesta: { phonetic: 'KWEHS-tah', ipa: '/ˈkwes.ta/', meaning: 'costs' },
  esto: { phonetic: 'EHS-toh', ipa: '/ˈes.to/', meaning: 'this' },
  mi: { phonetic: 'mee', ipa: '/mi/', meaning: 'my' },
  nombre: { phonetic: 'NOHM-breh', ipa: '/ˈnom.bɾe/', meaning: 'name' },
  es: { phonetic: 'ehs', ipa: '/es/', meaning: 'is' },
  amigo: { phonetic: 'ah-MEE-goh', ipa: '/aˈmi.ɣo/', meaning: 'friend' },
  vale: { phonetic: 'BAH-leh', ipa: '/ˈba.le/', meaning: 'okay / agreed' },
  avíseme: { phonetic: 'ah-BEE-seh-meh', ipa: '/aˈβi.se.me/', meaning: 'let me know' },
  aviseme: { phonetic: 'ah-BEE-seh-meh', ipa: '/aˈβi.se.me/', meaning: 'let me know' },
  si: { phonetic: 'see', ipa: '/si/', meaning: 'if' },
  sí: { phonetic: 'see', ipa: '/si/', meaning: 'yes' },
  necesita: { phonetic: 'neh-seh-SEE-tah', ipa: '/ne.seˈsi.ta/', meaning: 'you need (formal)' },
  necesitamos: { phonetic: 'neh-seh-see-TAH-mohs', ipa: '/ne.se.siˈta.mos/', meaning: 'we need' },
  asistencia: { phonetic: 'ah-sees-TEHN-syah', ipa: '/a.sisˈten.sja/', meaning: 'assistance' },
  inmediata: { phonetic: 'een-meh-DYAH-tah', ipa: '/in.meˈðja.ta/', meaning: 'immediate' },
  aquí: { phonetic: 'ah-KEE', ipa: '/aˈki/', meaning: 'here' },
  aqui: { phonetic: 'ah-KEE', ipa: '/aˈki/', meaning: 'here' },
  en: { phonetic: 'ehn', ipa: '/en/', meaning: 'in / at' },
  despensa: { phonetic: 'dehs-PEHN-sah', ipa: '/desˈpen.sa/', meaning: 'pantry' },
  alimentos: { phonetic: 'ah-lee-MEHN-tohs', ipa: '/a.liˈmen.tos/', meaning: 'foodstuffs / groceries' },
  o: { phonetic: 'oh', ipa: '/o/', meaning: 'or' },
  fila: { phonetic: 'FEE-lah', ipa: '/ˈfi.la/', meaning: 'line / queue' },
  comida: { phonetic: 'koh-MEE-dah', ipa: '/koˈmi.ða/', meaning: 'food / meal' },
  podría: { phonetic: 'poh-DREE-ah', ipa: '/poˈðɾi.a/', meaning: 'could you' },
  podria: { phonetic: 'poh-DREE-ah', ipa: '/poˈðɾi.a/', meaning: 'could you' },
  repetir: { phonetic: 'rreh-peh-TEER', ipa: '/re.peˈtiɾ/', meaning: 'repeat' },
  eso: { phonetic: 'EH-soh', ipa: '/ˈe.so/', meaning: 'that' },
  más: { phonetic: 'mahs', ipa: '/mas/', meaning: 'more' },
  mas: { phonetic: 'mahs', ipa: '/mas/', meaning: 'more' },
  despacio: { phonetic: 'dehs-PAH-syoh', ipa: '/desˈpa.sjo/', meaning: 'slowly' },
  su: { phonetic: 'soo', ipa: '/su/', meaning: 'your / their' },
  paciencia: { phonetic: 'pah-SYEHN-syah', ipa: '/paˈsjen.sja/', meaning: 'patience' },
  tengo: { phonetic: 'TEHN-goh', ipa: '/ˈteŋ.ɡo/', meaning: 'I have' },
  alergias: { phonetic: 'ah-LEHR-hyahs', ipa: '/aˈleɾ.xjas/', meaning: 'allergies' },
  alimentarias: { phonetic: 'ah-lee-mehn-TAH-ryahs', ipa: '/a.li.menˈta.ɾjas/', meaning: 'food-related' },
  sin: { phonetic: 'seen', ipa: '/sin/', meaning: 'without / no' },
  cerdo: { phonetic: 'SEHR-doh', ipa: '/ˈθeɾ.ðo/', meaning: 'pork' },
  cacahuetes: { phonetic: 'kah-kah-WEH-tehs', ipa: '/ka.kaˈwe.tes/', meaning: 'peanuts' },
  compartir: { phonetic: 'kohm-pahr-TEER', ipa: '/kom.paɾˈtiɾ/', meaning: 'to share' },
  perspectiva: { phonetic: 'pehrs-pehk-TEE-bah', ipa: '/peɾs.pekˈti.βa/', meaning: 'perspective' },
  para: { phonetic: 'PAH-rah', ipa: '/ˈpa.ɾa/', meaning: 'for / in order to' },
  que: { phonetic: 'keh', ipa: '/ke/', meaning: 'that / what' },
  podamos: { phonetic: 'poh-DAH-mohs', ipa: '/poˈða.mos/', meaning: 'we can (subj.)' },
  coordinarnos: { phonetic: 'koh-ohr-dee-NAHR-nohs', ipa: '/ko.oɾ.ðiˈnaɾ.nos/', meaning: 'coordinate ourselves' },
  eficazmente: { phonetic: 'eh-fee-kahs-MEHN-teh', ipa: '/e.fi.kaθˈmen.te/', meaning: 'effectively' },
  disculpe: { phonetic: 'dees-KOOL-peh', ipa: '/disˈkul.pe/', meaning: 'excuse me' },
  salida: { phonetic: 'sah-LEE-dah', ipa: '/saˈli.ða/', meaning: 'exit' },
  emergencia: { phonetic: 'eh-mehr-HEHN-syah', ipa: '/e.meɾˈxen.sja/', meaning: 'emergency' },
  hello: { phonetic: 'heh-LOH', ipa: '/həˈloʊ/', meaning: 'greeting' },
  how: { phonetic: 'how', ipa: '/haʊ/', meaning: 'in what way' },
  are: { phonetic: 'ahr', ipa: '/ɑːr/', meaning: '2nd person be' },
  you: { phonetic: 'yoo', ipa: '/juː/', meaning: '2nd person pronoun' },
  where: { phonetic: 'wehr', ipa: '/wɛər/', meaning: 'at what place' },
  is: { phonetic: 'ihz', ipa: '/ɪz/', meaning: '3rd person be' },
  the: { phonetic: 'thuh', ipa: '/ðə/', meaning: 'definite article' },
  water: { phonetic: 'WAW-ter', ipa: '/ˈwɔː.tər/', meaning: 'drinking water' },
  thank: { phonetic: 'thangk', ipa: '/θæŋk/', meaning: 'express gratitude' },
  bonjour: { phonetic: 'bohn-ZHOOR', ipa: '/bɔ̃.ʒuʁ/', meaning: 'hello / good day' },
  merci: { phonetic: 'mehr-SEE', ipa: '/mɛʁ.si/', meaning: 'thank you' },
  je: { phonetic: 'zhuh', ipa: '/ʒə/', meaning: 'I' },
  "m'appelle": { phonetic: 'mah-PEHL', ipa: '/ma.pɛl/', meaning: 'am named' },
  'm’appelle': { phonetic: 'mah-PEHL', ipa: '/ma.pɛl/', meaning: 'am named' },
  claire: { phonetic: 'KLEHR', ipa: '/klɛʁ/', meaning: 'Claire' },
  "j'habite": { phonetic: 'zhah-BEET', ipa: '/ʒa.bit/', meaning: 'I live' },
  'j’habite': { phonetic: 'zhah-BEET', ipa: '/ʒa.bit/', meaning: 'I live' },
  à: { phonetic: 'ah', ipa: '/a/', meaning: 'in / at / to' },
  paris: { phonetic: 'pah-REE', ipa: '/pa.ʁi/', meaning: 'Paris' },
  et: { phonetic: 'eh', ipa: '/e/', meaning: 'and' },
  travaille: { phonetic: 'trah-VAHY', ipa: '/tʁa.vaj/', meaning: 'work' },
  comme: { phonetic: 'kohm', ipa: '/kɔm/', meaning: 'as / like' },
  professeure: { phonetic: 'proh-feh-SUR', ipa: '/pʁɔ.fɛ.sœʁ/', meaning: 'teacher' },
  vous: { phonetic: 'voo', ipa: '/vu/', meaning: 'you (formal/pl.)' },
  êtes: { phonetic: 'eht', ipa: '/ɛt/', meaning: 'are' },
  sécurité: { phonetic: 'seh-koo-ree-TEH', ipa: '/se.ky.ʁi.te/', meaning: 'safety / safe' },
  ici: { phonetic: 'ee-SEE', ipa: '/i.si/', meaning: 'here' },
  ce: { phonetic: 'suh', ipa: '/sə/', meaning: 'this' },
  service: { phonetic: 'sehr-VEES', ipa: '/sɛʁ.vis/', meaning: 'service' },
  est: { phonetic: 'eh', ipa: '/ɛ/', meaning: 'is' },
  gratuit: { phonetic: 'grah-TWEE', ipa: '/ɡʁa.tɥi/', meaning: 'free of charge' },
  confidentiel: { phonetic: 'kohn-fee-dahn-SYEHL', ipa: '/kɔ̃.fi.dɑ̃.sjɛl/', meaning: 'confidential' },
  'avez-vous': { phonetic: 'ah-veh-VOO', ipa: '/a.ve.vu/', meaning: 'do you have' },
  des: { phonetic: 'deh', ipa: '/de/', meaning: 'any / some' },
  allergies: { phonetic: 'ah-lehr-ZHEE', ipa: '/a.lɛʁ.ʒi/', meaning: 'allergies' },
  alimentaires: { phonetic: 'ah-lee-mahn-TEHR', ipa: '/a.li.mɑ̃.tɛʁ/', meaning: 'food / dietary' },
  ou: { phonetic: 'oo', ipa: '/u/', meaning: 'or' },
  restrictions: { phonetic: 'rehs-treek-SYOHN', ipa: '/ʁɛs.tʁik.sjɔ̃/', meaning: 'restrictions' },
  votre: { phonetic: 'VOH-truh', ipa: '/vɔ.tʁə/', meaning: 'your' },
  lit: { phonetic: 'lee', ipa: '/li/', meaning: 'bed' },
  le: { phonetic: 'luh', ipa: '/lə/', meaning: 'the' },
  numéro: { phonetic: 'noo-meh-ROH', ipa: '/ny.me.ʁo/', meaning: 'number' },
  quatorze: { phonetic: 'kah-TORZ', ipa: '/ka.tɔʁz/', meaning: 'fourteen (14)' },
  les: { phonetic: 'leh', ipa: '/le/', meaning: 'the (plural)' },
  douches: { phonetic: 'doosh', ipa: '/duʃ/', meaning: 'showers' },
  ferment: { phonetic: 'fehrm', ipa: '/fɛʁm/', meaning: 'close' },
  vingt: { phonetic: 'vahn', ipa: '/vɛ̃/', meaning: 'twenty (9 PM)' },
  une: { phonetic: 'oon', ipa: '/yn/', meaning: 'one / a' },
  heures: { phonetic: 'ur', ipa: '/œʁ/', meaning: "o'clock / hours" },
  où: { phonetic: 'oo', ipa: '/u/', meaning: 'where' },
  sont: { phonetic: 'sohn', ipa: '/sɔ̃/', meaning: 'are' },
  toilettes: { phonetic: 'twah-LEHT', ipa: '/twa.lɛt/', meaning: 'restroom' },
  'puis-je': { phonetic: 'pwee-zhuh', ipa: '/pɥiʒ/', meaning: 'may I / can I' },
  remplir: { phonetic: 'rahm-PLEER', ipa: '/ʁɑ̃.pliʁ/', meaning: 'refill / fill' },
  ma: { phonetic: 'mah', ipa: '/ma/', meaning: 'my' },
  bouteille: { phonetic: 'boo-TEHY', ipa: '/bu.tɛj/', meaning: 'bottle' },
  "d'eau": { phonetic: 'doh', ipa: '/do/', meaning: 'of water' },
  'd’eau': { phonetic: 'doh', ipa: '/do/', meaning: 'of water' },
  usted: { phonetic: 'oos-TEHD', ipa: '/usˈteð/', meaning: 'you (formal)' },
  seguro: { phonetic: 'seh-GOO-roh', ipa: '/seˈɣu.ɾo/', meaning: 'safe / secure' },
  este: { phonetic: 'EHS-teh', ipa: '/ˈes.te/', meaning: 'this' },
  servicio: { phonetic: 'sehr-BEE-syoh', ipa: '/seɾˈβi.sjo/', meaning: 'service' },
  gratuito: { phonetic: 'grah-TWEE-toh', ipa: '/ɡɾaˈtwi.to/', meaning: 'free of charge' },
  confidencial: { phonetic: 'kohn-fee-dehn-SYAHL', ipa: '/kon.fi.ðenˈsjal/', meaning: 'confidential' },
  tiene: { phonetic: 'TYEH-neh', ipa: '/ˈtje.ne/', meaning: 'do you have / has' },
  alguna: { phonetic: 'ahl-GOO-nah', ipa: '/alˈɣu.na/', meaning: 'any' },
  alergia: { phonetic: 'ah-LEHR-hyah', ipa: '/aˈleɾ.xja/', meaning: 'allergy' },
  alimentaria: { phonetic: 'ah-lee-mehn-TAH-ryah', ipa: '/a.li.menˈta.ɾja/', meaning: 'food-related' },
  restricción: { phonetic: 'rrehs-treek-SYOHN', ipa: '/res.tɾikˈsjon/', meaning: 'restriction' },
  dietética: { phonetic: 'dyeh-TEH-tee-kah', ipa: '/djeˈte.ti.ka/', meaning: 'dietary' },
  cama: { phonetic: 'KAH-mah', ipa: '/ˈka.ma/', meaning: 'bed' },
  número: { phonetic: 'NOO-meh-roh', ipa: '/ˈnu.me.ɾo/', meaning: 'number' },
  catorce: { phonetic: 'kah-TOHR-seh', ipa: '/kaˈtoɾ.se/', meaning: 'fourteen (14)' },
  las: { phonetic: 'lahs', ipa: '/las/', meaning: 'the (fem. pl.)' },
  duchas: { phonetic: 'DOO-chahs', ipa: '/ˈdu.tʃas/', meaning: 'showers' },
  cierran: { phonetic: 'SYEH-rrahn', ipa: '/ˈsje.ran/', meaning: 'close' },
  nueve: { phonetic: 'NWEH-beh', ipa: '/ˈnwe.βe/', meaning: 'nine (9)' },
  noche: { phonetic: 'NOH-cheh', ipa: '/ˈno.tʃe/', meaning: 'night / PM' },
  puedo: { phonetic: 'PWEH-doh', ipa: '/ˈpwe.ðo/', meaning: 'can I / I can' },
  rellenar: { phonetic: 'rreh-yeh-NAHR', ipa: '/re.ʝeˈnaɾ/', meaning: 'refill' },
  botella: { phonetic: 'boh-TEH-yah', ipa: '/boˈte.ʝa/', meaning: 'bottle' },
  brave: { phonetic: 'BRAYV', ipa: '/bɹeɪv/', meaning: 'brave / courageous (сміливий / хоробрий)' },
  courageous: { phonetic: 'kuh-RAY-juhs', ipa: '/kəˈɹeɪ.dʒəs/', meaning: 'brave / fearless' },
  strong: { phonetic: 'STRAWNG', ipa: '/stɹɔːŋ/', meaning: 'strong / resilient' },
  сміливий: { phonetic: 'smi-LY-vyy', ipa: '/smʲiˈlɪ.ʋɪj/', meaning: 'brave / bold' },
  хоробрий: { phonetic: 'kho-ROB-ryy', ipa: '/xɔˈrɔb.rɪj/', meaning: 'courageous / brave' },
  відважний: { phonetic: 'vid-VAZH-nyy', ipa: '/ʋʲidˈʋɑʒ.nɪj/', meaning: 'valiant / fearless' },
  незламний: { phonetic: 'nez-LAM-nyy', ipa: '/nezˈlɑm.nɪj/', meaning: 'unbreakable / resilient' },
  сильний: { phonetic: 'SYL-nyy', ipa: '/ˈsɪlʲ.nɪj/', meaning: 'strong' },
  свобода: { phonetic: 'svo-BO-da', ipa: '/sʋɔˈbɔ.dɑ/', meaning: 'freedom / liberty' },
  мир: { phonetic: 'MYR', ipa: '/mɪr/', meaning: 'peace' },
  я: { phonetic: 'YAH', ipa: '/jɑ/', meaning: 'I' },
  ми: { phonetic: 'MY', ipa: '/mɪ/', meaning: 'we / us' },
  ви: { phonetic: 'VY', ipa: '/ʋɪ/', meaning: 'you (polite/plural)' },
  привіт: { phonetic: 'pry-VIT', ipa: '/prɪˈʋʲit/', meaning: 'hello / hi' },
  дякую: { phonetic: 'DYA-ku-yu', ipa: '/ˈdʲɑ.kʊ.jʊ/', meaning: 'thank you' },
  вода: { phonetic: 'vo-DAH', ipa: '/ʋɔˈdɑ/', meaning: 'water' },
  лікар: { phonetic: 'LI-kar', ipa: '/ˈlʲi.kɐr/', meaning: 'doctor / physician' },
  лікарня: { phonetic: 'li-KAR-nya', ipa: '/lʲiˈkɑr.nʲɐ/', meaning: 'hospital' },
  допомога: { phonetic: 'do-po-MO-ha', ipa: '/dɔ.pɔˈmɔ.ɦɑ/', meaning: 'help / assistance' },
  добрий: { phonetic: 'DOB-ryy', ipa: '/ˈdɔb.rɪj/', meaning: 'kind / good' },
  теплий: { phonetic: 'TEP-lyy', ipa: '/ˈtɛp.lɪj/', meaning: 'warm' },
  чистий: { phonetic: 'CHYS-tyy', ipa: '/ˈtʃɪs.tɪj/', meaning: 'clean' }
};

/**
 * Builds the full dictionary for a given country/language hub by merging
 * rich curated linguistic entries, all 10 POS categories, and the country's cultural lexicon.
 */
export function getFullDictionaryForCountry(countryId: string): RichDictionaryEntry[] {
  const country =
    GLOBAL_PULSE_COUNTRIES.find((c) => c.id === countryId) ||
    GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'es') ||
    GLOBAL_PULSE_COUNTRIES[0];

  const baseEntries: RichDictionaryEntry[] =
    country.langCode === 'ES'
      ? SPANISH_EXPANDED_ENTRIES.map((e) => ({
          ...e,
          startingLetter: extractStartingLetter(e.native, country.langCode)
        }))
      : [];

  const seenNatives = new Set(baseEntries.map((e) => e.native.toLowerCase()));

  // Add supplemental POS entries (Pronoun, Adjective, Adverb, Conjunction, Preposition) for all 12 hubs
  SUPPLEMENTAL_POS_TEMPLATES.forEach((tpl) => {
    const langData = tpl.byLang[country.langCode] || tpl.byLang.ES;
    if (!langData || seenNatives.has(langData.native.toLowerCase())) return;
    seenNatives.add(langData.native.toLowerCase());

    baseEntries.push({
      id: `${country.id}-${tpl.key}`,
      langCode: country.langCode,
      native: langData.native,
      phonetic: langData.phonetic,
      ipa: langData.ipa,
      syllables: langData.phonetic.split(/[-\s]+/).filter(Boolean),
      en: tpl.en,
      pos: tpl.pos,
      cefr: tpl.cefr,
      category: tpl.category,
      startingLetter: extractStartingLetter(langData.native, country.langCode),
      grammarNote: tpl.grammarNote,
      exampleNative: langData.exampleNative,
      examplePhonetic: langData.examplePhonetic,
      exampleEn: tpl.exampleEn
    });
  });

  country.dictionary.forEach((w, idx) => {
    if (seenNatives.has(w.native.toLowerCase())) return;
    seenNatives.add(w.native.toLowerCase());

    const phonGuide = generatePhoneticGuide(w.native, country.langCode);
    const cefrLevels: Array<RichDictionaryEntry['cefr']> = [
      'A1',
      'A1',
      'A2',
      'A2',
      'B1',
      'B1',
      'B2',
      'B2',
      'C1',
      'C2'
    ];
    const validPosList: DictionaryPartOfSpeech[] = [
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
    const resolvedPos: DictionaryPartOfSpeech = validPosList.includes(
      w.pos as DictionaryPartOfSpeech
    )
      ? (w.pos as DictionaryPartOfSpeech)
      : 'Expression';

    baseEntries.push({
      id: `${country.id}-dict-${idx}`,
      langCode: country.langCode,
      native: w.native,
      phonetic: w.phonetic,
      ipa: phonGuide.ipaHint || `/${w.phonetic.toLowerCase()}/`,
      syllables: w.phonetic.split(/[-\s]+/).filter(Boolean),
      en: w.en,
      pos: resolvedPos,
      cefr: cefrLevels[idx % cefrLevels.length],
      category: w.cat,
      startingLetter: extractStartingLetter(w.native, country.langCode),
      grammarNote: `${country.langName} ${resolvedPos.toLowerCase()} used in ${w.cat.toLowerCase()} contexts. Follow ${country.scriptType} prosody rules.`,
      exampleNative:
        country.scorePath[idx % country.scorePath.length]?.sample.native || w.native,
      examplePhonetic:
        country.scorePath[idx % country.scorePath.length]?.sample.phonetic || w.phonetic,
      exampleEn: country.scorePath[idx % country.scorePath.length]?.sample.en || w.en
    });
  });

  country.flashcards.forEach((fc, idx) => {
    if (seenNatives.has(fc.front.toLowerCase())) return;
    seenNatives.add(fc.front.toLowerCase());
    const phonGuide = generatePhoneticGuide(fc.front, country.langCode);
    baseEntries.push({
      id: `${country.id}-fc-${idx}`,
      langCode: country.langCode,
      native: fc.front,
      phonetic: fc.phonetic,
      ipa: phonGuide.ipaHint || `/${fc.phonetic.toLowerCase()}/`,
      syllables: fc.phonetic.split(/[-\s]+/).filter(Boolean),
      en: fc.back,
      pos: 'Expression',
      cefr: 'A2',
      category: 'Cultural Deck',
      startingLetter: extractStartingLetter(fc.front, country.langCode),
      grammarNote: fc.note,
      exampleNative: fc.front,
      examplePhonetic: fc.phonetic,
      exampleEn: fc.back,
      culturalTip: fc.note
    });
  });

  country.travel.phrases.forEach((tp, idx) => {
    if (seenNatives.has(tp.native.toLowerCase())) return;
    seenNatives.add(tp.native.toLowerCase());
    const phonGuide = generatePhoneticGuide(tp.native, country.langCode);
    baseEntries.push({
      id: `${country.id}-travel-${idx}`,
      langCode: country.langCode,
      native: tp.native,
      phonetic: tp.phonetic,
      ipa: phonGuide.ipaHint || `/${tp.phonetic.toLowerCase()}/`,
      syllables: tp.phonetic.split(/[-\s]+/).filter(Boolean),
      en: tp.en,
      pos: tp.native.includes('?') || tp.native.includes('¿') ? 'Question' : 'Phrase',
      cefr: 'UL1',
      category: 'Travel & Survival',
      startingLetter: extractStartingLetter(tp.native, country.langCode),
      grammarNote: `Essential ${country.name} field & travel survival expression.`,
      exampleNative: tp.native,
      examplePhonetic: tp.phonetic,
      exampleEn: tp.en
    });
  });

  country.scorePath.forEach((sp, idx) => {
    if (seenNatives.has(sp.sample.native.toLowerCase())) return;
    seenNatives.add(sp.sample.native.toLowerCase());
    const phonGuide = generatePhoneticGuide(sp.sample.native, country.langCode);
    baseEntries.push({
      id: `${country.id}-cefr-${idx}`,
      langCode: country.langCode,
      native: sp.sample.native,
      phonetic: sp.sample.phonetic,
      ipa: phonGuide.ipaHint || `/${sp.sample.phonetic.toLowerCase()}/`,
      syllables: sp.sample.phonetic.split(/[-\s]+/).filter(Boolean),
      en: sp.sample.en,
      pos: 'Phrase',
      cefr: sp.cefr,
      category: sp.title,
      startingLetter: extractStartingLetter(sp.sample.native, country.langCode),
      grammarNote: sp.desc,
      exampleNative: sp.sample.native,
      examplePhonetic: sp.sample.phonetic,
      exampleEn: sp.sample.en
    });
  });

  // Merge rich sub-level phrases from CEFR_DETAILED_CURRICULUM so every hub has deep offline coverage across all 8 tiers
  CEFR_DETAILED_CURRICULUM.forEach((band) => {
    band.subDomains.slice(0, 3).forEach((sub) => {
      const resolved = resolveLocalizedCurriculumPhrase(
        sub.practicePhraseEn,
        country.langCode,
        sub.practiceByLang,
        band.cefr
      );
      if (!resolved.native || seenNatives.has(resolved.native.toLowerCase())) return;
      seenNatives.add(resolved.native.toLowerCase());
      const phonGuide = generatePhoneticGuide(resolved.native, country.langCode);
      baseEntries.push({
        id: `${country.id}-curr-${sub.id}`,
        langCode: country.langCode,
        native: resolved.native,
        phonetic: resolved.phonetic,
        ipa: phonGuide.ipaHint || `/${resolved.phonetic.toLowerCase()}/`,
        syllables: resolved.phonetic.split(/[-\s]+/).filter(Boolean),
        en: sub.practicePhraseEn,
        pos: resolved.native.includes('?') || resolved.native.includes('¿') ? 'Question' : 'Phrase',
        cefr: band.cefr,
        category: sub.title.includes('•') ? sub.title.split('•')[1].trim() : sub.title,
        startingLetter: extractStartingLetter(resolved.native, country.langCode),
        grammarNote: `${band.badgeLabel} (${sub.subLevelCode || sub.id}) — ${sub.description}`,
        exampleNative: resolved.native,
        examplePhonetic: resolved.phonetic,
        exampleEn: sub.practicePhraseEn
      });
    });
  });

  return baseEntries;
}

/**
 * Splits any phrase or sentence into clickable word-by-word phonetic chunks
 * so the user can click any individual word to hear it pronounced clearly
 * and inspect its phonetic/syllable breakdown and English meaning.
 */
export function chunkPhraseIntoPhoneticWords(
  phrase: string,
  langCode = 'ES',
  explicitPhonetic?: string
): PhoneticWordChunk[] {
  const rawTokens = (phrase || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (rawTokens.length === 0) return [];

  const explicitPhoneticTokens = explicitPhonetic
    ? explicitPhonetic
        .replace(/^\/|\/$/g, '')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    : [];

  return rawTokens.map((token, idx) => {
    const cleanWord = token.replace(/[¡!¿?.,;:"“”'()[\]]/g, '').trim() || token;
    const lower = cleanWord.toLowerCase();
    const known = WORD_LEVEL_GLOSS_MAP[lower];

    const generated = generatePhoneticGuide(cleanWord, langCode);
    const fallbackPhonetic =
      explicitPhoneticTokens[idx] ||
      generated.phoneticString.replace(/^\/|\/$/g, '') ||
      cleanWord;

    const phonetic = known?.phonetic || fallbackPhonetic;
    const ipa = known?.ipa || generated.ipaHint || `/${phonetic.toLowerCase()}/`;
    const syllables =
      generated.syllables.length > 0
        ? generated.syllables.map((s) => s.syllable)
        : phonetic.split(/[-·.]+/).filter(Boolean);

    let meaning = known?.meaning || '';
    if (!meaning) {
      if (langCode.toUpperCase() === 'EN') {
        const tr = translateWithFullAccuracy(cleanWord, 'EN', 'ES');
        meaning = tr.translatedText !== cleanWord ? tr.translatedText : cleanWord;
      } else {
        const tr = translateWithFullAccuracy(cleanWord, langCode.toUpperCase(), 'EN');
        meaning = tr.translatedText || cleanWord;
      }
    }

    return {
      index: idx,
      word: token,
      cleanWord,
      phonetic,
      ipa,
      syllables: syllables.length > 0 ? syllables : [cleanWord],
      meaning
    };
  });
}
