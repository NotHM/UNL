import { AlphabetLetterEntry } from './alphabetAndLexiconData';

export interface SignatureSoundContrast {
  id: string;
  label: string;
  category: string;
  leftGlyph: string;
  leftWord: string;
  leftPhonetic: string;
  leftMeaning: string;
  rightGlyph: string;
  rightWord: string;
  rightPhonetic: string;
  rightMeaning: string;
  articulationSecret: string;
}

export interface LanguageAlphabetCulturalProfile {
  langCode: string;
  scriptHeritageTitle: string;
  scriptCulturalStory: string;
  vocalPostureAndProsody: string;
  culturalSpellingAndCourtesyTip: string;
  signatureSoundContrasts: SignatureSoundContrast[];
}

/**
 * Authentic A–Z + Cultural Words for European Latin-Script Languages (FR, DE, NL, IT, PT)
 * Prevents any fallback to Spanish words ("Amigo", "Buenos", "Gracias", "Hola").
 */
export const EUROPEAN_CULTURAL_BASE_LETTERS: Record<
  'FR' | 'DE' | 'NL' | 'IT' | 'PT',
  Array<{
    letter: string;
    letterName: string;
    phoneticName: string;
    ipa: string;
    pronunciationRule: string;
    exampleWordNative: string;
    exampleWordPhonetic: string;
    exampleWordEn: string;
    letterCategory: 'vowel' | 'consonant';
  }>
> = {
  FR: [
    { letter: 'A', letterName: 'a', phoneticName: 'AH', ipa: '/a/', pronunciationRule: 'Open front vowel /a/ as in Paris.', exampleWordNative: 'Amitié', exampleWordPhonetic: 'ah-mee-TYEH', exampleWordEn: 'Friendship', letterCategory: 'vowel' },
    { letter: 'B', letterName: 'bé', phoneticName: 'BEH', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop /b/.', exampleWordNative: 'Bonjour / Boulangerie', exampleWordPhonetic: 'bohn-ZHOOR', exampleWordEn: 'Hello / Bakery', letterCategory: 'consonant' },
    { letter: 'C', letterName: 'cé', phoneticName: 'SEH', ipa: '/k/ ~ /s/', pronunciationRule: 'Hard /k/ before a, o, u (café); soft /s/ before e, i, y (citoyen).', exampleWordNative: 'Café / Culture', exampleWordPhonetic: 'ka-FEH', exampleWordEn: 'Coffee / Culture', letterCategory: 'consonant' },
    { letter: 'D', letterName: 'dé', phoneticName: 'DEH', ipa: '/d/', pronunciationRule: 'Crisp dental /d/ with tongue tip touching upper teeth.', exampleWordNative: 'Dignité', exampleWordPhonetic: 'dee-nyee-TEH', exampleWordEn: 'Dignity', letterCategory: 'consonant' },
    { letter: 'E', letterName: 'e', phoneticName: 'UH', ipa: '/ə/ ~ /ɛ/', pronunciationRule: 'Rounded central schwa /ə/ in open syllables; silent at word end.', exampleWordNative: 'Espoir', exampleWordPhonetic: 'ehs-PWAHR', exampleWordEn: 'Hope', letterCategory: 'vowel' },
    { letter: 'F', letterName: 'effe', phoneticName: 'EF', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative /f/.', exampleWordNative: 'Fraternité', exampleWordPhonetic: 'frah-tehr-nee-TEH', exampleWordEn: 'Brotherhood / Solidarity', letterCategory: 'consonant' },
    { letter: 'G', letterName: 'gé', phoneticName: 'ZHEH', ipa: '/ɡ/ ~ /ʒ/', pronunciationRule: 'Hard /ɡ/ before a, o, u (gare); soft /ʒ/ before e, i, y (gens).', exampleWordNative: 'Gare', exampleWordPhonetic: 'GAHR', exampleWordEn: 'Train station', letterCategory: 'consonant' },
    { letter: 'H', letterName: 'ache', phoneticName: 'AHSH', ipa: '/∅/', pronunciationRule: 'Always silent in French (h muet allows liaison; h aspiré blocks liaison).', exampleWordNative: 'Hôpital', exampleWordPhonetic: 'oh-pee-TAHL', exampleWordEn: 'Hospital', letterCategory: 'consonant' },
    { letter: 'I', letterName: 'i', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'Pure tense high front vowel /i/ with spread lips.', exampleWordNative: 'Ici', exampleWordPhonetic: 'ee-SEE', exampleWordEn: 'Here', letterCategory: 'vowel' },
    { letter: 'J', letterName: 'ji', phoneticName: 'ZHEE', ipa: '/ʒ/', pronunciationRule: 'Smooth voiced postalveolar fricative /ʒ/ (like "s" in "measure").', exampleWordNative: 'Jardin / Jour', exampleWordPhonetic: 'zhar-DAHN', exampleWordEn: 'Garden / Day', letterCategory: 'consonant' },
    { letter: 'K', letterName: 'ka', phoneticName: 'KAH', ipa: '/k/', pronunciationRule: 'Unaspirated /k/ in metric and international words.', exampleWordNative: 'Kilomètre', exampleWordPhonetic: 'kee-loh-MEH-truh', exampleWordEn: 'Kilometer', letterCategory: 'consonant' },
    { letter: 'L', letterName: 'elle', phoneticName: 'EL', ipa: '/l/', pronunciationRule: 'Clear alveolar lateral /l/; never dark or velarized.', exampleWordNative: 'Liberté', exampleWordPhonetic: 'lee-behr-TEH', exampleWordEn: 'Freedom / Liberty', letterCategory: 'consonant' },
    { letter: 'M', letterName: 'emme', phoneticName: 'EM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/; nasalizes preceding vowel at syllable end.', exampleWordNative: 'Merci', exampleWordPhonetic: 'mehr-SEE', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
    { letter: 'N', letterName: 'enne', phoneticName: 'EN', ipa: '/n/', pronunciationRule: 'Dental nasal /n/; creates French nasal vowels (an, en, in, on, un).', exampleWordNative: 'Nous', exampleWordPhonetic: 'NOO', exampleWordEn: 'We / Us', letterCategory: 'consonant' },
    { letter: 'O', letterName: 'o', phoneticName: 'OH', ipa: '/o/ ~ /ɔ/', pronunciationRule: 'Closed /o/ (mot) or open /ɔ/ (porte).', exampleWordNative: 'Oui', exampleWordPhonetic: 'WEE', exampleWordEn: 'Yes', letterCategory: 'vowel' },
    { letter: 'P', letterName: 'pé', phoneticName: 'PEH', ipa: '/p/', pronunciationRule: 'Unaspirated bilabial stop /p/ (no puff of air).', exampleWordNative: 'Pain / Paix', exampleWordPhonetic: 'PAHN / PEH', exampleWordEn: 'Bread / Peace', letterCategory: 'consonant' },
    { letter: 'Q', letterName: 'cu', phoneticName: 'KYU', ipa: '/k/', pronunciationRule: 'Followed by silent u and pronounced as crisp /k/ (quartier, qui).', exampleWordNative: 'Quartier', exampleWordPhonetic: 'kar-TYEH', exampleWordEn: 'Neighborhood / District', letterCategory: 'consonant' },
    { letter: 'R', letterName: 'erre', phoneticName: 'EHR', ipa: '/ʁ/', pronunciationRule: 'Signature French voiced uvular fricative /ʁ/ articulated gently at the back of the throat.', exampleWordNative: 'Rendez-vous', exampleWordPhonetic: 'rahn-deh-VOO', exampleWordEn: 'Meeting / Appointment', letterCategory: 'consonant' },
    { letter: 'S', letterName: 'esse', phoneticName: 'ES', ipa: '/s/ ~ /z/', pronunciationRule: 'Voiceless /s/ initially; voices to /z/ between vowels and in liaison.', exampleWordNative: 'S’il vous plaît', exampleWordPhonetic: 'seel voo PLEH', exampleWordEn: 'Please (formal)', letterCategory: 'consonant' },
    { letter: 'T', letterName: 'té', phoneticName: 'TEH', ipa: '/t/', pronunciationRule: 'Unaspirated dental stop /t/; silent at the end of most French words.', exampleWordNative: 'Toujours', exampleWordPhonetic: 'too-ZHOOR', exampleWordEn: 'Always', letterCategory: 'consonant' },
    { letter: 'U', letterName: 'u', phoneticName: 'YU', ipa: '/y/', pronunciationRule: 'Signature French front rounded vowel /y/: say "ee" with tightly rounded lips.', exampleWordNative: 'Urgence', exampleWordPhonetic: 'oor-ZHAHNS', exampleWordEn: 'Emergency', letterCategory: 'vowel' },
    { letter: 'V', letterName: 'vé', phoneticName: 'VEH', ipa: '/v/', pronunciationRule: 'Voiced labiodental fricative /v/.', exampleWordNative: 'Vous / Vérité', exampleWordPhonetic: 'VOO / veh-ree-TEH', exampleWordEn: 'You (formal) / Truth', letterCategory: 'consonant' },
    { letter: 'W', letterName: 'double vé', phoneticName: 'doo-bluh VEH', ipa: '/v/ ~ /w/', pronunciationRule: 'Pronounced /v/ in wagon or /w/ in loanwords.', exampleWordNative: 'Wagon', exampleWordPhonetic: 'vah-GOHN', exampleWordEn: 'Train car', letterCategory: 'consonant' },
    { letter: 'X', letterName: 'ixe', phoneticName: 'EEKS', ipa: '/ks/ ~ /ɡz/', pronunciationRule: 'Pronounced /ks/ or /ɡz/ inside words; links as /z/ in liaison (deux amis).', exampleWordNative: 'Exemple', exampleWordPhonetic: 'ehg-ZAHM-pluh', exampleWordEn: 'Example', letterCategory: 'consonant' },
    { letter: 'Y', letterName: 'i grec', phoneticName: 'ee GREK', ipa: '/i/ ~ /j/', pronunciationRule: 'Pronounced /i/ or palatal glide /j/ (yeux).', exampleWordNative: 'Yeux', exampleWordPhonetic: 'YUH', exampleWordEn: 'Eyes', letterCategory: 'vowel' },
    { letter: 'Z', letterName: 'zède', phoneticName: 'ZEHD', ipa: '/z/', pronunciationRule: 'Voiced alveolar sibilant /z/; marks "-ez" verb endings (parlez).', exampleWordNative: 'Zéro', exampleWordPhonetic: 'zeh-ROH', exampleWordEn: 'Zero', letterCategory: 'consonant' }
  ],
  DE: [
    { letter: 'A', letterName: 'A', phoneticName: 'AH', ipa: '/aː/ ~ /a/', pronunciationRule: 'Long /aː/ in Abend or short /a/ in alles.', exampleWordNative: 'Apotheke', exampleWordPhonetic: 'ah-poh-TEH-kuh', exampleWordEn: 'Pharmacy', letterCategory: 'vowel' },
    { letter: 'B', letterName: 'Be', phoneticName: 'BEH', ipa: '/b/ ~ /p/', pronunciationRule: 'Voiced /b/ initially; devoices to crisp /p/ at the end of a syllable (Auslautverhärtung).', exampleWordNative: 'Bahnhof / Bitte', exampleWordPhonetic: 'BAHN-hohf / BI-tuh', exampleWordEn: 'Train station / Please', letterCategory: 'consonant' },
    { letter: 'C', letterName: 'Ce', phoneticName: 'TSEH', ipa: '/k/ ~ /ts/', pronunciationRule: 'Appears mainly in ch (/ç/ or /x/) and sch (/ʃ/).', exampleWordNative: 'Café', exampleWordPhonetic: 'kah-FEH', exampleWordEn: 'Café', letterCategory: 'consonant' },
    { letter: 'D', letterName: 'De', phoneticName: 'DEH', ipa: '/d/ ~ /t/', pronunciationRule: 'Voiced /d/ initially; devoices to /t/ at word end (und = /ʊnt/).', exampleWordNative: 'Danke', exampleWordPhonetic: 'DAHN-kuh', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
    { letter: 'E', letterName: 'E', phoneticName: 'EH', ipa: '/eː/ ~ /ɛ/ ~ /ə/', pronunciationRule: 'Long tense /eː/, short /ɛ/, or unstressed final schwa /ə/ (-e).', exampleWordNative: 'Entschuldigung', exampleWordPhonetic: 'ent-SHOOL-di-goong', exampleWordEn: 'Excuse me', letterCategory: 'vowel' },
    { letter: 'F', letterName: 'Ef', phoneticName: 'EF', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative /f/.', exampleWordNative: 'Freundschaft / Freiheit', exampleWordPhonetic: 'FROYNT-shahft', exampleWordEn: 'Friendship / Freedom', letterCategory: 'consonant' },
    { letter: 'G', letterName: 'Ge', phoneticName: 'GEH', ipa: '/ɡ/ ~ /ç/', pronunciationRule: 'Hard /ɡ/ initially; "-ig" at word end is pronounced /-ɪç/ in standard High German.', exampleWordNative: 'Gemütlichkeit / Guten Tag', exampleWordPhonetic: 'guh-MOOT-likh-kahyt', exampleWordEn: 'Warmth & coziness / Good day', letterCategory: 'consonant' },
    { letter: 'H', letterName: 'Ha', phoneticName: 'HAH', ipa: '/h/ ~ /ː/', pronunciationRule: 'Breathy /h/ at syllable start; silent length marker after a vowel (Bahnhof, Uhr).', exampleWordNative: 'Hilfe', exampleWordPhonetic: 'HIL-fuh', exampleWordEn: 'Help', letterCategory: 'consonant' },
    { letter: 'I', letterName: 'I', phoneticName: 'EE', ipa: '/iː/ ~ /ɪ/', pronunciationRule: 'Long /iː/ (often written "ie" as in Sie) or short /ɪ/ (ich).', exampleWordNative: 'Ich / Immer', exampleWordPhonetic: 'IKH / IM-mer', exampleWordEn: 'I / Always', letterCategory: 'vowel' },
    { letter: 'J', letterName: 'Jot', phoneticName: 'YOT', ipa: '/j/', pronunciationRule: 'Always pronounced like English "y" in "yes" (/j/).', exampleWordNative: 'Ja / Jetzt', exampleWordPhonetic: 'YAH / YETST', exampleWordEn: 'Yes / Now', letterCategory: 'consonant' },
    { letter: 'K', letterName: 'Ka', phoneticName: 'KAH', ipa: '/kʰ/', pronunciationRule: 'Aspirated velar stop /kʰ/.', exampleWordNative: 'Krankenhaus', exampleWordPhonetic: 'KRAHNG-ken-hows', exampleWordEn: 'Hospital', letterCategory: 'consonant' },
    { letter: 'L', letterName: 'El', phoneticName: 'EL', ipa: '/l/', pronunciationRule: 'Clear alveolar lateral /l/ with tongue tip raised.', exampleWordNative: 'Langsam', exampleWordPhonetic: 'LAHNG-zahm', exampleWordEn: 'Slowly', letterCategory: 'consonant' },
    { letter: 'M', letterName: 'Em', phoneticName: 'EM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'Mutig / Morgen', exampleWordPhonetic: 'MOO-tikh', exampleWordEn: 'Brave / Morning', letterCategory: 'consonant' },
    { letter: 'N', letterName: 'En', phoneticName: 'EN', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/.', exampleWordNative: 'Nachbarschaft', exampleWordPhonetic: 'NAHKH-bar-shahft', exampleWordEn: 'Neighborhood', letterCategory: 'consonant' },
    { letter: 'O', letterName: 'O', phoneticName: 'OH', ipa: '/oː/ ~ /ɔ/', pronunciationRule: 'Pure rounded /oː/ without glide, or short open /ɔ/.', exampleWordNative: 'Ordnung', exampleWordPhonetic: 'ORD-noong', exampleWordEn: 'Order / Tidiness', letterCategory: 'vowel' },
    { letter: 'P', letterName: 'Pe', phoneticName: 'PEH', ipa: '/pʰ/', pronunciationRule: 'Aspirated bilabial plosive /pʰ/; "pf" is articulated as single affricate /p͡f/.', exampleWordNative: 'Polizei', exampleWordPhonetic: 'poh-li-TSY', exampleWordEn: 'Police', letterCategory: 'consonant' },
    { letter: 'Q', letterName: 'Qu', phoneticName: 'KOO', ipa: '/kv/', pronunciationRule: 'German "qu" is always pronounced /kv/ ("kv").', exampleWordNative: 'Quelle', exampleWordPhonetic: 'KVEL-luh', exampleWordEn: 'Source / Spring', letterCategory: 'consonant' },
    { letter: 'R', letterName: 'Er', phoneticName: 'EHR', ipa: '/ʁ/ ~ /ɐ/', pronunciationRule: 'Uvular fricative /ʁ/ before vowels; vocalizes to soft /-ɐ/ at syllable end (Wasser = VAH-ser).', exampleWordNative: 'Rathaus', exampleWordPhonetic: 'RAHT-hows', exampleWordEn: 'City Hall', letterCategory: 'consonant' },
    { letter: 'S', letterName: 'Es', phoneticName: 'ES', ipa: '/z/ ~ /s/ ~ /ʃ/', pronunciationRule: 'Voiced /z/ before vowels (Sie); pronounced "sh" (/ʃ/) in initial sp- and st- (Straße, sprechen).', exampleWordNative: 'Sprechen / Sie', exampleWordPhonetic: 'SHPREH-khen / ZEE', exampleWordEn: 'To speak / You (formal)', letterCategory: 'consonant' },
    { letter: 'T', letterName: 'Te', phoneticName: 'TEH', ipa: '/tʰ/', pronunciationRule: 'Crisp aspirated alveolar stop /tʰ/.', exampleWordNative: 'Trinkwasser', exampleWordPhonetic: 'TRINK-vah-ser', exampleWordEn: 'Drinking water', letterCategory: 'consonant' },
    { letter: 'U', letterName: 'U', phoneticName: 'OO', ipa: '/uː/ ~ /ʊ/', pronunciationRule: 'Pure high back rounded /uː/ (Uhr) or short /ʊ/ (und).', exampleWordNative: 'U-Bahn', exampleWordPhonetic: 'OO-bahn', exampleWordEn: 'Subway / Metro', letterCategory: 'vowel' },
    { letter: 'V', letterName: 'Vau', phoneticName: 'FOW', ipa: '/f/ ~ /v/', pronunciationRule: 'Pronounced like English "f" (/f/) in native German words (Vater, verstehen).', exampleWordNative: 'Verstehen', exampleWordPhonetic: 'fehr-SHTEH-en', exampleWordEn: 'To understand', letterCategory: 'consonant' },
    { letter: 'W', letterName: 'We', phoneticName: 'VEH', ipa: '/v/', pronunciationRule: 'Always pronounced like English "v" (/v/) with upper teeth on lower lip.', exampleWordNative: 'Wasser / Willkommen', exampleWordPhonetic: 'VAH-ser / vil-KOH-men', exampleWordEn: 'Water / Welcome', letterCategory: 'consonant' },
    { letter: 'X', letterName: 'Ix', phoneticName: 'IKS', ipa: '/ks/', pronunciationRule: 'Pronounced /ks/.', exampleWordNative: 'Taxi', exampleWordPhonetic: 'TAHK-see', exampleWordEn: 'Taxi', letterCategory: 'consonant' },
    { letter: 'Y', letterName: 'Ypsilon', phoneticName: 'OOP-si-lohn', ipa: '/y/', pronunciationRule: 'Pronounced like German Ü (/y/) in Greek-origin words.', exampleWordNative: 'System', exampleWordPhonetic: 'zy-STEHM', exampleWordEn: 'System', letterCategory: 'vowel' },
    { letter: 'Z', letterName: 'Zett', phoneticName: 'TSET', ipa: '/t͡s/', pronunciationRule: 'Always pronounced as a sharp affricate "ts" (/t͡s/), never like English "z".', exampleWordNative: 'Zug / Zeit', exampleWordPhonetic: 'TSOOK / TSAHYT', exampleWordEn: 'Train / Time', letterCategory: 'consonant' }
  ],
  NL: [
    { letter: 'A', letterName: 'aa', phoneticName: 'AH', ipa: '/aː/ ~ /ɑ/', pronunciationRule: 'Long bright /aː/ in open syllables (water) or short /ɑ/ in closed syllables (acht).', exampleWordNative: 'Alstublieft', exampleWordPhonetic: 'ahl-stoo-BLEEFT', exampleWordEn: 'Please (polite)', letterCategory: 'vowel' },
    { letter: 'B', letterName: 'bee', phoneticName: 'BAY', ipa: '/b/ ~ /p/', pronunciationRule: 'Voiced /b/ initially; devoices to /p/ at word end.', exampleWordNative: 'Bedankt', exampleWordPhonetic: 'buh-DAHNKT', exampleWordEn: 'Thanks', letterCategory: 'consonant' },
    { letter: 'C', letterName: 'cee', phoneticName: 'SAY', ipa: '/k/ ~ /s/', pronunciationRule: 'Appears in ch (/x/) and sch (/sx/).', exampleWordNative: 'Centrum', exampleWordPhonetic: 'SEN-trum', exampleWordEn: 'City center', letterCategory: 'consonant' },
    { letter: 'D', letterName: 'dee', phoneticName: 'DAY', ipa: '/d/ ~ /t/', pronunciationRule: 'Voiced /d/ initially; devoices to /t/ at word end (goed = /ɣut/).', exampleWordNative: 'Dapper / Dag', exampleWordPhonetic: 'DAHP-per / DAHKH', exampleWordEn: 'Brave / Day & Hello', letterCategory: 'consonant' },
    { letter: 'E', letterName: 'ee', phoneticName: 'AY', ipa: '/eː/ ~ /ɛ/ ~ /ə/', pronunciationRule: 'Long /eː/ (ee), short /ɛ/, or unstressed schwa /ə/.', exampleWordNative: 'Eten', exampleWordPhonetic: 'AY-ten', exampleWordEn: 'Food / To eat', letterCategory: 'vowel' },
    { letter: 'F', letterName: 'ef', phoneticName: 'EF', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative /f/.', exampleWordNative: 'Fiets', exampleWordPhonetic: 'FEETS', exampleWordEn: 'Bicycle (Dutch icon)', letterCategory: 'consonant' },
    { letter: 'G', letterName: 'gee', phoneticName: 'KHAY', ipa: '/ɣ/ ~ /x/', pronunciationRule: 'Signature Dutch velar/uvular fricative /ɣ/ ~ /x/ (warm throat rasp).', exampleWordNative: 'Gezellig / Goedemorgen', exampleWordPhonetic: 'khuh-ZEL-likh', exampleWordEn: 'Cozy & convivial / Good morning', letterCategory: 'consonant' },
    { letter: 'H', letterName: 'haa', phoneticName: 'HAH', ipa: '/ɦ/', pronunciationRule: 'Voiced breathy glottal fricative /ɦ/.', exampleWordNative: 'Hulp / Huis', exampleWordPhonetic: 'HULP / HOYS', exampleWordEn: 'Help / House', letterCategory: 'consonant' },
    { letter: 'I', letterName: 'ie', phoneticName: 'EE', ipa: '/ɪ/ ~ /i/', pronunciationRule: 'Short /ɪ/ (ik) or long /i/ written "ie" (fiets).', exampleWordNative: 'Ik', exampleWordPhonetic: 'IK', exampleWordEn: 'I (pronoun)', letterCategory: 'vowel' },
    { letter: 'J', letterName: 'jee', phoneticName: 'YAY', ipa: '/j/', pronunciationRule: 'Always pronounced like English "y" (/j/) in "yes".', exampleWordNative: 'Ja / Jij', exampleWordPhonetic: 'YAH / YEY', exampleWordEn: 'Yes / You', letterCategory: 'consonant' },
    { letter: 'K', letterName: 'kaa', phoneticName: 'KAH', ipa: '/k/', pronunciationRule: 'Unaspirated voiceless velar stop /k/.', exampleWordNative: 'Koffie', exampleWordPhonetic: 'KOF-fee', exampleWordEn: 'Coffee', letterCategory: 'consonant' },
    { letter: 'L', letterName: 'el', phoneticName: 'EL', ipa: '/l/', pronunciationRule: 'Clear lateral before vowels; darker velarized /ɫ/ after vowels.', exampleWordNative: 'Langzaam', exampleWordPhonetic: 'LAHNG-zahm', exampleWordEn: 'Slowly', letterCategory: 'consonant' },
    { letter: 'M', letterName: 'em', phoneticName: 'EM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'Moedig', exampleWordPhonetic: 'MOO-dikh', exampleWordEn: 'Brave / Courageous', letterCategory: 'consonant' },
    { letter: 'N', letterName: 'en', phoneticName: 'EN', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/; final "-en" in verbs/plurals often softens to schwa /-ə/.', exampleWordNative: 'Nederland', exampleWordPhonetic: 'NAY-der-lahnt', exampleWordEn: 'Netherlands', letterCategory: 'consonant' },
    { letter: 'O', letterName: 'oo', phoneticName: 'OH', ipa: '/oː/ ~ /ɔ/', pronunciationRule: 'Long /oː/ (oo) or short /ɔ/ (op).', exampleWordNative: 'station / Omdat', exampleWordPhonetic: 'ohm-DAHT', exampleWordEn: 'Because', letterCategory: 'vowel' },
    { letter: 'P', letterName: 'pee', phoneticName: 'PAY', ipa: '/p/', pronunciationRule: 'Unaspirated bilabial stop /p/.', exampleWordNative: 'Polder', exampleWordPhonetic: 'POL-der', exampleWordEn: 'Reclaimed land / Polder', letterCategory: 'consonant' },
    { letter: 'Q', letterName: 'kuu', phoneticName: 'KYU', ipa: '/kv/', pronunciationRule: 'Rare; used in loanwords.', exampleWordNative: 'Quiz', exampleWordPhonetic: 'KWIS', exampleWordEn: 'Quiz', letterCategory: 'consonant' },
    { letter: 'R', letterName: 'er', phoneticName: 'ER', ipa: '/r/ ~ /ʀ/', pronunciationRule: 'Alveolar tap/trill or uvular trill depending on region.', exampleWordNative: 'Trein / Rust', exampleWordPhonetic: 'TREYN / RUST', exampleWordEn: 'Train / Rest', letterCategory: 'consonant' },
    { letter: 'S', letterName: 'es', phoneticName: 'ES', ipa: '/s/', pronunciationRule: 'Voiceless alveolar sibilant /s/.', exampleWordNative: 'Stroopwafel / Samen', exampleWordPhonetic: 'STROHP-vah-fel', exampleWordEn: 'Syrup waffle / Together', letterCategory: 'consonant' },
    { letter: 'T', letterName: 'tee', phoneticName: 'TAY', ipa: '/t/', pronunciationRule: 'Unaspirated alveolar stop /t/.', exampleWordNative: 'Treinstation', exampleWordPhonetic: 'TREYN-stah-shon', exampleWordEn: 'Train station', letterCategory: 'consonant' },
    { letter: 'U', letterName: 'uu', phoneticName: 'YU', ipa: '/yː/ ~ /ʏ/', pronunciationRule: 'Front rounded vowel /yː/ (uu) or short central rounded /ʏ/ (rust).', exampleWordNative: 'U / Uur', exampleWordPhonetic: 'OO / OOR', exampleWordEn: 'You (formal) / Hour', letterCategory: 'vowel' },
    { letter: 'V', letterName: 'vee', phoneticName: 'VAY', ipa: '/v/ ~ /f/', pronunciationRule: 'Soft voiced /v/ (often slightly devoiced initially in Randstad Dutch).', exampleWordNative: 'Vrijheid / Vriendelijk', exampleWordPhonetic: 'VREY-heyt', exampleWordEn: 'Freedom / Friendly', letterCategory: 'consonant' },
    { letter: 'W', letterName: 'wee', phoneticName: 'VAY', ipa: '/ʋ/', pronunciationRule: 'Labiodental approximant /ʋ/ (upper teeth lightly touch lower lip, between v and w).', exampleWordNative: 'Water / Welkom', exampleWordPhonetic: 'VAH-ter / VEL-kohm', exampleWordEn: 'Water / Welcome', letterCategory: 'consonant' },
    { letter: 'X', letterName: 'iks', phoneticName: 'IKS', ipa: '/ks/', pronunciationRule: 'Pronounced /ks/.', exampleWordNative: 'Excuus', exampleWordPhonetic: 'eks-KOOS', exampleWordEn: 'Excuse / Apology', letterCategory: 'consonant' },
    { letter: 'Y', letterName: 'griekse ij', phoneticName: 'EY', ipa: '/i/', pronunciationRule: 'Used in loanwords; native Dutch uses the digraph IJ.', exampleWordNative: 'Yoghurt', exampleWordPhonetic: 'YOH-khurt', exampleWordEn: 'Yogurt', letterCategory: 'vowel' },
    { letter: 'Z', letterName: 'zet', phoneticName: 'ZET', ipa: '/z/', pronunciationRule: 'Voiced alveolar sibilant /z/.', exampleWordNative: 'Ziekenhuis', exampleWordPhonetic: 'ZEE-ken-hoys', exampleWordEn: 'Hospital', letterCategory: 'consonant' }
  ],
  IT: [
    { letter: 'A', letterName: 'a', phoneticName: 'AH', ipa: '/a/', pronunciationRule: 'Pure open vowel /a/.', exampleWordNative: 'Amore / Acqua', exampleWordPhonetic: 'ah-MOH-reh / AHK-wah', exampleWordEn: 'Love / Water', letterCategory: 'vowel' },
    { letter: 'B', letterName: 'bi', phoneticName: 'BEE', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop /b/.', exampleWordNative: 'Buongiorno', exampleWordPhonetic: 'bwohn-JOHR-noh', exampleWordEn: 'Good morning / Good day', letterCategory: 'consonant' },
    { letter: 'C', letterName: 'ci', phoneticName: 'CHEE', ipa: '/k/ ~ /tʃ/', pronunciationRule: 'Hard /k/ before a, o, u, he, hi; soft "ch" (/tʃ/) before e, i (ciao, caffè).', exampleWordNative: 'Ciao / Coraggioso', exampleWordPhonetic: 'CHOW / koh-rahd-JOH-zoh', exampleWordEn: 'Hello / Brave', letterCategory: 'consonant' },
    { letter: 'D', letterName: 'di', phoneticName: 'DEE', ipa: '/d/', pronunciationRule: 'Dental stop /d/.', exampleWordNative: 'Domani', exampleWordPhonetic: 'doh-MAH-nee', exampleWordEn: 'Tomorrow', letterCategory: 'consonant' },
    { letter: 'E', letterName: 'e', phoneticName: 'EH', ipa: '/e/ ~ /ɛ/', pronunciationRule: 'Closed /e/ or open /ɛ/.', exampleWordNative: 'Espresso', exampleWordPhonetic: 'ehs-PREHS-soh', exampleWordEn: 'Espresso coffee', letterCategory: 'vowel' },
    { letter: 'F', letterName: 'effe', phoneticName: 'EHF-feh', ipa: '/f/', pronunciationRule: 'Voiceless labiodental /f/.', exampleWordNative: 'Famiglia', exampleWordPhonetic: 'fah-MEE-lyah', exampleWordEn: 'Family', letterCategory: 'consonant' },
    { letter: 'G', letterName: 'gi', phoneticName: 'JEE', ipa: '/ɡ/ ~ /dʒ/', pronunciationRule: 'Hard /ɡ/ before a, o, u, he, hi; soft "j" (/dʒ/) before e, i (gentile).', exampleWordNative: 'Grazie / Gentile', exampleWordPhonetic: 'GRAH-tsyeh / jehn-TEE-leh', exampleWordEn: 'Thank you / Kind', letterCategory: 'consonant' },
    { letter: 'H', letterName: 'acca', phoneticName: 'AHK-kah', ipa: '/∅/', pronunciationRule: 'Silent; keeps c and g hard before e and i (che = /ke/, chi = /ki/).', exampleWordNative: 'Hotel', exampleWordPhonetic: 'oh-TEHL', exampleWordEn: 'Hotel', letterCategory: 'consonant' },
    { letter: 'I', letterName: 'i', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'Pure high front vowel /i/.', exampleWordNative: 'Insieme', exampleWordPhonetic: 'een-SYEH-meh', exampleWordEn: 'Together', letterCategory: 'vowel' },
    { letter: 'L', letterName: 'elle', phoneticName: 'EHL-leh', ipa: '/l/', pronunciationRule: 'Clear dental/alveolar lateral /l/.', exampleWordNative: 'Libertà', exampleWordPhonetic: 'lee-behr-TAH', exampleWordEn: 'Freedom', letterCategory: 'consonant' },
    { letter: 'M', letterName: 'emme', phoneticName: 'EHM-meh', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'Medico', exampleWordPhonetic: 'MEH-dee-koh', exampleWordEn: 'Doctor', letterCategory: 'consonant' },
    { letter: 'N', letterName: 'enne', phoneticName: 'EHN-neh', ipa: '/n/', pronunciationRule: 'Dental nasal /n/.', exampleWordNative: 'Noi', exampleWordPhonetic: 'NOY', exampleWordEn: 'We / Us', letterCategory: 'consonant' },
    { letter: 'O', letterName: 'o', phoneticName: 'OH', ipa: '/o/ ~ /ɔ/', pronunciationRule: 'Pure rounded vowel /o/.', exampleWordNative: 'Ospedale', exampleWordPhonetic: 'ohs-peh-DAH-leh', exampleWordEn: 'Hospital', letterCategory: 'vowel' },
    { letter: 'P', letterName: 'pi', phoneticName: 'PEE', ipa: '/p/', pronunciationRule: 'Unaspirated bilabial /p/.', exampleWordNative: 'Piazza / Per favore', exampleWordPhonetic: 'PYAHT-sah', exampleWordEn: 'Town square / Please', letterCategory: 'consonant' },
    { letter: 'Q', letterName: 'cu', phoneticName: 'KOO', ipa: '/kw/', pronunciationRule: 'Followed by u + vowel (/kw/ as in questo, quartiere).', exampleWordNative: 'Quartiere', exampleWordPhonetic: 'kwahr-TYEH-reh', exampleWordEn: 'Neighborhood', letterCategory: 'consonant' },
    { letter: 'R', letterName: 'erre', phoneticName: 'EHR-reh', ipa: '/r/', pronunciationRule: 'Alveolar tap or rolled trill /r/.', exampleWordNative: 'Ristorante', exampleWordPhonetic: 'rees-toh-RAHN-teh', exampleWordEn: 'Restaurant', letterCategory: 'consonant' },
    { letter: 'S', letterName: 'esse', phoneticName: 'EHS-seh', ipa: '/s/ ~ /z/', pronunciationRule: 'Voiceless /s/ or intervocalic voiced /z/.', exampleWordNative: 'Stazione', exampleWordPhonetic: 'stah-TSYOH-neh', exampleWordEn: 'Station', letterCategory: 'consonant' },
    { letter: 'T', letterName: 'ti', phoneticName: 'TEE', ipa: '/t/', pronunciationRule: 'Unaspirated dental /t/.', exampleWordNative: 'Treno', exampleWordPhonetic: 'TREH-noh', exampleWordEn: 'Train', letterCategory: 'consonant' },
    { letter: 'U', letterName: 'u', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Pure high back rounded /u/.', exampleWordNative: 'Uscita', exampleWordPhonetic: 'oo-SHEE-tah', exampleWordEn: 'Exit', letterCategory: 'vowel' },
    { letter: 'V', letterName: 'vu', phoneticName: 'VOO', ipa: '/v/', pronunciationRule: 'Voiced labiodental /v/.', exampleWordNative: 'Verità', exampleWordPhonetic: 'veh-ree-TAH', exampleWordEn: 'Truth', letterCategory: 'consonant' },
    { letter: 'Z', letterName: 'zeta', phoneticName: 'DZEH-tah', ipa: '/ts/ ~ /dz/', pronunciationRule: 'Alveolar affricate /ts/ (grazie) or /dz/ (zero).', exampleWordNative: 'Zaino', exampleWordPhonetic: 'DZAHY-noh', exampleWordEn: 'Backpack', letterCategory: 'consonant' }
  ],
  PT: [
    { letter: 'A', letterName: 'á', phoneticName: 'AH', ipa: '/a/ ~ /ɐ/', pronunciationRule: 'Open /a/ when stressed; central /ɐ/ when unstressed.', exampleWordNative: 'Água / Amigável', exampleWordPhonetic: 'AH-gwah', exampleWordEn: 'Water / Friendly', letterCategory: 'vowel' },
    { letter: 'B', letterName: 'bê', phoneticName: 'BEH', ipa: '/b/', pronunciationRule: 'Voiced bilabial /b/.', exampleWordNative: 'Bom dia', exampleWordPhonetic: 'bohng JEE-ah', exampleWordEn: 'Good morning', letterCategory: 'consonant' },
    { letter: 'C', letterName: 'cê', phoneticName: 'SEH', ipa: '/k/ ~ /s/', pronunciationRule: 'Hard /k/ before a, o, u; soft /s/ before e, i.', exampleWordNative: 'Corajoso / Casa', exampleWordPhonetic: 'koh-rah-ZHOH-zoo', exampleWordEn: 'Brave / House', letterCategory: 'consonant' },
    { letter: 'D', letterName: 'dê', phoneticName: 'DEH', ipa: '/d/ ~ /dʒ/', pronunciationRule: 'Palatalizes to "dj" (/dʒ/) before i or unstressed final e in Brazilian Portuguese.', exampleWordNative: 'Devagar', exampleWordPhonetic: 'deh-vah-GAHR', exampleWordEn: 'Slowly', letterCategory: 'consonant' },
    { letter: 'E', letterName: 'é / ê', phoneticName: 'EH', ipa: '/ɛ/ ~ /e/ ~ /i/', pronunciationRule: 'Open /ɛ/, closed /e/, or final unstressed /i/.', exampleWordNative: 'Esperança', exampleWordPhonetic: 'ehsh-peh-RAHN-sah', exampleWordEn: 'Hope', letterCategory: 'vowel' },
    { letter: 'F', letterName: 'efe', phoneticName: 'EH-fee', ipa: '/f/', pronunciationRule: 'Voiceless labiodental /f/.', exampleWordNative: 'Família / Forte', exampleWordPhonetic: 'fah-MEE-lyah', exampleWordEn: 'Family / Strong', letterCategory: 'consonant' },
    { letter: 'G', letterName: 'gê', phoneticName: 'ZHEH', ipa: '/ɡ/ ~ /ʒ/', pronunciationRule: 'Hard /ɡ/ before a, o, u; soft /ʒ/ before e, i (gente).', exampleWordNative: 'Gente', exampleWordPhonetic: 'ZHEHN-chee', exampleWordEn: 'People / Folks', letterCategory: 'consonant' },
    { letter: 'H', letterName: 'agá', phoneticName: 'ah-GAH', ipa: '/∅/', pronunciationRule: 'Silent initially; forms palatal digraphs nh (/ɲ/) and lh (/ʎ/).', exampleWordNative: 'Hospital / Hoje', exampleWordPhonetic: 'ohsh-pee-TAHW / OH-zhee', exampleWordEn: 'Hospital / Today', letterCategory: 'consonant' },
    { letter: 'I', letterName: 'i', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'High front vowel /i/.', exampleWordNative: 'Irmão', exampleWordPhonetic: 'eer-MOWNG', exampleWordEn: 'Brother', letterCategory: 'vowel' },
    { letter: 'J', letterName: 'jota', phoneticName: 'ZHOH-tah', ipa: '/ʒ/', pronunciationRule: 'Always pronounced as voiced /ʒ/ (like "s" in "measure").', exampleWordNative: 'Juntos', exampleWordPhonetic: 'ZHOON-toosh', exampleWordEn: 'Together', letterCategory: 'consonant' },
    { letter: 'L', letterName: 'ele', phoneticName: 'EH-lee', ipa: '/l/ ~ /w/', pronunciationRule: 'Clear /l/ before vowels; vocalizes to /w/ at syllable end in Brazil (Brasil = bra-ZEEW).', exampleWordNative: 'Liberdade', exampleWordPhonetic: 'lee-behr-DAH-jee', exampleWordEn: 'Freedom', letterCategory: 'consonant' },
    { letter: 'M', letterName: 'eme', phoneticName: 'EH-mee', ipa: '/m/', pronunciationRule: 'Bilabial /m/ initially; nasalizes preceding vowel at word end (bom, tudo bem).', exampleWordNative: 'Médico', exampleWordPhonetic: 'MEH-jee-koo', exampleWordEn: 'Doctor', letterCategory: 'consonant' },
    { letter: 'N', letterName: 'ene', phoneticName: 'EH-nee', ipa: '/n/', pronunciationRule: 'Dental nasal /n/.', exampleWordNative: 'Nós', exampleWordPhonetic: 'NOHSH', exampleWordEn: 'We / Us', letterCategory: 'consonant' },
    { letter: 'O', letterName: 'ó / ô', phoneticName: 'OH', ipa: '/ɔ/ ~ /o/ ~ /u/', pronunciationRule: 'Open /ɔ/, closed /o/, or unstressed final /u/ (obrigado).', exampleWordNative: 'Obrigado / Obrigada', exampleWordPhonetic: 'oh-bree-GAH-doo', exampleWordEn: 'Thank you', letterCategory: 'vowel' },
    { letter: 'P', letterName: 'pê', phoneticName: 'PEH', ipa: '/p/', pronunciationRule: 'Unaspirated bilabial /p/.', exampleWordNative: 'Por favor / Paz', exampleWordPhonetic: 'pohr fah-VOHR', exampleWordEn: 'Please / Peace', letterCategory: 'consonant' },
    { letter: 'Q', letterName: 'quê', phoneticName: 'KEH', ipa: '/k/', pronunciationRule: 'Followed by u before e, i (quente = /ˈkẽ.tʃi/).', exampleWordNative: 'Quente', exampleWordPhonetic: 'KEHN-chee', exampleWordEn: 'Warm / Hot', letterCategory: 'consonant' },
    { letter: 'R', letterName: 'erre', phoneticName: 'EH-rree', ipa: '/ʁ/ ~ /ɾ/', pronunciationRule: 'Breathy /h/ ~ /ʁ/ at word start and in "rr"; single tap /ɾ/ between vowels.', exampleWordNative: 'Rápido', exampleWordPhonetic: 'HAH-pee-doo', exampleWordEn: 'Fast / Quickly', letterCategory: 'consonant' },
    { letter: 'S', letterName: 'esse', phoneticName: 'EH-see', ipa: '/s/ ~ /z/ ~ /ʃ/', pronunciationRule: 'Voiceless /s/ initially; voiced /z/ between vowels (casa).', exampleWordNative: 'Saudade', exampleWordPhonetic: 'sow-DAH-jee', exampleWordEn: 'Deep longing / Nostalgia', letterCategory: 'consonant' },
    { letter: 'T', letterName: 'tê', phoneticName: 'TEH', ipa: '/t/ ~ /tʃ/', pronunciationRule: 'Palatalizes to "ch" (/tʃ/) before i or final unstressed e in Brazil (noite = NOY-chee).', exampleWordNative: 'Tudo bem', exampleWordPhonetic: 'TOO-doo bayng', exampleWordEn: 'All good / How are you', letterCategory: 'consonant' },
    { letter: 'U', letterName: 'u', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Pure rounded /u/.', exampleWordNative: 'Urgência', exampleWordPhonetic: 'oor-ZHEHN-syah', exampleWordEn: 'Emergency', letterCategory: 'vowel' },
    { letter: 'V', letterName: 'vê', phoneticName: 'VEH', ipa: '/v/', pronunciationRule: 'Voiced labiodental /v/.', exampleWordNative: 'Você', exampleWordPhonetic: 'voh-SEH', exampleWordEn: 'You', letterCategory: 'consonant' },
    { letter: 'X', letterName: 'xis', phoneticName: 'SHEESH', ipa: '/ʃ/ ~ /ks/ ~ /z/', pronunciationRule: 'Frequently pronounced "sh" (/ʃ/) as in xícara.', exampleWordNative: 'Xícara', exampleWordPhonetic: 'SHEE-kah-rah', exampleWordEn: 'Cup / Teacup', letterCategory: 'consonant' },
    { letter: 'Z', letterName: 'zê', phoneticName: 'ZEH', ipa: '/z/ ~ /ʃ/', pronunciationRule: 'Voiced /z/ initially; softens to /s/ or /ʃ/ at word end (paz).', exampleWordNative: 'Zero', exampleWordPhonetic: 'ZEH-roo', exampleWordEn: 'Zero', letterCategory: 'consonant' }
  ]
};

/**
 * Language & Culture-Aware Phonological and Orthographic Profiles
 * Powers the Cultural & Linguistic Intelligence Panel in the Alphabet & Pronunciation Subview.
 */
export const LANGUAGE_ALPHABET_CULTURAL_PROFILES: Record<string, LanguageAlphabetCulturalProfile> = {
  UK: {
    langCode: 'UK',
    scriptHeritageTitle: 'Українська Абетка (Ukrainian Cyrillic Alphabet · 33 Letters + ДЖ, ДЗ)',
    scriptCulturalStory:
      'Ukrainian Cyrillic (Абетка) is famed among Slavic languages for its melodic euphony (милозвучність). Its four signature letters—Ґ (restored in 1990 after Soviet-era suppression), Є, І, and Ї—alongside the warm pharyngeal Г (/ɦ/) and affricate digraphs ДЖ and ДЗ embody centuries of Ukrainian literary heritage from Taras Shevchenko to modern Kyiv and Lviv.',
    vocalPostureAndProsody:
      'Open, resonant vowels without unstressed vowel reduction: unlike Russian, Ukrainian "О" is always pronounced clearly as /ɔ/ even in unstressed syllables (молоко = /mɔ.lɔ.ˈkɔ/), and voiced consonants never devoice at the end of words.',
    culturalSpellingAndCourtesyTip:
      'When spelling names at a Ukrainian train station (Укрзалізниця), clinic, or civic center, speakers use respectful plural "Ви" (Vy) with strangers and alternate prepositions (у/в, і/й/та) to preserve smooth vowel-consonant harmony.',
    signatureSoundContrasts: [
      {
        id: 'uk-h-vs-g',
        label: 'Ukrainian Melodic Г (/ɦ/) vs. Plosive Ґ (/ɡ/)',
        category: 'Cultural Identity Consonants',
        leftGlyph: 'Г г',
        leftWord: 'Готель / Громада',
        leftPhonetic: 'ho-TEL / hro-MA-da',
        leftMeaning: 'Hotel / Community (breathy pharyngeal /ɦ/)',
        rightGlyph: 'Ґ ґ',
        rightWord: 'Ґудзик / Ґанок',
        rightPhonetic: 'GUD-zyk / GA-nok',
        rightMeaning: 'Button / Porch (crisp hard velar /ɡ/)',
        articulationSecret: 'Г is a warm, voiced breath from the throat (/ɦ/), whereas Ґ (with the upturned hook) is a crisp hard /ɡ/ as in English "go".'
      },
      {
        id: 'uk-y-i-yi',
        label: 'The Three Front Vowels: И (/ɪ/) vs. І (/i/) vs. Ї (/ji/)',
        category: 'Signature Ukrainian Vowels',
        leftGlyph: 'И и · І і',
        leftWord: 'Мир vs. Істина',
        leftPhonetic: 'MYR (/mɪr/) · IS-ty-na (/i/)',
        leftMeaning: 'Peace (/ɪ/) vs. Truth (/i/)',
        rightGlyph: 'Ї ї',
        rightWord: 'Україна / Київ / Їжа',
        rightPhonetic: 'u-kra-YI-na / KY-yiv / YI-zha',
        rightMeaning: 'Ukraine / Kyiv / Food (always /ji/)',
        articulationSecret: 'И sounds like "i" in English "bit" (/ɪ/), І is a pure high "ee" (/i/) that softens preceding consonants, and two-dotted Ї is always a full syllable "yee" (/ji/).'
      },
      {
        id: 'uk-shch-dzh',
        label: 'Compound Clusters: Щ (/ʃt͡ʃ/) & Affricate Digraphs ДЖ / ДЗ',
        category: 'Double Consonants & Digraphs',
        leftGlyph: 'Щ щ',
        leftWord: 'Щастя / Борщ',
        leftPhonetic: 'SHCHAS-tya / BORSHCH',
        leftMeaning: 'Happiness / Borscht (pronounced ш+ч /ʃt͡ʃ/)',
        rightGlyph: 'ДЖ · ДЗ',
        rightWord: 'Джерело / Дзвінок',
        rightPhonetic: 'dzhe-re-LO / dzvi-NOK',
        rightMeaning: 'Water spring (/d͡ʒ/) / Bell (/d͡z/)',
        articulationSecret: 'Ukrainian Щ is always two distinct sounds merged ("sh-ch" as in "fresh cheese"), while ДЖ and ДЗ fuse into single voiced affricates.'
      }
    ]
  },
  KO: {
    langCode: 'KO',
    scriptHeritageTitle: '한글 (Hangul Featural Alphabet · 14 Consonants, 5 Tense Doubles, 21 Vowels)',
    scriptCulturalStory:
      'Commissioned by King Sejong the Great in 1443 (Hunminjeongeum, "The Proper Sounds for the Instruction of the People"), Hangul is the world’s premier featural alphabet: consonant shapes visually diagram the tongue, lips, teeth, and throat during speech, while vowels combine three philosophical strokes—Heaven (ㆍ), Earth (ㅡ), and Human (ㅣ).',
    vocalPostureAndProsody:
      'Syllable-timed rhythm with level intonation across words until the polite sentence ending (-요 / -습니다). Korean distinguishes a three-way consonant contrast—Plain (lax), Double/Tense (쌍자음 glottalized), and Aspirated (strong burst of air).',
    culturalSpellingAndCourtesyTip:
      'In Korean culture (Cheong & Nunchi), social harmony and age/status awareness govern speech level. Always attach polite "-요" (-yo) or formal "-습니다" (-seumnida) when practicing example phrases with elders, staff, or clinicians.',
    signatureSoundContrasts: [
      {
        id: 'ko-tense-triad',
        label: 'Three-Way Consonant Triad: Plain ㄱ vs. Tense Double ㄲ vs. Aspirated ㅋ',
        category: 'Hangul Vocal-Tract Geometry',
        leftGlyph: 'ㄱ vs. ㄲ',
        leftWord: '가다 (gada) vs. 깨끗하다 (kkaekkeuthada)',
        leftPhonetic: 'ga-da (lax) · KKAE-kkeut-ha-da (tense)',
        leftMeaning: 'To go vs. Clean / Spotless',
        rightGlyph: 'ㅋ (Aspirated)',
        rightWord: '커피 (keopi)',
        rightPhonetic: 'KEO-pi (/kʰ/)',
        rightMeaning: 'Coffee (strong puff of air)',
        articulationSecret: 'Hold a tissue in front of your mouth: ㄲ (쌍기역) must not move the tissue at all (stiff vocal cords, zero air burst), while ㅋ blows the tissue strongly.'
      },
      {
        id: 'ko-double-t-s',
        label: 'Tense Double Consonants: ㄸ (Ssang-digeut) & ㅆ (Ssang-siot)',
        category: 'Double Consonants (쌍자음)',
        leftGlyph: 'ㄷ vs. ㄸ',
        leftWord: '도와주세요 vs. 따뜻하다',
        leftPhonetic: 'do-wa-ju-se-yo · TTA-tteut-ha-da',
        leftMeaning: 'Please help vs. Warm / Cozy',
        rightGlyph: 'ㅅ vs. ㅆ',
        rightWord: '사랑 (sarang) vs. 비싸다 (bissada)',
        rightPhonetic: 'sa-rang (gentle s) · bi-SSA-da (tense ss)',
        rightMeaning: 'Love vs. Expensive',
        articulationSecret: 'Tense ㄸ and ㅆ raise the pitch of the following vowel slightly and release with crisp muscular tension.'
      },
      {
        id: 'ko-compound-vowels',
        label: 'Compound Diphthongs (복모음): ㅘ (wa), ㅙ (wae), ㅝ (wo), ㅢ (ui)',
        category: 'Heaven · Earth · Human Vowels',
        leftGlyph: 'ㅘ · ㅙ',
        leftWord: '화장실 · 괜찮아요',
        leftPhonetic: 'hwa-jang-sil · gwaen-cha-na-yo',
        leftMeaning: 'Restroom · It is okay / No problem',
        rightGlyph: 'ㅝ · ㅢ',
        rightWord: '병원 (byeong-won) · 의사 (ui-sa)',
        rightPhonetic: 'byeong-WON · UI-sa',
        rightMeaning: 'Hospital · Doctor / Physician',
        articulationSecret: 'Glide smoothly from the first vowel posture into the second within a single syllable block.'
      }
    ]
  },
  JA: {
    langCode: 'JA',
    scriptHeritageTitle: '仮名・五十音 (Gojūon Hiragana & Katakana Mora Grid + Dakuon & Sokuon)',
    scriptCulturalStory:
      'Japanese integrates three scripts in daily life: curved Hiragana (ひらがな) for native grammar and warm expressions, angular Katakana (カタカナ) for international terms and emphasis, and Kanji (漢字) for semantic roots. Every character represents an equal rhythmic beat called a mora (拍, haku).',
    vocalPostureAndProsody:
      'Strict mora-timed cadence with pitch-accent (高低アクセント) rather than heavy volume stress. Five pure vowels (あ い う え お) remain identical in quality across every syllable row.',
    culturalSpellingAndCourtesyTip:
      'Japanese communication prizes Wa (和, harmony) and Omotenashi (おもてなし, anticipatory hospitality). Prefixing nouns with polite お- (o-mizu, o-cha) and ending requests with お願いします (onegaishimasu) signals cultural respect.',
    signatureSoundContrasts: [
      {
        id: 'ja-sokuon-mora',
        label: 'Small っ (Sokuon Double Consonant) vs. Single Mora Beat',
        category: 'Mora Rhythm & Gemination',
        leftGlyph: 'きっぷ (っ)',
        leftWord: '切符 (きっぷ · Kippu)',
        leftPhonetic: 'kip-pu (3 moras: ki · [hold] · pu)',
        leftMeaning: 'Train ticket (held double-p pause)',
        rightGlyph: 'ゆっくり (っ)',
        rightWord: 'ゆっくり (Yukkuri)',
        rightPhonetic: 'yuk-ku-ri (4 moras)',
        rightMeaning: 'Slowly / At ease',
        articulationSecret: 'Small っ is a silent one-beat rhythmic hold before releasing the next consonant—essential for distinguishing words in Japanese.'
      },
      {
        id: 'ja-dakuon-yoon',
        label: 'Voiced Dakuon (゛) & Contracted Yōon Glides (きゃ・しゃ・ちゃ)',
        category: 'Kana Modifications',
        leftGlyph: 'か → が',
        leftWord: 'ごちそうさま (Gochisōsama)',
        leftPhonetic: 'go-chi-sō-sa-ma',
        leftMeaning: 'Thank you for the meal (voiced g & z)',
        rightGlyph: 'ちゃ · びょう',
        rightWord: 'お茶 (Ocha) · 病院 (Byōin)',
        rightPhonetic: 'o-cha · byō-in',
        rightMeaning: 'Green tea · Hospital',
        articulationSecret: 'Small ゃ/ゅ/ょ blends with the preceding i-row kana into a single mora beat rather than two separate syllables.'
      }
    ]
  },
  ZH: {
    langCode: 'ZH',
    scriptHeritageTitle: '汉语拼音与四声 (Mandarin Pinyin Initials, Compound Finals & 4 Tones)',
    scriptCulturalStory:
      'Adopted in 1958, Hanyu Pinyin bridges romanized phonetics with millennia-old Hanzi (汉字) logographs. In Mandarin, pitch contour (Tone 1–4 + neutral tone) is lexical: changing the tone of a syllable completely changes the character and meaning.',
    vocalPostureAndProsody:
      'Each syllable consists of an Initial (声母), a simple or compound Final (韵母), and a Tone contour (声调). Retroflex initials (zh, ch, sh, r) curl the tongue tip toward the hard palate, contrasting with flat palatal initials (j, q, x).',
    culturalSpellingAndCourtesyTip:
      'Use respectful 您 (nín) instead of 你 (nǐ) when addressing elders, doctors, or officials, and open inquiries with 请问 (qǐngwèn — "May I politely ask...").',
    signatureSoundContrasts: [
      {
        id: 'zh-four-tones',
        label: 'The Four Mandarin Tones: 1st High (ā) · 2nd Rising (á) · 3rd Dipping (ǎ) · 4th Falling (à)',
        category: 'Lexical Pitch Contours',
        leftGlyph: 'ā (1st) · á (2nd)',
        leftWord: '妈 (Mā) · 茶 (Chá)',
        leftPhonetic: 'mā (55 flat) · chá (35 rising)',
        leftMeaning: 'Mother · Tea',
        rightGlyph: 'ǎ (3rd) · à (4th)',
        rightWord: '你好 (Nǐ hǎo) · 谢谢 (Xièxie)',
        rightPhonetic: 'nǐ hǎo (214 dip) · xiè-xie (51 fall)',
        rightMeaning: 'Hello · Thank you',
        articulationSecret: 'When two 3rd-tone syllables meet (你好 nǐ + hǎo), the first automatically rises like a 2nd tone (ní hǎo) for natural flow.'
      },
      {
        id: 'zh-retroflex-palatal',
        label: 'Retroflex Digraphs (zh / ch / sh) vs. Palatal (j / q / x)',
        category: 'Tongue Posture Contrast',
        leftGlyph: 'zh · ch · sh',
        leftWord: '中国 (Zhōngguó) · 水 (Shuǐ)',
        leftPhonetic: 'zhōng-guó · shuǐ',
        leftMeaning: 'China · Water (curled tongue tip)',
        rightGlyph: 'j · q · x',
        rightWord: '今天 (Jīntiān) · 洗手间 (Xǐshǒujiān)',
        rightPhonetic: 'jīn-tiān · xǐ-shǒu-jiān',
        rightMeaning: 'Today · Restroom (tongue tip behind lower teeth)',
        articulationSecret: 'For j, q, x, anchor the tip of your tongue behind your lower front teeth and raise the flat blade of the tongue.'
      }
    ]
  },
  ES: {
    langCode: 'ES',
    scriptHeritageTitle: 'El Abecedario Español (27 Letters + Classical Digraphs Ch, Ll, Rr & Diphthongs)',
    scriptCulturalStory:
      'Spanish orthography is celebrated for its transparent phonetic consistency—nearly every word is pronounced exactly as written. The iconic letter Ñ (eñe), born from medieval scribes writing a small "n" (tilde) above double-nn, stands as a global emblem of Hispanic literary and cultural identity.',
    vocalPostureAndProsody:
      'Five crisp, invariable vowels (a, e, i, o, u) that never reduce to schwa. Word stress falls on the penultimate syllable when ending in a vowel, n, or s, and on the final syllable otherwise—unless marked by an acute accent (á, é, í, ó, ú).',
    culturalSpellingAndCourtesyTip:
      'Always greet people entering a shop, clinic, or elevator with "Buenos días" or "Buenas tardes" before asking a question, and use "Usted" to show warmth and respect to elders and professionals.',
    signatureSoundContrasts: [
      {
        id: 'es-r-vs-rr',
        label: 'Single Tap R (ere) vs. Multi-Tap Trill Rr (doble erre)',
        category: 'Alveolar Tap & Trill',
        leftGlyph: 'R r (/ɾ/)',
        leftWord: 'Pero / Caro',
        leftPhonetic: 'PEH-roh · KAH-roh',
        leftMeaning: 'But / Expensive (single tongue tap)',
        rightGlyph: 'Rr rr (/r/)',
        rightWord: 'Perro / Rápido',
        rightPhonetic: 'PEH-rroh · RRAH-pee-doh',
        rightMeaning: 'Dog / Fast (rolled multi-tap trill)',
        articulationSecret: 'Single intervocalic R is a quick flick against the alveolar ridge (like American English "tt" in "butter"), whereas Rr and word-initial R vibrate multiple times.'
      },
      {
        id: 'es-n-vs-nye',
        label: 'Alveolar N vs. Palatal Ñ (Eñe) & Double-L (Ll)',
        category: 'Signature Hispanic Consonants',
        leftGlyph: 'Ñ ñ (/ɲ/)',
        leftWord: 'Mañana / Niño',
        leftPhonetic: 'mah-NYAH-nah · NEE-nyoh',
        leftMeaning: 'Morning & Tomorrow / Child',
        rightGlyph: 'Ll ll · Ch ch',
        rightWord: 'Llamarse · Chocolate',
        rightPhonetic: 'yah-MAHR-seh · choh-koh-LAH-teh',
        rightMeaning: 'To be called / Chocolate',
        articulationSecret: 'Press the middle blade of the tongue flat against the hard palate for Ñ (/ɲ/), producing a unified "ny" sound.'
      }
    ]
  },
  FR: {
    langCode: 'FR',
    scriptHeritageTitle: 'L’Alphabet Français (26 Letters + Accents É, È, Ê, Ç, Ligature Œ & Nasal Vowels)',
    scriptCulturalStory:
      'Stewarded since 1635 by the Académie Française, French orthography weaves historical etymology with fluid spoken melody. Spoken French links words together into seamless rhythmic groups through Liaison (sounding a normally silent final consonant before a vowel) and Élision (l’eau, j’habite).',
    vocalPostureAndProsody:
      'Forward lip rounding (especially in U /y/, EU /ø/, and OU /u/), gentle uvular R (/ʁ/) at the back of the palate, and phrase-final lengthening rather than heavy word-initial stress.',
    culturalSpellingAndCourtesyTip:
      'In French cultural etiquette, every interaction MUST begin with "Bonjour" (or "Bonsoir")—skipping it is considered brusque. Pair requests with "s’il vous plaît" and use "Vous" in public and professional settings.',
    signatureSoundContrasts: [
      {
        id: 'fr-u-vs-ou',
        label: 'Front Rounded U (/y/) vs. Back Rounded Digraph OU (/u/)',
        category: 'French Lip-Rounding Contrast',
        leftGlyph: 'U u (/y/)',
        leftWord: 'Tu / Urgence / Rue',
        leftPhonetic: 'TYU · oor-ZHAHNS · RYU',
        leftMeaning: 'You / Emergency / Street (front tongue + rounded lips)',
        rightGlyph: 'Ou ou (/u/)',
        rightWord: 'Vous / Bonjour / Où',
        rightPhonetic: 'VOO · bohn-ZHOOR · OO',
        rightMeaning: 'You (formal) / Hello / Where (back vowel)',
        articulationSecret: 'To pronounce French U (/y/), hold your tongue high in front as if saying "ee", then round your lips tightly without moving your tongue back.'
      },
      {
        id: 'fr-accents-cedille',
        label: 'Accents É (/e/) vs. È (/ɛ/) & C Cédille (Ç /s/)',
        category: 'Diacritics & Liaison',
        leftGlyph: 'É é vs. È è',
        leftWord: 'Café / Liberté vs. Très',
        leftPhonetic: 'ka-FEH (/e/) vs. TREH (/ɛ/)',
        leftMeaning: 'Coffee / Liberty vs. Very',
        rightGlyph: 'Ç ç · Œ œ',
        rightWord: 'Français · Cœur',
        rightPhonetic: 'frahn-SEH · KUR',
        rightMeaning: 'French · Heart',
        articulationSecret: 'Accent aigu (é) creates a bright closed /e/, accent grave (è) opens the jaw to /ɛ/, and the cedilla hook under Ç guarantees a soft /s/ sound.'
      }
    ]
  },
  DE: {
    langCode: 'DE',
    scriptHeritageTitle: 'Das Deutsche Alphabet (26 Letters + 3 Umlaute Ä, Ö, Ü + Eszett ß & Sch/Ch)',
    scriptCulturalStory:
      'German orthography combines precision with expressive compound word-building (Zusammensetzung), allowing speakers to join concepts like Kranken + Haus (Krankenhaus, hospital) or Sehenswürdigkeit. Its three Umlaute (Ä, Ö, Ü) and the Eszett (ß) are foundational to grammar, plurals, and meaning.',
    vocalPostureAndProsody:
      'Crisp glottal onsets before vowel-initial words, clear distinction between long tense vowels and short lax vowels, and automatic final-obstruent devoicing (Auslautverhärtung: final b, d, g sound like p, t, k).',
    culturalSpellingAndCourtesyTip:
      'All German nouns are capitalized in writing. In spoken etiquette, address adults and professionals as "Sie" with their surname (Herr / Frau) until invited to use "Du".',
    signatureSoundContrasts: [
      {
        id: 'de-umlaute',
        label: 'Rounded Umlaute: Ö (/øː/) & Ü (/yː/) vs. Back Vowels O & U',
        category: 'Umlaut Fronting',
        leftGlyph: 'Ö ö · Ü ü',
        leftWord: 'Schön · Für / Ärztin',
        leftPhonetic: 'SHURN (/øː/) · FYOOR (/yː/)',
        leftMeaning: 'Beautiful · For / Doctor',
        rightGlyph: 'ß (Eszett)',
        rightWord: 'Straße / Groß',
        rightPhonetic: 'SHTRAH-suh · GROHS',
        rightMeaning: 'Street / Large (long vowel + voiceless /s/)',
        articulationSecret: 'Eszett (ß) tells you two things at once: pronounce a sharp voiceless /s/, and hold the preceding vowel long.'
      },
      {
        id: 'de-w-v-z',
        label: 'German Consonants: W (/v/) vs. V (/f/) & Sharp Z (/t͡s/)',
        category: 'Essential Consonant Shifts',
        leftGlyph: 'W (/v/) · V (/f/)',
        leftWord: 'Wasser vs. Verstehen',
        leftPhonetic: 'VAH-ser (/v/) · fehr-SHTEH-en (/f/)',
        leftMeaning: 'Water vs. To understand',
        rightGlyph: 'Z (/t͡s/) · Sch (/ʃ/)',
        rightWord: 'Zug / Zeit · Schule',
        rightPhonetic: 'TSOOK / TSAHYT · SHOO-luh',
        rightMeaning: 'Train / Time · School',
        articulationSecret: 'In German, W is always pronounced like English V, V in native words sounds like F, and Z is always a crisp "ts" (/t͡s/).'
      }
    ]
  },
  NL: {
    langCode: 'NL',
    scriptHeritageTitle: 'Het Nederlandse Alfabet (26 Letters + Digraph IJ, Diphthongs Ui/Oe/Eu & G/Sch)',
    scriptCulturalStory:
      'Dutch bridges Low Franconian heritage with a pragmatic, egalitarian civic culture. Its signature digraph IJ acts as a single letter (capitalized together in IJsland, IJsselmeer, and on Dutch maps), while rich diphthongs (ui, ij, ou) and the warm velar G (/ɣ/ ~ /x/) give Dutch its unmistakable coastal cadence.',
    vocalPostureAndProsody:
      'Contrast between short vowels in closed syllables (man, weg) and long vowels in open or doubled syllables (maan, week), paired with rich rounded diphthongs like "ui" (/œy/) in huis.',
    culturalSpellingAndCourtesyTip:
      'Dutch communication values directness tempered by warmth (gezelligheid). Use polite "u" and "alstublieft" in clinics, municipal desks (gemeente), and public transit.',
    signatureSoundContrasts: [
      {
        id: 'nl-ij-ui-oe',
        label: 'Signature Dutch Diphthongs: Lange IJ (/ɛi/), Ui (/œy/) & Oe (/u/)',
        category: 'Dutch Vowel Architecture',
        leftGlyph: 'IJ ij · Ui ui',
        leftWord: 'IJs / Vrijheid · Huis / Ziekenhuis',
        leftPhonetic: 'EYS · HOYS / ZEE-ken-hoys',
        leftMeaning: 'Ice & Freedom (/ɛi/) · House & Hospital (/œy/)',
        rightGlyph: 'Oe oe · Eu eu',
        rightWord: 'Moedig / Goed · Leuk',
        rightPhonetic: 'MOO-dikh (/u/) · LURK (/øː/)',
        rightMeaning: 'Brave / Good · Nice / Fun',
        articulationSecret: 'Notice how Dutch "oe" is always a pure "oo" (/u/) as in moedig (brave), while "ui" starts with a rounded open mouth and glides toward "ee".'
      },
      {
        id: 'nl-g-sch',
        label: 'The Dutch Throat G (/ɣ/) & Consonant Cluster Sch (/sx/)',
        category: 'Velar & Uvular Consonants',
        leftGlyph: 'G g · Ch ch',
        leftWord: 'Gezellig · Acht',
        leftPhonetic: 'khuh-ZEL-likh · AHKHT',
        leftMeaning: 'Cozy/convivial · Eight',
        rightGlyph: 'Sch sch (/sx/)',
        rightWord: 'Schoon · School',
        rightPhonetic: 'SKHOHN · SKHOHL',
        rightMeaning: 'Clean / Sanitary · School',
        articulationSecret: 'Dutch "sch-" combines a crisp /s/ immediately followed by the velar fricative /x/ (never "sh" as in German).'
      }
    ]
  },
  AR: {
    langCode: 'AR',
    scriptHeritageTitle: 'الأبجدية العربية (Arabic Abjad · 28 Letters + Shadda Gemination & Root Morphology)',
    scriptCulturalStory:
      'Written smoothly from right to left in cursive script, the Arabic Abjad connects letters in up to four contextual shapes (isolated, initial, medial, final). Nearly every Arabic word grows from a three-consonant semantic root (جذر, jadhr)—for example, س-ل-م (S-L-M) yields Salām (peace), Salāmah (safety), and Taslīm.',
    vocalPostureAndProsody:
      'Rich contrast between light front consonants (ت t, د d, س s, ك k) and deep emphatic/pharyngealized consonants (ط ṭ, ض ḍ, ص ṣ, ظ ẓ, ق q, ح ḥ, ع ‘ayn), plus Shadda (ّ) consonant doubling.',
    culturalSpellingAndCourtesyTip:
      'Hospitality (Karam) and warm greetings anchor Arabic culture. Opening with "As-salāmu ‘alaykum" or "Ahlan wa sahlan" and adding "Min faḍlak" (please) establishes immediate mutual respect.',
    signatureSoundContrasts: [
      {
        id: 'ar-light-vs-emphatic',
        label: 'Light Dental vs. Deep Emphatic Consonants: ت (Tā’) vs. ط (Ṭā’) & ك vs. ق',
        category: 'Pharyngealized Contrast',
        leftGlyph: 'ت (/t/) · ك (/k/)',
        leftWord: 'تذكرة (Tadhkarah) · كتاب',
        leftPhonetic: 'tadh-KA-rah',
        leftMeaning: 'Ticket (light front dental /t/)',
        rightGlyph: 'ط (/tˤ/) · ق (/q/)',
        rightWord: 'طبيب (Ṭabīb) · قوي (Qawī)',
        rightPhonetic: 'ta-BEEB · qa-WEE',
        rightMeaning: 'Doctor · Strong (deep uvular/emphatic)',
        articulationSecret: 'Emphatic letters lower the back of the tongue and deepen the surrounding vowel from front "æ" to a rich back "ah".'
      },
      {
        id: 'ar-pharyngeal-shadda',
        label: 'Pharyngeal Throat Letters ح (Ḥā’) & ع (‘Ayn) + Shadda (ّ)',
        category: 'Guttural & Geminate Mastery',
        leftGlyph: 'ح (/ħ/) · ع (/ʕ/)',
        leftWord: 'حضرتك · مساعدة',
        leftPhonetic: 'had-RA-tuk · mu-SAA-a-dah',
        leftMeaning: 'You (formal) · Help / Assistance',
        rightGlyph: 'شجاع ·ّ (Shadda)',
        rightWord: 'شجاع (Shujā‘) · تفضّل',
        rightPhonetic: 'shu-JAA · ta-FAD-dal',
        rightMeaning: 'Brave · Please go ahead (doubled d)',
        articulationSecret: 'Shadda (ّ) holds the consonant for two beats—dropping it can change a verb’s entire root form.'
      }
    ]
  },
  HE: {
    langCode: 'HE',
    scriptHeritageTitle: 'האלפבית העברי (Hebrew Alef-Bet · 22 Letters + 5 Sofit Finals & Begadkefat)',
    scriptCulturalStory:
      'Written from right to left, the Hebrew Alef-Bet experienced a historic revival in the late 19th and 20th centuries from a liturgical script into a vibrant modern spoken language. Five letters (כ מ נ פ צ) take special elongated final forms (ך ם ן ף ץ, Sofit) at the end of a word.',
    vocalPostureAndProsody:
      'Five crisp vowels (a, e, i, o, u), frequent word-final stress (Milra) in modern Hebrew, and the Begadkefat rule where ב, כ, פ alternate between plosive (/b, k, p/ with Dagesh dot) and fricative (/v, χ, f/ without Dagesh).',
    culturalSpellingAndCourtesyTip:
      'Israeli communication (Dugri) is warm, direct, and community-oriented. Notice that verbs and adjectives inflect for gender even in "Thank you" or "Excuse me" contexts ("Ata mevin?" vs. "At mevina?").',
    signatureSoundContrasts: [
      {
        id: 'he-begadkefat',
        label: 'Begadkefat Alternation: Bet/Vet (בּ/ב), Kaf/Khaf (כּ/כ) & Pe/Fe (פּ/פ)',
        category: 'Dagesh Stop vs. Fricative',
        leftGlyph: 'בּ (/b/) · פּ (/p/)',
        leftWord: 'בוקר טוב (Boker tov)',
        leftPhonetic: 'BO-ker tov',
        leftMeaning: 'Good morning (plosive /b/)',
        rightGlyph: 'ב (/v/) · כ/ח (/χ/)',
        rightWord: 'חבר (Khaver) · משפחה',
        rightPhonetic: 'kha-VER · mish-pa-KHA',
        rightMeaning: 'Friend · Family (fricative /v/ & /χ/)',
        articulationSecret: 'With an internal Dagesh dot, Bet, Kaf, and Pe are hard stops (/b, k, p/); without it, they soften into smooth fricatives (/v, χ, f/).'
      },
      {
        id: 'he-shin-tsadi',
        label: 'Shin (/ʃ/) vs. Sin (/s/) & Affricate Tsadi (צ /t͡s/)',
        category: 'Sibilants & Sofit Forms',
        leftGlyph: 'שׁ (/ʃ/) vs. שׂ (/s/)',
        leftWord: 'שלום (Shalom) · שמח (Sameakh)',
        leftPhonetic: 'sha-LOM · sa-ME-akh',
        leftMeaning: 'Peace / Hello · Happy',
        rightGlyph: 'צ / ץ · אמיץ',
        rightWord: 'אמיץ (Amitz) · צדק (Tsedek)',
        rightPhonetic: 'a-MITZ · TSE-dek',
        rightMeaning: 'Brave (final ץ) · Justice (initial צ)',
        articulationSecret: 'Notice how Tsadi is written צ at the start or middle of a word (צדק) and transforms into final ץ at the end of אמיץ (brave).'
      }
    ]
  },
  RU: {
    langCode: 'RU',
    scriptHeritageTitle: 'Русский Алфавит (Russian Cyrillic Alphabet · 33 Letters: Hard/Soft Pairs & Iotated Vowels)',
    scriptCulturalStory:
      'Russian Cyrillic consists of 33 letters organized around two core phonological pillars: Palatalization (hard vs. soft consonants signaled by following vowels or the soft sign Ь) and Vowel Reduction (аканье, akanye, where unstressed О sounds like /a/).',
    vocalPostureAndProsody:
      'Strong dynamic word stress: stressed syllables are long and resonant, while unstressed syllables shorten and centralize. Consonants before ই, Е, Ё, Ю, Я, or Ь raise the middle of the tongue toward the hard palate.',
    culturalSpellingAndCourtesyTip:
      'Use formal plural "Вы" (Vy) and "Здравствуйте" (Zdravstvuyte) with strangers, elders, and officials, and include "Пожалуйста" (Pozhaluysta) for polite requests.',
    signatureSoundContrasts: [
      {
        id: 'ru-hard-vs-soft',
        label: 'Hard vs. Soft Vowels & Unstressed "O" Reduction (Akanye)',
        category: 'Palatalization & Stress',
        leftGlyph: 'О (Stressed vs. Unstressed)',
        leftWord: 'Очень vs. Пожалуйста / Спасибо',
        leftPhonetic: 'O-chen (/o/) vs. pa-ZHAH-loo-sta (/a/)',
        leftMeaning: 'Very vs. Please / Thank you',
        rightGlyph: 'Ы (/ɨ/) vs. И (/i/)',
        rightWord: 'Мы / Быстро vs. Извините',
        rightPhonetic: 'MY (/mɨ/) vs. eez-vee-NEE-tye (/i/)',
        rightMeaning: 'We / Quickly vs. Excuse me',
        articulationSecret: 'When Russian О is unstressed (as in спасибо or хорошо), pronounce it as a relaxed "ah" (/a/).'
      }
    ]
  },
  EN: {
    langCode: 'EN',
    scriptHeritageTitle: 'English Latin Alphabet (26 Letters A–Z · Stress-Timed Diphthongs & Digraphs)',
    scriptCulturalStory:
      'Serving as a global lingua franca across aviation, medicine, and diplomacy, English uses the 26-letter Latin alphabet to represent over 40 distinct phonemes through vowel diphthongs and consonant digraphs (th, sh, ch, ph).',
    vocalPostureAndProsody:
      'Stress-timed rhythm: content words (nouns, main verbs, adjectives) receive strong pitch and duration stress, while function words reduce to a quick schwa (/ə/).',
    culturalSpellingAndCourtesyTip:
      'When spelling names or street addresses over the phone or at an intake desk, speakers clarify ambiguous letters (B/V, M/N, S/F) with example words ("B as in Book").',
    signatureSoundContrasts: [
      {
        id: 'en-long-short-vowels',
        label: 'Tense Diphthong Vowels vs. Lax Short Vowels',
        category: 'English Vowel Contrast',
        leftGlyph: 'A (/eɪ/ vs. /æ/)',
        leftWord: 'Name / Station vs. Address',
        leftPhonetic: 'NAYM · AD-res',
        leftMeaning: 'Long diphthong vs. Short front vowel',
        rightGlyph: 'C (/k/ vs. /s/)',
        rightWord: 'Coffee vs. City',
        rightPhonetic: 'KAW-fee · SIH-tee',
        rightMeaning: 'Hard /k/ vs. Soft /s/',
        articulationSecret: 'English stressed vowels glide gently at the end (/eɪ/, /oʊ/), while unstressed vowels relax to /ə/.'
      }
    ]
  }
};

/**
 * Retrieves the culturally aware phonological profile for any country/language.
 */
export function getLanguageAlphabetCulturalProfile(
  langCode: string,
  countryName?: string
): LanguageAlphabetCulturalProfile {
  const code = (langCode || 'ES').toUpperCase();
  if (LANGUAGE_ALPHABET_CULTURAL_PROFILES[code]) {
    return LANGUAGE_ALPHABET_CULTURAL_PROFILES[code];
  }
  return {
    langCode: code,
    scriptHeritageTitle: `${countryName || code} Native Orthography & Phonetic System`,
    scriptCulturalStory: `The writing system and sound inventory of ${countryName || code} reflect centuries of spoken tradition, regional cadence, and cultural hospitality.`,
    vocalPostureAndProsody:
      'Focus on clear vowel targets, authentic consonant articulation, and natural phrase-level rhythm.',
    culturalSpellingAndCourtesyTip:
      'Always open with a respectful local greeting before spelling names or requesting assistance.',
    signatureSoundContrasts: LANGUAGE_ALPHABET_CULTURAL_PROFILES.ES.signatureSoundContrasts
  };
}

/**
 * Generates a dynamic, content-aware cultural & linguistic note for a specific letter in the active language.
 */
export function getLetterCulturalRelevanceNote(
  langCode: string,
  letterObj: AlphabetLetterEntry,
  countryName: string
): string {
  const code = (langCode || 'ES').toUpperCase();
  const catLabel =
    letterObj.letterCategory === 'double_consonant'
      ? 'compound/double consonant or digraph'
      : letterObj.letterCategory === 'double_vowel'
        ? 'compound vowel or diphthong'
        : letterObj.letterCategory === 'tone_or_special'
          ? 'distinctive diacritic, tone, or orthographic marker'
          : letterObj.letterCategory === 'vowel'
            ? 'core vowel nucleus'
            : 'foundational consonant';

  if (code === 'UK') {
    if (['Ґ', 'Є', 'І', 'Ї'].includes(letterObj.uppercase)) {
      return `Cultural Identity Marker in Ukraine: "${letterObj.uppercase}" is one of the four signature letters of the Ukrainian Абетка that distinguish Ukrainian orthography and phonetics from neighboring Slavic scripts. Mastering "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}) immediately signals authentic Ukrainian pronunciation.`;
    }
    if (letterObj.uppercase === 'Г') {
      return `Melodic Signature of Ukrainian: Unlike Russian, Ukrainian "Г" is a warm, voiced pharyngeal/glottal sound (/ɦ/), heard in everyday civic words like "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}) and "Громада" (Community).`;
    }
    if (['Щ', 'ДЖ', 'ДЗ'].includes(letterObj.uppercase)) {
      return `Authentic Ukrainian Phonetic Cluster: "${letterObj.uppercase}" represents a rich ${catLabel} central to natural Ukrainian cadence in words like "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
    }
  }

  if (code === 'KO') {
    if (letterObj.letterCategory === 'double_consonant') {
      return `Hangul Tense Double Consonant (쌍자음): In South Korea, pronouncing "${letterObj.letter}" with firm glottal tension (zero air puff) distinguishes everyday words like "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}) from their lax or aspirated counterparts.`;
    }
    if (letterObj.letterCategory === 'double_vowel') {
      return `Hangul Philosophical Compound Vowel (복모음): Built from King Sejong’s Heaven (ㆍ), Earth (ㅡ), and Human (ㅣ) strokes, "${letterObj.letter}" glides smoothly in high-frequency expressions like "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
    }
    return `Hunminjeongeum Articulatory Shape: The shape of "${letterObj.letter}" (${letterObj.letterName}) visually models the position of the tongue and vocal tract when pronouncing "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
  }

  if (code === 'JA') {
    return `Japanese Mora & Omotenashi Cadence: "${letterObj.letter}" (${letterObj.letterName}) occupies one crisp rhythmic mora beat in ${countryName}. Practice keeping even timing across "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
  }

  if (code === 'ZH') {
    return `Mandarin Pinyin & Tonal Precision: "${letterObj.letter}" (${letterObj.letterName}) anchors clear syllable intelligibility in ${countryName}, exemplified by "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
  }

  if (code === 'AR') {
    return `Arabic Abjad & Root Harmony: "${letterObj.letter}" (${letterObj.letterName}) connects cursively from right to left and anchors essential expressions in ${countryName} such as "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
  }

  if (code === 'HE') {
    return `Hebrew Alef-Bet Heritage: "${letterObj.letter}" (${letterObj.letterName}) is read right-to-left and features prominently in everyday Israeli life in words like "${letterObj.exampleWordNative}" (${letterObj.exampleWordEn}).`;
  }

  return `In ${countryName}, "${letterObj.uppercase}" (${letterObj.letterName}) functions as a ${catLabel} (${letterObj.ipa}). Practicing it inside the culturally relevant word "${letterObj.exampleWordNative}" ("${letterObj.exampleWordEn}") builds authentic local prosody.`;
}
