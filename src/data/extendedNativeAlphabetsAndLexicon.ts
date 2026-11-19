import { AlphabetLetterEntry, SupplementalPosTemplate } from './alphabetAndLexiconData';

/**
 * Authentic 35-item Ukrainian Cyrillic Alphabet (Абетка: 33 letters А–Я + 2 affricate digraphs ДЖ, ДЗ)
 * Includes Ukrainian-specific letters Ґ, Є, І, Ї and soft sign Ь.
 */
export const UKRAINIAN_CYRILLIC_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'А', uppercase: 'А', lowercase: 'а', letterName: 'А (A)', phoneticName: 'AH', ipa: '/ɑ/', pronunciationRule: 'Open unrounded vowel /ɑ/, as in "father".', exampleWordNative: 'Автобус', exampleWordPhonetic: 'av-TO-bus', exampleWordEn: 'Bus', letterCategory: 'vowel', category: 'Vowel (Голосний)' },
  { letter: 'Б', uppercase: 'Б', lowercase: 'б', letterName: 'Бе (Be)', phoneticName: 'BEH', ipa: '/b/', pronunciationRule: 'Voiced bilabial stop /b/; never devoiced at the end of Ukrainian words.', exampleWordNative: 'Безпека', exampleWordPhonetic: 'bez-PE-ka', exampleWordEn: 'Safety / Security', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'В', uppercase: 'В', lowercase: 'в', letterName: 'Ве (Ve)', phoneticName: 'VEH', ipa: '/ʋ/ ~ /w/', pronunciationRule: 'Labiodental approximant /ʋ/ before vowels; bilabial /w/ at syllable coda.', exampleWordNative: 'Відважний', exampleWordPhonetic: 'vid-VAZH-nyy', exampleWordEn: 'Brave / Valiant', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Г', uppercase: 'Г', lowercase: 'г', letterName: 'Ге (He)', phoneticName: 'HEH', ipa: '/ɦ/', pronunciationRule: 'Voiced glottal/pharyngeal fricative /ɦ/ (warm breathy "h", distinct from Russian Г).', exampleWordNative: 'Готель', exampleWordPhonetic: 'ho-TEL', exampleWordEn: 'Hotel', isSpecialCharacter: true, letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Ґ', uppercase: 'Ґ', lowercase: 'ґ', letterName: 'Ґе (Ge)', phoneticName: 'GEH', ipa: '/ɡ/', pronunciationRule: 'Unique Ukrainian hard velar plosive /ɡ/ (as in English "go").', exampleWordNative: 'Ґудзик', exampleWordPhonetic: 'GUD-zyk', exampleWordEn: 'Button', isSpecialCharacter: true, letterCategory: 'consonant', category: 'Ukrainian Special Consonant (Ґ)' },
  { letter: 'Д', uppercase: 'Д', lowercase: 'д', letterName: 'Де (De)', phoneticName: 'DEH', ipa: '/d/', pronunciationRule: 'Voiced dental plosive /d/.', exampleWordNative: 'Дякую', exampleWordPhonetic: 'DYA-ku-yu', exampleWordEn: 'Thank you', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Е', uppercase: 'Е', lowercase: 'е', letterName: 'Е (E)', phoneticName: 'EH', ipa: '/ɛ/', pronunciationRule: 'Pure open-mid front unrounded vowel /ɛ/ (does not palatalize preceding consonant).', exampleWordNative: 'Енергія', exampleWordPhonetic: 'e-NER-hi-ya', exampleWordEn: 'Energy', letterCategory: 'vowel', category: 'Vowel (Голосний)' },
  { letter: 'Є', uppercase: 'Є', lowercase: 'є', letterName: 'Є (Ye)', phoneticName: 'YEH', ipa: '/jɛ/', pronunciationRule: 'Unique Ukrainian iotated vowel /jɛ/ ("ye"), palatalizing preceding consonants.', exampleWordNative: 'Єдність', exampleWordPhonetic: 'YED-nist', exampleWordEn: 'Unity / Solidarity', isSpecialCharacter: true, letterCategory: 'double_vowel', category: 'Iotated / Compound Vowel (Є)' },
  { letter: 'Ж', uppercase: 'Ж', lowercase: 'ж', letterName: 'Же (Zhe)', phoneticName: 'ZHEH', ipa: '/ʒ/', pronunciationRule: 'Voiced postalveolar fricative /ʒ/ as in "treasure".', exampleWordNative: 'Життя', exampleWordPhonetic: 'zhy-TTYA', exampleWordEn: 'Life (geminate double ТТ)', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'З', uppercase: 'З', lowercase: 'з', letterName: 'Зе (Ze)', phoneticName: 'ZEH', ipa: '/z/', pronunciationRule: 'Voiced dental/alveolar sibilant /z/.', exampleWordNative: 'Здоров’я', exampleWordPhonetic: 'zdo-ROV-ya', exampleWordEn: 'Health', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'И', uppercase: 'И', lowercase: 'и', letterName: 'И (Y)', phoneticName: 'IH', ipa: '/ɪ/', pronunciationRule: 'Near-close near-front unrounded vowel /ɪ/ (like "i" in English "bit").', exampleWordNative: 'Мир', exampleWordPhonetic: 'MYR', exampleWordEn: 'Peace', letterCategory: 'vowel', category: 'Vowel (Голосний)' },
  { letter: 'І', uppercase: 'І', lowercase: 'і', letterName: 'І (I)', phoneticName: 'EE', ipa: '/i/', pronunciationRule: 'Close front vowel /i/ ("ee"), palatalizing preceding consonants.', exampleWordNative: 'Істина', exampleWordPhonetic: 'IS-ty-na', exampleWordEn: 'Truth', isSpecialCharacter: true, letterCategory: 'vowel', category: 'Ukrainian Vowel (І)' },
  { letter: 'Ї', uppercase: 'Ї', lowercase: 'ї', letterName: 'Ї (Yi)', phoneticName: 'YEE', ipa: '/ji/', pronunciationRule: 'Unique Ukrainian iotated vowel always pronounced /ji/ ("yee").', exampleWordNative: 'Їжа', exampleWordPhonetic: 'YI-zha', exampleWordEn: 'Food / Meal', isSpecialCharacter: true, letterCategory: 'double_vowel', category: 'Ukrainian Compound Vowel (Ї)' },
  { letter: 'Й', uppercase: 'Й', lowercase: 'й', letterName: 'Йот (Yot)', phoneticName: 'YOT', ipa: '/j/', pronunciationRule: 'Palatal approximant /j/ ("y" in "yes").', exampleWordNative: 'Йогурт', exampleWordPhonetic: 'YO-hurt', exampleWordEn: 'Yogurt', letterCategory: 'consonant', category: 'Semivowel / Consonant' },
  { letter: 'К', uppercase: 'К', lowercase: 'к', letterName: 'Ка (Ka)', phoneticName: 'KAH', ipa: '/k/', pronunciationRule: 'Unaspirated voiceless velar stop /k/.', exampleWordNative: 'Квиток', exampleWordPhonetic: 'kvy-TOK', exampleWordEn: 'Ticket', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Л', uppercase: 'Л', lowercase: 'л', letterName: 'Ел (El)', phoneticName: 'EL', ipa: '/l/ ~ /ɫ/', pronunciationRule: 'Lateral approximant /l/.', exampleWordNative: 'Лікар', exampleWordPhonetic: 'LI-kar', exampleWordEn: 'Doctor / Physician', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'М', uppercase: 'М', lowercase: 'м', letterName: 'Ем (Em)', phoneticName: 'EM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/.', exampleWordNative: 'Мова', exampleWordPhonetic: 'MO-va', exampleWordEn: 'Language', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Н', uppercase: 'Н', lowercase: 'н', letterName: 'Ен (En)', phoneticName: 'EN', ipa: '/n/', pronunciationRule: 'Dental/alveolar nasal /n/.', exampleWordNative: 'Надія', exampleWordPhonetic: 'na-DI-ya', exampleWordEn: 'Hope', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'О', uppercase: 'О', lowercase: 'о', letterName: 'О (O)', phoneticName: 'OH', ipa: '/ɔ/', pronunciationRule: 'Clear rounded vowel /ɔ/ even in unstressed syllables (unlike Russian).', exampleWordNative: 'Обід', exampleWordPhonetic: 'o-BID', exampleWordEn: 'Lunch / Midday meal', letterCategory: 'vowel', category: 'Vowel (Голосний)' },
  { letter: 'П', uppercase: 'П', lowercase: 'п', letterName: 'Пе (Pe)', phoneticName: 'PEH', ipa: '/p/', pronunciationRule: 'Unaspirated voiceless bilabial plosive /p/.', exampleWordNative: 'Привіт', exampleWordPhonetic: 'pry-VIT', exampleWordEn: 'Hello / Hi', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Р', uppercase: 'Р', lowercase: 'р', letterName: 'Ер (Er)', phoneticName: 'ER', ipa: '/r/', pronunciationRule: 'Rolled alveolar trill /r/.', exampleWordNative: 'Родина', exampleWordPhonetic: 'ro-DY-na', exampleWordEn: 'Family', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'С', uppercase: 'С', lowercase: 'с', letterName: 'Ес (Es)', phoneticName: 'ES', ipa: '/s/', pronunciationRule: 'Voiceless dental sibilant /s/.', exampleWordNative: 'Сміливий', exampleWordPhonetic: 'smi-LY-vyy', exampleWordEn: 'Brave / Courageous', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Т', uppercase: 'Т', lowercase: 'т', letterName: 'Те (Te)', phoneticName: 'TEH', ipa: '/t/', pronunciationRule: 'Unaspirated voiceless dental stop /t/.', exampleWordNative: 'Товариш', exampleWordPhonetic: 'to-va-RYSH', exampleWordEn: 'Friend / Companion', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'У', uppercase: 'У', lowercase: 'у', letterName: 'У (U)', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Close back rounded vowel /u/.', exampleWordNative: 'Україна', exampleWordPhonetic: 'u-kra-YI-na', exampleWordEn: 'Ukraine', letterCategory: 'vowel', category: 'Vowel (Голосний)' },
  { letter: 'Ф', uppercase: 'Ф', lowercase: 'ф', letterName: 'Еф (Ef)', phoneticName: 'EF', ipa: '/f/', pronunciationRule: 'Voiceless labiodental fricative /f/.', exampleWordNative: 'Філіжанка', exampleWordPhonetic: 'fi-li-ZHAN-ka', exampleWordEn: 'Coffee cup (Lviv)', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Х', uppercase: 'Х', lowercase: 'х', letterName: 'Ха (Kha)', phoneticName: 'KHA', ipa: '/x/', pronunciationRule: 'Voiceless velar fricative /x/ (as in Scottish "loch").', exampleWordNative: 'Хоробрий', exampleWordPhonetic: 'kho-ROB-ryy', exampleWordEn: 'Brave / Heroic', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Ц', uppercase: 'Ц', lowercase: 'ц', letterName: 'Це (Tse)', phoneticName: 'TSEH', ipa: '/t͡s/', pronunciationRule: 'Voiceless alveolar affricate /t͡s/ ("ts").', exampleWordNative: 'Цукор', exampleWordPhonetic: 'TSU-kor', exampleWordEn: 'Sugar', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Ч', uppercase: 'Ч', lowercase: 'ч', letterName: 'Че (Che)', phoneticName: 'CHEH', ipa: '/t͡ʃ/', pronunciationRule: 'Voiceless postalveolar affricate /t͡ʃ/ ("ch").', exampleWordNative: 'Час', exampleWordPhonetic: 'CHAS', exampleWordEn: 'Time', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Ш', uppercase: 'Ш', lowercase: 'ш', letterName: 'Ша (Sha)', phoneticName: 'SHA', ipa: '/ʃ/', pronunciationRule: 'Voiceless postalveolar fricative /ʃ/ ("sh").', exampleWordNative: 'Швидко', exampleWordPhonetic: 'SHVYD-ko', exampleWordEn: 'Quickly / Fast', letterCategory: 'consonant', category: 'Consonant (Приголосний)' },
  { letter: 'Щ', uppercase: 'Щ', lowercase: 'щ', letterName: 'Ща (Shcha)', phoneticName: 'SHCHA', ipa: '/ʃt͡ʃ/', pronunciationRule: 'Distinctive Ukrainian two-consonant cluster /ʃt͡ʃ/ ("sh-ch" as in "fresh cheese").', exampleWordNative: 'Щастя', exampleWordPhonetic: 'SHCHAS-tya', exampleWordEn: 'Happiness / Good fortune', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Compound Consonant (Щ /ʃt͡ʃ/)' },
  { letter: 'Ь', uppercase: 'Ь', lowercase: 'ь', letterName: 'М’який знак', phoneticName: 'MYA-kyy znak', ipa: '/ʲ/', pronunciationRule: 'Palatalization (softening) sign modifying the preceding consonant.', exampleWordNative: 'День', exampleWordPhonetic: 'DEN', exampleWordEn: 'Day', isSpecialCharacter: true, letterCategory: 'tone_or_special', category: 'Soft Sign (М’який знак)' },
  { letter: 'Ю', uppercase: 'Ю', lowercase: 'ю', letterName: 'Ю (Yu)', phoneticName: 'YOO', ipa: '/ju/', pronunciationRule: 'Iotated close back vowel /ju/ ("yoo").', exampleWordNative: 'Юність', exampleWordPhonetic: 'YU-nist', exampleWordEn: 'Youth', letterCategory: 'double_vowel', category: 'Iotated / Compound Vowel (Ю)' },
  { letter: 'Я', uppercase: 'Я', lowercase: 'я', letterName: 'Я (Ya)', phoneticName: 'YAH', ipa: '/jɑ/', pronunciationRule: 'Iotated open vowel /jɑ/ ("yah"); also the word for "I".', exampleWordNative: 'Якість', exampleWordPhonetic: 'YA-kist', exampleWordEn: 'Quality', letterCategory: 'double_vowel', category: 'Iotated / Compound Vowel (Я)' },
  { letter: 'ДЖ', uppercase: 'ДЖ', lowercase: 'дж', letterName: 'Дж (Dzh Digraph)', phoneticName: 'DZH', ipa: '/d͡ʒ/', pronunciationRule: 'Ukrainian voiced postalveolar affricate digraph /d͡ʒ/ (as in English "jump").', exampleWordNative: 'Джерело', exampleWordPhonetic: 'dzhe-re-LO', exampleWordEn: 'Spring / Water source', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Ukrainian Digraph (Дж)' },
  { letter: 'ДЗ', uppercase: 'ДЗ', lowercase: 'дз', letterName: 'Дз (Dz Digraph)', phoneticName: 'DZ', ipa: '/d͡z/', pronunciationRule: 'Ukrainian voiced alveolar affricate digraph /d͡z/ (as in "adze").', exampleWordNative: 'Дзвінок', exampleWordPhonetic: 'dzvi-NOK', exampleWordEn: 'Bell / Phone call', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Ukrainian Digraph (Дз)' }
];

/**
 * Authentic 25-item Hebrew Alef-Bet (א–ת + Dagesh/Geresh forms)
 */
export const HEBREW_ALEFBET_ALPHABET: AlphabetLetterEntry[] = [
  { letter: 'א', uppercase: 'א', lowercase: 'א', letterName: 'Alef (אָלֶף)', phoneticName: 'AH-lef', ipa: '/ʔ/ ~ /a/', pronunciationRule: 'Glottal stop or vowel carrier; silent at syllable end.', exampleWordNative: 'אמיץ', exampleWordPhonetic: 'a-MITZ', exampleWordEn: 'Brave / Courageous', letterCategory: 'vowel', category: 'Guttural / Vowel Carrier' },
  { letter: 'ב', uppercase: 'ב', lowercase: 'ב', letterName: 'Bet / Vet (בֵּית)', phoneticName: 'BET / VET', ipa: '/b/ ~ /v/', pronunciationRule: 'Pronounced /b/ with Dagesh (בּ) and /v/ without Dagesh (ב).', exampleWordNative: 'בוקר טוב', exampleWordPhonetic: 'BO-ker tov', exampleWordEn: 'Good morning', letterCategory: 'consonant', category: 'Begadkefat Consonant' },
  { letter: 'ג', uppercase: 'ג', lowercase: 'ג', letterName: 'Gimel (גִּימֶל)', phoneticName: 'GEE-mel', ipa: '/ɡ/', pronunciationRule: 'Voiced velar stop /ɡ/ as in "go".', exampleWordNative: 'גיבור', exampleWordPhonetic: 'gi-BOR', exampleWordEn: 'Hero / Brave person', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ד', uppercase: 'ד', lowercase: 'ד', letterName: 'Dalet (דָּלֶת)', phoneticName: 'DAH-let', ipa: '/d/', pronunciationRule: 'Voiced alveolar stop /d/.', exampleWordNative: 'דרך', exampleWordPhonetic: 'DE-rekh', exampleWordEn: 'Way / Road', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ה', uppercase: 'ה', lowercase: 'ה', letterName: 'He (הֵא)', phoneticName: 'HEH', ipa: '/h/', pronunciationRule: 'Voiceless glottal fricative /h/; prefixes nouns as definite article "ha-".', exampleWordNative: 'הكل בסדר', exampleWordPhonetic: 'ha-KOL be-SE-der', exampleWordEn: 'Everything is fine', letterCategory: 'vowel', category: 'Guttural / Vowel' },
  { letter: 'ו', uppercase: 'ו', lowercase: 'ו', letterName: 'Vav (וָו)', phoneticName: 'VAHV', ipa: '/v/ ~ /o/ ~ /u/', pronunciationRule: 'Consonant /v/, or long vowel /o/ (Holam) and /u/ (Shuruk).', exampleWordNative: 'ורד', exampleWordPhonetic: 'VE-red', exampleWordEn: 'Rose', letterCategory: 'double_vowel', category: 'Consonant / Long Vowel' },
  { letter: 'ז', uppercase: 'ז', lowercase: 'ז', letterName: 'Zayin (זַיִן)', phoneticName: 'ZAH-yin', ipa: '/z/', pronunciationRule: 'Voiced alveolar sibilant /z/.', exampleWordNative: 'זמן', exampleWordPhonetic: 'ZMAN', exampleWordEn: 'Time', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ח', uppercase: 'ח', lowercase: 'ח', letterName: 'Het (חֵית)', phoneticName: 'KHET', ipa: '/χ/', pronunciationRule: 'Uvular/pharyngeal fricative /χ/.', exampleWordNative: 'חבר', exampleWordPhonetic: 'kha-VER', exampleWordEn: 'Friend', isSpecialCharacter: true, letterCategory: 'consonant', category: 'Guttural Consonant' },
  { letter: 'ט', uppercase: 'ט', lowercase: 'ט', letterName: 'Tet (טֵית)', phoneticName: 'TET', ipa: '/t/', pronunciationRule: 'Unvoiced dental/alveolar stop /t/.', exampleWordNative: 'טוב', exampleWordPhonetic: 'TOV', exampleWordEn: 'Good', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'י', uppercase: 'י', lowercase: 'י', letterName: 'Yod (יוֹד)', phoneticName: 'YOD', ipa: '/j/ ~ /i/', pronunciationRule: 'Palatal approximant /j/ or vowel /i/ /ej/.', exampleWordNative: 'מים', exampleWordPhonetic: 'MA-yim', exampleWordEn: 'Water', letterCategory: 'vowel', category: 'Semivowel / Vowel' },
  { letter: 'כ', uppercase: 'כ', lowercase: 'ך', letterName: 'Kaf / Khaf (כַּף)', phoneticName: 'KAF / KHAF', ipa: '/k/ ~ /χ/', pronunciationRule: 'Pronounced /k/ with Dagesh (כּ) and /χ/ without (כ / ך).', exampleWordNative: 'כסף', exampleWordPhonetic: 'KE-sef', exampleWordEn: 'Money / Silver', letterCategory: 'consonant', category: 'Begadkefat Consonant' },
  { letter: 'ל', uppercase: 'ל', lowercase: 'ל', letterName: 'Lamed (לָמֶד)', phoneticName: 'LAH-med', ipa: '/l/', pronunciationRule: 'Alveolar lateral approximant /l/.', exampleWordNative: 'לחם', exampleWordPhonetic: 'LE-khem', exampleWordEn: 'Bread', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'מ', uppercase: 'מ', lowercase: 'ם', letterName: 'Mem (מֵם)', phoneticName: 'MEM', ipa: '/m/', pronunciationRule: 'Bilabial nasal /m/ (final form ם).', exampleWordNative: 'משפחה', exampleWordPhonetic: 'mish-pa-KHA', exampleWordEn: 'Family', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'נ', uppercase: 'נ', lowercase: 'ן', letterName: 'Nun (נוּן)', phoneticName: 'NOON', ipa: '/n/', pronunciationRule: 'Alveolar nasal /n/ (final form ן).', exampleWordNative: 'נכון', exampleWordPhonetic: 'na-KHON', exampleWordEn: 'Correct / True', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ס', uppercase: 'ס', lowercase: 'ס', letterName: 'Samekh (סָמֶך)', phoneticName: 'SAH-mekh', ipa: '/s/', pronunciationRule: 'Voiceless alveolar sibilant /s/.', exampleWordNative: 'סליחה', exampleWordPhonetic: 'slee-KHA', exampleWordEn: 'Excuse me / Sorry', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ע', uppercase: 'ע', lowercase: 'ע', letterName: 'Ayin (עַיִן)', phoneticName: 'AH-yin', ipa: '/ʔ/ ~ /ʕ/', pronunciationRule: 'Pharyngeal/glottal consonant.', exampleWordNative: 'עזרה', exampleWordPhonetic: 'ez-RAH', exampleWordEn: 'Help / Assistance', isSpecialCharacter: true, letterCategory: 'vowel', category: 'Guttural' },
  { letter: 'פ', uppercase: 'פ', lowercase: 'ף', letterName: 'Pe / Fe (פֵּא)', phoneticName: 'PEH / FEH', ipa: '/p/ ~ /f/', pronunciationRule: 'Pronounced /p/ with Dagesh (פּ) and /f/ without (פ / ף).', exampleWordNative: 'פלאפל', exampleWordPhonetic: 'fa-LA-fel', exampleWordEn: 'Falafel', letterCategory: 'consonant', category: 'Begadkefat Consonant' },
  { letter: 'צ', uppercase: 'צ', lowercase: 'ץ', letterName: 'Tsadi (צַדִי)', phoneticName: 'TSAH-dee', ipa: '/t͡s/', pronunciationRule: 'Voiceless alveolar affricate /t͡s/ ("ts").', exampleWordNative: 'צדק', exampleWordPhonetic: 'TSE-dek', exampleWordEn: 'Justice', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Affricate Consonant' },
  { letter: 'ק', uppercase: 'ק', lowercase: 'ק', letterName: 'Qof (קוֹף)', phoneticName: 'KOF', ipa: '/k/', pronunciationRule: 'Voiceless velar stop /k/.', exampleWordNative: 'קפה', exampleWordPhonetic: 'ka-FEH', exampleWordEn: 'Coffee', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ר', uppercase: 'ר', lowercase: 'ר', letterName: 'Resh (רֵישׁ)', phoneticName: 'RESH', ipa: '/ʁ/', pronunciationRule: 'Voiced uvular fricative /ʁ/.', exampleWordNative: 'רופא', exampleWordPhonetic: 'ro-FEH', exampleWordEn: 'Doctor', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'ש', uppercase: 'ש', lowercase: 'ש', letterName: 'Shin / Sin (שִׁין)', phoneticName: 'SHEEN / SEEN', ipa: '/ʃ/ ~ /s/', pronunciationRule: 'Pronounced /ʃ/ ("sh") with right dot (שׁ) and /s/ with left dot (שׂ).', exampleWordNative: 'שלום', exampleWordPhonetic: 'sha-LOM', exampleWordEn: 'Peace / Hello', letterCategory: 'consonant', category: 'Sibilant Consonant' },
  { letter: 'ת', uppercase: 'ת', lowercase: 'ת', letterName: 'Tav (תָּו)', phoneticName: 'TAHV', ipa: '/t/', pronunciationRule: 'Voiceless alveolar stop /t/.', exampleWordNative: 'תודה', exampleWordPhonetic: 'to-DAH', exampleWordEn: 'Thank you', letterCategory: 'consonant', category: 'Consonant' },
  { letter: 'צ׳', uppercase: 'צ׳', lowercase: 'צ׳', letterName: 'Tsadi Geresh (צ׳)', phoneticName: 'CH', ipa: '/t͡ʃ/', pronunciationRule: 'Hebrew Tsadi with Geresh representing /t͡ʃ/ ("ch").', exampleWordNative: 'צ׳יפס', exampleWordPhonetic: 'CHIPS', exampleWordEn: 'Fries / Chips', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Geresh Digraph' },
  { letter: 'ג׳', uppercase: 'ג׳', lowercase: 'ג׳', letterName: 'Gimel Geresh (ג׳)', phoneticName: 'J', ipa: '/d͡ʒ/', pronunciationRule: 'Hebrew Gimel with Geresh representing /d͡ʒ/ ("j").', exampleWordNative: 'ג׳אז', exampleWordPhonetic: 'JAZZ', exampleWordEn: 'Jazz', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Geresh Digraph' }
];

/**
 * Dutch Special Digraphs & Diphthongs (IJ, Oe, Ui, Eu, Sch, Ch)
 */
export const DUTCH_SPECIAL_LETTERS: AlphabetLetterEntry[] = [
  { letter: 'IJ', uppercase: 'IJ', lowercase: 'ij', letterName: 'Lange IJ', phoneticName: 'EY', ipa: '/ɛi/', pronunciationRule: 'Signature Dutch diphthong /ɛi/; both I and J are capitalized together at the start of a word (e.g., IJsland).', exampleWordNative: 'IJs', exampleWordPhonetic: 'EYS', exampleWordEn: 'Ice / Ice cream', isSpecialCharacter: true, letterCategory: 'double_vowel', category: 'Dutch Diphthong (IJ)' },
  { letter: 'Oe', uppercase: 'Oe', lowercase: 'oe', letterName: 'Digraph Oe', phoneticName: 'OO', ipa: '/u/', pronunciationRule: 'Pronounced as a pure close back vowel /u/ (like "oo" in "food").', exampleWordNative: 'Moedig', exampleWordPhonetic: 'MOO-dikh', exampleWordEn: 'Brave / Courageous', isSpecialCharacter: true, letterCategory: 'double_vowel', category: 'Dutch Vowel Digraph (Oe)' },
  { letter: 'Ui', uppercase: 'Ui', lowercase: 'ui', letterName: 'Diphthong Ui', phoneticName: 'OW-ee', ipa: '/œy/', pronunciationRule: 'Rounded front-central diphthong /œy/ unique to Dutch.', exampleWordNative: 'Huis', exampleWordPhonetic: 'HOYS', exampleWordEn: 'House / Home', isSpecialCharacter: true, letterCategory: 'double_vowel', category: 'Dutch Diphthong (Ui)' },
  { letter: 'Eu', uppercase: 'Eu', lowercase: 'eu', letterName: 'Digraph Eu', phoneticName: 'UR', ipa: '/øː/', pronunciationRule: 'Close-mid front rounded vowel /øː/.', exampleWordNative: 'Leuk', exampleWordPhonetic: 'LURK', exampleWordEn: 'Nice / Fun', isSpecialCharacter: true, letterCategory: 'double_vowel', category: 'Dutch Vowel Digraph (Eu)' },
  { letter: 'Sch', uppercase: 'Sch', lowercase: 'sch', letterName: 'Trigraph Sch', phoneticName: 'SKH', ipa: '/sx/', pronunciationRule: 'Pronounced /sx/ (s followed by velar/uvular fricative kh) at word start.', exampleWordNative: 'School', exampleWordPhonetic: 'SKHOHL', exampleWordEn: 'School', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Dutch Consonant Cluster (Sch)' },
  { letter: 'Ch', uppercase: 'Ch', lowercase: 'ch', letterName: 'Digraph Ch', phoneticName: 'KH', ipa: '/x/', pronunciationRule: 'Voiceless velar/uvular fricative /x/.', exampleWordNative: 'Acht', exampleWordPhonetic: 'AHKHT', exampleWordEn: 'Eight (8)', isSpecialCharacter: true, letterCategory: 'double_consonant', category: 'Dutch Consonant Digraph (Ch)' }
];

/**
 * Missing UK, HE, NL translations for existing SUPPLEMENTAL_POS_TEMPLATES keys
 * so that Ukraine, Israel, and Netherlands NEVER fall back to Spanish ("Yo", "Nosotros").
 */
export const MISSING_HUB_TRANSLATIONS_BY_KEY: Record<
  string,
  Record<
    'UK' | 'HE' | 'NL',
    {
      native: string;
      phonetic: string;
      ipa: string;
      exampleNative: string;
      examplePhonetic: string;
    }
  >
> = {
  'pronoun-i': {
    UK: { native: 'Я (Ya)', phonetic: 'YAH', ipa: '/jɑ/', exampleNative: 'Я розмовляю українською щодня трохи більше.', examplePhonetic: 'yah roz-mov-LYA-yu u-kra-YIN-sko-yu shcho-DNYA TRO-khy BIL-she' },
    HE: { native: 'אני (Ani)', phonetic: 'a-NEE', ipa: '/aˈni/', exampleNative: 'אני מדבר קצת יותר בכל יום.', examplePhonetic: 'a-NEE me-da-BER ktsat yo-TER be-khol yom' },
    NL: { native: 'Ik', phonetic: 'IK', ipa: '/ɪk/', exampleNative: 'Ik spreek elke dag een beetje meer.', examplePhonetic: 'ik SPRAYK EL-kuh dahkh un BAY-tyuh mayr' }
  },
  'pronoun-we': {
    UK: { native: 'Ми (My)', phonetic: 'MY', ipa: '/mɪ/', exampleNative: 'Ми вивчаємо місцеву мову та культуру.', examplePhonetic: 'my vyv-CHA-ye-mo mis-TSE-vu MO-vu ta kul-TU-ru' },
    HE: { native: 'אנחנו (Anakhnu)', phonetic: 'a-NAKH-nu', ipa: '/aˈnaχ.nu/', exampleNative: 'אנחנו לומדים את השפה והתרבות המקומית.', examplePhonetic: 'a-NAKH-nu lom-DEEM et ha-sa-FAH ve-ha-tar-BOOT ha-me-ko-MEET' },
    NL: { native: 'Wij / We', phonetic: 'VEY / WUH', ipa: '/ʋɛi/', exampleNative: 'Wij leren de lokale taal en cultuur.', examplePhonetic: 'vey LAY-ren duh loh-KAH-luh tahl en kul-TOOR' }
  },
  'pronoun-you-polite': {
    UK: { native: 'Ви (Vy)', phonetic: 'VY', ipa: '/ʋɪ/', exampleNative: 'Чи потрібна Вам сьогодні допомога?', examplePhonetic: 'chy po-TRIB-na vam syo-HOD-ni do-po-MO-ha' },
    HE: { native: 'אתה / את (Ata / At)', phonetic: 'a-TAH / AHT', ipa: '/aˈta/', exampleNative: 'האם אתה זקוק לעזרה היום?', examplePhonetic: 'ha-EEM a-TAH za-KOOK le-ez-RAH ha-YOM' },
    NL: { native: 'U', phonetic: 'OO', ipa: '/y/', exampleNative: 'Heeft u vandaag hulp nodig?', examplePhonetic: 'hayft oo vahn-DAHKH hulp NOH-dikh' }
  },
  'adj-important': {
    UK: { native: 'Привітний / Доброзичливий', phonetic: 'pry-VIT-nyy', ipa: '/prɪˈʋit.nɪj/', exampleNative: 'Люди в цьому районі дуже привітні.', examplePhonetic: 'LYU-dy v TSYO-mu ra-YO-ni DU-zhe pry-VIT-ni' },
    HE: { native: 'ידידותי / אדיב', phonetic: 'ye-dee-doo-TEE', ipa: '/je.di.duˈti/', exampleNative: 'האנשים בשכונה הזאת מאוד ידידותיים.', examplePhonetic: 'ha-a-na-SHEEM ba-shkhu-NAH ha-ZOT me-OD ye-dee-doo-tee-YEEM' },
    NL: { native: 'Vriendelijk', phonetic: 'VREEN-duh-lik', ipa: '/ˈvrin.də.lək/', exampleNative: 'De mensen in deze buurt zijn erg vriendelijk.', examplePhonetic: 'duh MEN-sen in DAY-zuh boort zeyn erkh VREEN-duh-lik' }
  },
  'adj-warm-double-consonant': {
    UK: { native: 'Теплий (Teplyy)', phonetic: 'TEP-lyy', ipa: '/ˈtɛp.lɪj/', exampleNative: 'Будь ласка, випийте теплого чаю та відпочиньте.', examplePhonetic: 'bood LAS-ka VY-pyy-te TEP-lo-ho CHA-yu ta vid-po-CHYN-te' },
    HE: { native: 'חם (Kham)', phonetic: 'KHAM', ipa: '/χam/', exampleNative: 'בבקשה שתה תה חם ותנוח.', examplePhonetic: 'be-va-ka-SHAH sha-TEH teh kham ve-ta-NOO-akh' },
    NL: { native: 'Warm', phonetic: 'VAHRM', ipa: '/ʋɑrm/', exampleNative: 'Drink alstublieft wat warme thee en rust uit.', examplePhonetic: 'drink ahl-stoo-BLEEFT vaht VAHR-muh tay en rust oyt' }
  },
  'adj-clean-spotless': {
    UK: { native: 'Чистий (Chystyy)', phonetic: 'CHYS-tyy', ipa: '/ˈt͡ʃɪs.tɪj/', exampleNative: 'Ось чисті рушники та свіжа питна вода.', examplePhonetic: 'os CHYS-ti rush-ny-KY ta SVI-zha pyt-NA vo-DA' },
    HE: { native: 'נקי (Naki)', phonetic: 'na-KEE', ipa: '/naˈki/', exampleNative: 'הנה מגבות נקיות ומי שתייה טריים.', examplePhonetic: 'hi-NEH ma-ga-VOT ne-ki-YOT u-mey shti-YAH tri-YEEM' },
    NL: { native: 'Schoon', phonetic: 'SKHOHN', ipa: '/sxoːn/', exampleNative: 'Hier zijn schone handdoeken en vers drinkwater.', examplePhonetic: 'heer zeyn SKHOH-nuh HAHN-doo-ken en vers DRINK-vah-ter' }
  },
  'adj-expensive-double-s': {
    UK: { native: 'Дорогий (Dorohyy)', phonetic: 'do-ro-HYY', ipa: '/dɔ.rɔˈɦɪj/', exampleNative: 'Це пальто занадто дороге; чи є дешевше?', examplePhonetic: 'tse pal-TO za-NAD-to do-ro-HE; chy ye de-SHEV-she' },
    HE: { native: 'יקר (Yakar)', phonetic: 'ya-KAR', ipa: '/jaˈkaʁ/', exampleNative: 'המעיל הזה יקר מדי; יש לכם אחד זול יותר?', examplePhonetic: 'ha-me-EEL ha-ZEH ya-KAR mi-DAI' },
    NL: { native: 'Duur', phonetic: 'DOOR', ipa: '/dyːr/', exampleNative: 'Deze jas is te duur; heeft u een goedkopere?', examplePhonetic: 'DAY-zuh yahs is tuh door' }
  },
  'adv-slowly': {
    UK: { native: 'Повільно (Povil’no)', phonetic: 'po-VIL-no', ipa: '/pɔˈʋilʲ.nɔ/', exampleNative: 'Чи не могли б Ви говорити повільніше, будь ласка?', examplePhonetic: 'chy ne moh-LY b vy ho-vo-RY-ty po-vil-NI-she bood LAS-ka' },
    HE: { native: 'לאט (Le’at)', phonetic: 'le-AHT', ipa: '/leˈʔat/', exampleNative: 'אפשר לדבר יותר לאט, בבקשה?', examplePhonetic: 'ef-SHAR le-da-BER yo-TER le-AHT be-va-ka-SHAH' },
    NL: { native: 'Langzaam', phonetic: 'LAHNG-zahm', ipa: '/ˈlɑŋ.zaːm/', exampleNative: 'Kunt u alstublieft wat langzamer spreken?', examplePhonetic: 'kunt oo ahl-stoo-BLEEFT vaht LAHNG-zah-mer SPRAY-ken' }
  },
  'adv-quickly-double-p': {
    UK: { native: 'Швидко (Shvydko)', phonetic: 'SHVYD-ko', ipa: '/ˈʃʋɪd.kɔ/', exampleNative: 'Будь ласка, ходіть швидко, потяг вирушає.', examplePhonetic: 'bood LAS-ka kho-DIT SHVYD-ko PO-tyah vy-ru-SHA-ye' },
    HE: { native: 'מהר (Maher)', phonetic: 'ma-HER', ipa: '/maˈheʁ/', exampleNative: 'בוא מהר בבקשה, הרכבת יוצאת.', examplePhonetic: 'bo ma-HER be-va-ka-SHAH ha-ra-KE-vet yo-TSET' },
    NL: { native: 'Snel', phonetic: 'SNEL', ipa: '/snɛl/', exampleNative: 'Kom alstublieft snel, de trein vertrekt.', examplePhonetic: 'kohm ahl-stoo-BLEEFT snel duh treyn ver-TREKT' }
  },
  'conj-because': {
    UK: { native: 'Тому що / Бо (Tomu shcho)', phonetic: 'to-MU shcho', ipa: '/tɔˈmu ʃt͡ʃɔ/', exampleNative: 'Я практикуюся щодня, тому що люблю культуру.', examplePhonetic: 'yah prak-ty-KU-yu-sya shcho-DNYA to-MU shcho lyu-BLYU kul-TU-ru' },
    HE: { native: 'כי / מפני ש- (Ki)', phonetic: 'KEE', ipa: '/ki/', exampleNative: 'אני מתאמן כל יום כי אני אוהב את התרבות.', examplePhonetic: 'a-NEE mit-a-MEN kol yom kee a-NEE o-HEV et ha-tar-BOOT' },
    NL: { native: 'Omdat', phonetic: 'ohm-DAHT', ipa: '/ɔmˈdɑt/', exampleNative: 'Ik oefen elke dag omdat ik van de cultuur houd.', examplePhonetic: 'ik OO-fen EL-kuh dahkh ohm-DAHT ik vahn duh kul-TOOR howt' }
  },
  'conj-although': {
    UK: { native: 'Хоча / Проте (Khocha)', phonetic: 'kho-CHA', ipa: '/xɔˈt͡ʃɑ/', exampleNative: 'Хоча йде дощ, культурний фестиваль триває.', examplePhonetic: 'kho-CHA yde doshch kul-TUR-nyy fes-ty-VAL try-VA-ye' },
    HE: { native: 'למרות ש- (Lamrot she-)', phonetic: 'lam-ROT she', ipa: '/lamˈʁot ʃe/', exampleNative: 'למרות שיורד גשם, פסטיבל התרבות נמשך.', examplePhonetic: 'lam-ROT she-yo-RED GE-shem' },
    NL: { native: 'Hoewel / Toch', phonetic: 'hoo-VEL', ipa: '/ɦuˈʋɛl/', exampleNative: 'Hoewel het regent, gaat het cultuurfestival door.', examplePhonetic: 'hoo-VEL het RAY-khent khaht het фес-tee-vahl dohr' }
  },
  'prep-across-from': {
    UK: { native: 'Навпроти / Поруч із (Navproty)', phonetic: 'nav-PRO-ty', ipa: '/nɑwˈprɔ.tɪ/', exampleNative: 'Аптека знаходиться навпроти залізничного вокзалу.', examplePhonetic: 'ap-TE-ka zna-KHO-dyt-sya nav-PRO-ty za-liz-NYCH-no-ho vok-ZA-lu' },
    HE: { native: 'מול / ליד (Mul / Leyad)', phonetic: 'MOOL / le-YAD', ipa: '/mul/', exampleNative: 'בית המרקחת נמצא מול תחנת הרכבת.', examplePhonetic: 'beyt ha-mir-KA-khat nim-TSA mool ta-kha-NAT ha-ra-KE-vet' },
    NL: { native: 'Tegenover / Naast', phonetic: 'tay-khen-OH-ver', ipa: '/ˌteː.ɣəˈnoː.vər/', exampleNative: 'De apotheek is tegenover het treinstation.', examplePhonetic: 'duh ah-poh-TAYK is tay-khen-OH-ver het TREYN-stah-shon' }
  },
  'expr-it-is-okay-gwaenchanayo': {
    UK: { native: 'Все гаразд / Нічого страшного', phonetic: 'vse ha-RAZD', ipa: '/ʋsɛ ɦɑˈrɑzd/', exampleNative: 'Все гаразд, будь ласка, не поспішайте.', examplePhonetic: 'vse ha-RAZD bood LAS-ka ne po-spi-SHAY-te' },
    HE: { native: 'הכל בסדר / אין בעיה', phonetic: 'ha-KOL be-SE-der', ipa: '/haˈkol beˈse.deʁ/', exampleNative: 'הכל בסדר, קח את הזמן שלך בבקשה.', examplePhonetic: 'ha-KOL be-SE-der kakh et ha-ZMAN shel-KHA' },
    NL: { native: 'Het is oké / Geen probleem', phonetic: 'khayn proh-BLAYM', ipa: '/ɣeːn proːˈbleːm/', exampleNative: 'Geen probleem, neem alstublieft uw tijd.', examplePhonetic: 'khayn proh-BLAYM naym ahl-stoo-BLEEFT oow teyt' }
  },
  'noun-doctor-clinic-uisa': {
    UK: { native: 'Лікар (Likar)', phonetic: 'LI-kar', ipa: '/ˈli.kɑr/', exampleNative: 'Мені потрібно сьогодні звернутися до лікаря в клініці.', examplePhonetic: 'me-NI po-TRIB-no syo-HOD-ni zver-NU-ty-sya do LI-ka-rya' },
    HE: { native: 'רופא / רופאה (Rofe)', phonetic: 'ro-FEH', ipa: '/ʁoˈfe/', exampleNative: 'אני צריך לראות רופא במרפאה היום.', examplePhonetic: 'a-NEE tsa-REEKH lir-OT ro-FEH ba-mir-pa-AH ha-YOM' },
    NL: { native: 'Dokter / Arts', phonetic: 'DOK-ter / AHRTS', ipa: '/ˈdɔk.tər/', exampleNative: 'Ik moet vandaag een arts in de kliniek zien.', examplePhonetic: 'ik moot vahn-DAHKH un ahrts in duh klee-NEEK zeen' }
  },
  'noun-hospital-pharmacy-won': {
    UK: { native: 'Лікарня / Амбулаторія (Likarnya)', phonetic: 'li-KAR-nya', ipa: '/liˈkɑr.nʲɑ/', exampleNative: 'Де знаходиться найближча лікарня чи аптека?', examplePhonetic: 'de zna-KHO-dyt-sya nay-BLYZH-cha li-KAR-nya chy ap-TE-ka' },
    HE: { native: 'בית חולים (Beyt Kholim)', phonetic: 'beyt kho-LEEM', ipa: '/bejt χoˈlim/', exampleNative: 'איפה בית החולים או בית המרקחת הקרוב ביותר?', examplePhonetic: 'EY-fo beyt ha-kho-LEEM o beyt ha-mir-KA-khat' },
    NL: { native: 'Ziekenhuis / Kliniek', phonetic: 'ZEE-ken-hoys', ipa: '/ˈzi.kə(n).ɦœys/', exampleNative: 'Waar is het dichtstbijzijnde ziekenhuis of de apotheek?', examplePhonetic: 'vahr is het dikhtst-BEY-zeyn-duh ZEE-ken-hoys' }
  },
  'verb-understand-comprehend': {
    UK: { native: 'Розуміти (Rozumity)', phonetic: 'ro-zu-MI-ty', ipa: '/rɔ.zʊˈmi.tɪ/', exampleNative: 'Я добре розумію, коли Ви говорите повільно.', examplePhonetic: 'yah DOB-re ro-zu-MI-yu ko-LY vy ho-VO-ry-te po-VIL-no' },
    HE: { native: 'להבין (Lehavin)', phonetic: 'le-ha-VEEN', ipa: '/le.haˈvin/', exampleNative: 'אני מבין היטב כשאתה מדבר לאט.', examplePhonetic: 'a-NEE me-VEEN hey-TEV kshe-a-TAH me-da-BER le-AHT' },
    NL: { native: 'Begrijpen / Verstaan', phonetic: 'buh-KHREY-pen', ipa: '/bəˈɣrɛi.pə(n)/', exampleNative: 'Ik begrijp u goed als u langzaam spreekt.', examplePhonetic: 'ik buh-KHREYP oo khoot ahls oo LAHNG-zahm spraykt' }
  }
};

/**
 * Additional Core Vocabulary Templates (including "Brave / Courageous", "Strong", "Free", "Peace", "Hope", "Home", "Bread", "Safety")
 * across all 14 languages so Dictionary and Translate have deep native coverage.
 */
export const EXTRA_MULTILINGUAL_POS_TEMPLATES: SupplementalPosTemplate[] = [
  {
    key: 'adj-brave-courageous',
    pos: 'Adjective',
    cefr: 'A1',
    category: 'Character & Resilience',
    en: 'Brave / Courageous / Fearless',
    grammarNote: 'Core descriptive adjective for courage and resilience (Ukrainian: Сміливий / Хоробрий / Відважний).',
    exampleEn: 'The brave people protect their community and help their neighbors.',
    byLang: {
      UK: { native: 'Сміливий / Хоробрий', phonetic: 'smi-LY-vyy / kho-ROB-ryy', ipa: '/smʲiˈlɪ.ʋɪj/', exampleNative: 'Сміливі та хоробрі люди захищають свою громаду.', examplePhonetic: 'smi-LY-vi ta kho-ROB-ri LYU-dy za-khy-SHCHA-yut svo-YU hro-MA-du' },
      ES: { native: 'Valiente / Audaz', phonetic: 'bah-LYEHN-teh', ipa: '/baˈljen.te/', exampleNative: 'Las personas valientes protegen a su comunidad.', examplePhonetic: 'lahs pehr-SOH-nahs bah-LYEHN-tehs proh-TEH-hehn ah soo koh-moo-nee-DAHD' },
      FR: { native: 'Courageux / Brave', phonetic: 'koo-rah-ZHUH / BRAHV', ipa: '/ku.ʁa.ʒø/', exampleNative: 'Les citoyens courageux aident leurs voisins.', examplePhonetic: 'leh see-twah-YAHN koo-rah-ZHUH ehd lur vwah-ZAHN' },
      DE: { native: 'Mutig / Tapfer', phonetic: 'MOO-tikh / TAHP-fer', ipa: '/ˈmuː.tɪç/', exampleNative: 'Mutige Menschen helfen ihrer Gemeinschaft.', examplePhonetic: 'MOO-ti-guh MEN-shen HEL-fen EE-rer guh-MAYN-shahft' },
      IT: { native: 'Coraggioso / Valoroso', phonetic: 'koh-rahd-JOH-zoh', ipa: '/ko.radˈdʒo.zo/', exampleNative: 'Le persone coraggiose aiutano la comunità.', examplePhonetic: 'leh pehr-SOH-neh koh-rahd-JOH-zeh ah-YOO-tah-noh lah koh-moo-nee-TAH' },
      PT: { native: 'Corajoso / Valente', phonetic: 'koh-rah-ZHOH-zoo', ipa: '/ko.ɾaˈʒo.zu/', exampleNative: 'As pessoas corajosas protegem a sua comunidade.', examplePhonetic: 'ahsh peh-SOH-ahsh koh-rah-ZHOH-zahsh' },
      JA: { native: '勇敢な (ゆうかんな)', phonetic: 'yū-KAN na', ipa: '/jɯː.kaɴ.na/', exampleNative: '勇敢な人々が地域社会を守り助け合っています。', examplePhonetic: 'yū-kan na hi-to-bi-to ga chi-i-ki sha-kai o ma-mo-ri' },
      KO: { native: '용감한 (Yonggamhan)', phonetic: 'yong-GAM-han', ipa: '/joŋ.ɡam.han/', exampleNative: '용감한 시민들이 이웃과 공동체를 돕습니다.', examplePhonetic: 'yong-gam-han si-min-deul-i i-ut-gwa gong-dong-che-reul dop-seum-ni-da' },
      ZH: { native: '勇敢的 (Yǒnggǎn de)', phonetic: 'YONG-gahn duh', ipa: '/jʊŋ˨˩.kan˨˩˦/', exampleNative: '勇敢的人们保护社区并互相帮助。', examplePhonetic: 'yǒng-gǎn de rén-men bǎo-hù shè-qū bìng hù-xiāng bāng-zhù' },
      AR: { native: 'شجاع (Shujā‘)', phonetic: 'shu-JAA', ipa: '/ʃuˈdʒaːʕ/', exampleNative: 'الأشخاص الشجعان يحمون مجتمعهم ويساعدون جيرانهم.', examplePhonetic: 'al-ash-KHAAS al-shuj-AAN yah-MOON muj-ta-MA-a-hum' },
      HI: { native: 'बहादुर / साहसी (Bahaadur)', phonetic: 'ba-HAA-dur', ipa: '/bə.ɦaː.d̪ʊɾ/', exampleNative: 'बहादुर लोग अपने समुदाय की रक्षा करते हैं।', examplePhonetic: 'ba-HAA-dur lohg AP-neh sa-mu-DAAY kee RAK-shaa kar-teh hayn' },
      RU: { native: 'Смелый / Храбрый', phonetic: 'SMYE-lyy / KHRAB-ryy', ipa: '/ˈsmʲe.ɫɨj/', exampleNative: 'Смелые люди защищают своё сообщество и помогают соседям.', examplePhonetic: 'SMYE-ly-ye LYU-dee za-shee-SHA-yut sva-YO sa-OB-shche-stva' },
      HE: { native: 'אמיץ / גיבור (Amitz)', phonetic: 'a-MITZ', ipa: '/aˈmits/', exampleNative: 'אנשים אמיצים מגנים על הקהילה שלהם ועוזרים לשכנים.', examplePhonetic: 'a-na-SHEEM a-mi-TSEEM me-gi-NEEM al ha-ke-hi-LAH she-la-HEM' },
      NL: { native: 'Dapper / Moedig', phonetic: 'DAHP-per / MOO-dikh', ipa: '/ˈdɑ.pər/', exampleNative: 'Dappere mensen beschermen hun gemeenschap en helpen elkaar.', examplePhonetic: 'DAHP-puh-ruh MEN-sen buh-SKHER-men hun khuh-MAYN-skhahp' }
    }
  },
  {
    key: 'adj-strong-resilient',
    pos: 'Adjective',
    cefr: 'A1',
    category: 'Character & Resilience',
    en: 'Strong / Resilient / Steadfast',
    grammarNote: 'Describes physical strength, community resilience, or determination.',
    exampleEn: 'Together our community is strong and resilient.',
    byLang: {
      UK: { native: 'Сильний / Незламний', phonetic: 'SYL-nyy / nez-LAM-nyy', ipa: '/ˈsɪlʲ.nɪj/', exampleNative: 'Разом наша громада сильна та незламна.', examplePhonetic: 'RA-zom NA-sha hro-MA-da SYL-na ta nez-LAM-na' },
      ES: { native: 'Fuerte / Resistente', phonetic: 'FWEHR-teh', ipa: '/ˈfweɾ.te/', exampleNative: 'Juntos nuestra comunidad es fuerte y resistente.', examplePhonetic: 'HOON-tohs NWEHS-trah koh-moo-nee-DAHD ehs FWEHR-teh' },
      FR: { native: 'Fort / Résilient', phonetic: 'FOHR', ipa: '/fɔʁ/', exampleNative: 'Ensemble, notre communauté est forte et résiliente.', examplePhonetic: 'ahn-SAHM-bluh noh-truh koh-moo-noh-TEH eh fohrt' },
      DE: { native: 'Stark / Belastbar', phonetic: 'SHTAHRK', ipa: '/ʃtaʁk/', exampleNative: 'Gemeinsam ist unsere Gemeinschaft stark.', examplePhonetic: 'guh-MAYN-zahm ist OON-zuh-ruh guh-MAYN-shahft shtahrk' },
      IT: { native: 'Forte / Resiliente', phonetic: 'FOHR-teh', ipa: '/ˈfɔr.te/', exampleNative: 'Insieme la nostra comunità è forte.', examplePhonetic: 'een-SYEH-meh lah NOHS-trah koh-moo-nee-TAH eh FOHR-teh' },
      PT: { native: 'Forte / Resiliente', phonetic: 'FOHR-chee', ipa: '/ˈfɔɾ.tʃi/', exampleNative: 'Juntos a nossa comunidade é forte.', examplePhonetic: 'ZHOON-toosh ah NOH-sah koh-moo-nee-DAH-jee eh FOHR-chee' },
      JA: { native: '強い (つよい)', phonetic: 'tsu-YO-i', ipa: '/tsɯ.jo.i/', exampleNative: '共に私たちのコミュニティは強くたくましいです。', examplePhonetic: 'to-mo ni wa-ta-shi-ta-chi no ko-myu-ni-ti wa tsu-yo-ku' },
      KO: { native: '강한 / 튼튼한 (Ganghan)', phonetic: 'GANG-han', ipa: '/kaŋ.han/', exampleNative: '함께라면 우리 공동체는 강하고 든든합니다.', examplePhonetic: 'ham-kke-ra-myeon u-ri gong-dong-che-neun gang-ha-go' },
      ZH: { native: '坚强 / 强大 (Jiānqiáng)', phonetic: 'JYEN-chyang', ipa: '/tɕjɛn˥.tɕʰjaŋ˧˥/', exampleNative: '团结起来，我们的社区非常坚强。', examplePhonetic: 'tuán-jié qǐ-lái wǒ-men de shè-qū fēi-cháng jiān-qiáng' },
      AR: { native: 'قوي / صامد (Qawī)', phonetic: 'qa-WEE', ipa: '/qaˈwiː/', exampleNative: 'معاً مجتمعنا قوي وصامد.', examplePhonetic: 'MA-an muj-ta-MA-u-naa qa-WEE wa SAA-mid' },
      HI: { native: 'मज़बूत / सशक्त (Mazboot)', phonetic: 'maz-BOOT', ipa: '/məz.buːt̪/', exampleNative: 'एक साथ हमारा समुदाय मज़बूत है।', examplePhonetic: 'ehk saath ha-MAA-raa sa-mu-DAAY maz-BOOT hay' },
      RU: { native: 'Сильный / Стойкий', phonetic: 'SEEL-nyy', ipa: '/ˈsʲilʲ.nɨj/', exampleNative: 'Вместе наше сообщество сильное и стойкое.', examplePhonetic: 'VMYES-tye NA-she sa-OB-shche-stva SEEL-na-ye' },
      HE: { native: 'חזק / חסין (Khazak)', phonetic: 'kha-ZAK', ipa: '/χaˈzak/', exampleNative: 'יחד הקהילה שלנו חזקה.', examplePhonetic: 'YA-khad ha-ke-hi-LAH she-LA-noo kha-za-KAH' },
      NL: { native: 'Sterk / Veerkrachtig', phonetic: 'STERK', ipa: '/stɛrk/', exampleNative: 'Samen is onze gemeenschap sterk en veerkrachtig.', examplePhonetic: 'SAH-men is OHN-zuh khuh-MAYN-skhahp sterk' }
    }
  },
  {
    key: 'noun-freedom-peace-svoboda',
    pos: 'Noun',
    cefr: 'A2',
    category: 'Civic & Humanitarian',
    en: 'Freedom & Peace',
    grammarNote: 'High-frequency civic abstract nouns used across cultural and diplomatic discourse.',
    exampleEn: 'Everyone deserves freedom, dignity, and peace.',
    byLang: {
      UK: { native: 'Свобода і мир', phonetic: 'svo-BO-da i MYR', ipa: '/swɔˈbɔ.dɑ i mɪr/', exampleNative: 'Кожна людина заслуговує на свободу, гідність і мир.', examplePhonetic: 'KOZH-na lyu-DY-na za-slu-HO-vu-ye na svo-BO-du HID-nist i myr' },
      ES: { native: 'Libertad y paz', phonetic: 'lee-behr-TAHD ee pahs', ipa: '/li.βeɾˈtað i paθ/', exampleNative: 'Todos merecen libertad, dignidad y paz.', examplePhonetic: 'TOH-dohs meh-REH-sehn lee-behr-TAHD deeg-nee-DAHD ee pahs' },
      FR: { native: 'Liberté et paix', phonetic: 'lee-behr-TEH eh peh', ipa: '/li.bɛʁ.te e pɛ/', exampleNative: 'Chacun mérite la liberté, la dignité et la paix.', examplePhonetic: 'shah-KUHN meh-REET lah lee-behr-TEH' },
      DE: { native: 'Freiheit und Frieden', phonetic: 'FRY-hahyt oont FREE-den', ipa: '/ˈfʁaɪ.haɪt ʊnt ˈfʁiː.dn̩/', exampleNative: 'Jeder verdient Freiheit, Würde und Frieden.', examplePhonetic: 'YEH-der fer-DEENT FRY-hahyt VOOR-duh oont FREE-den' },
      IT: { native: 'Libertà e pace', phonetic: 'lee-behr-TAH eh PAH-cheh', ipa: '/li.berˈta e ˈpa.tʃe/', exampleNative: 'Tutti meritano libertà, dignità e pace.', examplePhonetic: 'TOOT-tee meh-REE-tah-noh lee-behr-TAH' },
      PT: { native: 'Liberdade e paz', phonetic: 'lee-behr-DAH-jee ee pahsh', ipa: '/li.bɨɾˈda.dʒi i paʃ/', exampleNative: 'Todos merecem liberdade, dignidade e paz.', examplePhonetic: 'TOH-doosh meh-REH-sayng lee-behr-DAH-jee' },
      JA: { native: '自由と平和 (じゆうとへいわ)', phonetic: 'ji-YŪ to HEI-wa', ipa: '/dʑi.jɯː to heː.wa/', exampleNative: '誰もが自由と尊厳と平和を享受する権利があります。', examplePhonetic: 'da-re mo ga ji-yū to son-gen to hei-wa o' },
      KO: { native: '자유와 평화 (Jayuwa Pyeonghwa)', phonetic: 'ja-YU-wa pyeong-HWA', ipa: '/tɕa.ju.wa pʰjʌŋ.hwa/', exampleNative: '모든 사람은 자유와 존엄성, 평화를 누릴 자격이 있습니다.', examplePhonetic: 'mo-deun sa-ram-eun ja-yu-wa pyeong-hwa-reul' },
      ZH: { native: '自由与和平 (Zìyóu yǔ Hépíng)', phonetic: 'TZIH-yoh yoo HUH-peeng', ipa: '/tsɨ˥˩.joʊ˧˥ y˨˩ xɤ˧˥.pʰiŋ˧˥/', exampleNative: '每个人都应该享有自由、尊严与和平。', examplePhonetic: 'měi gè rén dōu yīng-gāi xiǎng-yǒu zì-yóu yǔ hé-píng' },
      AR: { native: 'الحرية والسلام (Al-ḥurrīyah wal-salām)', phonetic: 'al-hur-REE-yah wal-sa-LAAM', ipa: '/al.ħurˈriː.jah was.saˈlaːm/', exampleNative: 'يستحق الجميع الحرية والكرامة والسلام.', examplePhonetic: 'yas-ta-HIQQ al-ja-MEE al-hur-REE-yah wal-sa-LAAM' },
      HI: { native: 'स्वतंत्रता और शांति (Svatantrata aur Shaanti)', phonetic: 'sva-tan-tra-TAA awr SHAAN-ti', ipa: '/sʋə.t̪ən.t̪ɾə.t̪aː/', exampleNative: 'हर कोई स्वतंत्रता, सम्मान और शांति का हकदार है।', examplePhonetic: 'har KOH-ee sva-tan-tra-TAA awr SHAAN-ti kaa hak-DAAR hay' },
      RU: { native: 'Свобода и мир', phonetic: 'sva-BO-da ee MEER', ipa: '/svɐˈbo.də i mʲir/', exampleNative: 'Каждый заслуживает свободы, достоинства и мира.', examplePhonetic: 'KAZH-dyy za-sloo-ZHEE-va-yet sva-BO-dy ee MEE-ra' },
      HE: { native: 'חופש ושלום (Khofesh ve-Shalom)', phonetic: 'KHO-fesh ve-sha-LOM', ipa: '/ˈχo.feʃ ve.ʃaˈlom/', exampleNative: 'לכל אדם מגיע חופש, כבוד ושלום.', examplePhonetic: 'le-khol a-DAM ma-GEE-a KHO-fesh ka-VOD ve-sha-LOM' },
      NL: { native: 'Vrijheid en vrede', phonetic: 'VREY-heyt en VRAY-duh', ipa: '/ˈvrɛi.ɦɛit ɛn ˈvreː.də/', exampleNative: 'Iedereen verdient vrijheid, waardigheid en vrede.', examplePhonetic: 'EE-duh-rayn ver-DEENT VREY-heyt en VRAY-duh' }
    }
  }
];
