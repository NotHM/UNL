import type { AlphabetLetterEntry } from './alphabetAndLexiconData';

// ============================================================================
// 1. COMPLETE 33-LETTER RUSSIAN CYRILLIC ALPHABET (РУССКИЙ АЛФАВИТ: А–Я)
// ============================================================================
export const COMPLETE_RUSSIAN_CYRILLIC_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'А', uppercase: 'А', lowercase: 'а', letterName: 'А (A)', phoneticName: 'AH', ipa: '/a/ ~ /ɐ/', pronunciationRule: 'Open /a/ when stressed; reduces to /ɐ/ when unstressed (akanye).', exampleWordNative: 'Аптека', exampleWordPhonetic: 'ap-TYE-ka', exampleWordEn: 'Pharmacy', letterCategory: 'vowel' },
  { letter: 'Б', uppercase: 'Б', lowercase: 'б', letterName: 'Бэ (Be)', phoneticName: 'BEH', ipa: '/b/ ~ /bʲ/', pronunciationRule: 'Voiced bilabial stop; devoices to /p/ at word end.', exampleWordNative: 'Большое спасибо', exampleWordPhonetic: 'bal-SHO-ye spa-SEE-ba', exampleWordEn: 'Thank you very much', letterCategory: 'consonant' },
  { letter: 'В', uppercase: 'В', lowercase: 'в', letterName: 'Вэ (Ve)', phoneticName: 'VEH', ipa: '/v/ ~ /vʲ/', pronunciationRule: 'Voiced labiodental fricative /v/; devoices to /f/ at word end.', exampleWordNative: 'Вода', exampleWordPhonetic: 'va-DAH', exampleWordEn: 'Water', letterCategory: 'consonant' },
  { letter: 'Г', uppercase: 'Г', lowercase: 'г', letterName: 'Гэ (Ge)', phoneticName: 'GEH', ipa: '/ɡ/ ~ /ɡʲ/', pronunciationRule: 'Hard velar plosive /ɡ/ (unlike Ukrainian pharyngeal Г /ɦ/).', exampleWordNative: 'Город', exampleWordPhonetic: 'GO-rat', exampleWordEn: 'City', letterCategory: 'consonant' },
  { letter: 'Д', uppercase: 'Д', lowercase: 'д', letterName: 'Дэ (De)', phoneticName: 'DEH', ipa: '/d/ ~ /dʲ/', pronunciationRule: 'Voiced dental stop with tongue tip against upper teeth.', exampleWordNative: 'Друг', exampleWordPhonetic: 'DROOK', exampleWordEn: 'Friend', letterCategory: 'consonant' },
  { letter: 'Е', uppercase: 'Е', lowercase: 'е', letterName: 'Е (Ye)', phoneticName: 'YEH', ipa: '/je/ ~ /ʲe/', pronunciationRule: 'Iotated vowel /je/ initially or after vowels; palatalizes preceding consonant.', exampleWordNative: 'Если', exampleWordPhonetic: 'YES-lee', exampleWordEn: 'If', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'Ё', uppercase: 'Ё', lowercase: 'ё', letterName: 'Ё (Yo)', phoneticName: 'YOH', ipa: '/jo/ ~ /ʲo/', pronunciationRule: 'Always stressed in Russian words! Pronounced /jo/ and softens the preceding consonant.', exampleWordNative: 'Тёплый', exampleWordPhonetic: 'TYOP-lyy', exampleWordEn: 'Warm', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'Ж', uppercase: 'Ж', lowercase: 'ж', letterName: 'Жэ (Zhe)', phoneticName: 'ZHEH', ipa: '/ʐ/', pronunciationRule: 'Always hard retroflex voiced fricative like "s" in "treasure".', exampleWordNative: 'Жизнь', exampleWordPhonetic: 'ZHEEZN', exampleWordEn: 'Life', letterCategory: 'consonant' },
  { letter: 'З', uppercase: 'З', lowercase: 'з', letterName: 'Зэ (Ze)', phoneticName: 'ZEH', ipa: '/z/ ~ /zʲ/', pronunciationRule: 'Voiced dental sibilant /z/.', exampleWordNative: 'Здравствуйте', exampleWordPhonetic: 'ZDRA-stvooy-tye', exampleWordEn: 'Hello (formal)', letterCategory: 'consonant' },
  { letter: 'И', uppercase: 'И', lowercase: 'и', letterName: 'И (I)', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'High front vowel /i/ that softens the preceding consonant.', exampleWordNative: 'Извините', exampleWordPhonetic: 'eez-vee-NEE-tye', exampleWordEn: 'Excuse me', letterCategory: 'vowel' },
  { letter: 'Й', uppercase: 'Й', lowercase: 'й', letterName: 'И краткое (Short I)', phoneticName: 'Y (glide)', ipa: '/j/', pronunciationRule: 'Palatal consonant glide /j/ forming diphthongs (ай, ой, ий).', exampleWordNative: 'Чай / Трамвай', exampleWordPhonetic: 'CHAY / tram-VAY', exampleWordEn: 'Tea / Tram', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'К', uppercase: 'К', lowercase: 'к', letterName: 'Ка (Ka)', phoneticName: 'KAH', ipa: '/k/ ~ /kʲ/', pronunciationRule: 'Unaspirated voiceless velar stop /k/.', exampleWordNative: 'Культура', exampleWordPhonetic: 'kool-TOO-ra', exampleWordEn: 'Culture', letterCategory: 'consonant' },
  { letter: 'Л', uppercase: 'Л', lowercase: 'л', letterName: 'Эль (El)', phoneticName: 'EL', ipa: '/ɫ/ ~ /lʲ/', pronunciationRule: 'Velarized dark /ɫ/ before hard vowels; soft /lʲ/ before ই/е/ё/ю/я/ь.', exampleWordNative: 'Люди', exampleWordPhonetic: 'LYU-dee', exampleWordEn: 'People', letterCategory: 'consonant' },
  { letter: 'М', uppercase: 'М', lowercase: 'м', letterName: 'Эм (Em)', phoneticName: 'EM', ipa: '/m/ ~ /mʲ/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'Метро / Мир', exampleWordPhonetic: 'myet-RO / MEER', exampleWordEn: 'Metro / Peace', letterCategory: 'consonant' },
  { letter: 'Н', uppercase: 'Н', lowercase: 'н', letterName: 'Эн (En)', phoneticName: 'EN', ipa: '/n/ ~ /nʲ/', pronunciationRule: 'Dental nasal /n/.', exampleWordNative: 'Нам нужна помощь', exampleWordPhonetic: 'nam noozh-NAH PO-mashch', exampleWordEn: 'We need help', letterCategory: 'consonant' },
  { letter: 'О', uppercase: 'О', lowercase: 'о', letterName: 'О (O)', phoneticName: 'OH', ipa: '/o/ ~ /ɐ/', pronunciationRule: 'Rounded /o/ ONLY when stressed; reduces to /a/ when unstressed (молоко → ma-la-KO).', exampleWordNative: 'Очень', exampleWordPhonetic: 'O-chen', exampleWordEn: 'Very', letterCategory: 'vowel' },
  { letter: 'П', uppercase: 'П', lowercase: 'п', letterName: 'Пэ (Pe)', phoneticName: 'PEH', ipa: '/p/ ~ /pʲ/', pronunciationRule: 'Unaspirated bilabial stop /p/.', exampleWordNative: 'Пожалуйста', exampleWordPhonetic: 'pa-ZHAH-loo-sta', exampleWordEn: 'Please / You are welcome', letterCategory: 'consonant' },
  { letter: 'Р', uppercase: 'Р', lowercase: 'р', letterName: 'Эр (Er)', phoneticName: 'ER', ipa: '/r/ ~ /rʲ/', pronunciationRule: 'Rolled alveolar trill /r/.', exampleWordNative: 'Разговор', exampleWordPhonetic: 'raz-ga-VOR', exampleWordEn: 'Conversation', letterCategory: 'consonant' },
  { letter: 'С', uppercase: 'С', lowercase: 'с', letterName: 'Эс (Es)', phoneticName: 'ES', ipa: '/s/ ~ /sʲ/', pronunciationRule: 'Voiceless dental sibilant /s/.', exampleWordNative: 'Спасибо', exampleWordPhonetic: 'spa-SEE-ba', exampleWordEn: 'Thank you', letterCategory: 'consonant' },
  { letter: 'Т', uppercase: 'Т', lowercase: 'т', letterName: 'Тэ (Te)', phoneticName: 'TEH', ipa: '/t/ ~ /tʲ/', pronunciationRule: 'Unaspirated dental stop /t/.', exampleWordNative: 'Транспорт', exampleWordPhonetic: 'TRAN-spart', exampleWordEn: 'Transit / Transport', letterCategory: 'consonant' },
  { letter: 'У', uppercase: 'У', lowercase: 'у', letterName: 'У (U)', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Pure rounded high back vowel /u/.', exampleWordNative: 'Улица', exampleWordPhonetic: 'OO-lee-tsa', exampleWordEn: 'Street', letterCategory: 'vowel' },
  { letter: 'Ф', uppercase: 'Ф', lowercase: 'ф', letterName: 'Эф (Ef)', phoneticName: 'EF', ipa: '/f/ ~ /fʲ/', pronunciationRule: 'Voiceless labiodental fricative /f/.', exampleWordNative: 'Фонарь / Фрукты', exampleWordPhonetic: 'fa-NAR / FROOK-ty', exampleWordEn: 'Streetlight / Fruit', letterCategory: 'consonant' },
  { letter: 'Х', uppercase: 'Х', lowercase: 'х', letterName: 'Ха (Kha)', phoneticName: 'KHA', ipa: '/x/ ~ /xʲ/', pronunciationRule: 'Voiceless velar fricative like Scottish "loch".', exampleWordNative: 'Хлеб / Хорошо', exampleWordPhonetic: 'KHLYEP / kha-ra-SHO', exampleWordEn: 'Bread / Good', letterCategory: 'consonant' },
  { letter: 'Ц', uppercase: 'Ц', lowercase: 'ц', letterName: 'Цэ (Tse)', phoneticName: 'TSEH', ipa: '/t͡s/', pronunciationRule: 'Always hard dental affricate /ts/ as in "cats".', exampleWordNative: 'Центр', exampleWordPhonetic: 'TSENTR', exampleWordEn: 'Center / Downtown', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'Ч', uppercase: 'Ч', lowercase: 'ч', letterName: 'Че (Che)', phoneticName: 'CHEH', ipa: '/t͡ɕ/', pronunciationRule: 'Always soft palatal affricate /tɕ/ ("ch").', exampleWordNative: 'Человек', exampleWordPhonetic: 'che-la-VYEK', exampleWordEn: 'Person / Human', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'Ш', uppercase: 'Ш', lowercase: 'ш', letterName: 'Ша (Sha)', phoneticName: 'SHAH', ipa: '/ʂ/', pronunciationRule: 'Always hard retroflex voiceless fricative /ʂ/.', exampleWordNative: 'Школа / Широкий', exampleWordPhonetic: 'SHKO-la / shee-RO-keey', exampleWordEn: 'School / Wide', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'Щ', uppercase: 'Щ', lowercase: 'щ', letterName: 'Ща (Shcha)', phoneticName: 'SHCHAH', ipa: '/ɕː/', pronunciationRule: 'Long, soft palatalized double fricative /ɕː/ (like "sh" in "sheep" held longer).', exampleWordNative: 'Помощь / Борщ', exampleWordPhonetic: 'PO-mashch / BORSHCH', exampleWordEn: 'Help / Borscht', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'Ъ', uppercase: 'Ъ', lowercase: 'ъ', letterName: 'Твёрдый знак (Hard Sign)', phoneticName: 'Hard Pause Sign', ipa: '/◌ˠ/', pronunciationRule: 'Prevents palatalization of the preceding consonant before iotated vowels (е, ё, ю, я).', exampleWordNative: 'Подъезд / Объём', exampleWordPhonetic: 'pad-YEZD / ab-YOM', exampleWordEn: 'Building entrance / Volume', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'Ы', uppercase: 'Ы', lowercase: 'ы', letterName: 'Ы (Yery)', phoneticName: 'Y (central-back)', ipa: '/ɨ/', pronunciationRule: 'Signature Russian close central unrounded vowel /ɨ/: pull tongue back while saying "ee".', exampleWordNative: 'Мы / Выход', exampleWordPhonetic: 'MY / VY-khat', exampleWordEn: 'We / Exit', isSpecialCharacter: true, letterCategory: 'vowel' },
  { letter: 'Ь', uppercase: 'Ь', lowercase: 'ь', letterName: 'Мягкий знак (Soft Sign)', phoneticName: 'Palatal Softener', ipa: '/ʲ/', pronunciationRule: 'Raises the middle of the tongue toward the hard palate to soften the preceding consonant.', exampleWordNative: 'Мать / День', exampleWordPhonetic: 'MAT / DYEN', exampleWordEn: 'Mother / Day', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'Э', uppercase: 'Э', lowercase: 'э', letterName: 'Э (E oborotnoye)', phoneticName: 'EH (non-palatal)', ipa: '/ɛ/', pronunciationRule: 'Pure open-mid front vowel /ɛ/ that keeps the preceding consonant hard.', exampleWordNative: 'Это / Экскурсия', exampleWordPhonetic: 'EH-ta / ek-SKOOR-see-ya', exampleWordEn: 'This / Excursion', letterCategory: 'vowel' },
  { letter: 'Ю', uppercase: 'Ю', lowercase: 'ю', letterName: 'Ю (Yu)', phoneticName: 'YOO', ipa: '/ju/ ~ /ʲu/', pronunciationRule: 'Iotated double-sound vowel /ju/; softens the preceding consonant.', exampleWordNative: 'Юг / Любовь', exampleWordPhonetic: 'YOOK / lyu-BOF', exampleWordEn: 'South / Love', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'Я', uppercase: 'Я', lowercase: 'я', letterName: 'Я (Ya)', phoneticName: 'YAH', ipa: '/ja/ ~ /ʲa/', pronunciationRule: 'Iotated double-sound vowel /ja/; softens the preceding consonant.', exampleWordNative: 'Язык / Я', exampleWordPhonetic: 'ya-ZYK / YAH', exampleWordEn: 'Language / I', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];

// ============================================================================
// 2. COMPLETE 32-ITEM ARABIC ABJAD (28 LETTERS ا–ي + 4 ORTHOGRAPHIC PILLARS)
//    WITH 4-POSITION CONTEXTUAL GLYPHS & SUN/MOON LETTER CLASSIFICATION
// ============================================================================
export interface ArabicContextualGlyphInfo {
  isolated: string;
  initial: string;
  medial: string;
  final: string;
  sunOrMoon: 'sun' | 'moon' | 'orthographic';
  alDefiniteExample: string;
}

export const ARABIC_CONTEXTUAL_FORMS_MAP: Record<string, ArabicContextualGlyphInfo> = {
  'ا': { isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا', sunOrMoon: 'moon', alDefiniteExample: 'الأمل (al-amal · Hope)' },
  'ب': { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب', sunOrMoon: 'moon', alDefiniteExample: 'الباب (al-bāb · The door)' },
  'ت': { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت', sunOrMoon: 'sun', alDefiniteExample: 'التمر (at-tamr · The dates)' },
  'ث': { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث', sunOrMoon: 'sun', alDefiniteExample: 'الثقافة (ath-thaqāfah · Culture)' },
  'ج': { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج', sunOrMoon: 'moon', alDefiniteExample: 'الجسر (al-jisr · The bridge)' },
  'ح': { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح', sunOrMoon: 'moon', alDefiniteExample: 'الحياة (al-ḥayāh · Life)' },
  'خ': { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ', sunOrMoon: 'moon', alDefiniteExample: 'الخبز (al-khubz · The bread)' },
  'د': { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد', sunOrMoon: 'sun', alDefiniteExample: 'الدواء (ad-dawā’ · The medicine)' },
  'ذ': { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ', sunOrMoon: 'sun', alDefiniteExample: 'الذهب (adh-dhahab · Gold)' },
  'ر': { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر', sunOrMoon: 'sun', alDefiniteExample: 'الرحلة (ar-riḥlah · The journey)' },
  'ز': { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز', sunOrMoon: 'sun', alDefiniteExample: 'الزيتون (az-zaytūn · Olives)' },
  'س': { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس', sunOrMoon: 'sun', alDefiniteExample: 'السلام (as-salām · Peace)' },
  'ش': { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش', sunOrMoon: 'sun', alDefiniteExample: 'الشمس (ash-shams · The sun)' },
  'ص': { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص', sunOrMoon: 'sun', alDefiniteExample: 'الصباح (aṣ-ṣabāḥ · Morning)' },
  'ض': { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض', sunOrMoon: 'sun', alDefiniteExample: 'الضيف (aḍ-ḍayf · The guest)' },
  'ط': { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط', sunOrMoon: 'sun', alDefiniteExample: 'الطبيب (aṭ-ṭabīb · The doctor)' },
  'ظ': { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ', sunOrMoon: 'sun', alDefiniteExample: 'الظهر (aẓ-ẓuhr · Noon)' },
  'ع': { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع', sunOrMoon: 'moon', alDefiniteExample: 'العلم (al-‘ilm · Knowledge)' },
  'غ': { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ', sunOrMoon: 'moon', alDefiniteExample: 'الغرفة (al-ghurfah · The room)' },
  'ف': { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف', sunOrMoon: 'moon', alDefiniteExample: 'الفندق (al-funduq · The hotel)' },
  'ق': { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق', sunOrMoon: 'moon', alDefiniteExample: 'القمر (al-qamar · The moon)' },
  'ك': { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك', sunOrMoon: 'moon', alDefiniteExample: 'الكتاب (al-kitāb · The book)' },
  'ل': { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل', sunOrMoon: 'sun', alDefiniteExample: 'اللغة (al-lughah · Language)' },
  'م': { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم', sunOrMoon: 'moon', alDefiniteExample: 'الماء (al-mā’ · Water)' },
  'ن': { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن', sunOrMoon: 'sun', alDefiniteExample: 'النور (an-nūr · The light)' },
  'ه': { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه', sunOrMoon: 'moon', alDefiniteExample: 'الهواء (al-hawā’ · Air)' },
  'و': { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو', sunOrMoon: 'moon', alDefiniteExample: 'الوطن (al-waṭan · Homeland)' },
  'ي': { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي', sunOrMoon: 'moon', alDefiniteExample: 'اليوم (al-yawm · Today)' },
  'ء': { isolated: 'ء', initial: 'أ / إ', medial: 'ـئـ / ـؤ', final: 'ـء', sunOrMoon: 'orthographic', alDefiniteExample: 'السؤال (as-su’āl · Question)' },
  'ة': { isolated: 'ة', initial: '—', medial: '—', final: 'ـة', sunOrMoon: 'orthographic', alDefiniteExample: 'المدينة (al-madīnah · City)' },
  'ى': { isolated: 'ى', initial: '—', medial: '—', final: 'ـى', sunOrMoon: 'orthographic', alDefiniteExample: 'المستشفى (al-mustashfā · Hospital)' },
  'ّ': { isolated: 'ّ', initial: 'ّ', medial: 'ـّـ', final: 'ـّ', sunOrMoon: 'orthographic', alDefiniteExample: 'تفضّل (tafaḍḍal · Please come in)' }
};

export const COMPLETE_ARABIC_ABJAD_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'ا', uppercase: 'ا', lowercase: 'ا / ـا', letterName: 'ألف (Alif)', phoneticName: 'AA / A', ipa: '/aː/ ~ /ʔ/', pronunciationRule: 'Long open vowel /aː/ or glottal stop Hamza carrier; non-connecting on left.', exampleWordNative: 'أهلاً وسهلاً', exampleWordPhonetic: 'AH-lan wa SAH-lan', exampleWordEn: 'Welcome', letterCategory: 'vowel' },
  { letter: 'ب', uppercase: 'ب', lowercase: 'بـ ـبـ ـب', letterName: 'باء (Bā’)', phoneticName: 'BAA', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop /b/ with one dot below (Moon letter).', exampleWordNative: 'بكم هذا؟', exampleWordPhonetic: 'bi-KAM HAA-dhaa', exampleWordEn: 'How much is this?', letterCategory: 'consonant' },
  { letter: 'ت', uppercase: 'ت', lowercase: 'تـ ـتـ ـت', letterName: 'تاء (Tā’)', phoneticName: 'TAA', ipa: '/t/', pronunciationRule: 'Light dental stop /t/ with two dots above (Sun letter: at-tamr).', exampleWordNative: 'تذكرة', exampleWordPhonetic: 'tadh-KA-rah', exampleWordEn: 'Ticket', letterCategory: 'consonant' },
  { letter: 'ث', uppercase: 'ث', lowercase: 'ثـ ـثـ ـث', letterName: 'ثاء (Thā’)', phoneticName: 'THAA', ipa: '/θ/', pronunciationRule: 'Voiceless interdental fricative like "th" in "think" with three dots above (Sun letter).', exampleWordNative: 'ثقافة / ثلاثة', exampleWordPhonetic: 'tha-QAA-fah / tha-LAA-thah', exampleWordEn: 'Culture / Three', letterCategory: 'consonant' },
  { letter: 'ج', uppercase: 'ج', lowercase: 'جـ ـجـ ـج', letterName: 'جيم (Jīm)', phoneticName: 'JEEM', ipa: '/dʒ/', pronunciationRule: 'Voiced postalveolar affricate /dʒ/ with one dot inside/below (Moon letter).', exampleWordNative: 'جميل', exampleWordPhonetic: 'ja-MEEL', exampleWordEn: 'Beautiful', letterCategory: 'consonant' },
  { letter: 'ح', uppercase: 'ح', lowercase: 'حـ ـحـ ـح', letterName: 'حاء (Ḥā’)', phoneticName: 'HAA (pharyngeal)', ipa: '/ħ/', pronunciationRule: 'Deep voiceless pharyngeal fricative whispered from the throat (no dots · Moon letter).', exampleWordNative: 'حمام / حياة', exampleWordPhonetic: 'ham-MAAM / ha-YAAH', exampleWordEn: 'Bathroom / Life', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'خ', uppercase: 'خ', lowercase: 'خـ ـخـ ـخ', letterName: 'خاء (Khā’)', phoneticName: 'KHAA', ipa: '/x/', pronunciationRule: 'Voiceless uvular fricative like Scottish "loch" with one dot above (Moon letter).', exampleWordNative: 'خبز / خير', exampleWordPhonetic: 'KHUBZ / KHAYR', exampleWordEn: 'Bread / Goodness', letterCategory: 'consonant' },
  { letter: 'د', uppercase: 'د', lowercase: 'د / ـد', letterName: 'دال (Dāl)', phoneticName: 'DAAL', ipa: '/d/', pronunciationRule: 'Clear voiced dental stop /d/; non-connecting to the left (Sun letter).', exampleWordNative: 'دواء', exampleWordPhonetic: 'da-WAA', exampleWordEn: 'Medicine', letterCategory: 'consonant' },
  { letter: 'ذ', uppercase: 'ذ', lowercase: 'ذ / ـذ', letterName: 'ذال (Dhāl)', phoneticName: 'DHAAL', ipa: '/ð/', pronunciationRule: 'Voiced interdental fricative like "th" in "this"; non-connecting on left (Sun letter).', exampleWordNative: 'ذهب / هذا', exampleWordPhonetic: 'DHA-hab / HAA-dhaa', exampleWordEn: 'Gold / This', letterCategory: 'consonant' },
  { letter: 'ر', uppercase: 'ر', lowercase: 'ر / ـر', letterName: 'راء (Rā’)', phoneticName: 'RAA', ipa: '/r/', pronunciationRule: 'Alveolar tap or rolled trill; non-connecting on left (Sun letter).', exampleWordNative: 'رمضان / رحلة', exampleWordPhonetic: 'ra-ma-DAAN / RIH-lah', exampleWordEn: 'Ramadan / Journey', letterCategory: 'consonant' },
  { letter: 'ز', uppercase: 'ز', lowercase: 'ز / ـز', letterName: 'زاي (Zāy)', phoneticName: 'ZAAY', ipa: '/z/', pronunciationRule: 'Voiced alveolar sibilant /z/ with one dot above; non-connecting on left (Sun letter).', exampleWordNative: 'زيتون / زيارة', exampleWordPhonetic: 'zay-TOON / zi-YAA-rah', exampleWordEn: 'Olives / Visit', letterCategory: 'consonant' },
  { letter: 'س', uppercase: 'س', lowercase: 'سـ ـسـ ـس', letterName: 'سين (Sīn)', phoneticName: 'SEEN', ipa: '/s/', pronunciationRule: 'Light non-emphatic sibilant /s/ (Sun letter: as-salām).', exampleWordNative: 'سلام', exampleWordPhonetic: 'sa-LAAM', exampleWordEn: 'Peace', letterCategory: 'consonant' },
  { letter: 'ش', uppercase: 'ش', lowercase: 'شـ ـشـ ـش', letterName: 'شين (Shīn)', phoneticName: 'SHEEN', ipa: '/ʃ/', pronunciationRule: 'Postalveolar fricative /ʃ/ ("sh") with three dots above (Sun letter).', exampleWordNative: 'شكراً جزيلاً', exampleWordPhonetic: 'SHUK-ran ja-ZEE-lan', exampleWordEn: 'Thank you very much', letterCategory: 'consonant' },
  { letter: 'ص', uppercase: 'ص', lowercase: 'صـ ـصـ ـص', letterName: 'صاد (Ṣād)', phoneticName: 'SAAD (emphatic)', ipa: '/sˤ/', pronunciationRule: 'Emphatic pharyngealized /sˤ/ pronounced with lowered tongue dorsum (Sun letter).', exampleWordNative: 'صباح الخير', exampleWordPhonetic: 'sa-BAAH al-KHAYR', exampleWordEn: 'Good morning', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ض', uppercase: 'ض', lowercase: 'ضـ ـضـ ـض', letterName: 'ضاد (Ḍād)', phoneticName: 'DAAD (emphatic)', ipa: '/dˤ/', pronunciationRule: 'Emphatic pharyngealized /dˤ/; Arabic is famed as "Lughat aḍ-Ḍād" (Sun letter).', exampleWordNative: 'ضيف / تفضّل', exampleWordPhonetic: 'DAYF / ta-FAD-dal', exampleWordEn: 'Guest / Welcome in', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ط', uppercase: 'ط', lowercase: 'طـ ـطـ ـط', letterName: 'طاء (Ṭā’)', phoneticName: 'TAA (emphatic)', ipa: '/tˤ/', pronunciationRule: 'Emphatic unaspirated pharyngealized /tˤ/ (Sun letter).', exampleWordNative: 'طبيب / طعام', exampleWordPhonetic: 'ta-BEEB / ta-AAM', exampleWordEn: 'Doctor / Food', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ظ', uppercase: 'ظ', lowercase: 'ظـ ـظـ ـظ', letterName: 'ظاء (Ẓā’)', phoneticName: 'DHAA (emphatic)', ipa: '/ðˤ/', pronunciationRule: 'Emphatic voiced interdental /ðˤ/ (Sun letter).', exampleWordNative: 'ظهر / نظيف', exampleWordPhonetic: 'DUHR / na-ZEEF', exampleWordEn: 'Noon / Clean', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ع', uppercase: 'ع', lowercase: 'عـ ـعـ ـع', letterName: 'عين (‘Ayn)', phoneticName: 'AYN', ipa: '/ʕ/', pronunciationRule: 'Signature Arabic voiced pharyngeal approximant /ʕ/ (Moon letter).', exampleWordNative: 'عفواً / عائلة', exampleWordPhonetic: 'AF-wan / AA-i-lah', exampleWordEn: 'Excuse me / Family', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'غ', uppercase: 'غ', lowercase: 'غـ ـغـ ـغ', letterName: 'غين (Ghayn)', phoneticName: 'GHAYN', ipa: '/ɣ/', pronunciationRule: 'Voiced uvular fricative /ɣ/ like a gentle gargled French R (Moon letter).', exampleWordNative: 'غرفة / غداً', exampleWordPhonetic: 'GHUR-fah / GHA-dan', exampleWordEn: 'Room / Tomorrow', letterCategory: 'consonant' },
  { letter: 'ف', uppercase: 'ف', lowercase: 'فـ ـفـ ـف', letterName: 'فاء (Fā’)', phoneticName: 'FAA', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative /f/ with one dot above (Moon letter).', exampleWordNative: 'فندق', exampleWordPhonetic: 'FUN-duq', exampleWordEn: 'Hotel', letterCategory: 'consonant' },
  { letter: 'ق', uppercase: 'ق', lowercase: 'قـ ـقـ ـق', letterName: 'قاف (Qāf)', phoneticName: 'QAAF', ipa: '/q/', pronunciationRule: 'Deep voiceless uvular stop /q/ pronounced at the very back of the soft palate (Moon letter).', exampleWordNative: 'قهوة / قطار', exampleWordPhonetic: 'QAH-wah / qi-TAAR', exampleWordEn: 'Coffee / Train', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ك', uppercase: 'ك', lowercase: 'كـ ـكـ ـك', letterName: 'كاف (Kāf)', phoneticName: 'KAAF', ipa: '/k/', pronunciationRule: 'Front velar stop /k/ contrasting with uvular ق (Moon letter).', exampleWordNative: 'كرم / كتاب', exampleWordPhonetic: 'KA-ram / ki-TAAB', exampleWordEn: 'Generosity / Book', letterCategory: 'consonant' },
  { letter: 'ل', uppercase: 'ل', lowercase: 'لـ ـلـ ـل', letterName: 'لام (Lām)', phoneticName: 'LAAM', ipa: '/l/', pronunciationRule: 'Clear dental/alveolar lateral /l/ (Sun letter).', exampleWordNative: 'لطيف / لغة', exampleWordPhonetic: 'la-TEEF / LU-ghah', exampleWordEn: 'Kind / Language', letterCategory: 'consonant' },
  { letter: 'م', uppercase: 'م', lowercase: 'مـ ـمـ ـم', letterName: 'ميم (Mīm)', phoneticName: 'MEEM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/ (Moon letter).', exampleWordNative: 'ماء / مرحباً', exampleWordPhonetic: 'MAA / MAR-ha-ban', exampleWordEn: 'Water / Hello', letterCategory: 'consonant' },
  { letter: 'ن', uppercase: 'ن', lowercase: 'نـ ـنـ ـن', letterName: 'نون (Nūn)', phoneticName: 'NOON', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/ with one dot above the bowl (Sun letter).', exampleWordNative: 'نعم / نحن', exampleWordPhonetic: 'na-AM / NAH-nu', exampleWordEn: 'Yes / We', letterCategory: 'consonant' },
  { letter: 'ه', uppercase: 'ه', lowercase: 'هـ ـهـ ـه', letterName: 'هاء (Hā’)', phoneticName: 'HAA (glottal)', ipa: '/h/', pronunciationRule: 'Soft glottal /h/ like English "hello" contrasting with pharyngeal ح (Moon letter).', exampleWordNative: 'هنا / هاتف', exampleWordPhonetic: 'HU-naa / HAA-tif', exampleWordEn: 'Here / Telephone', letterCategory: 'consonant' },
  { letter: 'و', uppercase: 'و', lowercase: 'و / ـو', letterName: 'واو (Wāw)', phoneticName: 'WAAW', ipa: '/w/ ~ /uː/', pronunciationRule: 'Long rounded vowel /uː/ or labio-velar glide /w/; non-connecting on left (Moon letter).', exampleWordNative: 'واجب / وقت', exampleWordPhonetic: 'WAA-jib / WAQT', exampleWordEn: 'Hospitality duty / Time', letterCategory: 'vowel' },
  { letter: 'ي', uppercase: 'ي', lowercase: 'يـ ـيـ ـي', letterName: 'ياء (Yā’)', phoneticName: 'YAA', ipa: '/j/ ~ /iː/', pronunciationRule: 'Long front vowel /iː/ or palatal glide /j/ with two dots below (Moon letter).', exampleWordNative: 'يسار / يمين', exampleWordPhonetic: 'ya-SAAR / ya-MEEN', exampleWordEn: 'Left / Right', letterCategory: 'vowel' },
  // 4 Essential Orthographic Pillars
  { letter: 'ء', uppercase: 'ء', lowercase: 'أ / إ / ئ / ؤ', letterName: 'همزة (Hamza · Glottal Stop)', phoneticName: 'HAM-zah (ʔ)', ipa: '/ʔ/', pronunciationRule: 'True consonant glottal stop /ʔ/ that can sit on Alif (أ/إ), Wāw (ؤ), Yā’ (ئ), or standalone (ء).', exampleWordNative: 'سؤال / ماء', exampleWordPhonetic: 'su-AAL / MAA’', exampleWordEn: 'Question / Water', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ة', uppercase: 'ة', lowercase: 'ـة', letterName: 'تاء مربوطة (Tā’ Marbūṭah)', phoneticName: '-ah / -at (fem.)', ipa: '/a/ ~ /at/', pronunciationRule: 'Word-final feminine noun marker: pronounced "-ah" in pause and "-at" in Iḍāfah construct phrases.', exampleWordNative: 'مدينة / صيدلية', exampleWordPhonetic: 'ma-DEE-nah / say-da-LEE-yah', exampleWordEn: 'City / Pharmacy', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ى', uppercase: 'ى', lowercase: 'ـى', letterName: 'ألف مقصورة (Alif Maqṣūrah)', phoneticName: '-AA (final)', ipa: '/aː/', pronunciationRule: 'Dotless word-final Yā’ shape pronounced as a long /aː/ vowel.', exampleWordNative: 'مستشفى / على', exampleWordPhonetic: 'mus-TASH-faa / A-laa', exampleWordEn: 'Hospital / On', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ّ', uppercase: 'شدّة (ّ)', lowercase: 'ـّـ', letterName: 'شدّة (Shadda · Gemination)', phoneticName: 'Double Consonant', ipa: '/Cː/', pronunciationRule: 'Doubles (geminates) the consonant beneath it for two full beats, changing root verb meaning.', exampleWordNative: 'تفضّل / معلّم', exampleWordPhonetic: 'ta-FAD-dal / mu-AL-lim', exampleWordEn: 'Please come in / Teacher', isSpecialCharacter: true, letterCategory: 'double_consonant' }
];

// ============================================================================
// 3. JAPANESE 3-SCRIPT SYSTEM:
//    • SCRIPT 1: HIRAGANA (ひらがな · 46 Gojūon Morae + Dakuon/Handakuon/Yōon/Sokuon)
//    • SCRIPT 2: KATAKANA (カタカナ · 46 Angular Morae + Long Vowel Chōonpu ー)
//    • SCRIPT 3: ESSENTIAL JŌYŌ KANJI (常用漢字 · 25 Core Logographs with On/Kun/Radical)
// ============================================================================
export interface JapaneseKanjiEntry {
  kanji: string;
  meaningEn: string;
  onyomi: string;
  onyomiRomaji: string;
  kunyomi: string;
  kunyomiRomaji: string;
  radical: string;
  strokeCount: number;
  compoundWord: string;
  compoundFurigana: string;
  compoundRomaji: string;
  compoundMeaningEn: string;
  cefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1';
}

export const JAPANESE_ESSENTIAL_KANJI_25: JapaneseKanjiEntry[] = [
  { kanji: '日', meaningEn: 'Sun / Day / Japan', onyomi: 'ニチ・ジツ', onyomiRomaji: 'nichi / jitsu', kunyomi: 'ひ・び・か', kunyomiRomaji: 'hi / bi / ka', radical: '日 (Sun)', strokeCount: 4, compoundWord: '日本', compoundFurigana: 'にほん', compoundRomaji: 'Ni-hon', compoundMeaningEn: 'Japan', cefr: 'UL1' },
  { kanji: '月', meaningEn: 'Moon / Month', onyomi: 'ゲツ・ガツ', onyomiRomaji: 'getsu / gatsu', kunyomi: 'つき', kunyomiRomaji: 'tsuki', radical: '月 (Moon)', strokeCount: 4, compoundWord: '来月', compoundFurigana: 'らいげつ', compoundRomaji: 'rai-getsu', compoundMeaningEn: 'Next month', cefr: 'UL1' },
  { kanji: '水', meaningEn: 'Water', onyomi: 'スイ', onyomiRomaji: 'sui', kunyomi: 'みず', kunyomiRomaji: 'mizu', radical: '水 (Water)', strokeCount: 4, compoundWord: 'お水', compoundFurigana: 'おみず', compoundRomaji: 'o-mizu', compoundMeaningEn: 'Drinking water', cefr: 'UL1' },
  { kanji: '火', meaningEn: 'Fire / Tuesday', onyomi: 'カ', onyomiRomaji: 'ka', kunyomi: 'ひ・び', kunyomiRomaji: 'hi / bi', radical: '火 (Fire)', strokeCount: 4, compoundWord: '火曜日', compoundFurigana: 'かようび', compoundRomaji: 'ka-yō-bi', compoundMeaningEn: 'Tuesday', cefr: 'UL1' },
  { kanji: '木', meaningEn: 'Tree / Wood / Thursday', onyomi: 'モク・ボク', onyomiRomaji: 'moku / boku', kunyomi: 'き・こ', kunyomiRomaji: 'ki / ko', radical: '木 (Tree)', strokeCount: 4, compoundWord: '木曜日', compoundFurigana: 'もくようび', compoundRomaji: 'moku-yō-bi', compoundMeaningEn: 'Thursday', cefr: 'UL1' },
  { kanji: '金', meaningEn: 'Gold / Money / Friday', onyomi: 'キン・コン', onyomiRomaji: 'kin / kon', kunyomi: 'かね', kunyomiRomaji: 'kane', radical: '金 (Metal)', strokeCount: 8, compoundWord: '金曜日', compoundFurigana: 'きんようび', compoundRomaji: 'kin-yō-bi', compoundMeaningEn: 'Friday', cefr: 'UL1' },
  { kanji: '土', meaningEn: 'Earth / Soil / Saturday', onyomi: 'ド・ト', onyomiRomaji: 'do / to', kunyomi: 'つち', kunyomiRomaji: 'tsuchi', radical: '土 (Earth)', strokeCount: 3, compoundWord: '土曜日', compoundFurigana: 'どようび', compoundRomaji: 'do-yō-bi', compoundMeaningEn: 'Saturday', cefr: 'UL1' },
  { kanji: '人', meaningEn: 'Person / Human', onyomi: 'ジン・ニン', onyomiRomaji: 'jin / nin', kunyomi: 'ひと', kunyomiRomaji: 'hito', radical: '人 (Person)', strokeCount: 2, compoundWord: '日本人', compoundFurigana: 'にほんじん', compoundRomaji: 'Ni-hon-jin', compoundMeaningEn: 'Japanese person', cefr: 'UL1' },
  { kanji: '口', meaningEn: 'Mouth / Entrance / Exit', onyomi: 'コウ・ク', onyomiRomaji: 'kō / ku', kunyomi: 'くち', kunyomiRomaji: 'kuchi', radical: '口 (Mouth)', strokeCount: 3, compoundWord: '出口・入口', compoundFurigana: 'でぐち・いりぐち', compoundRomaji: 'de-guchi / iri-guchi', compoundMeaningEn: 'Exit / Entrance', cefr: 'UL1' },
  { kanji: '山', meaningEn: 'Mountain', onyomi: 'サン・ザン', onyomiRomaji: 'san / zan', kunyomi: 'やま', kunyomiRomaji: 'yama', radical: '山 (Mountain)', strokeCount: 3, compoundWord: '富士山', compoundFurigana: 'ふじさん', compoundRomaji: 'Fuji-san', compoundMeaningEn: 'Mount Fuji', cefr: 'UL2' },
  { kanji: '川', meaningEn: 'River / Stream', onyomi: 'セン', onyomiRomaji: 'sen', kunyomi: 'かわ', kunyomiRomaji: 'kawa', radical: '川 (River)', strokeCount: 3, compoundWord: '河川', compoundFurigana: 'かせん', compoundRomaji: 'ka-sen', compoundMeaningEn: 'Rivers', cefr: 'UL2' },
  { kanji: '田', meaningEn: 'Rice Field', onyomi: 'デン', onyomiRomaji: 'den', kunyomi: 'た・だ', kunyomiRomaji: 'ta / da', radical: '田 (Field)', strokeCount: 5, compoundWord: '田中さん', compoundFurigana: 'たなかさん', compoundRomaji: 'Ta-naka-san', compoundMeaningEn: 'Mr./Ms. Tanaka', cefr: 'UL2' },
  { kanji: '目', meaningEn: 'Eye / Item', onyomi: 'モク・ボク', onyomiRomaji: 'moku / boku', kunyomi: 'め', kunyomiRomaji: 'me', radical: '目 (Eye)', strokeCount: 5, compoundWord: '目的', compoundFurigana: 'もくてき', compoundRomaji: 'moku-teki', compoundMeaningEn: 'Purpose / Goal', cefr: 'A1' },
  { kanji: '耳', meaningEn: 'Ear / Hearing', onyomi: 'ジ', onyomiRomaji: 'ji', kunyomi: 'みみ', kunyomiRomaji: 'mimi', radical: '耳 (Ear)', strokeCount: 6, compoundWord: '耳鼻科', compoundFurigana: 'じびか', compoundRomaji: 'ji-bi-ka', compoundMeaningEn: 'ENT Clinic', cefr: 'A1' },
  { kanji: '手', meaningEn: 'Hand', onyomi: 'シュ', onyomiRomaji: 'shu', kunyomi: 'て', kunyomiRomaji: 'te', radical: '手 (Hand)', strokeCount: 4, compoundWord: 'お手洗い', compoundFurigana: 'おてあらい', compoundRomaji: 'o-te-arai', compoundMeaningEn: 'Restroom', cefr: 'UL1' },
  { kanji: '足', meaningEn: 'Foot / Leg / Sufficient', onyomi: 'ソク', onyomiRomaji: 'soku', kunyomi: 'あし・たりる', kunyomiRomaji: 'ashi / tariru', radical: '足 (Foot)', strokeCount: 7, compoundWord: '満足', compoundFurigana: 'まんぞく', compoundRomaji: 'man-zoku', compoundMeaningEn: 'Satisfaction', cefr: 'A1' },
  { kanji: '力', meaningEn: 'Power / Strength / Ability', onyomi: 'リョク・リキ', onyomiRomaji: 'ryoku / riki', kunyomi: 'ちから', kunyomiRomaji: 'chikara', radical: '力 (Power)', strokeCount: 2, compoundWord: '協力', compoundFurigana: 'きょうりょく', compoundRomaji: 'kyō-ryoku', compoundMeaningEn: 'Cooperation', cefr: 'A2' },
  { kanji: '学', meaningEn: 'Study / Learning / Science', onyomi: 'ガク', onyomiRomaji: 'gaku', kunyomi: 'まなぶ', kunyomiRomaji: 'manabu', radical: '子 (Child)', strokeCount: 8, compoundWord: '大学・学生', compoundFurigana: 'だいがく・がくせい', compoundRomaji: 'dai-gaku / gaku-sei', compoundMeaningEn: 'University / Student', cefr: 'A1' },
  { kanji: '生', meaningEn: 'Life / Birth / Raw', onyomi: 'セイ・ショウ', onyomiRomaji: 'sei / shō', kunyomi: 'いきる・うまれる', kunyomiRomaji: 'ikiru / umareru', radical: '生 (Life)', strokeCount: 5, compoundWord: '先生・生活', compoundFurigana: 'せんせい・せいかつ', compoundRomaji: 'sen-sei / sei-katsu', compoundMeaningEn: 'Teacher / Daily life', cefr: 'A1' },
  { kanji: '先', meaningEn: 'Ahead / Previous / Future', onyomi: 'セン', onyomiRomaji: 'sen', kunyomi: 'さき', kunyomiRomaji: 'saki', radical: '儿 (Legs)', strokeCount: 6, compoundWord: '先生', compoundFurigana: 'せんせい', compoundRomaji: 'sen-sei', compoundMeaningEn: 'Teacher / Doctor', cefr: 'UL1' },
  { kanji: '私', meaningEn: 'I / Private', onyomi: 'シ', onyomiRomaji: 'shi', kunyomi: 'わたし・わたくし', kunyomiRomaji: 'watashi / watakushi', radical: '禾 (Grain)', strokeCount: 7, compoundWord: '私たち', compoundFurigana: 'わたしたち', compoundRomaji: 'watashi-tachi', compoundMeaningEn: 'We / Us', cefr: 'UL1' },
  { kanji: '食', meaningEn: 'Eat / Food / Meal', onyomi: 'ショク', onyomiRomaji: 'shoku', kunyomi: 'たべる', kunyomiRomaji: 'taberu', radical: '食 (Food)', strokeCount: 9, compoundWord: '食事・和食', compoundFurigana: 'しょくじ・わしょく', compoundRomaji: 'shoku-ji / wa-shoku', compoundMeaningEn: 'Meal / Japanese cuisine', cefr: 'UL2' },
  { kanji: '飲', meaningEn: 'Drink / Beverage', onyomi: 'イン', onyomiRomaji: 'in', kunyomi: 'のむ', kunyomiRomaji: 'nomu', radical: '食 (Food)', strokeCount: 12, compoundWord: '飲み物', compoundFurigana: 'のみもの', compoundRomaji: 'nomi-mono', compoundMeaningEn: 'Beverage / Drink', cefr: 'UL2' },
  { kanji: '行', meaningEn: 'Go / Conduct / Bank', onyomi: 'コウ・ギョウ', onyomiRomaji: 'kō / gyō', kunyomi: 'いく・おこなう', kunyomiRomaji: 'iku / okonau', radical: '行 (Go)', strokeCount: 6, compoundWord: '銀行・旅行', compoundFurigana: 'ぎんこう・りょこう', compoundRomaji: 'gin-kō / ryo-kō', compoundMeaningEn: 'Bank / Travel', cefr: 'A1' },
  { kanji: '駅', meaningEn: 'Train Station', onyomi: 'エキ', onyomiRomaji: 'eki', kunyomi: '—', kunyomiRomaji: 'eki', radical: '馬 (Horse)', strokeCount: 14, compoundWord: '東京駅', compoundFurigana: 'とうきょうえき', compoundRomaji: 'Tō-kyō-eki', compoundMeaningEn: 'Tokyo Station', cefr: 'UL1' }
];

// Complete 46 Gojūon Hiragana + Katakana pairs + Dakuon/Handakuon/Yōon/Sokuon/Chōonpu = 52 Kana items
export const COMPLETE_JAPANESE_KANA_ALPHABET: AlphabetLetterEntry[] = [
  // A-row (あ行 · Vowels)
  { letter: 'あ', uppercase: 'あ', lowercase: 'ア', letterName: 'あ (Hiragana) · ア (Katakana) · A', phoneticName: 'AH', ipa: '/ä/', pronunciationRule: 'Pure open vowel /ä/. Hiragana あ comes from 安; Katakana ア comes from 阿.', exampleWordNative: 'ありがとう', exampleWordPhonetic: 'a-ri-ga-tō', exampleWordEn: 'Thank you', letterCategory: 'vowel' },
  { letter: 'い', uppercase: 'い', lowercase: 'イ', letterName: 'い (Hiragana) · イ (Katakana) · I', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'High front vowel /i/. Hiragana い from 以; Katakana イ from 伊.', exampleWordNative: 'いくらですか', exampleWordPhonetic: 'i-ku-ra de-su ka', exampleWordEn: 'How much is it?', letterCategory: 'vowel' },
  { letter: 'う', uppercase: 'う', lowercase: 'ウ', letterName: 'う (Hiragana) · ウ (Katakana) · U', phoneticName: 'OO (unrounded)', ipa: '/ɯ/', pronunciationRule: 'Unrounded high back vowel /ɯ/ pronounced with relaxed, flat lips.', exampleWordNative: 'うれしい', exampleWordPhonetic: 'u-re-shii', exampleWordEn: 'Happy / Glad', letterCategory: 'vowel' },
  { letter: 'え', uppercase: 'え', lowercase: 'エ', letterName: 'え (Hiragana) · エ (Katakana) · E', phoneticName: 'EH', ipa: '/e/', pronunciationRule: 'Pure mid-front vowel /e/ without off-glide.', exampleWordNative: '駅 (えき)', exampleWordPhonetic: 'e-ki', exampleWordEn: 'Train station', letterCategory: 'vowel' },
  { letter: 'お', uppercase: 'お', lowercase: 'オ', letterName: 'お (Hiragana) · オ (Katakana) · O', phoneticName: 'OH', ipa: '/o/', pronunciationRule: 'Pure mid-back vowel /o/.', exampleWordNative: 'お願いします', exampleWordPhonetic: 'o-ne-ga-i-shi-ma-su', exampleWordEn: 'Please (request)', letterCategory: 'vowel' },

  // Ka-row (か行)
  { letter: 'か', uppercase: 'か', lowercase: 'カ', letterName: 'か · カ (Ka)', phoneticName: 'KAH', ipa: '/ka/', pronunciationRule: 'Voiceless velar /k/ + /a/; sentence-final question particle か.', exampleWordNative: '家族 (かぞく)', exampleWordPhonetic: 'ka-zo-ku', exampleWordEn: 'Family', letterCategory: 'consonant' },
  { letter: 'き', uppercase: 'き', lowercase: 'キ', letterName: 'き · キ (Ki)', phoneticName: 'KEE', ipa: '/kʲi/', pronunciationRule: 'Palatalized /kʲi/. Combines with small ゃ/ゅ/ょ for きゃ/きゅ/きょ.', exampleWordNative: 'きっぷ (切符)', exampleWordPhonetic: 'kip-pu', exampleWordEn: 'Ticket', letterCategory: 'consonant' },
  { letter: 'く', uppercase: 'く', lowercase: 'ク', letterName: 'く · ク (Ku)', phoneticName: 'KOO', ipa: '/kɯ/', pronunciationRule: 'Velar /k/ + unrounded /ɯ/.', exampleWordNative: '薬 (くすり)', exampleWordPhonetic: 'ku-su-ri', exampleWordEn: 'Medicine', letterCategory: 'consonant' },
  { letter: 'け', uppercase: 'け', lowercase: 'ケ', letterName: 'け · ケ (Ke)', phoneticName: 'KEH', ipa: '/ke/', pronunciationRule: 'Velar /k/ + /e/.', exampleWordNative: '警察 (けいさつ)', exampleWordPhonetic: 'kei-sa-tsu', exampleWordEn: 'Police', letterCategory: 'consonant' },
  { letter: 'こ', uppercase: 'こ', lowercase: 'コ', letterName: 'こ · コ (Ko)', phoneticName: 'KOH', ipa: '/ko/', pronunciationRule: 'Velar /k/ + /o/.', exampleWordNative: 'こんにちは / コーヒー', exampleWordPhonetic: 'kon-ni-chi-wa / kō-hī', exampleWordEn: 'Hello / Coffee', letterCategory: 'consonant' },

  // Sa-row (さ行)
  { letter: 'さ', uppercase: 'さ', lowercase: 'サ', letterName: 'さ · サ (Sa)', phoneticName: 'SAH', ipa: '/sa/', pronunciationRule: 'Crisp voiceless alveolar sibilant /sa/.', exampleWordNative: '桜 (さくら)', exampleWordPhonetic: 'sa-ku-ra', exampleWordEn: 'Cherry blossom', letterCategory: 'consonant' },
  { letter: 'し', uppercase: 'し', lowercase: 'シ', letterName: 'し · シ (Shi)', phoneticName: 'SHEE', ipa: '/ɕi/', pronunciationRule: 'Alveolo-palatal "shi" (/ɕi/), never "si". In Katakana シ strokes rise from bottom-left.', exampleWordNative: '新幹線 (しんかんせん)', exampleWordPhonetic: 'shin-kan-sen', exampleWordEn: 'Bullet train', letterCategory: 'consonant' },
  { letter: 'す', uppercase: 'す', lowercase: 'ス', letterName: 'す · ス (Su)', phoneticName: 'SOO', ipa: '/sɯ/', pronunciationRule: 'Sibilant /sɯ/; vowel /ɯ/ often devoices at word end in です (desu → des).', exampleWordNative: 'すみません', exampleWordPhonetic: 'su-mi-ma-sen', exampleWordEn: 'Excuse me / Sorry', letterCategory: 'consonant' },
  { letter: 'せ', uppercase: 'せ', lowercase: 'セ', letterName: 'せ · セ (Se)', phoneticName: 'SEH', ipa: '/se/', pronunciationRule: 'Voiceless sibilant /se/.', exampleWordNative: '先生 (せんせい)', exampleWordPhonetic: 'sen-sei', exampleWordEn: 'Teacher / Doctor', letterCategory: 'consonant' },
  { letter: 'そ', uppercase: 'そ', lowercase: 'ソ', letterName: 'そ · ソ (So)', phoneticName: 'SOH', ipa: '/so/', pronunciationRule: 'Voiceless sibilant /so/. In Katakana ソ strokes fall from top-right (contrast with ン).', exampleWordNative: 'そうですね', exampleWordPhonetic: 'sō de-su ne', exampleWordEn: 'That is right / Indeed', letterCategory: 'consonant' },

  // Ta-row (た行)
  { letter: 'た', uppercase: 'た', lowercase: 'タ', letterName: 'た · タ (Ta)', phoneticName: 'TAH', ipa: '/ta/', pronunciationRule: 'Unaspirated alveolar /ta/.', exampleWordNative: '助けて / タクシー', exampleWordPhonetic: 'ta-su-ke-te / ta-ku-shī', exampleWordEn: 'Help! / Taxi', letterCategory: 'consonant' },
  { letter: 'ち', uppercase: 'ち', lowercase: 'チ', letterName: 'ち · チ (Chi)', phoneticName: 'CHEE', ipa: '/tɕi/', pronunciationRule: 'Alveolo-palatal affricate "chi" (/tɕi/), never "ti".', exampleWordNative: '地下鉄 (ちかてつ)', exampleWordPhonetic: 'chi-ka-te-tsu', exampleWordEn: 'Subway / Metro', letterCategory: 'consonant' },
  { letter: 'つ', uppercase: 'つ', lowercase: 'ツ', letterName: 'つ · ツ (Tsu)', phoneticName: 'TSOO', ipa: '/tsɯ/', pronunciationRule: 'Dental affricate "tsu" (/tsɯ/). Small っ/ッ marks a double consonant pause.', exampleWordNative: '次 (つぎ)', exampleWordPhonetic: 'tsu-gi', exampleWordEn: 'Next (station/stop)', letterCategory: 'consonant' },
  { letter: 'て', uppercase: 'て', lowercase: 'テ', letterName: 'て · テ (Te)', phoneticName: 'TEH', ipa: '/te/', pronunciationRule: 'Unaspirated /te/; forms the essential verb te-form (〜て下さい).', exampleWordNative: '手伝う (てつだう)', exampleWordPhonetic: 'te-tsu-da-u', exampleWordEn: 'To help / assist', letterCategory: 'consonant' },
  { letter: 'と', uppercase: 'と', lowercase: 'ト', letterName: 'と · ト (To)', phoneticName: 'TOH', ipa: '/to/', pronunciationRule: 'Unaspirated /to/; also the particle "and / with" (と).', exampleWordNative: '東京 / トイレ', exampleWordPhonetic: 'Tō-kyō / to-i-re', exampleWordEn: 'Tokyo / Restroom', letterCategory: 'consonant' },

  // Na-row (な行)
  { letter: 'な', uppercase: 'な', lowercase: 'ナ', letterName: 'な · ナ (Na)', phoneticName: 'NAH', ipa: '/na/', pronunciationRule: 'Alveolar nasal /na/.', exampleWordNative: '名前 (なまえ)', exampleWordPhonetic: 'na-ma-e', exampleWordEn: 'Name', letterCategory: 'consonant' },
  { letter: 'に', uppercase: 'に', lowercase: 'ニ', letterName: 'に · ニ (Ni)', phoneticName: 'NEE', ipa: '/ɲi/', pronunciationRule: 'Palatalized nasal /ɲi/; also destination/time particle に.', exampleWordNative: '日本 (にほん)', exampleWordPhonetic: 'Ni-hon', exampleWordEn: 'Japan', letterCategory: 'consonant' },
  { letter: 'ぬ', uppercase: 'ぬ', lowercase: 'ヌ', letterName: 'ぬ · ヌ (Nu)', phoneticName: 'NOO', ipa: '/nɯ/', pronunciationRule: 'Nasal /nɯ/.', exampleWordNative: '犬 (いぬ)', exampleWordPhonetic: 'i-nu', exampleWordEn: 'Dog', letterCategory: 'consonant' },
  { letter: 'ね', uppercase: 'ね', lowercase: 'ネ', letterName: 'ね · ネ (Ne)', phoneticName: 'NEH', ipa: '/ne/', pronunciationRule: 'Nasal /ne/; sentence-final rapport particle ね ("isn’t it?").', exampleWordNative: '熱 (ねつ)', exampleWordPhonetic: 'ne-tsu', exampleWordEn: 'Fever', letterCategory: 'consonant' },
  { letter: 'の', uppercase: 'の', lowercase: 'ノ', letterName: 'の · ノ (No)', phoneticName: 'NOH', ipa: '/no/', pronunciationRule: 'Nasal /no/; essential possessive/linking particle の ("of / ’s").', exampleWordNative: '飲み物 (のみもの)', exampleWordPhonetic: 'no-mi-mo-no', exampleWordEn: 'Drink / Beverage', letterCategory: 'consonant' },

  // Ha-row (は行)
  { letter: 'は', uppercase: 'は', lowercase: 'ハ', letterName: 'は · ハ (Ha / particle Wa)', phoneticName: 'HAH (WA)', ipa: '/ha/ ~ /wa/', pronunciationRule: 'Pronounced /ha/ in words (はい hai), but pronounced /wa/ when used as the topic particle は!', exampleWordNative: 'はい / 私は', exampleWordPhonetic: 'ha-i / wa-ta-shi wa', exampleWordEn: 'Yes / As for me', letterCategory: 'consonant' },
  { letter: 'ひ', uppercase: 'ひ', lowercase: 'ヒ', letterName: 'ひ · ヒ (Hi)', phoneticName: 'HEE', ipa: '/çi/', pronunciationRule: 'Palatal fricative /çi/ like the "h" in English "huge".', exampleWordNative: '左 (ひだり)', exampleWordPhonetic: 'hi-da-ri', exampleWordEn: 'Left', letterCategory: 'consonant' },
  { letter: 'ふ', uppercase: 'ふ', lowercase: 'フ', letterName: 'ふ · フ (Fu)', phoneticName: 'FOO (bilabial)', ipa: '/ɸɯ/', pronunciationRule: 'Bilabial fricative /ɸɯ/: blow air gently between both lips without biting the lower lip.', exampleWordNative: '富士山 (ふじさん)', exampleWordPhonetic: 'Fu-ji-san', exampleWordEn: 'Mount Fuji', letterCategory: 'consonant' },
  { letter: 'へ', uppercase: 'へ', lowercase: 'ヘ', letterName: 'へ · ヘ (He / particle E)', phoneticName: 'HEH (EH)', ipa: '/he/ ~ /e/', pronunciationRule: 'Pronounced /he/ in words (部屋 heya), but pronounced /e/ as the direction particle へ ("toward").', exampleWordNative: '部屋 / 東京へ', exampleWordPhonetic: 'he-ya / Tō-kyō e', exampleWordEn: 'Room / Toward Tokyo', letterCategory: 'consonant' },
  { letter: 'ほ', uppercase: 'ほ', lowercase: 'ホ', letterName: 'ほ · ホ (Ho)', phoneticName: 'HOH', ipa: '/ho/', pronunciationRule: 'Glottal /ho/.', exampleWordNative: 'ホテル / 本', exampleWordPhonetic: 'ho-te-ru / hon', exampleWordEn: 'Hotel / Book', letterCategory: 'consonant' },

  // Ma-row (ま行)
  { letter: 'ま', uppercase: 'ま', lowercase: 'マ', letterName: 'ま · マ (Ma)', phoneticName: 'MAH', ipa: '/ma/', pronunciationRule: 'Bilabial nasal /ma/.', exampleWordNative: 'まっすぐ', exampleWordPhonetic: 'mas-su-gu', exampleWordEn: 'Straight ahead', letterCategory: 'consonant' },
  { letter: 'み', uppercase: 'み', lowercase: 'ミ', letterName: 'み · ミ (Mi)', phoneticName: 'MEE', ipa: '/mʲi/', pronunciationRule: 'Bilabial nasal /mʲi/.', exampleWordNative: '水 (みず) / 右', exampleWordPhonetic: 'mi-zu / mi-gi', exampleWordEn: 'Water / Right', letterCategory: 'consonant' },
  { letter: 'む', uppercase: 'む', lowercase: 'ム', letterName: 'む · ム (Mu)', phoneticName: 'MOO', ipa: '/mɯ/', pronunciationRule: 'Bilabial nasal /mɯ/.', exampleWordNative: '無料 (むりょう)', exampleWordPhonetic: 'mu-ryō', exampleWordEn: 'Free of charge', letterCategory: 'consonant' },
  { letter: 'め', uppercase: 'め', lowercase: 'メ', letterName: 'め · メ (Me)', phoneticName: 'MEH', ipa: '/me/', pronunciationRule: 'Bilabial nasal /me/.', exampleWordNative: 'メニュー / 名刺', exampleWordPhonetic: 'me-nyū / mei-shi', exampleWordEn: 'Menu / Business card', letterCategory: 'consonant' },
  { letter: 'も', uppercase: 'も', lowercase: 'モ', letterName: 'も · モ (Mo)', phoneticName: 'MOH', ipa: '/mo/', pronunciationRule: 'Bilabial nasal /mo/; inclusive particle も ("also / too").', exampleWordNative: 'もう一度', exampleWordPhonetic: 'mō i-chi-do', exampleWordEn: 'Once more', letterCategory: 'consonant' },

  // Ya-row (や行)
  { letter: 'や', uppercase: 'や', lowercase: 'ヤ', letterName: 'や · ヤ (Ya)', phoneticName: 'YAH', ipa: '/ja/', pronunciationRule: 'Palatal glide /ja/.', exampleWordNative: '薬局 (やっきょく)', exampleWordPhonetic: 'yak-kyo-ku', exampleWordEn: 'Pharmacy', letterCategory: 'consonant' },
  { letter: 'ゆ', uppercase: 'ゆ', lowercase: 'ユ', letterName: 'ゆ · ユ (Yu)', phoneticName: 'YOO', ipa: '/jɯ/', pronunciationRule: 'Palatal glide /jɯ/.', exampleWordNative: 'ゆっくり', exampleWordPhonetic: 'yuk-ku-ri', exampleWordEn: 'Slowly', letterCategory: 'consonant' },
  { letter: 'よ', uppercase: 'よ', lowercase: 'ヨ', letterName: 'よ · ヨ (Yo)', phoneticName: 'YOH', ipa: '/jo/', pronunciationRule: 'Palatal glide /jo/; emphatic particle よ.', exampleWordNative: '予約 (よやく)', exampleWordPhonetic: 'yo-ya-ku', exampleWordEn: 'Reservation', letterCategory: 'consonant' },

  // Ra-row (ら行)
  { letter: 'ら', uppercase: 'ら', lowercase: 'ラ', letterName: 'ら · ラ (Ra)', phoneticName: 'RAH', ipa: '/ɾa/', pronunciationRule: 'Single alveolar tap /ɾa/ between English "r", "l", and "d".', exampleWordNative: '来週 / ラーメン', exampleWordPhonetic: 'rai-shū / rā-men', exampleWordEn: 'Next week / Ramen', letterCategory: 'consonant' },
  { letter: 'り', uppercase: 'り', lowercase: 'リ', letterName: 'り · リ (Ri)', phoneticName: 'REE', ipa: '/ɾʲi/', pronunciationRule: 'Alveolar tap /ɾʲi/.', exampleWordNative: '旅行 (りょこう)', exampleWordPhonetic: 'ryo-kō', exampleWordEn: 'Travel / Trip', letterCategory: 'consonant' },
  { letter: 'る', uppercase: 'る', lowercase: 'ル', letterName: 'る · ル (Ru)', phoneticName: 'ROO', ipa: '/ɾɯ/', pronunciationRule: 'Alveolar tap /ɾɯ/; dictionary ending of Ichidan/Godan verbs.', exampleWordNative: '見る (みる)', exampleWordPhonetic: 'mi-ru', exampleWordEn: 'To see / look', letterCategory: 'consonant' },
  { letter: 'れ', uppercase: 'れ', lowercase: 'レ', letterName: 'れ · レ (Re)', phoneticName: 'REH', ipa: '/ɾe/', pronunciationRule: 'Alveolar tap /ɾe/.', exampleWordNative: '歴史 / レストラン', exampleWordPhonetic: 're-ki-shi / re-su-to-ran', exampleWordEn: 'History / Restaurant', letterCategory: 'consonant' },
  { letter: 'ろ', uppercase: 'ろ', lowercase: 'ロ', letterName: 'ろ · ロ (Ro)', phoneticName: 'ROH', ipa: '/ɾo/', pronunciationRule: 'Alveolar tap /ɾo/.', exampleWordNative: 'よろしく', exampleWordPhonetic: 'yo-ro-shi-ku', exampleWordEn: 'Pleased to meet you', letterCategory: 'consonant' },

  // Wa-row & Moraic N (わ行・ん)
  { letter: 'わ', uppercase: 'わ', lowercase: 'ワ', letterName: 'わ · ワ (Wa)', phoneticName: 'WAH', ipa: '/wa/', pronunciationRule: 'Unrounded labio-velar glide /wa/.', exampleWordNative: '私 (わたし) / 和食', exampleWordPhonetic: 'wa-ta-shi / wa-sho-ku', exampleWordEn: 'I / Japanese food', letterCategory: 'consonant' },
  { letter: 'を', uppercase: 'を', lowercase: 'ヲ', letterName: 'を · ヲ (Wo / particle O)', phoneticName: 'OH (object particle)', ipa: '/o/', pronunciationRule: 'Exclusively marks the direct object of a verb (水を飲む mizu o nomu); pronounced /o/.', exampleWordNative: 'お水をください', exampleWordPhonetic: 'o-mi-zu o ku-da-sa-i', exampleWordEn: 'Water, please', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ん', uppercase: 'ん', lowercase: 'ン', letterName: 'ん · ン (Moraic N)', phoneticName: 'N / M / NG (1 beat)', ipa: '/ɴ/ ~ /m/ ~ /ŋ/', pronunciationRule: 'Full 1-beat moraic nasal: /m/ before b/p/m, /n/ before d/t/n, /ŋ/ before k/g.', exampleWordNative: '日本 (にほん) / パン', exampleWordPhonetic: 'Ni-hon / pan', exampleWordEn: 'Japan / Bread', isSpecialCharacter: true, letterCategory: 'tone_or_special' },

  // Voiced Dakuon, Handakuon, Sokuon, Yōon & Katakana Long Vowel
  { letter: 'が', uppercase: 'が', lowercase: 'ガ', letterName: '濁音 が・ざ・だ・ば (Dakuon Voiced)', phoneticName: 'GA / ZA / DA / BA', ipa: '/ɡa/ ~ /dza/ ~ /da/ ~ /ba/', pronunciationRule: 'Dakuten (゛) voices K→G, S→Z, T→D, H→B.', exampleWordNative: 'ごちそうさま', exampleWordPhonetic: 'go-chi-sō-sa-ma', exampleWordEn: 'Thanks for the meal', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ぱ', uppercase: 'ぱ', lowercase: 'パ', letterName: '半濁音 ぱ・ぴ・ぷ・ぺ・ぽ (Handakuon P)', phoneticName: 'PA / PI / PU / PE / PO', ipa: '/pa/', pronunciationRule: 'Handakuten circle (゜) turns H-row kana into crisp bilabial /p/ sounds.', exampleWordNative: 'パスポート / 切符 (きっぷ)', exampleWordPhonetic: 'pa-su-pō-to / kip-pu', exampleWordEn: 'Passport / Ticket', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'っ', uppercase: 'っ', lowercase: 'ッ', letterName: '促音 っ・ッ (Sokuon Geminate Stop)', phoneticName: '1-Beat Consonant Hold', ipa: '/Q/', pronunciationRule: 'Small っ/ッ holds the next consonant for one full mora beat (きっぷ kippu vs. きぷ).', exampleWordNative: 'きっぷ / いらっしゃいませ', exampleWordPhonetic: 'kip-pu / i-ras-shai-ma-se', exampleWordEn: 'Ticket / Welcome!', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'きゃ', uppercase: 'きゃ', lowercase: 'キャ', letterName: '拗音 きゃ・きゅ・きょ (Yōon Palatal Kya)', phoneticName: 'KYA / KYU / KYO', ipa: '/kʲa/ ~ /kʲɯ/ ~ /kʲo/', pronunciationRule: 'Combines an i-column kana with small ゃ/ゅ/ょ into a single palatalized mora.', exampleWordNative: '客 (きゃく) / 東京 (とうきょう)', exampleWordPhonetic: 'kya-ku / Tō-kyō', exampleWordEn: 'Guest / Tokyo', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'しゃ', uppercase: 'しゃ', lowercase: 'シャ', letterName: '拗音 しゃ・ちゃ・じゃ (Yōon Sibilant Sha/Cha)', phoneticName: 'SHA / CHA / JA', ipa: '/ɕa/ ~ /tɕa/ ~ /dʑa/', pronunciationRule: 'Combines し/ち/じ with small ゃ/ゅ/ょ into a single alveolo-palatal mora.', exampleWordNative: 'お茶 (おちゃ) / 写真 (しゃしん)', exampleWordPhonetic: 'o-cha / sha-shin', exampleWordEn: 'Green tea / Photograph', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ー', uppercase: 'ー', lowercase: 'ー', letterName: '長音符 ー (Katakana Chōonpu Long Vowel)', phoneticName: '2-Beat Long Vowel', ipa: '/ː/', pronunciationRule: 'Extends the vowel duration by one full mora in Katakana loanwords (コーヒー kōhī).', exampleWordNative: 'コーヒー / カード', exampleWordPhonetic: 'kō-hī / kā-do', exampleWordEn: 'Coffee / Card', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];

// ============================================================================
// 4. KOREAN HANGUL FEATURAL ARCHITECTURE & SYLLABIC BLOCK COMPOSER (한글 모아쓰기)
// ============================================================================
export const KOREAN_CHOSEONG_LIST: Array<{ jamo: string; romaji: string; organName: string }> = [
  { jamo: 'ㄱ', romaji: 'g/k', organName: 'Velar (tongue root blocking throat)' },
  { jamo: 'ㄲ', romaji: 'kk', organName: 'Tense velar (glottalized double ㄱ)' },
  { jamo: 'ㄴ', romaji: 'n', organName: 'Coronal (tongue tip touching upper gum ridge)' },
  { jamo: 'ㄷ', romaji: 'd/t', organName: 'Coronal stop (stroke added to ㄴ)' },
  { jamo: 'ㄸ', romaji: 'tt', organName: 'Tense coronal (glottalized double ㄷ)' },
  { jamo: 'ㄹ', romaji: 'r/l', organName: 'Alveolar flap/liquid (flexing tongue tip)' },
  { jamo: 'ㅁ', romaji: 'm', organName: 'Bilabial nasal (square shape of lips)' },
  { jamo: 'ㅂ', romaji: 'b/p', organName: 'Bilabial stop (strokes added to ㅁ)' },
  { jamo: 'ㅃ', romaji: 'pp', organName: 'Tense bilabial (glottalized double ㅂ)' },
  { jamo: 'ㅅ', romaji: 's/sh', organName: 'Dental sibilant (shape of tooth)' },
  { jamo: 'ㅆ', romaji: 'ss', organName: 'Tense sibilant (glottalized double ㅅ)' },
  { jamo: 'ㅇ', romaji: 'silent (initial)', organName: 'Glottal circle (silent in initial Choseong position)' },
  { jamo: 'ㅈ', romaji: 'j', organName: 'Palatal affricate (stroke added to ㅅ)' },
  { jamo: 'ㅉ', romaji: 'jj', organName: 'Tense palatal (glottalized double ㅈ)' },
  { jamo: 'ㅊ', romaji: 'ch', organName: 'Aspirated palatal (puff of air added to ㅈ)' },
  { jamo: 'ㅋ', romaji: 'k', organName: 'Aspirated velar (puff of air added to ㄱ)' },
  { jamo: 'ㅌ', romaji: 't', organName: 'Aspirated coronal (puff of air added to ㄷ)' },
  { jamo: 'ㅍ', romaji: 'p', organName: 'Aspirated bilabial (puff of air added to ㅂ)' },
  { jamo: 'ㅎ', romaji: 'h', organName: 'Glottal aspirate (breath from throat ㅇ)' }
];

export const KOREAN_JUNGSEONG_LIST: Array<{ jamo: string; romaji: string; placement: 'right' | 'below' | 'wrap' }> = [
  { jamo: 'ㅏ', romaji: 'a', placement: 'right' },
  { jamo: 'ㅐ', romaji: 'ae', placement: 'right' },
  { jamo: 'ㅑ', romaji: 'ya', placement: 'right' },
  { jamo: 'ㅒ', romaji: 'yae', placement: 'right' },
  { jamo: 'ㅓ', romaji: 'eo', placement: 'right' },
  { jamo: 'ㅔ', romaji: 'e', placement: 'right' },
  { jamo: 'ㅕ', romaji: 'yeo', placement: 'right' },
  { jamo: 'ㅖ', romaji: 'ye', placement: 'right' },
  { jamo: 'ㅗ', romaji: 'o', placement: 'below' },
  { jamo: 'ㅘ', romaji: 'wa', placement: 'wrap' },
  { jamo: 'ㅙ', romaji: 'wae', placement: 'wrap' },
  { jamo: 'ㅚ', romaji: 'oe', placement: 'wrap' },
  { jamo: 'ㅛ', romaji: 'yo', placement: 'below' },
  { jamo: 'ㅜ', romaji: 'u', placement: 'below' },
  { jamo: 'ㅝ', romaji: 'wo', placement: 'wrap' },
  { jamo: 'ㅞ', romaji: 'we', placement: 'wrap' },
  { jamo: 'ㅟ', romaji: 'wi', placement: 'wrap' },
  { jamo: 'ㅠ', romaji: 'yu', placement: 'below' },
  { jamo: 'ㅡ', romaji: 'eu', placement: 'below' },
  { jamo: 'ㅢ', romaji: 'ui', placement: 'wrap' },
  { jamo: 'ㅣ', romaji: 'i', placement: 'right' }
];

export const KOREAN_JONGSEONG_BATCHIM_LIST: Array<{ jamo: string; romaji: string; neutralizedSound: string }> = [
  { jamo: '', romaji: '(no Batchim)', neutralizedSound: 'Open CV syllable' },
  { jamo: 'ㄱ', romaji: '-k', neutralizedSound: '[ㄱ -k] Unreleased velar stop' },
  { jamo: 'ㄲ', romaji: '-k', neutralizedSound: '[ㄱ -k] Neutralizes to unreleased [-k]' },
  { jamo: 'ㄳ', romaji: '-k', neutralizedSound: '[ㄱ -k] Cluster reduces to [-k]' },
  { jamo: 'ㄴ', romaji: '-n', neutralizedSound: '[ㄴ -n] Coronal nasal' },
  { jamo: 'ㄵ', romaji: '-n', neutralizedSound: '[ㄴ -n] Cluster reduces to [-n]' },
  { jamo: 'ㄶ', romaji: '-n', neutralizedSound: '[ㄴ -n] Aspirates next stop' },
  { jamo: 'ㄷ', romaji: '-t', neutralizedSound: '[ㄷ -t] Unreleased dental stop' },
  { jamo: 'ㄹ', romaji: '-l', neutralizedSound: '[ㄹ -l] Lateral liquid' },
  { jamo: 'ㄺ', romaji: '-k', neutralizedSound: '[ㄱ -k] Reduces to [-k] (닭 → [닥])' },
  { jamo: 'ㄻ', romaji: '-m', neutralizedSound: '[ㅁ -m] Reduces to [-m] (삶 → [삼])' },
  { jamo: 'ㄼ', romaji: '-p/-l', neutralizedSound: '[ㄹ -l] Reduces to [-l] (여덟 → [여덜])' },
  { jamo: 'ㄽ', romaji: '-l', neutralizedSound: '[ㄹ -l] Reduces to [-l]' },
  { jamo: 'ㄾ', romaji: '-l', neutralizedSound: '[ㄹ -l] Reduces to [-l]' },
  { jamo: 'ㄿ', romaji: '-p', neutralizedSound: '[ㅂ -p] Reduces to [-p]' },
  { jamo: 'ㅀ', romaji: '-l', neutralizedSound: '[ㄹ -l] Aspirates next consonant' },
  { jamo: 'ㅁ', romaji: '-m', neutralizedSound: '[ㅁ -m] Bilabial nasal' },
  { jamo: 'ㅂ', romaji: '-p', neutralizedSound: '[ㅂ -p] Unreleased bilabial stop' },
  { jamo: 'ㅄ', romaji: '-p', neutralizedSound: '[ㅂ -p] Cluster reduces to [-p] (값 → [갑])' },
  { jamo: 'ㅅ', romaji: '-t', neutralizedSound: '[ㄷ -t] Neutralizes to unreleased [-t] (옷 → [옫])' },
  { jamo: 'ㅆ', romaji: '-t', neutralizedSound: '[ㄷ -t] Neutralizes to unreleased [-t] (있다 → [읻따])' },
  { jamo: 'ㅇ', romaji: '-ng', neutralizedSound: '[ㅇ -ng] Velar nasal /-ŋ/ (방 → bang)' },
  { jamo: 'ㅈ', romaji: '-t', neutralizedSound: '[ㄷ -t] Neutralizes to unreleased [-t] (낮 → [낟])' },
  { jamo: 'ㅊ', romaji: '-t', neutralizedSound: '[ㄷ -t] Neutralizes to unreleased [-t] (꽃 → [꼳])' },
  { jamo: 'ㅋ', romaji: '-k', neutralizedSound: '[ㄱ -k] Neutralizes to unreleased [-k] (부엌 → [부억])' },
  { jamo: 'ㅌ', romaji: '-t', neutralizedSound: '[ㄷ -t] Neutralizes to unreleased [-t] (끝 → [끋])' },
  { jamo: 'ㅍ', romaji: '-p', neutralizedSound: '[ㅂ -p] Neutralizes to unreleased [-p] (앞 → [압])' },
  { jamo: 'ㅎ', romaji: '-t', neutralizedSound: '[ㄷ -t] Neutralizes or aspirates next stop (좋다 → [조타])' }
];

/**
 * Composes an initial Choseong (초성), medial Jungseong (중성), and optional final Batchim Jongseong (종성)
 * into a single Unicode Hangul syllable block (`가`–`힣`, U+AC00..U+D7A3) with full phonological explanation.
 */
export function composeHangulSyllableBlock(
  choseong: string,
  jungseong: string,
  jongseong = ''
): {
  syllable: string;
  romaji: string;
  blockFormula: string;
  placementType: string;
  batchimRule: string;
  liaisonExample: string;
} {
  const cIdx = KOREAN_CHOSEONG_LIST.findIndex((c) => c.jamo === choseong);
  const vIdx = KOREAN_JUNGSEONG_LIST.findIndex((v) => v.jamo === jungseong);
  const fIdx = KOREAN_JONGSEONG_BATCHIM_LIST.findIndex((f) => f.jamo === jongseong);

  const safeC = cIdx >= 0 ? cIdx : 0;
  const safeV = vIdx >= 0 ? vIdx : 0;
  const safeF = fIdx >= 0 ? fIdx : 0;

  const codePoint = 0xac00 + safeC * 588 + safeV * 28 + safeF;
  const syllable = String.fromCharCode(codePoint);

  const cObj = KOREAN_CHOSEONG_LIST[safeC];
  const vObj = KOREAN_JUNGSEONG_LIST[safeV];
  const fObj = KOREAN_JONGSEONG_BATCHIM_LIST[safeF];

  const initRomaji = cObj.jamo === 'ㅇ' ? '' : cObj.romaji.split('/')[0];
  const finalRomaji = fObj.jamo ? fObj.romaji.replace('-', '') : '';
  const romaji = `${initRomaji}${vObj.romaji}${finalRomaji}`;

  const blockFormula = fObj.jamo
    ? `${cObj.jamo} (초성 Initial) + ${vObj.jamo} (중성 Vowel) + ${fObj.jamo} (종성 Batchim) = ${syllable}`
    : `${cObj.jamo} (초성 Initial) + ${vObj.jamo} (중성 Vowel) = ${syllable}`;

  const placementType =
    vObj.placement === 'right'
      ? fObj.jamo
        ? 'Left-Right CV + Bottom Batchim (CVC)'
        : 'Left-Right Horizontal Assembly (CV)'
      : vObj.placement === 'below'
        ? fObj.jamo
          ? 'Top-Middle-Bottom Vertical Stack (CVC)'
          : 'Top-Bottom Vertical Stack (CV)'
        : fObj.jamo
          ? 'Wrap-Around Compound Vowel + Bottom Batchim (CVC)'
          : 'Wrap-Around Compound Vowel Assembly (CV)';

  const liaisonSyllable = fObj.jamo
    ? `${syllable}이 → [${composeHangulSyllableBlock(cObj.jamo, vObj.jamo, '').syllable}${
        KOREAN_CHOSEONG_LIST.some((c) => c.jamo === fObj.jamo) && fObj.jamo !== 'ㅇ'
          ? composeHangulSyllableBlock(fObj.jamo, 'ㅣ', '').syllable
          : '이'
      }] (연음 Yeon-eum Liaison)`
    : `${syllable}는 (Direct Topic Particle Attachment)`;

  return {
    syllable,
    romaji,
    blockFormula,
    placementType,
    batchimRule: fObj.neutralizedSound,
    liaisonExample: liaisonSyllable
  };
}

export const KOREAN_BATCHIM_SEVEN_RULES = [
  { sound: '[ㄱ -k]', batchimLetters: 'ㄱ, ㅋ, ㄲ (and ㄳ, ㄺ)', example: '한국 (Han-guk), 부엌 → [부억], 밖 → [박]' },
  { sound: '[ㄴ -n]', batchimLetters: 'ㄴ (and ㄵ, ㄶ)', example: '산 (san · mountain), 앉다 → [안따]' },
  { sound: '[ㄷ -t]', batchimLetters: 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ', example: '옷 (ot · clothes) → [옫], 꽃 (kkot · flower) → [꼳]' },
  { sound: '[ㄹ -l]', batchimLetters: 'ㄹ (and ㄼ, ㄽ, ㄾ, ㅀ)', example: '물 (mul · water), 길 (gil · road)' },
  { sound: '[ㅁ -m]', batchimLetters: 'ㅁ (and ㄻ)', example: '마음 (ma-eum · heart), 삶 (salm · life) → [삼]' },
  { sound: '[ㅂ -p]', batchimLetters: 'ㅂ, ㅍ (and ㅄ, ㄿ)', example: '밥 (bap · rice), 앞 (ap · front) → [압], 값 → [갑]' },
  { sound: '[ㅇ -ng]', batchimLetters: 'ㅇ (final velar nasal only)', example: '사랑 (sa-rang · love), 강 (gang · river)' }
];

// ============================================================================
// 5. COMPLETE CHINESE HANYU PINYIN (23 INITIALS + 24 FINALS + 5 TONES/SANDHI)
//    & 20 ESSENTIAL HANZI SEMANTIC RADICALS (汉字部首与六书结构)
// ============================================================================
export interface ChineseHanziRadicalEntry {
  radical: string;
  pinyin: string;
  meaningEn: string;
  categoryNote: string;
  exampleChars: string;
  compoundWord: string;
  compoundPinyin: string;
  compoundMeaningEn: string;
}

export const CHINESE_HANZI_RADICALS_20: ChineseHanziRadicalEntry[] = [
  { radical: '人 / 亻', pinyin: 'rén', meaningEn: 'Person / Human activity', categoryNote: 'Appears on the left side (单人旁) of characters relating to people, pronouns, and social actions.', exampleChars: '你, 他, 们, 休', compoundWord: '你们 / 休息', compoundPinyin: 'nǐmen / xiūxi', compoundMeaningEn: 'You (plural) / To rest' },
  { radical: '水 / 氵', pinyin: 'shuǐ', meaningEn: 'Water / Liquid / River', categoryNote: 'Three-dot water radical (三点水) on the left of liquids, washing, rivers, and beverages.', exampleChars: '河, 海, 洗, 汤', compoundWord: '洗手间 / 喝汤', compoundPinyin: 'xǐshǒujiān / hē tāng', compoundMeaningEn: 'Restroom / Drink soup' },
  { radical: '口', pinyin: 'kǒu', meaningEn: 'Mouth / Speech / Eating / Question particle', categoryNote: 'Marks eating, drinking, calling, and sentence-final modal particles (吗, 呢, 吧).', exampleChars: '吃, 喝, 吗, 哪', compoundWord: '吃饭 / 你好吗', compoundPinyin: 'chīfàn / nǐ hǎo ma', compoundMeaningEn: 'Eat a meal / How are you?' },
  { radical: '心 / 忄', pinyin: 'xīn', meaningEn: 'Heart / Mind / Emotion / Thought', categoryNote: 'Standing heart (竖心旁 忄) or bottom heart (心) in feelings, memory, and cognition.', exampleChars: '想, 忙, 快, 您', compoundWord: '您 / 快乐', compoundPinyin: 'nín / kuàilè', compoundMeaningEn: 'You (polite) / Happy' },
  { radical: '言 / 讠', pinyin: 'yán', meaningEn: 'Speech / Language / Courtesy', categoryNote: 'Speech radical (言字旁 讠) in speaking, asking, thanking, and language.', exampleChars: '请, 谢, 说, 语', compoundWord: '请问 / 谢谢', compoundPinyin: 'qǐngwèn / xièxie', compoundMeaningEn: 'May I ask / Thank you' },
  { radical: '手 / 扌', pinyin: 'shǒu', meaningEn: 'Hand / Physical Action', categoryNote: 'Hand radical (提手旁 扌) in holding, helping, finding, and carrying.', exampleChars: '找, 打, 护, 提', compoundWord: '护照 / 帮忙', compoundPinyin: 'hùzhào / bāngmáng', compoundMeaningEn: 'Passport / Help' },
  { radical: '女', pinyin: 'nǚ', meaningEn: 'Woman / Family / Maternal kinship', categoryNote: 'Semantic radical in female family members and auspicious characters like 好 (good).', exampleChars: '好, 妈, 姐, 妹', compoundWord: '你好 / 妈妈', compoundPinyin: 'nǐ hǎo / māma', compoundMeaningEn: 'Hello / Mother' },
  { radical: '木', pinyin: 'mù', meaningEn: 'Tree / Wood / Construction', categoryNote: 'Found in trees, furniture, bridges, and buildings.', exampleChars: '林, 森, 桥, 桌', compoundWord: '森林 / 桌子', compoundPinyin: 'sēnlín / zhuōzi', compoundMeaningEn: 'Forest / Table' },
  { radical: '日', pinyin: 'rì', meaningEn: 'Sun / Day / Time / Brightness', categoryNote: 'Indicates time of day, sunlight, clarity, and calendar dates.', exampleChars: '明, 早, 晚, 时', compoundWord: '明天 / 早上', compoundPinyin: 'míngtiān / zǎoshang', compoundMeaningEn: 'Tomorrow / Morning' },
  { radical: '月', pinyin: 'yuè', meaningEn: 'Moon / Month / Body organ', categoryNote: 'Represents calendar months/time (期) or flesh/body parts (朋, 胃, 服).', exampleChars: '期, 朋, 服, 脑', compoundWord: '朋友 / 星期', compoundPinyin: 'péngyou / xīngqī', compoundMeaningEn: 'Friend / Week' },
  { radical: '火 / 灬', pinyin: 'huǒ', meaningEn: 'Fire / Heat / Cooking', categoryNote: 'Left fire (火) or four-dot bottom fire (四点底 灬) in cooking and warmth.', exampleChars: '热, 烧, 烤, 灯', compoundWord: '热水 / 发烧', compoundPinyin: 'rèshuǐ / fāshāo', compoundMeaningEn: 'Hot water / Fever' },
  { radical: '土', pinyin: 'tǔ', meaningEn: 'Earth / Land / Place / City', categoryNote: 'Marks locations, ground, city walls, and sitting.', exampleChars: '地, 城, 坐, 场', compoundWord: '地铁 / 机场', compoundPinyin: 'dìtiě / jīchǎng', compoundMeaningEn: 'Subway / Airport' },
  { radical: '金 / 钅', pinyin: 'jīn', meaningEn: 'Metal / Money / Tools', categoryNote: 'Metal radical (金字旁 钅) in coins, keys, clocks, and rail.', exampleChars: '钱, 铁, 钟, 银', compoundWord: '多少钱 / 银行', compoundPinyin: 'duōshao qián / yínháng', compoundMeaningEn: 'How much money / Bank' },
  { radical: '食 / 饣', pinyin: 'shí', meaningEn: 'Food / Meal / Nourishment', categoryNote: 'Food radical (食字旁 饣) in cooked rice, noodles, dumplings, and restaurants.', exampleChars: '饭, 馆, 饿, 饺', compoundWord: '饭馆 / 饺子', compoundPinyin: 'fànguǎn / jiǎozi', compoundMeaningEn: 'Restaurant / Dumplings' },
  { radical: '辶', pinyin: 'chuò', meaningEn: 'Walking / Road / Movement', categoryNote: 'Road radical (走之底) in going, returning, near/far, and sending.', exampleChars: '这, 那, 远, 近, 送', compoundWord: '这里 / 欢迎', compoundPinyin: 'zhèlǐ / huānyíng', compoundMeaningEn: 'Here / Welcome' },
  { radical: '门', pinyin: 'mén', meaningEn: 'Gate / Door / Enclosure', categoryNote: 'Frames characters related to doors, asking (问), rooms (间), and opening/closing.', exampleChars: '问, 间, 闻, 闭', compoundWord: '房间 / 请问', compoundPinyin: 'fángjiān / qǐngwèn', compoundMeaningEn: 'Room / Excuse me' },
  { radical: '宀', pinyin: 'mián', meaningEn: 'Roof / House / Shelter', categoryNote: 'Roof radical (宝盖头) in home, safety, hotel guests, and family.', exampleChars: '家, 安, 客, 室', compoundWord: '安全 / 不客气', compoundPinyin: 'ānquán / bù kèqi', compoundMeaningEn: 'Safety / You’re welcome' },
  { radical: '艹', pinyin: 'cǎo', meaningEn: 'Grass / Tea / Herbs / Medicine', categoryNote: 'Grass crown (草字头) at the top of tea, medicine, flowers, and vegetables.', exampleChars: '茶, 药, 花, 菜', compoundWord: '喝茶 / 药店', compoundPinyin: 'hē chá / yàodiàn', compoundMeaningEn: 'Drink tea / Pharmacy' },
  { radical: '彳', pinyin: 'chì', meaningEn: 'Step / Street / Going', categoryNote: 'Double-person step radical in streets, going, waiting, and virtue.', exampleChars: '行, 街, 往, 得', compoundWord: '街道 / 旅行', compoundPinyin: 'jiēdào / lǚxíng', compoundMeaningEn: 'Street / Travel' },
  { radical: '钅/贝', pinyin: 'bèi', meaningEn: 'Shell / Trade / Value / Expense', categoryNote: 'Cowrie shell radical (贝) in buying, selling, expensive, and wealth.', exampleChars: '贵, 买, 卖, 费', compoundWord: '太贵了 / 免费', compoundPinyin: 'tài guì le / miǎnfèi', compoundMeaningEn: 'Too expensive / Free' }
];

export const CHINESE_TONE_SANDHI_RULES = [
  {
    ruleTitle: '1. Third-Tone Sandhi (三声变调 · 3rd + 3rd → 2nd + 3rd)',
    formula: 'T3 (214) + T3 (214) → T2 (35) + T3 (214)',
    explanation: 'When two 3rd-tone syllables occur side by side, the first 3rd tone automatically becomes a rising 2nd tone in natural speech, though Pinyin orthography keeps both 3rd-tone marks.',
    examples: '你好 (nǐ hǎo → pronounced ní hǎo) · 可以 (kěyǐ → kéyǐ) · 很好 (hěn hǎo → hén hǎo)'
  },
  {
    ruleTitle: '2. Negation Particle 不 (Bù) Tone Shift',
    formula: '不 (bù · T4) + T4 → bú (T2) + T4',
    explanation: '不 is 4th tone (bù) before 1st, 2nd, and 3rd tones, but shifts to rising 2nd tone (bú) before another 4th-tone syllable.',
    examples: '不客气 (bù kèqi → bú kèqi) · 不是 (bù shì → bú shì) · 不去 (bù qù → bú qù)'
  },
  {
    ruleTitle: '3. Number 一 (Yī) Tone Shift',
    formula: '一 (yī · T1) → yì (T4) before T1/T2/T3; yí (T2) before T4',
    explanation: 'Standalone or ordinal 一 is 1st tone (yī), shifts to 4th tone (yì) before T1/T2/T3, and shifts to 2nd tone (yí) before T4.',
    examples: '一点 (yīdiǎn → yìdiǎn) · 一般 (yībān → yìbān) · 一个 (yī gè → yí gè)'
  },
  {
    ruleTitle: '4. Neutral Tone (轻声 · Qīngshēng)',
    formula: 'Unstressed Short Pitch Tail',
    explanation: 'Grammatical particles (吗, 的, 了), reduplicated kinship words, and second syllables of common words are pronounced lightly and briefly without a tone mark.',
    examples: '谢谢 (xièxie) · 妈妈 (māma) · 先生 (xiānsheng) · 桌子 (zhuōzi)'
  }
];

// Complete Chinese Pinyin Deck: 23 Initials (声母) + 24 Finals (韵母) + 5 Tones = 52 Pinyin entries
export const COMPLETE_CHINESE_PINYIN_ALPHABET: AlphabetLetterEntry[] = [
  // 5 Tones (四声与轻声)
  { letter: 'ā', uppercase: 'Ā', lowercase: 'ā', letterName: '第一声 (1st Tone · High Level 55)', phoneticName: 'AH (high flat)', ipa: '/a˥/', pronunciationRule: 'High, steady, flat pitch (55).', exampleWordNative: '妈妈 (Māma)', exampleWordPhonetic: 'mā-ma', exampleWordEn: 'Mother', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'á', uppercase: 'Á', lowercase: 'á', letterName: '第二声 (2nd Tone · Rising 35)', phoneticName: 'AH? (rising)', ipa: '/a˧˥/', pronunciationRule: 'Rises from mid to high pitch (35) like asking "What?".', exampleWordNative: '茶 (Chá)', exampleWordPhonetic: 'chá', exampleWordEn: 'Tea', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'ǎ', uppercase: 'Ǎ', lowercase: 'ǎ', letterName: '第三声 (3rd Tone · Dipping 214)', phoneticName: 'AH (low dip)', ipa: '/a˨˩˦/', pronunciationRule: 'Dips low and rises (214); becomes 2nd tone before another 3rd tone (nǐ hǎo → ní hǎo).', exampleWordNative: '你好 (Nǐ hǎo)', exampleWordPhonetic: 'nǐ hǎo', exampleWordEn: 'Hello', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'à', uppercase: 'À', lowercase: 'à', letterName: '第四声 (4th Tone · Falling 51)', phoneticName: 'AH! (falling)', ipa: '/a˥˩/', pronunciationRule: 'Sharp, decisive fall from high to low (51).', exampleWordNative: '谢谢 (Xièxie)', exampleWordPhonetic: 'xiè-xie', exampleWordEn: 'Thank you', isSpecialCharacter: true, letterCategory: 'tone_or_special' },
  { letter: 'a (轻声)', uppercase: 'A0', lowercase: 'a', letterName: '轻声 (5th / Neutral Tone)', phoneticName: 'Short light syllable', ipa: '/ə/', pronunciationRule: 'Short, unstressed pitch determined by the preceding tone.', exampleWordNative: '好吗 (Hǎo ma)', exampleWordPhonetic: 'hǎo ma', exampleWordEn: 'Is that okay?', isSpecialCharacter: true, letterCategory: 'tone_or_special' },

  // 23 Pinyin Initials (声母 Shēngmǔ)
  { letter: 'b', uppercase: 'B', lowercase: 'b', letterName: '声母 b (bo · Labial)', phoneticName: 'BO (unaspirated p)', ipa: '/p/', pronunciationRule: 'Unaspirated voiceless bilabial stop /p/ (no puff of air).', exampleWordNative: '不客气 (Bù kèqi)', exampleWordPhonetic: 'bù kè-qi', exampleWordEn: 'You are welcome', letterCategory: 'consonant' },
  { letter: 'p', uppercase: 'P', lowercase: 'p', letterName: '声母 p (po · Aspirated Labial)', phoneticName: 'PO (aspirated pʰ)', ipa: '/pʰ/', pronunciationRule: 'Strongly aspirated bilabial stop /pʰ/ with a crisp burst of air.', exampleWordNative: '朋友 (Péngyou)', exampleWordPhonetic: 'péng-you', exampleWordEn: 'Friend', letterCategory: 'consonant' },
  { letter: 'm', uppercase: 'M', lowercase: 'm', letterName: '声母 m (mo · Bilabial Nasal)', phoneticName: 'MO', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: '明天 (Míngtiān)', exampleWordPhonetic: 'míng-tiān', exampleWordEn: 'Tomorrow', letterCategory: 'consonant' },
  { letter: 'f', uppercase: 'F', lowercase: 'f', letterName: '声母 f (fo · Labiodental)', phoneticName: 'FO', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative /f/.', exampleWordNative: '饭馆 (Fànguǎn)', exampleWordPhonetic: 'fàn-guǎn', exampleWordEn: 'Restaurant', letterCategory: 'consonant' },
  { letter: 'd', uppercase: 'D', lowercase: 'd', letterName: '声母 d (de · Alveolar)', phoneticName: 'DE (unaspirated t)', ipa: '/t/', pronunciationRule: 'Unaspirated alveolar stop /t/.', exampleWordNative: '多少钱 (Duōshao qián)', exampleWordPhonetic: 'duō-shao qián', exampleWordEn: 'How much does it cost?', letterCategory: 'consonant' },
  { letter: 't', uppercase: 'T', lowercase: 't', letterName: '声母 t (te · Aspirated Alveolar)', phoneticName: 'TE (aspirated tʰ)', ipa: '/tʰ/', pronunciationRule: 'Strongly aspirated alveolar stop /tʰ/.', exampleWordNative: '天气 (Tiānqì)', exampleWordPhonetic: 'tiān-qì', exampleWordEn: 'Weather', letterCategory: 'consonant' },
  { letter: 'n', uppercase: 'N', lowercase: 'n', letterName: '声母 n (ne · Alveolar Nasal)', phoneticName: 'NE', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/.', exampleWordNative: '您好 (Nín hǎo)', exampleWordPhonetic: 'nín hǎo', exampleWordEn: 'Hello (respectful)', letterCategory: 'consonant' },
  { letter: 'l', uppercase: 'L', lowercase: 'l', letterName: '声母 l (le · Alveolar Lateral)', phoneticName: 'LE', ipa: '/l/', pronunciationRule: 'Clear alveolar lateral /l/.', exampleWordNative: '旅行 (Lǚxíng)', exampleWordPhonetic: 'lǚ-xíng', exampleWordEn: 'Travel', letterCategory: 'consonant' },
  { letter: 'g', uppercase: 'G', lowercase: 'g', letterName: '声母 g (ge · Velar)', phoneticName: 'GE (unaspirated k)', ipa: '/k/', pronunciationRule: 'Unaspirated velar stop /k/.', exampleWordNative: '高兴 (Gāoxìng)', exampleWordPhonetic: 'gāo-xìng', exampleWordEn: 'Glad / Happy', letterCategory: 'consonant' },
  { letter: 'k', uppercase: 'K', lowercase: 'k', letterName: '声母 k (ke · Aspirated Velar)', phoneticName: 'KE (aspirated kʰ)', ipa: '/kʰ/', pronunciationRule: 'Strongly aspirated velar stop /kʰ/.', exampleWordNative: '可以 (Kěyǐ)', exampleWordPhonetic: 'kě-yǐ', exampleWordEn: 'Can / May', letterCategory: 'consonant' },
  { letter: 'h', uppercase: 'H', lowercase: 'h', letterName: '声母 h (he · Velar Fricative)', phoneticName: 'HE', ipa: '/x/', pronunciationRule: 'Voiceless velar fricative /x/ with slight throat friction.', exampleWordNative: '喝水 (Hē shuǐ)', exampleWordPhonetic: 'hē shuǐ', exampleWordEn: 'Drink water', letterCategory: 'consonant' },
  { letter: 'j', uppercase: 'J', lowercase: 'j', letterName: '声母 j (ji · Palatal Unaspirated)', phoneticName: 'JEE', ipa: '/tɕ/', pronunciationRule: 'Unaspirated alveolo-palatal affricate with tongue tip behind lower teeth.', exampleWordNative: '今天 / 机场', exampleWordPhonetic: 'jīn-tiān / jī-chǎng', exampleWordEn: 'Today / Airport', letterCategory: 'consonant' },
  { letter: 'q', uppercase: 'Q', lowercase: 'q', letterName: '声母 q (qi · Palatal Aspirated)', phoneticName: 'CHEE (palatal)', ipa: '/tɕʰ/', pronunciationRule: 'Aspirated alveolo-palatal affricate /tɕʰ/ ("ch" with smiling lips).', exampleWordNative: '请问 (Qǐngwèn)', exampleWordPhonetic: 'qǐng-wèn', exampleWordEn: 'Excuse me / May I ask', letterCategory: 'consonant' },
  { letter: 'x', uppercase: 'X', lowercase: 'x', letterName: '声母 x (xi · Palatal Fricative)', phoneticName: 'SHEE (palatal)', ipa: '/ɕ/', pronunciationRule: 'Alveolo-palatal sibilant /ɕ/ ("sh" with tongue tip behind lower teeth).', exampleWordNative: '谢谢 / 洗手间', exampleWordPhonetic: 'xiè-xie / xǐ-shǒu-jiān', exampleWordEn: 'Thank you / Restroom', letterCategory: 'consonant' },
  { letter: 'zh', uppercase: 'Zh', lowercase: 'zh', letterName: '翘舌音 zh (zhi · Retroflex)', phoneticName: 'JIH (retroflex)', ipa: '/ʈʂ/', pronunciationRule: 'Unaspirated retroflex affricate /ʈʂ/ with tongue tip curled back.', exampleWordNative: '中国 / 这里', exampleWordPhonetic: 'Zhōng-guó / zhè-lǐ', exampleWordEn: 'China / Here', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'ch', uppercase: 'Ch', lowercase: 'ch', letterName: '翘舌音 ch (chi · Aspirated Retroflex)', phoneticName: 'CHIH (retroflex)', ipa: '/ʈʂʰ/', pronunciationRule: 'Aspirated retroflex affricate /ʈʂʰ/.', exampleWordNative: '吃饭 / 车站', exampleWordPhonetic: 'chī-fàn / chē-zhàn', exampleWordEn: 'Eat a meal / Station', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'sh', uppercase: 'Sh', lowercase: 'sh', letterName: '翘舌音 sh (shi · Retroflex Fricative)', phoneticName: 'SHIH (retroflex)', ipa: '/ʂ/', pronunciationRule: 'Voiceless retroflex fricative /ʂ/.', exampleWordNative: '水 (Shuǐ) / 什么', exampleWordPhonetic: 'shuǐ / shén-me', exampleWordEn: 'Water / What', isSpecialCharacter: true, letterCategory: 'double_consonant' },
  { letter: 'r', uppercase: 'R', lowercase: 'r', letterName: '翘舌音 r (ri · Voiced Retroflex)', phoneticName: 'RIH (voiced)', ipa: '/ʐ/ ~ /ɻ/', pronunciationRule: 'Voiced retroflex approximant/fricative with curled tongue tip.', exampleWordNative: '人 (Rén) / 热水', exampleWordPhonetic: 'rén / rè-shuǐ', exampleWordEn: 'Person / Hot water', letterCategory: 'consonant' },
  { letter: 'z', uppercase: 'Z', lowercase: 'z', letterName: '平舌音 z (zi · Dental Affricate)', phoneticName: 'DZZ', ipa: '/ts/', pronunciationRule: 'Unaspirated dental affricate /ts/ like "ds" in "reads".', exampleWordNative: '再见 (Zàijiàn)', exampleWordPhonetic: 'zài-jiàn', exampleWordEn: 'Goodbye', letterCategory: 'consonant' },
  { letter: 'c', uppercase: 'C', lowercase: 'c', letterName: '平舌音 c (ci · Aspirated Dental)', phoneticName: 'TS (aspirated)', ipa: '/tsʰ/', pronunciationRule: 'Aspirated dental affricate /tsʰ/ like "ts" in "cats" with a puff of air.', exampleWordNative: '菜 (Cài) / 厕所', exampleWordPhonetic: 'cài / cè-suǒ', exampleWordEn: 'Dish / Restroom', letterCategory: 'consonant' },
  { letter: 's', uppercase: 'S', lowercase: 's', letterName: '平舌音 s (si · Dental Sibilant)', phoneticName: 'SS', ipa: '/s/', pronunciationRule: 'Crisp dental sibilant /s/.', exampleWordNative: '三 (Sān)', exampleWordPhonetic: 'sān', exampleWordEn: 'Three', letterCategory: 'consonant' },
  { letter: 'y', uppercase: 'Y', lowercase: 'y', letterName: '隔音字母 y (yi · Palatal Semivowel)', phoneticName: 'YEE', ipa: '/j/', pronunciationRule: 'Orthographic initial for i- and ü-row finals (医生 yīshēng, 雨 yǔ).', exampleWordNative: '医生 / 医院', exampleWordPhonetic: 'yī-shēng / yī-yuàn', exampleWordEn: 'Doctor / Hospital', letterCategory: 'consonant' },
  { letter: 'w', uppercase: 'W', lowercase: 'w', letterName: '隔音字母 w (wu · Labial Semivowel)', phoneticName: 'WOO', ipa: '/w/', pronunciationRule: 'Orthographic initial for u-row finals (我 wǒ, 文化 wénhuà).', exampleWordNative: '我 / 我们', exampleWordPhonetic: 'wǒ / wǒ-men', exampleWordEn: 'I / We', letterCategory: 'consonant' },

  // 24 Pinyin Finals (韵母 Yùnmǔ: 6 Simple + 9 Compound + 9 Nasal)
  { letter: 'a', uppercase: 'A', lowercase: 'a', letterName: '单韵母 a (Open Vowel)', phoneticName: 'AH', ipa: '/ä/', pronunciationRule: 'Wide open central vowel /ä/.', exampleWordNative: '他 (Tā)', exampleWordPhonetic: 'tā', exampleWordEn: 'He / Him', letterCategory: 'vowel' },
  { letter: 'o', uppercase: 'O', lowercase: 'o', letterName: '单韵母 o (Rounded Vowel)', phoneticName: 'AW / UO', ipa: '/o/ ~ /wɔ/', pronunciationRule: 'Rounded mid-back vowel; glides as /wɔ/ after b, p, m, f.', exampleWordNative: '我 (Wǒ)', exampleWordPhonetic: 'wǒ', exampleWordEn: 'I / Me', letterCategory: 'vowel' },
  { letter: 'e', uppercase: 'E', lowercase: 'e', letterName: '单韵母 e (Unrounded Mid-Back)', phoneticName: 'UH', ipa: '/ɤ/', pronunciationRule: 'Unrounded mid-back vowel /ɤ/ like "uh" in "her" without r-coloring.', exampleWordNative: '喝 (Hē)', exampleWordPhonetic: 'hē', exampleWordEn: 'To drink', letterCategory: 'vowel' },
  { letter: 'i', uppercase: 'I', lowercase: 'i', letterName: '单韵母 i (High Front / Apical)', phoneticName: 'EE / IH', ipa: '/i/ ~ /ɨ/', pronunciationRule: 'High front /i/ after most initials; apical buzz after zh/ch/sh/r/z/c/s.', exampleWordNative: '米饭 (Mǐfàn)', exampleWordPhonetic: 'mǐ-fàn', exampleWordEn: 'Cooked rice', letterCategory: 'vowel' },
  { letter: 'u', uppercase: 'U', lowercase: 'u', letterName: '单韵母 u (High Back Rounded)', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Rounded high back vowel /u/.', exampleWordNative: '路 (Lù)', exampleWordPhonetic: 'lù', exampleWordEn: 'Road / Way', letterCategory: 'vowel' },
  { letter: 'ü', uppercase: 'Ü', lowercase: 'ü', letterName: '单韵母 ü (High Front Rounded)', phoneticName: 'YU (rounded ee)', ipa: '/y/', pronunciationRule: 'Say "ee" while rounding lips tightly (written as u after j, q, x, y).', exampleWordNative: '女 (Nǚ) / 绿茶', exampleWordPhonetic: 'nǚ / lǜ-chá', exampleWordEn: 'Female / Green tea', isSpecialCharacter: true, letterCategory: 'vowel' },
  { letter: 'ai', uppercase: 'Ai', lowercase: 'ai', letterName: '复韵母 ai (Diphthong)', phoneticName: 'EYE', ipa: '/aɪ/', pronunciationRule: 'Compound diphthong gliding from /a/ to /ɪ/.', exampleWordNative: '买 (Mǎi) / 爱', exampleWordPhonetic: 'mǎi / ài', exampleWordEn: 'To buy / Love', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ei', uppercase: 'Ei', lowercase: 'ei', letterName: '复韵母 ei (Diphthong)', phoneticName: 'AY', ipa: '/eɪ/', pronunciationRule: 'Compound diphthong gliding from /e/ to /ɪ/.', exampleWordNative: '一杯水 (Yī bēi shuǐ)', exampleWordPhonetic: 'yī bēi shuǐ', exampleWordEn: 'A cup of water', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ui', uppercase: 'Ui', lowercase: 'ui', letterName: '复韵母 ui (uei)', phoneticName: 'WAY', ipa: '/weɪ/', pronunciationRule: 'Contracted uei final pronounced like English "way".', exampleWordNative: '水 (Shuǐ) / 贵', exampleWordPhonetic: 'shuǐ / guì', exampleWordEn: 'Water / Expensive', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ao', uppercase: 'Ao', lowercase: 'ao', letterName: '复韵母 ao', phoneticName: 'OW', ipa: '/aʊ/', pronunciationRule: 'Diphthong gliding from /a/ to /ʊ/ like "ow" in "how".', exampleWordNative: '好 (Hǎo) / 早', exampleWordPhonetic: 'hǎo / zǎo', exampleWordEn: 'Good / Morning', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ou', uppercase: 'Ou', lowercase: 'ou', letterName: '复韵母 ou', phoneticName: 'OH-OO', ipa: '/oʊ/', pronunciationRule: 'Diphthong gliding from /o/ to /ʊ/.', exampleWordNative: '走 (Zǒu) / 口', exampleWordPhonetic: 'zǒu / kǒu', exampleWordEn: 'To walk / Mouth', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'iu', uppercase: 'Iu', lowercase: 'iu', letterName: '复韵母 iu (iou)', phoneticName: 'YOH', ipa: '/joʊ/', pronunciationRule: 'Contracted iou final pronounced "yoh-oo".', exampleWordNative: '九 (Jiǔ) / 休息', exampleWordPhonetic: 'jiǔ / xiū-xi', exampleWordEn: 'Nine / To rest', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ie', uppercase: 'Ie', lowercase: 'ie', letterName: '复韵母 ie', phoneticName: 'YEH', ipa: '/jɛ/', pronunciationRule: 'Palatal glide + front vowel /jɛ/.', exampleWordNative: '谢谢 (Xièxie) / 街', exampleWordPhonetic: 'xiè-xie / jiē', exampleWordEn: 'Thank you / Street', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'üe', uppercase: 'Üe', lowercase: 'üe', letterName: '复韵母 üe (ue)', phoneticName: 'YWEH', ipa: '/ɥɛ/', pronunciationRule: 'Rounded palatal glide + /ɛ/ (written ue after j, q, x, y).', exampleWordNative: '学习 (Xuéxí) / 月', exampleWordPhonetic: 'xué-xí / yuè', exampleWordEn: 'To study / Month', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'er', uppercase: 'Er', lowercase: 'er', letterName: '特殊韵母 er (Retroflex Vowel)', phoneticName: 'ARE', ipa: '/ɑɻ/', pronunciationRule: 'Standalone rhotacized vowel with curled tongue.', exampleWordNative: '二 (Èr) / 哪里 (那儿)', exampleWordPhonetic: 'èr / nǎr', exampleWordEn: 'Two / Where', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'an', uppercase: 'An', lowercase: 'an', letterName: '前鼻韵母 an (Front Nasal)', phoneticName: 'AHN', ipa: '/an/', pronunciationRule: 'Open /a/ + alveolar nasal /-n/ (tongue tip touches upper gum ridge).', exampleWordNative: '安全 (Ānquán)', exampleWordPhonetic: 'ān-quán', exampleWordEn: 'Safe / Safety', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'en', uppercase: 'En', lowercase: 'en', letterName: '前鼻韵母 en (Front Nasal)', phoneticName: 'UHN', ipa: '/ən/', pronunciationRule: 'Schwa /ə/ + alveolar nasal /-n/.', exampleWordNative: '人 (Rén) / 门', exampleWordPhonetic: 'rén / mén', exampleWordEn: 'Person / Door', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'in', uppercase: 'In', lowercase: 'in', letterName: '前鼻韵母 in (Front Nasal)', phoneticName: 'EEN', ipa: '/in/', pronunciationRule: 'High front /i/ + alveolar nasal /-n/.', exampleWordNative: '您 (Nín) / 今天', exampleWordPhonetic: 'nín / jīn-tiān', exampleWordEn: 'You (polite) / Today', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'un', uppercase: 'Un', lowercase: 'un', letterName: '前鼻韵母 un (uen)', phoneticName: 'WEN', ipa: '/wən/', pronunciationRule: 'Contracted uen final.', exampleWordNative: '请问 (Qǐngwèn)', exampleWordPhonetic: 'qǐng-wèn', exampleWordEn: 'May I ask', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ün', uppercase: 'Ün', lowercase: 'ün', letterName: '前鼻韵母 ün (un after j/q/x/y)', phoneticName: 'YUN', ipa: '/yn/', pronunciationRule: 'Rounded front vowel /y/ + nasal /-n/.', exampleWordNative: '云 (Yún)', exampleWordPhonetic: 'yún', exampleWordEn: 'Cloud', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ang', uppercase: 'Ang', lowercase: 'ang', letterName: '后鼻韵母 ang (Back Velar Nasal)', phoneticName: 'AHNG', ipa: '/ɑŋ/', pronunciationRule: 'Open back /ɑ/ + velar nasal /-ŋ/.', exampleWordNative: '帮忙 (Bāngmáng)', exampleWordPhonetic: 'bāng-máng', exampleWordEn: 'To help', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'eng', uppercase: 'Eng', lowercase: 'eng', letterName: '后鼻韵母 eng (Back Velar Nasal)', phoneticName: 'UHNG', ipa: '/əŋ/', pronunciationRule: 'Central vowel + velar nasal /-ŋ/.', exampleWordNative: '朋友 (Péngyou)', exampleWordPhonetic: 'péng-you', exampleWordEn: 'Friend', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ing', uppercase: 'Ing', lowercase: 'ing', letterName: '后鼻韵母 ing (Back Velar Nasal)', phoneticName: 'EENG', ipa: '/iŋ/', pronunciationRule: 'High front /i/ + velar nasal /-ŋ/.', exampleWordNative: '请 (Qǐng) / 明天', exampleWordPhonetic: 'qǐng / míng-tiān', exampleWordEn: 'Please / Tomorrow', isSpecialCharacter: true, letterCategory: 'double_vowel' },
  { letter: 'ong', uppercase: 'Ong', lowercase: 'ong', letterName: '后鼻韵母 ong (Rounded Velar Nasal)', phoneticName: 'OHNG', ipa: '/ʊŋ/', pronunciationRule: 'Rounded back /ʊ/ + velar nasal /-ŋ/.', exampleWordNative: '中国 (Zhōngguó)', exampleWordPhonetic: 'Zhōng-guó', exampleWordEn: 'China', isSpecialCharacter: true, letterCategory: 'double_vowel' }
];
