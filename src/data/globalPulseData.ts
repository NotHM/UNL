export interface CefrScoreBand {
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  range: string;
  minScore: number;
  maxScore: number;
  title: string;
  desc: string;
  topics: string[];
  sample: {
    native: string;
    phonetic: string;
    en: string;
  };
  rewardCoins: number;
}

export interface DictionaryWord {
  native: string;
  phonetic: string;
  en: string;
  pos: string;
  cat: string;
}

export interface FlashcardItem {
  front: string;
  phonetic: string;
  back: string;
  note: string;
}

export interface CultureLanguageSection {
  overview: string;
  scripts: string[];
  toneAndRegister: string[];
  idioms: Array<{
    phrase: string;
    meaning: string;
    usage: string;
  }>;
}

export interface CultureSocioculturalSection {
  overview: string;
  values: Array<{
    name: string;
    desc: string;
  }>;
  customs: string[];
  taboos: string[];
}

export interface CultureAestheticsSection {
  overview: string;
  traditions: string[];
  symbols: string[];
  palette: string[];
}

export interface CultureEtiquetteSection {
  greeting: string;
  dining: string;
  gifting: string;
  bodyLanguage: string;
}

export interface CultureArchetypesSection {
  overview: string;
  figures: Array<{
    role: string;
    traits: string;
    context: string;
  }>;
}

export interface CultureWorkSection {
  hierarchy: string;
  meetings: string;
  communication: string;
  rituals: string;
}

export interface RoleplayActivityScenario {
  id: string;
  title: string;
  setting: string;
  prompt: string;
  nativeCue: string;
  phoneticCue: string;
  rewardCoins: number;
  options: Array<{
    text: string;
    nativeReply?: string;
    score: number;
    feedback: string;
  }>;
}

export interface CountryQuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
  rewardCoins: number;
}

export interface TravelPhrase {
  native: string;
  phonetic: string;
  en: string;
}

export interface TravelBriefing {
  currency: string;
  emergency: string;
  plugs: string;
  tipping: string;
  transport: string;
  visaNote: string;
  phrases: TravelPhrase[];
}

export interface GlobalPulseCountry {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  region: string;
  langName: string;
  langCode: string; // Maps to LANGUAGES in unlEngine ('KO', 'JA', 'ZH', 'ES', 'FR', 'DE', 'NL', 'EN', 'AR', 'RU', 'HE', 'UK')
  ttsLang: string;
  capital: string;
  scriptType: string;
  hofstede: {
    powerDistance: number;
    individualism: number;
    contextLevel: string;
  };
  scorePath: CefrScoreBand[];
  dictionary: DictionaryWord[];
  flashcards: FlashcardItem[];
  culture: {
    language: CultureLanguageSection;
    sociocultural: CultureSocioculturalSection;
    aesthetics: CultureAestheticsSection;
    etiquette: CultureEtiquetteSection;
    archetypes: CultureArchetypesSection;
    work: CultureWorkSection;
  };
  activities: RoleplayActivityScenario[];
  quiz: CountryQuizQuestion[];
  travel: TravelBriefing;
}

export const GLOBAL_PULSE_COUNTRIES: GlobalPulseCountry[] = [
  {
    id: 'kr',
    name: 'South Korea',
    nativeName: '대한민국 (Daehan Minguk)',
    flag: '🇰🇷',
    region: 'East Asia',
    langName: 'Korean (한국어)',
    langCode: 'KO',
    ttsLang: 'ko-KR',
    capital: 'Seoul',
    scriptType: 'Hangul Featural Alphabet (한글)',
    hofstede: { powerDistance: 60, individualism: 18, contextLevel: 'High-Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Foundations & Hangul Literacy',
        desc: 'Read and pronounce all 24 Hangul jamo, master basic self-introductions, numbers (Sino & Native), and polite -yo endings.',
        topics: ['Hangul Consonants & Vowels', 'Polite Greetings (-요)', 'Ordering at a Café', 'Basic Particles (은/는, 이/가)'],
        sample: { native: '안녕하세요, 만나서 반갑습니다.', phonetic: 'An-nyeong-ha-se-yo, man-na-seo ban-gap-seum-ni-da.', en: 'Hello, nice to meet you.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Daily Routines & Social Navigation',
        desc: 'Navigate Seoul transit, shop at markets, express past/future tenses, and use honorific markers (-시-) appropriately.',
        topics: ['Past & Future Tenses', 'Subway & Directions', 'Shopping & Counters (개, 명, 잔)', 'Honorific Infix -시-'],
        sample: { native: '이 지하철은 강남역에 가요?', phonetic: 'I ji-ha-cheol-eun Gang-nam-yeok-e ga-yo?', en: 'Does this subway train go to Gangnam Station?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Conversational Fluency & Nunchi',
        desc: 'Connect clauses smoothly, explain personal opinions, understand indirect refusals, and switch between Haeyo-che and Hasipsio-che.',
        topics: ['Clause Connectors (-고, -지만, -아서)', 'Indirect Requests', 'Workplace Small Talk', 'Expressing Regret & Gratitude'],
        sample: { native: '시간이 괜찮으시면 같이 커피 한잔 할까요?', phonetic: 'Si-gan-i gwaen-chan-eu-si-myeon ga-chi keo-pi han-jan hal-kka-yo?', en: 'If you have time, shall we grab a cup of coffee together?' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Discourse & Media',
        desc: 'Discuss social trends, deliver structured presentations, use reported speech (-다고 하다), and interpret news broadcasts.',
        topics: ['Indirect Quotations (-다고/냐고)', 'Business Email Etiquette', 'Sino-Korean Compound Vocabulary', 'Debating Social Topics'],
        sample: { native: '이번 프로젝트의 핵심 목표는 사용자 경험을 개선하는 것입니다.', phonetic: 'I-beon peu-ro-jek-teu-ui haek-sim mok-pyo-neun sa-yong-ja gyeong-heom-eul gae-seon-ha-neun geot-im-ni-da.', en: 'The core goal of this project is improving the user experience.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Advanced Rhetoric & Four-Character Idioms',
        desc: 'Deploy Sajaseongeo (4-character Hanja idioms), navigate delicate hierarchical negotiations, and comprehend academic texts.',
        topics: ['Sajaseongeo (사자성어)', 'Diplomatic & Executive Register', 'Literary & Editorial Style', 'Nuanced Modality'],
        sample: { native: '역지사지의 자세로 상대방의 입장을 먼저 배려해야 합니다.', phonetic: 'Yeok-ji-sa-ji-ui ja-se-ro sang-dae-bang-ui ip-jang-eul meon-jeo bae-ryeo-hae-ya ham-ni-da.', en: 'We must first consider the other party’s perspective with an attitude of empathy.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery & Cultural Native-Equivalence',
        desc: 'Command subtle regional dialects, classical allusions, implicit high-context subtext, and executive-level rhetorical precision.',
        topics: ['Classical & Legal Register', 'Subtle Humor & Satire', 'Cross-Generational Sociolects', 'Executive Keynote Delivery'],
        sample: { native: '전통과 혁신이 공존하는 사회에서 진정한 소통의 가치를 재발견합니다.', phonetic: 'Jeon-tong-gwa hyeok-sin-i gong-jon-ha-neun sa-hoe-e-seo jin-jeong-han so-tong-ui ga-chi-reul jae-bal-gyeon-ham-ni-da.', en: 'In a society where tradition and innovation coexist, we rediscover the value of genuine communication.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: '안녕하세요', phonetic: 'An-nyeong-ha-se-yo', en: 'Hello (Polite)', pos: 'Interjection', cat: 'Greetings' },
      { native: '감사합니다', phonetic: 'Gam-sa-ham-ni-da', en: 'Thank you (Formal)', pos: 'Expression', cat: 'Courtesy' },
      { native: '잠시만요', phonetic: 'Jam-si-man-yo', en: 'Excuse me / Just a moment', pos: 'Phrase', cat: 'Daily Life' },
      { native: '주세요', phonetic: 'Ju-se-yo', en: 'Please give me...', pos: 'Verb Ending', cat: 'Dining' },
      { native: '얼마예요?', phonetic: 'Eol-ma-ye-yo?', en: 'How much is it?', pos: 'Question', cat: 'Shopping' },
      { native: '괜찮아요', phonetic: 'Gwaen-chan-a-yo', en: "It's okay / No thank you", pos: 'Adjective', cat: 'Social' },
      { native: '눈치', phonetic: 'Nun-chi', en: 'Social situational awareness', pos: 'Noun', cat: 'Culture' },
      { native: '정', phonetic: 'Jeong', en: 'Deep emotional bond / affection', pos: 'Noun', cat: 'Culture' },
      { native: '선배', phonetic: 'Seon-bae', en: 'Senior mentor / colleague', pos: 'Noun', cat: 'Work' },
      { native: '회식', phonetic: 'Hoe-sik', en: 'Company team dinner', pos: 'Noun', cat: 'Work' }
    ],
    flashcards: [
      { front: '안녕하세요', phonetic: 'An-nyeong-ha-se-yo', back: 'Hello / Are you at peace?', note: 'Standard polite greeting used with acquaintances, staff, and strangers.' },
      { front: '잘 먹겠습니다', phonetic: 'Jal meok-get-seum-ni-da', back: 'I will eat well (said before a meal)', note: 'Shows gratitude to the host or chef before picking up utensils.' },
      { front: '수고하셨습니다', phonetic: 'Su-go-ha-syeot-seum-ni-da', back: 'Thank you for your hard work', note: 'Said when leaving work or thanking service workers (use with peers/juniors, not to a CEO).' },
      { front: '눈치 (Nunchi)', phonetic: 'Nun-chi', back: 'The art of gauging the room', note: 'Essential high-context skill for reading unspoken feelings and social cues.' },
      { front: '정 (Jeong)', phonetic: 'Jeong', back: 'Warm interpersonal attachment', note: 'Grows over shared meals, challenges, and mutual care.' }
    ],
    culture: {
      language: {
        overview: 'Korean is an agglutinative language written in Hangul (commissioned by King Sejong in 1443). It features seven distinct speech levels that encode age, social status, and intimacy directly into verb endings.',
        scripts: ['Hangul (한글) — 14 basic consonants & 10 basic vowels shaped after vocal organs', 'Hanja (漢字) — Sino-Korean roots accounting for ~60% of advanced vocabulary'],
        toneAndRegister: [
          'Hasipsio-che (-습니다): Formal deferential register used in news broadcasts, presentations, and meeting elders.',
          'Haeyo-che (-어요/아요): Polite standard register for everyday adult interactions.',
          'Banmal (반말): Intimate speech used strictly with close friends of the same age or younger individuals after mutual consent.'
        ],
        idioms: [
          { phrase: '눈치가 빠르다 (Nun-chi-ga ppa-reu-da)', meaning: 'To be quick-witted in reading social cues', usage: 'Praising someone who anticipates group needs without being told.' },
          { phrase: '금강산도 식후경 (Geum-gang-san-do sik-hu-gyeong)', meaning: 'Even Mount Geumgang should be seen after eating', usage: 'Emphasizes that sharing a good meal comes first before business or sightseeing.' }
        ]
      },
      sociocultural: {
        overview: 'Rooted in Neo-Confucian relational ethics blended with rapid hyper-modernity ("Ppalli-ppalli" dynamism), Korean society prizes age hierarchy, collective harmony, and deep loyalty.',
        values: [
          { name: 'Jeong (정 • 情)', desc: 'Unconditional warmth, kinship, and shared emotional attachment built over time.' },
          { name: 'Hyo (효 • 孝)', desc: 'Filial piety and deep respect toward parents, elders, and senior mentors.' },
          { name: ' Hongik Ingan (홍익인간)', desc: 'Foundational civic ideal: "To broadly benefit all humankind."' }
        ],
        customs: [
          'Asking (politely) or inferring someone’s birth year early in a relationship to select the proper speech level.',
          'Using two hands (or supporting the right forearm with the left hand) when pouring drinks or handing items to elders.',
          'Removing shoes immediately at the raised entryway (Hyeongwan) of homes.'
        ],
        taboos: [
          'Never write a living person’s name in red ink (historically reserved for the deceased).',
          'Do not stick chopsticks vertically into a bowl of rice (resembles ancestral funeral incense).',
          'Do not begin eating at a shared table before the eldest person lifts their spoon.'
        ]
      },
      aesthetics: {
        overview: 'Korean aesthetics balance vibrant Five-Element colors (Obangsaek) with naturalistic simplicity, curved eaves that mirror mountain ridges, and negative space (Yeobaek).',
        traditions: ['Celadon (Cheongja) & White Porcelain (Baekja)', 'Hanbok flowing lines (Jeogori & Chima)', 'Hanok wooden architecture with Ondol heated floors', 'Pansori narrative musical storytelling'],
        symbols: ['Taegeuk (harmony of cosmic balance)', 'Mugunghwa (Rose of Sharon — resilience)', 'Magpie & Tiger folk paintings (Minhwa)'],
        palette: ['Obangsaek: Cheong (Blue #1E40AF)', 'Jeok (Red #DC2626)', 'Hwang (Gold #EAB308)', 'Baek (White #F8FAFC)', 'Heuk (Charcoal #0F172A)']
      },
      etiquette: {
        greeting: 'Bow 15°–30° from the waist while saying "An-nyeong-ha-se-yo." When shaking hands with a senior, lightly support your right forearm with your left hand.',
        dining: 'Wait for the eldest to lift their spoon first. Rice and soup are eaten with a flat metal spoon; side dishes (Banchan) with metal chopsticks. Never hold the rice bowl in your hand while eating.',
        gifting: 'Present and receive gifts with both hands. Fruit sets, ginseng, or quality pastries are favored when visiting a home.',
        bodyLanguage: 'Maintain respectful posture around elders (avoid crossing legs or putting hands in pockets while speaking to a superior).'
      },
      archetypes: {
        overview: 'Cultural figures that shape Korean ethical and modern identity:',
        figures: [
          { role: 'The Seonbi (선비 • Virtuous Scholar)', traits: 'Principled, lifelong learner, modest, prioritizes integrity over wealth.', context: 'Classical ideal still invoked in academic and civic leadership.' },
          { role: 'The 든든한 선배 (Caring Seonbae)', traits: 'Guides juniors through workplace norms, pays for meals, shields the team.', context: 'Universities, corporations, and professional guilds.' }
        ]
      },
      work: {
        hierarchy: 'Structured titles (Daeri, Gwajang, Bujang, Isa). Always address colleagues by [Last Name] + [Title] + -님 (nim), never by bare first name.',
        meetings: 'Seniority dictates seating (the most senior person sits furthest from the door). Consensus and preparation prior to the meeting are valued.',
        communication: 'High-context; direct "no" is rare. Listen for "We will review it positively" or "It might be slightly difficult" as polite pushback.',
        rituals: 'Hoesik (회식) team dinners build camaraderie; pouring drinks for colleagues and receiving with both hands is key.'
      }
    },
    activities: [
      {
        id: 'kr-act-1',
        title: 'First Hoesik Team Dinner with Director Kim',
        setting: 'Samgyeopsal Restaurant in Yeouido, Seoul',
        prompt: 'Director Kim (the eldest at the table) picks up a bottle to pour a drink into your glass. How do you respond?',
        nativeCue: '김 부장님: "자, 환영합니다! 한잔 받으세요."',
        phoneticCue: 'Gim Bu-jang-nim: "Ja, hwan-yeong-ham-ni-da! Han-jan ba-deu-se-yo."',
        rewardCoins: 20,
        options: [
          { text: 'Hold your glass with both hands (or right hand supported by left at the wrist), bow slightly, and turn your head away from Director Kim when drinking.', nativeReply: '감사합니다, 부장님!', score: 100, feedback: 'Perfect Korean dining etiquette! Holding with two hands and turning slightly away when drinking shows deep respect to elders.' },
          { text: 'Leave the glass on the table so you do not spill it, and drink facing him directly to maintain strong eye contact.', score: 20, feedback: 'Leaving your glass on the table when a senior pours for you is considered disrespectful in Korea.' },
          { text: 'Take the bottle from his hand immediately and pour your own drink.', score: 35, feedback: 'In Korea, you should never pour your own drink at a formal dinner—always let others pour for you and reciprocate.' }
        ]
      },
      {
        id: 'kr-act-2',
        title: 'Exchanging Business Cards (Myeongham)',
        setting: 'Tech Partnership Meeting in Pangyo',
        prompt: 'You meet Vice President Park for the first time. How should you present your business card?',
        nativeCue: '박 상무님: "처음 뵙겠습니다. 박진우입니다."',
        phoneticCue: 'Bak Sang-mu-nim: "Cheo-eum boep-get-seum-ni-da. Bak Jin-u-im-ni-da."',
        rewardCoins: 20,
        options: [
          { text: 'Stand, bow slightly, present your card with both hands (text facing them), and place their card respectfully on the table in front of you during the meeting.', nativeReply: '반갑습니다, 잘 부탁드립니다.', score: 100, feedback: 'Spot on! Treating the Myeongham as an extension of the person sets a trusted tone.' },
          { text: 'Slide the card across the table with one hand and put their card straight into your back pocket.', score: 10, feedback: 'Putting a card into your back pocket or sliding it with one hand is a major breach of business etiquette.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What is the polite standard Korean greeting used when meeting someone?',
        options: ['안녕하세요 (An-nyeong-ha-se-yo)', '고맙다 (Go-map-da)', '잘 자 (Jal ja)', '여보세요 (Yeo-bo-se-yo)'],
        answer: 0,
        explanation: '"안녕하세요" (An-nyeong-ha-se-yo) is the universal polite greeting ("Are you at peace?"). "여보세요" is reserved for answering the telephone.',
        rewardCoins: 15
      },
      {
        q: 'During a Korean meal with elders, how should you handle your rice bowl?',
        options: ['Lift the rice bowl close to your mouth with your left hand', 'Leave the rice bowl on the table and eat rice with a spoon', 'Eat rice only with chopsticks', 'Start eating before the elders so the food stays hot'],
        answer: 1,
        explanation: 'Unlike Japan or China, in Korea the rice bowl stays on the table and rice/soup are eaten with a flat spoon, only after the eldest person begins.',
        rewardCoins: 15
      },
      {
        q: 'Which CEFR score band in GlobalPulse represents B2 (Professional Discourse)?',
        options: ['10–35', '36–55', '56–75', '76–95'],
        answer: 3,
        explanation: 'On the 10–129 scale: A1 (10–35), A2 (36–55), B1 (56–75), B2 (76–95), C1 (96–115), and C2 (116–129).',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'South Korean Won (₩ / KRW) — Cards & T-money accepted almost everywhere',
      emergency: '112 (Police), 119 (Fire & Ambulance), 1330 (24/7 Korea Travel Helpline with translators)',
      plugs: 'Type C & F (220V, 60Hz — two round pins)',
      tipping: 'No tipping culture. Tipping is not expected in restaurants, taxis, or hotels.',
      transport: 'T-money card works seamlessly across Seoul/Busan subways, buses, and taxis; KTX high-speed rail connects major cities. Use Naver Map or KakaoMap.',
      visaNote: 'K-ETA / Visa-free entry for many nationalities (check current K-ETA exemption status).',
      phrases: [
        { native: '화장실이 어디예요?', phonetic: 'Hwa-jang-sil-i eo-di-ye-yo?', en: 'Where is the restroom?' },
        { native: '영수증 주세요.', phonetic: 'Yeong-su-jeung ju-se-yo.', en: 'Please give me the receipt.' },
        { native: '포장해 주세요.', phonetic: 'Po-jang-hae ju-se-yo.', en: 'Please pack this to go.' },
        { native: '물 좀 주세요.', phonetic: 'Mul jom ju-se-yo.', en: 'Water, please.' }
      ]
    }
  },
  {
    id: 'jp',
    name: 'Japan',
    nativeName: '日本 (Nippon / Nihon)',
    flag: '🇯🇵',
    region: 'East Asia',
    langName: 'Japanese (日本語)',
    langCode: 'JA',
    ttsLang: 'ja-JP',
    capital: 'Tokyo',
    scriptType: 'Hiragana, Katakana & Kanji (平仮名・片仮名・漢字)',
    hofstede: { powerDistance: 54, individualism: 46, contextLevel: 'Ultra High-Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Kana Mastery & Desu/Masu Politeness',
        desc: 'Read Hiragana and Katakana, introduce yourself (Jikoshoukai), use core particles (は, を, に, で), and order food politely.',
        topics: ['Hiragana & Katakana', 'Desu / Masu Polite Forms', 'Essential Particles', 'Numbers & Time'],
        sample: { native: 'はじめまして。どうぞよろしくお願いします。', phonetic: 'Ha-ji-me-ma-shi-te. Dou-zo yo-ro-shi-ku o-ne-gai-shi-ma-su.', en: 'Nice to meet you. I look forward to working with you.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Te-Form & Everyday Transit',
        desc: 'Conjugate verbs into Te-form for polite requests (-てください), navigate JR trains, and read ~300 essential Kanji.',
        topics: ['Verb Te-Form & Nai-Form', 'Asking Permission (-てもいいですか)', 'Train Stations & Directions', 'Adjective Conjugations (い / な)'],
        sample: { native: 'すみません、東京駅までどうやって行きますか？', phonetic: 'Su-mi-ma-sen, Tou-kyou-e-ki ma-de dou yat-te i-ki-ma-su ka?', en: 'Excuse me, how do I get to Tokyo Station?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Keigo Intro & Contextual Harmony',
        desc: 'Distinguish Uchi/Soto (in-group vs out-group), use potential and passive forms, and soften opinions with -と思います.',
        topics: ['Giving & Receiving Verbs (あげる・もらう・くれる)', 'Introductory Keigo', 'Conditional Forms (-たら, -바, -なら)', 'Softening Statements'],
        sample: { native: '来週の会議の資料を確認していただけますか？', phonetic: 'Rai-shuu no kai-gi no shi-ryou wo ka-ku-nin shi-te i-ta-da-ke-ma-su ka?', en: 'Could you please review the materials for next week’s meeting?' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Sonkeigo, Kenjougo & Business Discourse',
        desc: 'Command respectful (Sonkeigo) and humble (Kenjougo) honorifics, write business emails, and read newspaper articles.',
        topics: ['Sonkeigo (Respectful) vs Kenjougo (Humble)', 'Nemawashi Consensus Building', 'Formal Written Connectors', '1,000+ Kanji Fluency'],
        sample: { native: 'お忙しいところ恐れ入りますが、ご検討のほどよろしくお願いいたします。', phonetic: 'O-i-so-ga-shii to-ko-ro o-so-re-i-ri-ma-su ga, go-ken-tou no ho-do yo-ro-shi-ku o-ne-gai i-ta-shi-ma-su.', en: 'I apologize for interrupting while you are busy, and kindly ask for your consideration.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Kuuki wo Yomu & Executive Nuance',
        desc: 'Interpret unspoken subtext (Tatemae vs Honne), use four-character idioms (Yojijukugo), and lead formal negotiations.',
        topics: ['Yojijukugo (四字熟語)', 'Seasonal Epistolary Greetings (時候の挨拶)', 'Indirect Diplomatic Refusals', '2,000+ Joyo Kanji'],
        sample: { native: '一期一会の精神を大切にし、誠心誠意対応させていただきます。', phonetic: 'I-chi-go i-chi-e no sei-shin wo tai-setsu ni shi, sei-shin sei-i tai-ou sa-se-te i-ta-da-ki-ma-su.', en: 'Cherishing the spirit of "one time, one meeting," we will respond with utmost sincerity.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery of Classical & Literary Japanese',
        desc: 'Effortless command of literary aesthetics, classical grammar echoes, regional dialects (Kansai-ben), and executive rhetoric.',
        topics: ['Classical Literary Expressions', 'Subtle Irony & Poetic Allusion', 'Executive & Ceremonial Speech', 'Full Kanji & Pitch-Accent Precision'],
        sample: { native: '不易流行の理念のもと、伝統を守りながらも新たな価値を創造してまいります。', phonetic: 'Fu-e-ki ryuu-kou no ri-nen no mo-to, den-tou wo ma-mo-ri-na-ga-ra mo a-ra-ta-na ka-chi wo sou-zou shi-te mai-ri-ma-su.', en: 'Under the principle of permanence and change, we will create new value while safeguarding tradition.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'おはようございます', phonetic: 'O-ha-you go-zai-ma-su', en: 'Good morning (Polite)', pos: 'Expression', cat: 'Greetings' },
      { native: 'ありがとうございます', phonetic: 'A-ri-ga-tou go-zai-ma-su', en: 'Thank you very much', pos: 'Expression', cat: 'Courtesy' },
      { native: 'すみません', phonetic: 'Su-mi-ma-sen', en: 'Excuse me / I am sorry / Thank you', pos: 'Interjection', cat: 'Daily Life' },
      { native: 'いただきます', phonetic: 'I-ta-da-ki-ma-su', en: 'I humbly receive (before meals)', pos: 'Expression', cat: 'Dining' },
      { native: 'ごちそうさまでした', phonetic: 'Go-chi-sou-sa-ma de-shi-ta', en: 'Thank you for the feast (after meals)', pos: 'Expression', cat: 'Dining' },
      { native: 'お疲れ様です', phonetic: 'O-tsu-ka-re-sa-ma de-su', en: 'Thank you for your hard work / Hello at work', pos: 'Expression', cat: 'Work' },
      { native: 'おもてなし', phonetic: 'O-mo-te-na-shi', en: 'Wholehearted, anticipatory hospitality', pos: 'Noun', cat: 'Culture' },
      { native: '本音と建前', phonetic: 'Hon-ne to Ta-te-ma-e', en: 'Private truth vs. public harmony facade', pos: 'Phrase', cat: 'Culture' }
    ],
    flashcards: [
      { front: 'お疲れ様です', phonetic: 'O-tsu-ka-re-sa-ma de-su', back: 'Thank you for your hard work', note: 'The indispensable workplace greeting used throughout the day with colleagues.' },
      { front: 'おもてなし (Omotenashi)', phonetic: 'O-mo-te-na-shi', back: 'Selfless, anticipatory hospitality', note: 'Anticipating a guest’s needs before they even ask, without expecting a reward.' },
      { front: '空気を読む', phonetic: 'Kuu-ki wo yo-mu', back: 'To read the air', note: 'Sensing the mood and unspoken consensus of a room.' },
      { front: '検討します', phonetic: 'Ken-tou shi-ma-su', back: '"We will consider it" (Often a polite No)', note: 'In business, rarely means yes—usually signals polite hesitation or refusal.' }
    ],
    culture: {
      language: {
        overview: 'Japanese combines three writing scripts (Hiragana, Katakana, Kanji) and a rich honorific system (Keigo) that dynamically shifts based on Uchi (in-group) and Soto (out-group) boundaries.',
        scripts: ['Hiragana (46 phonetic syllables for native grammar)', 'Katakana (46 angular syllables for loanwords & emphasis)', 'Kanji (logographic characters for core meaning)'],
        toneAndRegister: [
          'Teineigo (丁寧語): Polite Desu/Masu speech for general adult interaction.',
          'Sonkeigo (尊敬語): Elevates the actions of the listener, client, or superior.',
          'Kenjougo (謙譲語): Humbles your own or your company’s actions to show deference.'
        ],
        idioms: [
          { phrase: '一期一会 (Ichigo Ichie)', meaning: 'One time, one meeting', usage: 'Treat every encounter as a once-in-a-lifetime treasure.' },
          { phrase: '七転び八起き (Nanakorobi Yaoki)', meaning: 'Fall seven times, stand up eight', usage: 'Celebrates quiet perseverance and resilience.' }
        ]
      },
      sociocultural: {
        overview: 'Guided by Wa (和 • social harmony), Japanese society balances collective consideration, punctuality, and public tranquility with refined personal craftsmanship.',
        values: [
          { name: 'Wa (和 • Harmony)', desc: 'Preserving group cohesion and avoiding public friction or confrontation.' },
          { name: 'Meiwaku (迷惑 • Not Troubling Others)', desc: 'Deep mindfulness to avoid inconveniencing neighbors or commuters.' },
          { name: 'Kaizen (改善 • Continuous Improvement)', desc: 'Dedication to incremental mastery in craft and work.' }
        ],
        customs: [
          'Bowing (Ojigi): 15° casual nod (Eshaku), 30° standard business bow (Keirei), 45° deep apology or gratitude (Saikeirei).',
          'Maintaining quiet on commuter trains (phones on manner mode, no voice calls).',
          'Exchanging Omiyage (regional boxed souvenirs) after returning from a trip.'
        ],
        taboos: [
          'Never pass food directly from chopsticks to chopsticks (Hashiwatashi — resembles a funeral bone ritual).',
          'Do not wear outdoor shoes on Tatami mats (even slippers are removed before stepping onto Tatami).',
          'Do not enter an Onsen (hot spring) soaking bath before thoroughly washing and rinsing outside the tub.'
        ]
      },
      aesthetics: {
        overview: 'Japanese aesthetics celebrate impermanence, asymmetry, and quiet contemplation through Wabi-Sabi, Ma (intentional negative space), and Mono no Aware.',
        traditions: ['Chanoyu (Way of Tea)', 'Ikebana (Floral arrangement)', 'Kintsugi (Golden joinery of broken ceramics)', 'Ukiyo-e woodblock prints & Zen rock gardens'],
        symbols: ['Sakura (Cherry blossom — ephemeral beauty)', 'Torii gate (transition from mundane to sacred)', 'Mount Fuji & Red Sun disc'],
        palette: ['Ai-iro (Indigo #1E3A8A)', 'Shu-iro (Vermilion #DC2626)', 'Matcha (Moss Green #3F6212)', 'Sumi (Ink Black #18181B)', 'Kin (Gold #CA8A04)']
      },
      etiquette: {
        greeting: 'Bow with a straight back and hands at your sides (men) or clasped in front (women). Exchange business cards (Meishi) with both hands while standing.',
        dining: 'Say "Itadakimasu" before eating and "Gochisousama deshita" after. Lifting rice and miso soup bowls to chest level is proper etiquette. Slurping soba/ramen is polite.',
        gifting: 'Presentation and wrapping matter as much as the gift itself. Avoid sets of 4 (Shi = death) or 9 (Ku = suffering).',
        bodyLanguage: 'Gesture toward items or directions with an open palm rather than pointing with a single index finger.'
      },
      archetypes: {
        overview: 'Enduring cultural archetypes in Japanese society:',
        figures: [
          { role: 'The Shokunin (職人 • Master Artisan)', traits: 'Lifelong devotion to perfecting a single craft with quiet humility.', context: 'Culinary arts, engineering, precision manufacturing, and design.' },
          { role: 'The Senpai (先輩 • Trusted Senior)', traits: 'Models institutional standards and mentors Kohai (juniors).', context: 'Schools, clubs, and corporate teams.' }
        ]
      },
      work: {
        hierarchy: 'Horenso (報・連・相: Hokoku = Report, Renraku = Inform, Sodan = Consult) forms the backbone of team communication.',
        meetings: 'Nemawashi (根回し • tending the roots) means building informal consensus with stakeholders before the formal meeting takes place.',
        communication: 'Ultra high-context; silence is a natural part of reflection. Pay attention to what is left unsaid.',
        rituals: 'Nomikai after-work gatherings allow slightly more candid exchange ("Bureiko"), though respect remains intact.'
      }
    },
    activities: [
      {
        id: 'jp-act-1',
        title: 'Client Proposal & "Kentou Shimasu"',
        setting: 'Marunouchi Office Tower, Tokyo',
        prompt: 'After you pitch a new timeline, the client nods thoughtfully, inhales softly ("Saaa..."), and says: "少し検討させていただきます (We will consider it)." What should you do?',
        nativeCue: '田中部長: 「なるほど… 少し社内で検討させていただきます。」',
        phoneticCue: 'Ta-na-ka Bu-chou: "Na-ru-ho-do... su-ko-shi sha-nai de ken-tou sa-se-te i-ta-da-ki-ma-su."',
        rewardCoins: 20,
        options: [
          { text: 'Recognize this as polite hesitation; thank them warmly and follow up privately to ask what adjustments would make the proposal comfortable for their team.', nativeReply: 'ありがとうございます。ご懸念点があればぜひお聞かせください。', score: 100, feedback: 'Masterful reading of the air (Kuuki wo yomu)! You respected their face while opening a channel for Nemawashi.' },
          { text: 'Celebrate immediately and announce that the client has practically approved the timeline.', score: 15, feedback: '"Kentou shimasu" after a hesitant pause almost always signals a polite "no" or major reservations.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What does "いただきます" (Itadakimasu) literally express before a meal?',
        options: ['Enjoy your meal', 'I humbly receive (the life and labor behind this meal)', 'The food is delicious', 'Check, please'],
        answer: 1,
        explanation: '"Itadakimasu" expresses humble gratitude toward the ingredients, farmers, and chef before eating.',
        rewardCoins: 15
      },
      {
        q: 'In Japanese business culture, what is "Nemawashi" (根回し)?',
        options: ['Exchanging business cards', 'Quietly consulting stakeholders to build consensus before a formal meeting', 'Bowing at a 45-degree angle', 'Paying the bill at a restaurant'],
        answer: 1,
        explanation: 'Nemawashi ("digging around the roots before transplanting a tree") aligns everyone beforehand so formal meetings run harmoniously.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Japanese Yen (¥ / JPY) — IC Cards (Suica/Pasmo) & credit cards widely accepted; carry some cash for small shrines/ramen shops',
      emergency: '110 (Police), 119 (Fire & Ambulance)',
      plugs: 'Type A & B (100V, 50Hz East / 60Hz West — two flat pins)',
      tipping: 'Strictly no tipping. Leaving cash on a table will cause staff to chase after you to return your "forgotten" money.',
      transport: 'Shinkansen (Bullet Train) & JR/Metro networks run with second-level precision. Stand on the left of escalators in Tokyo (right in Osaka).',
      visaNote: 'Visa-free up to 90 days for many countries; register on Visit Japan Web for fast QR customs entry.',
      phrases: [
        { native: 'お会計をお願いします。', phonetic: 'O-kai-kei wo o-ne-gai-shi-ma-su.', en: 'Check, please.' },
        { native: '英語のメニューはありますか？', phonetic: 'Ei-go no me-nyuu wa a-ri-ma-su ka?', en: 'Do you have an English menu?' },
        { native: 'トイレはどこですか？', phonetic: 'To-i-re wa do-ko de-su ka?', en: 'Where is the restroom?' }
      ]
    }
  },
  {
    id: 'cn',
    name: 'China',
    nativeName: '中国 (Zhōngguó)',
    flag: '🇨🇳',
    region: 'East Asia',
    langName: 'Mandarin Chinese (普通话)',
    langCode: 'ZH',
    ttsLang: 'zh-CN',
    capital: 'Beijing',
    scriptType: 'Simplified Hanzi (简体汉字) + Pinyin',
    hofstede: { powerDistance: 80, individualism: 20, contextLevel: 'High-Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Four Tones, Pinyin & Core Radicals',
        desc: 'Master the 4 Mandarin tones + neutral tone, Pinyin initials/finals, basic pronouns, numbers, and 150 HSK 1 characters.',
        topics: ['Four Tones & Tone Sandhi', 'Greetings & Polite 您 (Nín)', 'Basic SVO Word Order', 'Measure Words (个, 杯, 本)'],
        sample: { native: '你好！很高兴认识你。', phonetic: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', en: 'Hello! Very glad to meet you.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Daily Transactions & Aspect Markers',
        desc: 'Use aspect particles (了, 过, 着), order dishes, negotiate prices, and navigate high-speed rail and mobile payments.',
        topics: ['Completed Action Particle 了 (le)', 'Time-Before-Place Word Order', 'Ordering & Dietary Requests', 'Modal Verbs (会, 能, 可以)'],
        sample: { native: '请问，这附近有地铁站吗？', phonetic: 'Qǐngwèn, zhè fùjìn yǒu dìtiězhàn ma?', en: 'Excuse me, is there a subway station near here?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Connected Discourse & Guanxi Etiquette',
        desc: 'Use 把 (bǎ) and 被 (bèi) constructions, directional complements, and converse naturally about work, travel, and culture.',
        topics: ['The 把 (Bǎ) Disposal Structure', 'Logical Connectors (因为…所以, 虽然…但是)', 'Resultative Complements', 'Banquet & Social Conversation'],
        sample: { native: '虽然中文的声调很有挑战性，但是越学越有意思。', phonetic: 'Suīrán Zhōngwén de shēngdiào hěn yǒu tiǎozhànxìng, dànshì yuè xué yuè yǒu yìsi.', en: 'Although Chinese tones are challenging, the more you study, the more interesting it becomes.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Business Mandarin & Formal Register',
        desc: 'Conduct commercial negotiations, distinguish written (书面语) from spoken (口语) vocabulary, and use common Chengyu.',
        topics: ['Written vs. Spoken Register (书面语)', 'Business Contracts & Partnerships', 'Core 4-Character Chengyu', 'Media & Economic Analysis'],
        sample: { native: '我们希望通过这次合作，实现互利共赢的目标。', phonetic: 'Wǒmen xīwàng tōngguò zhè cì hézuò, shíxiàn hùlì gòngyíng de mùbiāo.', en: 'We hope to achieve the goal of mutual benefit and win-win through this cooperation.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Chengyu Mastery & Classical Allusions',
        desc: 'Integrate historical Chengyu effortlessly, read complex policy and literary texts, and navigate high-stakes diplomacy.',
        topics: ['Historical Chengyu & Idioms', 'Classical Chinese (文言文) Roots', 'Diplomatic Subtext & Mianzi', 'Executive Rhetoric'],
        sample: { native: '求同存异、和而不同是跨文化交流的重要智慧。', phonetic: 'Qiútóng cúnyì, hé ér bù tóng shì kuà wénhuà jiāoliú de zhòngyào zhìhuì.', en: 'Seeking common ground while reserving differences—harmony without uniformity—is vital wisdom in cross-cultural exchange.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Literary & Classical Mastery',
        desc: 'Full command of classical poetry allusions, regional linguistic nuances, and top-tier scholarly and executive discourse.',
        topics: ['Classical Poetry & Philosophy', 'Regional Sociolect Awareness', 'High-Level Literary Composition', 'Mastery of 3,500+ Hanzi'],
        sample: { native: '海内存知己，天涯若比邻；文化的共鸣能够跨越万水千山。', phonetic: 'Hǎinèi cún zhījǐ, tiānyá ruò bǐlín; wénhuà de gòngmíng nénggòu kuàyuè wànshuǐ qiānshān.', en: 'A bosom friend afar brings distant lands near; cultural resonance can cross ten thousand rivers and a thousand mountains.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: '你好 / 您好', phonetic: 'Nǐ hǎo / Nín hǎo', en: 'Hello (Standard / Respectful)', pos: 'Greeting', cat: 'Greetings' },
      { native: '谢谢', phonetic: 'Xièxie', en: 'Thank you', pos: 'Verb', cat: 'Courtesy' },
      { native: '不客气', phonetic: 'Bù kèqi', en: "You're welcome (Don't be polite)", pos: 'Phrase', cat: 'Courtesy' },
      { native: '没关系', phonetic: 'Méi guānxi', en: 'No problem / It doesn’t matter', pos: 'Phrase', cat: 'Social' },
      { native: '买单', phonetic: 'Mǎidān', en: 'Pay the bill / Check please', pos: 'Verb', cat: 'Dining' },
      { native: '关系', phonetic: 'Guānxi', en: 'Reciprocal social network & trust', pos: 'Noun', cat: 'Culture' },
      { native: '面子', phonetic: 'Miànzi', en: 'Social face, dignity & prestige', pos: 'Noun', cat: 'Culture' },
      { native: '慢走', phonetic: 'Màn zǒu', en: 'Take care / Walk slowly (seeing off a guest)', pos: 'Phrase', cat: 'Hospitality' }
    ],
    flashcards: [
      { front: '面子 (Miànzi)', phonetic: 'Miàn-zi', back: 'Face / Social Prestige', note: 'Giving face (给面子) by praising someone publicly builds lasting trust; causing someone to lose face publicly damages relationships.' },
      { front: '关系 (Guānxi)', phonetic: 'Guān-xi', back: 'Trusted reciprocal relationships', note: 'Built through long-term reliability, shared banquets, and mutual assistance.' },
      { front: '吃了吗？', phonetic: 'Chī le ma?', back: 'Have you eaten yet?', note: 'A classic warm neighborly greeting showing care, not necessarily a literal dinner invitation.' },
      { front: '哪里哪里', phonetic: 'Nǎlǐ nǎlǐ', back: 'You flatter me (humble deflection)', note: 'Traditional modest response when complimented.' }
    ],
    culture: {
      language: {
        overview: 'Mandarin Chinese is a tonal, analytic language where pitch contour determines lexical meaning (mā 妈 mother, má 麻 hemp, mǎ 马 horse, mà 骂 scold) and characters (Hanzi) carry 3,000+ years of visual etymology.',
        scripts: ['Simplified Hanzi (Mainland China & Singapore)', 'Traditional Hanzi (Taiwan, Hong Kong, Macau)', 'Hanyu Pinyin romanization with 4 tone diacritics'],
        toneAndRegister: [
          'Pronoun distinction: 你 (nǐ) for peers vs. 您 (nín — literally "you on my heart") for elders, clients, and teachers.',
          'Chengyu (成语): Compact 4-character idioms encapsulating historical parables.',
          'Polite softeners: 一下 (yīxià) after a verb softens commands into gentle suggestions (看一下 "take a quick look").'
        ],
        idioms: [
          { phrase: '入乡随俗 (Rù xiāng suí sú)', meaning: 'Enter a village, follow its customs', usage: 'Chinese equivalent of "When in Rome, do as the Romans do."' },
          { phrase: '马马虎虎 (Mǎmǎhūhū)', meaning: 'Horse-horse, tiger-tiger (So-so / passable)', usage: 'Humorous everyday expression for "just okay" or modest self-assessment.' }
        ]
      },
      sociocultural: {
        overview: 'Chinese culture weaves together Confucian social responsibility, Daoist balance, and dynamic digital entrepreneurship around family, Guanxi, and Mianzi.',
        values: [
          { name: 'Mianzi (面子 • Face)', desc: 'Protecting and elevating mutual dignity in public interactions.' },
          { name: 'Guanxi (关系 • Reciprocal Trust)', desc: 'Long-term relational networks built on mutual favors (Renqing).' },
          { name: 'He (和 • Harmony)', desc: 'Valuing stability, family cohesion, and hospitality toward guests.' }
        ],
        customs: [
          'When pouring tea for others, guests tap two fingers lightly on the table (Kòushǒu礼) to say thank you without interrupting conversation.',
          'At round-table banquets, the seat of honor faces the entrance door.',
          'When toasting (干杯 Gānbēi), hold the rim of your glass slightly lower than that of a senior or elder.'
        ],
        taboos: [
          'Never gift a clock (送钟 sòng zhōng sounds identical to 终 "attending a funeral").',
          'Avoid the number 4 (四 sì sounds like 死 sǐ "death"); favor 8 (八 bā — prosperity) and 6 (六 liù — smooth progress).',
          'Do not tap your bowl with chopsticks or stick them upright in rice.'
        ]
      },
      aesthetics: {
        overview: 'Rooted in Shan Shui (mountain-water ink landscapes), calligraphic brushwork, imperial symmetry, and auspicious symbolism.',
        traditions: ['Calligraphy (Shufa) & Ink Wash Painting', 'Jingdezhen Blue-and-White Porcelain', 'Classical Suzhou Scholar Gardens', 'Gongfu Tea Ceremony'],
        symbols: ['Dragon & Phoenix (auspicious power and harmony)', 'Jade (moral purity and endurance)', 'Plum, Orchid, Bamboo & Chrysanthemum (Four Gentlemen)'],
        palette: ['China Red (#DC2626)', 'Imperial Gold (#EAB308)', 'Celadon Jade (#10B981)', 'Cobalt Porcelain Blue (#1D4ED8)', 'Pine Soot Ink (#18181B)']
      },
      etiquette: {
        greeting: 'Nod or shake hands warmly; address professionals by Title + Surname (e.g., 王总 Wáng Zǒng "Director Wang" or 李老师 Lǐ Lǎoshī "Teacher Li").',
        dining: 'Banquets feature shared dishes on a Lazy Susan (rotate clockwise). The host orders and pays; leaving a tiny bit of food on your plate shows the host provided more than enough.',
        gifting: 'Offer and receive with both hands. Polite hosts may decline a gift once or twice out of modesty before accepting—gently insist.',
        bodyLanguage: 'Walk a guest all the way to the elevator or exit when they leave ("送客 Sòng kè").'
      },
      archetypes: {
        overview: 'Key cultural figures in Chinese tradition and modern life:',
        figures: [
          { role: 'The Junzi (君子 • Exemplary Person)', traits: 'Cultivated, benevolent (Ren), righteous, and composed under pressure.', context: 'Confucian ethical ideal in leadership and scholarship.' },
          { role: 'The Laoban / Entrepreneur (老板)', traits: 'Pragmatic, relationship-savvy, fast-moving, and hospitable at the banquet table.', context: 'Modern commerce and trade.' }
        ]
      },
      work: {
        hierarchy: 'Senior leadership holds decisive authority; respect seniority in seating, speaking order, and toasts.',
        meetings: 'Building personal rapport over tea or dinner is essential before finalizing major agreements.',
        communication: 'Preserve Mianzi—never publicly correct or embarrass a colleague or partner in a group meeting.',
        rituals: 'WeChat is the universal hub for business communication, document sharing, and relationship maintenance.'
      }
    },
    activities: [
      {
        id: 'cn-act-1',
        title: 'Banquet Toast with Director Wang',
        setting: 'Private Dining Room in Shanghai',
        prompt: 'Director Wang stands to clink glasses with you for a welcome toast. How do you position your glass?',
        nativeCue: '王总：“欢迎来到上海，我们干一杯！”',
        phoneticCue: 'Wáng Zǒng: "Huānyíng láidào Shànghǎi, wǒmen gān yī bēi!"',
        rewardCoins: 20,
        options: [
          { text: 'Hold your glass with both hands and touch the rim of your glass slightly lower than the rim of Director Wang’s glass.', nativeReply: '谢谢王总，敬您一杯！', score: 100, feedback: 'Excellent! Lowering your glass rim during a clink is the classic Chinese gesture of respect and giving face (给面子).' },
          { text: 'Raise your glass higher than his so everyone in the room can see the toast.', score: 20, feedback: 'Holding your glass higher than a senior host or elder is seen as placing yourself above them.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'When toasting a senior person in China, how should you clink glasses?',
        options: ['Clink with the rim of your glass slightly lower than theirs', 'Clink with your glass higher than theirs', 'Never let the glasses touch', 'Tap the table with your glass three times'],
        answer: 0,
        explanation: 'Positioning your glass rim slightly lower than the other person’s shows humility and respect.',
        rewardCoins: 15
      },
      {
        q: 'Which gift should NEVER be given in Chinese culture because its pronunciation sounds like "attending a funeral"?',
        options: ['A box of Oolong tea', 'A clock (送钟 sòng zhōng)', 'A basket of peaches', 'Red envelopes (Hongbao)'],
        answer: 1,
        explanation: '送钟 (sòng zhōng, giving a clock) is a homophone for 送终 (attending a funeral/end of life).',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Chinese Yuan / Renminbi (¥ / CNY) — Alipay & WeChat Pay (linkable to international Visa/Mastercard) are used everywhere',
      emergency: '110 (Police), 120 (Ambulance), 119 (Fire)',
      plugs: 'Type A, C & I (220V, 50Hz)',
      tipping: 'No tipping in mainland China restaurants or taxis.',
      transport: 'World-Leading High-Speed Rail (Gaotie) & extensive metro networks; Didi ride-hailing is built right into Alipay.',
      visaNote: '144/240-hour visa-free transit and expanding unilateral visa-free entry for many countries.',
      phrases: [
        { native: '可以用支付宝吗？', phonetic: 'Kěyǐ yòng Zhīfùbǎo ma?', en: 'Can I pay with Alipay?' },
        { native: '请不要放香菜。', phonetic: 'Qǐng bùyào fàng xiāngcài.', en: 'No cilantro, please.' },
        { native: '洗手间在哪里？', phonetic: 'Xǐshǒujiān zài nǎlǐ?', en: 'Where is the restroom?' }
      ]
    }
  },
  {
    id: 'es',
    name: 'Spain',
    nativeName: 'España',
    flag: '🇪🇸',
    region: 'Southern Europe',
    langName: 'Spanish (Español / Castellano)',
    langCode: 'ES',
    ttsLang: 'es-ES',
    capital: 'Madrid',
    scriptType: 'Latin Alphabet (with ñ, á, é, í, ó, ú, ü, ¿, ¡)',
    hofstede: { powerDistance: 57, individualism: 51, contextLevel: 'Medium-High Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Ser vs. Estar & Present Tense Tapas',
        desc: 'Master Spanish pronunciation, noun gender, Ser vs. Estar, present tense regular/stem-changing verbs, and ordering in cafés.',
        topics: ['Ser vs. Estar', 'Present Tense (-ar, -er, -ir)', 'Gender & Number Agreement', 'Ordering Tapas & Café'],
        sample: { native: '¡Hola! ¿Me pones un café con leche, por favor?', phonetic: 'OH-lah! Meh POH-nehs oon kah-FEH kohn LEH-cheh, pohr fah-VOHR?', en: 'Hi! Could you get me a coffee with milk, please?' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Past Tenses (Pretérito vs. Imperfecto)',
        desc: 'Narrate past events using Pretérito Indefinido, Pretérito Perfecto, and Imperfecto; use reflexive verbs and direct/indirect object pronouns.',
        topics: ['Pretérito Indefinido vs. Imperfecto', 'Reflexive Daily Routines', 'Por vs. Para', 'Object Pronouns (lo, la, le, se)'],
        sample: { native: 'Esta mañana hemos desayunado churros en el centro de Madrid.', phonetic: 'EHS-tah mah-NYAH-nah EH-mohs deh-sah-yoo-NAH-doh CHOOR-rohs ehn ehl THEHN-troh deh Mah-DREED.', en: 'This morning we had churros for breakfast in central Madrid.' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Subjunctive Mood & Conversational Flow',
        desc: 'Express wishes, doubts, and emotions with the Present Subjunctive; engage in lively Sobremesa discussions.',
        topics: ['Present Subjunctive (Subjuntivo)', 'Future & Conditional Tenses', 'Giving Advice & Opinions', 'Peninsular Vosotros Forms'],
        sample: { native: 'Espero que tengas un buen viaje y que disfrutes mucho de la gastronomía.', phonetic: 'Ehs-PEH-roh keh TEHN-gahs oon bwehn BYAH-kheh ee keh dees-FROO-tehs MOO-choh deh lah gahs-troh-noh-MEE-ah.', en: 'I hope you have a great trip and really enjoy the food.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Imperfect Subjunctive & Debate',
        desc: 'Build hypothetical "Si" clauses, debate current events, and use authentic Spanish discourse markers and idioms.',
        topics: ['Imperfect Subjunctive & Conditional Clauses', 'Discourse Connectors (Sin embargo, No obstante)', 'Idiomatic Expressions (Modismos)', 'Professional Correspondence'],
        sample: { native: 'Si tuviera más tiempo libre, recorrería toda la costa norte en tren.', phonetic: 'See too-BYEH-rah mahs TYEHM-poh LEE-breh, reh-kohr-reh-REE-ah TOH-dah lah KOHS-tah NOHR-teh ehn trehn.', en: 'If I had more free time, I would travel the entire northern coast by train.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Rhetorical Nuance & Regional Diversity',
        desc: 'Understand regional variations across Spain and Latin America, deploy nuanced irony, and deliver persuasive executive briefings.',
        topics: ['Advanced Register Shifting', 'Cultural & Literary Idioms', 'Academic & Legal Syntax', 'Regional Phonetics (Distinción vs. Seseo)'],
        sample: { native: 'La sobremesa no es simplemente tiempo libre, sino el espacio donde se tejen los vínculos de confianza.', phonetic: 'Lah soh-breh-MEH-sah noh ehs seem-pleh-MEHN-teh TYEHM-poh LEE-breh, SEE-noh ehl ehs-PAH-thyoh DOHN-deh seh TEH-khehn lohs BEEN-koo-lohs deh kohn-FYAHN-thah.', en: 'Sobremesa is not merely free time, but the space where bonds of trust are woven.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Cervantine Mastery & Pan-Hispanic Command',
        desc: 'Native-level command of literary, diplomatic, and colloquial registers with effortless cultural fluency.',
        topics: ['Literary & Journalistic Style', 'Refranero (Proverbial Wisdom)', 'Executive Negotiation', 'Full Dialectal Comprehension'],
        sample: { native: 'En el diálogo intercultural, escuchar con empatía vale tanto como expresarse con elocuencia.', phonetic: 'Ehn ehl DYAH-loh-goh een-tehr-kool-too-RAHL, ehs-koo-CHAHR kohn ehm-pah-TEE-ah BAH-leh TAHN-toh KOH-moh ehks-preh-SAHR-seh kohn eh-loh-KWEHN-thyah.', en: 'In intercultural dialogue, listening with empathy is worth just as much as speaking with eloquence.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Buenos días', phonetic: 'BWEH-nohs DEE-ahs', en: 'Good morning', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Muchas gracias', phonetic: 'MOO-chahs GRAH-thyahs', en: 'Thank you very much', pos: 'Expression', cat: 'Courtesy' },
      { native: 'La cuenta, por favor', phonetic: 'Lah KWEHN-tah, pohr fah-VOHR', en: 'The bill, please', pos: 'Phrase', cat: 'Dining' },
      { native: 'Sobremesa', phonetic: 'Soh-breh-MEH-sah', en: 'Lingering conversation at the table after a meal', pos: 'Noun', cat: 'Culture' },
      { native: 'Tapeo / Ir de tapas', phonetic: 'Eer deh TAH-pahs', en: 'Going from bar to bar sharing small plates', pos: 'Phrase', cat: 'Dining' },
      { native: 'Vale', phonetic: 'BAH-leh', en: 'Okay / Sounds good (Spain)', pos: 'Interjection', cat: 'Daily Life' },
      { native: 'Duende', phonetic: 'DWEHN-deh', en: 'Soulful artistic passion and magnetic emotion', pos: 'Noun', cat: 'Aesthetics' }
    ],
    flashcards: [
      { front: 'Vale', phonetic: 'BAH-leh', back: 'Okay / Agreed / Got it', note: 'The most frequent conversational confirmation word in Spain.' },
      { front: 'La Sobremesa', phonetic: 'Lah soh-breh-MEH-sah', back: 'Post-meal table conversation', note: 'Never rush guests away from the table right after eating—lingering for 30–60 minutes over coffee is cherished.' },
      { front: '¿Me pones...?', phonetic: 'Meh POH-nehs...?', back: 'Could you get me...? (in bars/cafés)', note: 'More natural in Spain than "Quiero..." when ordering from a waiter or bartender.' }
    ],
    culture: {
      language: {
        overview: 'Peninsular Spanish (Castellano) is known for its expressive cadence, direct imperative requests in hospitality, use of "vosotros" for plural informal "you," and distinción (pronouncing z/ci as /θ/).',
        scripts: ['Latin alphabet with acute stress accents (á, é, í, ó, ú), ñ, and inverted question/exclamation marks (¿ ¡)'],
        toneAndRegister: [
          'Tuteo (Tú) is the widespread norm in Spain across most social and workplace settings.',
          'Usted is reserved for very elderly strangers, high judiciary/diplomatic roles, or formal ceremony.',
          'Direct phrasing ("¿Me pones un café?") is warm and natural, not rude—intonation carries the politeness.'
        ],
        idioms: [
          { phrase: 'Estar en su salsa', meaning: 'To be in one’s sauce (in one’s element)', usage: 'Describing someone thriving in a setting they love.' },
          { phrase: 'Dar en el clavo', meaning: 'To hit the nail on the head', usage: 'Getting directly to the core point.' }
        ]
      },
      sociocultural: {
        overview: 'Spanish life revolves around the plaza, intergenerational family gatherings, outdoor socializing (la calle), and savoring time with friends over meals.',
        values: [
          { name: 'Convivencia (Living Together Warmly)', desc: 'Vibrant shared public space where all generations mingle outdoors until late evening.' },
          { name: 'La Familia & Amistad', desc: 'Deep loyalty to family and lifelong circles of friends (la cuadrilla / la peña).' },
          { name: 'Calidad de Vida', desc: 'Working to live rather than living only to work.' }
        ],
        customs: [
          'Two cheek kisses (dos besos — right cheek first, then left) when greeting friends or being introduced socially.',
          'Late dining rhythm: Lunch (la comida, the main meal) is at 14:00–15:30; dinner (la cena) begins around 21:00–22:00.',
          'El Paseo: Early evening stroll through town plazas before tapas.'
        ],
        taboos: [
          'Do not expect restaurants to open for dinner at 18:00 (most kitchens open at 20:30 or 21:00).',
          'Avoid rushing away immediately after finishing the last bite—honor la sobremesa.'
        ]
      },
      aesthetics: {
        overview: 'A dramatic interplay of sun-drenched plazas, Mudéjar geometric tilework (Azulejos), Modernista organic curves (Gaudí), and the raw emotional intensity (Duende) of Flamenco.',
        traditions: ['Flamenco (Cante, Baile & Toque)', 'Mudéjar & Andalusian Courtyard Architecture', 'Catalan Modernisme', 'Golden Age Painting (Velázquez, Goya) & Surrealism (Dalí, Picasso)'],
        symbols: ['Olive Branch & Sun', 'Hand-painted Azulejo Tiles', 'Spanish Classical Guitar'],
        palette: ['Albero Ochre (#D97706)', 'Carmine Red (#DC2626)', 'Mediterranean Cobalt (#1D4ED8)', 'Whitewashed Lime (#F8FAFC)', 'Olive Leaf (#3F6212)']
      },
      etiquette: {
        greeting: 'Firm handshake in formal business; two cheek kisses (starting right) in social introductions involving women or close friends.',
        dining: 'Keep both hands visible on the table (wrists resting on the edge, not in your lap). Bread is placed directly on the tablecloth or bread plate and used to accompany food.',
        gifting: 'Wine, gourmet olive oil, or artisan pastries when invited to a home. Gifts are opened immediately upon receipt.',
        bodyLanguage: 'Warm eye contact, animated hand gestures, and comfortable physical proximity.'
      },
      archetypes: {
        overview: 'Cultural archetypes of the Spanish imagination:',
        figures: [
          { role: 'Quixotic Idealist & Pragmatic Sancho', traits: 'The duality of visionary idealism balanced by grounded earthly wit.', context: 'Literature, philosophy, and everyday humor.' },
          { role: 'El Anfitrión Cercano (The Warm Host)', traits: 'Generous, expressive, makes newcomers feel like part of the table immediately.', context: 'Hospitality and social life.' }
        ]
      },
      work: {
        hierarchy: 'Relationships and personal trust matter deeply; titles are less rigid than in Germany or East Asia.',
        meetings: 'Expect warm personal catch-up for the first 10 minutes before diving into the agenda.',
        communication: 'Expressive and conversational; overlapping speech shows engagement and enthusiasm rather than rudeness.',
        rituals: 'Mid-morning café break (~11:00) and long relationship-building business lunches.'
      }
    },
    activities: [
      {
        id: 'es-act-1',
        title: 'The Business Lunch & La Sobremesa',
        setting: 'Asador Restaurant in Chamberí, Madrid',
        prompt: 'You have just finished dessert at 15:45 with your Spanish partners. They order café solo and continue chatting warmly. What is your best move?',
        nativeCue: 'Carlos: "¿Tomamos un café tranquilo mientras comentamos el proyecto?"',
        phoneticCue: 'KAHR-lohs: "Toh-MAH-mohs oon kah-FEH trahn-KEE-loh MYEHN-trahs koh-mehn-TAH-mohs ehl proh-YEHK-toh?"',
        rewardCoins: 20,
        options: [
          { text: 'Stay and enjoy the Sobremesa—this relaxed post-meal conversation is where real trust and agreements are cemented.', nativeReply: '¡Claro que sí! Un café cortado para mí, por favor.', score: 100, feedback: '¡Exacto! In Spain, la sobremesa is the heart of relationship building.' },
          { text: 'Look at your watch, ask for the bill immediately, and leave while they are ordering coffee.', score: 20, feedback: 'Cutting short la sobremesa abruptly feels cold and transactional in Spanish culture.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What is "La Sobremesa" in Spanish culture?',
        options: ['The tablecloth used at formal dinners', 'The cherished time spent conversing at the table after a meal is finished', 'An appetizer served before lunch', 'The afternoon nap'],
        answer: 1,
        explanation: 'La sobremesa ("over the table") is the unhurried conversation after eating where friendships and business trust deepen.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Euro (€ / EUR)',
      emergency: '112 (All-Europe Emergency Number)',
      plugs: 'Type C & F (230V, 50Hz)',
      tipping: 'Optional — rounding up 5% or leaving small change for great service in restaurants; not mandatory.',
      transport: 'AVE High-Speed Rail connects Madrid, Barcelona, Seville, Valencia, and Málaga rapidly.',
      visaNote: 'Schengen Area rules (90 days within 180 days for visa-exempt travelers).',
      phrases: [
        { native: '¿Me trae la carta, por favor?', phonetic: 'Meh TRAH-eh lah KAHR-tah, pohr fah-VOHR?', en: 'Could you bring me the menu, please?' },
        { native: '¿Dónde está la estación de metro?', phonetic: 'DOHN-deh ehs-TAH lah ehs-tah-THYOHN deh MEH-troh?', en: 'Where is the metro station?' }
      ]
    }
  },
  {
    id: 'fr',
    name: 'France',
    nativeName: 'République française',
    flag: '🇫🇷',
    region: 'Western Europe',
    langName: 'French (Français)',
    langCode: 'FR',
    ttsLang: 'fr-FR',
    capital: 'Paris',
    scriptType: 'Latin Alphabet (with é, è, ê, ë, à, ç, œ)',
    hofstede: { powerDistance: 68, individualism: 71, contextLevel: 'Medium-High Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Liaison, Politeness & Café Foundations',
        desc: 'Master French vowel nasals, liaison rules, Tu vs. Vous, Être/Avoir, and the golden rule of always starting with "Bonjour".',
        topics: ['Nasal Vowels & Liaison', 'Tu vs. Vous', 'Present Tense & Articles (le, la, du, des)', 'Boulangerie & Café Ordering'],
        sample: { native: 'Bonjour Madame, je voudrais un croissant et un café allongé, s’il vous plaît.', phonetic: 'Bohn-zhoor Mah-dahm, zhuh voo-dreh uhn krwah-sahn eh uhn kah-feh ah-lohn-zheh, seel voo pleh.', en: 'Hello Madam, I would like a croissant and an espresso with hot water, please.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Passé Composé vs. Imparfait & Daily Life',
        desc: 'Recount past experiences, use pronouns Y and En, navigate SNCF trains, and discuss cultural outings.',
        topics: ['Passé Composé (Avoir & Être)', 'Imparfait Descriptions', 'Pronouns Y, En, Lui, Leur', 'Making Appointments'],
        sample: { native: 'Hier soir, nous sommes allés voir une exposition près du Louvre.', phonetic: 'Yehr swahr, noo sohm zah-leh vwahr uen ehks-poh-zee-syohn preh due Loovr.', en: 'Last night, we went to see an exhibition near the Louvre.' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Subjonctif & L’Art de la Conversation',
        desc: 'Structure arguments with logical connectors, use the subjunctive after expressions of necessity/emotion, and debate ideas.',
        topics: ['Present Subjunctive (Il faut que...)', 'Conditionnel Politeness', 'Structuring Opinions (D’une part... d’autre part)', 'Workplace Etiquette'],
        sample: { native: 'À mon avis, il est essentiel que nous prenions le temps d’analyser chaque détail.', phonetic: 'Ah mohn nah-vee, eel eh teh-sahn-syehl kuh noo pruhn-yohn luh tahn dah-nah-lee-zeh shahk deh-tahy.', en: 'In my opinion, it is essential that we take the time to analyze every detail.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Cartesian Thesis-Antithesis-Synthesis',
        desc: 'Master French analytical argumentation, nuanced concessions (Certes... néanmoins), and professional discourse.',
        topics: ['Cartesian Essay & Pitch Structure', 'Nuanced Concessions (Quoique, Bien que)', 'Formal Epistolary Formulas', 'Cultural & Philosophical Debate'],
        sample: { native: 'Certes, ce projet comporte des défis, néanmoins il offre une opportunité remarquable.', phonetic: 'Sehrt, suh proh-zheh kohm-pohrt deh deh-fee, neh-ahn-mwahn eel ohfr uen oh-pohr-tue-nee-teh ruh-mahr-kahbl.', en: 'Admittedly, this project entails challenges; nevertheless, it offers a remarkable opportunity.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Esprit, Wit & Diplomatic Eloquence',
        desc: 'Command literary registers, understated irony (litote), and high-level diplomatic or executive French.',
        topics: ['Literary & Diplomatic Register', 'Subtle Wit & Litote', 'Complex Relative Pronouns (lequel, auquel)', 'Executive Negotiation'],
        sample: { native: 'La clarté de l’expression reflète la rigueur de la pensée.', phonetic: 'Lah klahr-teh duh lehks-preh-syohn ruh-fleht lah ree-guhr duh lah pahn-seh.', en: 'Clarity of expression reflects rigor of thought.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Francophone Mastery & Académie Precision',
        desc: 'Native-level mastery of French rhetoric, literary heritage, and colloquial registers.',
        topics: ['Rhetorical Mastery', 'Classical & Modern Literature', 'Pan-Francophone Nuances', 'Keynote Oratory'],
        sample: { native: 'Ce qui se conçoit bien s’énonce clairement, et les mots pour le dire arrivent aisément.', phonetic: 'Suh kee suh kohn-swah byahn seh-nohns klehr-mahn, eh leh moh poor luh deer ah-reev eh-zeh-mahn.', en: 'Whatever is well conceived is clearly said, and the words to say it flow with ease.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Bonjour', phonetic: 'Bohn-zhoor', en: 'Hello / Good day (Mandatory opening)', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Bonsoir', phonetic: 'Bohn-swahr', en: 'Good evening (after ~18:00)', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Excusez-moi, Monsieur / Madame', phonetic: 'Ehks-kue-zeh mwah, Muh-syuh / Mah-dahm', en: 'Excuse me, Sir / Madam', pos: 'Phrase', cat: 'Courtesy' },
      { native: 'L’addition, s’il vous plaît', phonetic: 'Lah-dee-syohn, seel voo pleh', en: 'The check, please', pos: 'Phrase', cat: 'Dining' },
      { native: 'Une carafe d’eau', phonetic: 'Uen kah-rahf doh', en: 'A pitcher of free tap water', pos: 'Noun', cat: 'Dining' },
      { native: 'Savoir-vivre', phonetic: 'Sah-vwahr veevr', en: 'The art of living well and politely', pos: 'Noun', cat: 'Culture' }
    ],
    flashcards: [
      { front: 'Bonjour, Madame / Monsieur', phonetic: 'Bohn-zhoor, Mah-dahm / Muh-syuh', back: 'Good day, Madam / Sir', note: 'Never ask a question or enter a shop in France without saying "Bonjour" first!' },
      { front: 'Une carafe d’eau', phonetic: 'Uen kah-rahf doh', back: 'A pitcher of tap water (free by law)', note: 'Asking for "de l’eau" may bring a paid mineral water bottle; "une carafe d’eau" brings complimentary tap water.' },
      { front: 'Vouvoiement (Vous)', phonetic: 'Voo-vwah-mahn', back: 'Using formal "Vous" with strangers & colleagues', note: 'Always start with "Vous" until explicitly invited to use "Tu" (On peut se tutoyer ?).' }
    ],
    culture: {
      language: {
        overview: 'French prizes precision, elegance, and structured debate. Politeness is encoded through conditional verbs ("Je voudrais") and formal pronouns ("Vous").',
        scripts: ['Latin script with 5 diacritics (accent aigu, grave, circonflexe, tréma, cédille) and ligatures (œ)'],
        toneAndRegister: [
          'Always open every interaction—with a baker, bus driver, or executive—with "Bonjour, Monsieur/Madame."',
          'Use "Vous" by default with adults; switch to "Tu" only when mutually agreed.',
          'Intellectual debate is a sign of respect and engagement, not personal hostility.'
        ],
        idioms: [
          { phrase: 'Couper la poire en deux', meaning: 'To cut the pear in two (meet halfway)', usage: 'Finding a fair compromise in negotiation.' },
          { phrase: 'Avoir le coup de foudre', meaning: 'To be struck by lightning', usage: 'Love at first sight or instant passion for an idea or place.' }
        ]
      },
      sociocultural: {
        overview: 'Anchored in Republican civic values, intellectual rigor (Cartesianism), and L’Art de Vivre—treating gastronomy, literature, and public space with aesthetic care.',
        values: [
          { name: 'Esprit Critique (Analytical Rigor)', desc: 'Testing ideas through reasoned thesis-antithesis debate.' },
          { name: 'Savoir-Vivre (Polite Civility)', desc: 'Respecting public tranquility, discrete vocal volume, and formal courtesy.' },
          { name: 'Droit à la Déconnexion', desc: 'Protecting personal and family life outside working hours.' }
        ],
        customs: [
          'Saying "Bonjour" upon entering any small shop and "Merci, bonne journée, au revoir" when leaving.',
          'La Bise (light air-kisses near the cheeks, usually 2 in Paris) among friends and close colleagues.',
          'Course-by-course dining where meals are savored rather than rushed.'
        ],
        taboos: [
          'Never launch into a question ("Do you speak English?" or "Where is...?") without saying "Bonjour" first.',
          'Avoid asking "What do you do for a living?" as the very first question at a social dinner.',
          'Keep your voice modulated in restaurants and on the Métro.'
        ]
      },
      aesthetics: {
        overview: 'Classical symmetry (Jardins à la française), Haussmannian limestone boulevards, Haute Couture tailoring, and culinary terroir.',
        traditions: ['UNESCO-recognized French Gastronomy', 'Haute Couture & Perfumery', 'Impressionist & Modern Art', 'Literary Café Culture'],
        symbols: ['Fleur-de-lis & Marianne', 'Rooster (Le Coq Gaulois)', 'Haussmann Wrought-Iron Balconies'],
        palette: ['Bleu Marine (#1E3A8A)', 'Limestone Cream (#F5F5F4)', 'Bordeaux Wine (#7F1D1D)', 'Zinc Roof Grey (#64748B)', 'Champagne Gold (#D97706)']
      },
      etiquette: {
        greeting: '"Bonjour Monsieur" or "Bonjour Madame" (never add the person’s last name after Monsieur/Madame in direct address).',
        dining: 'Keep both hands on the table (wrists on the edge). Tear bread into bite-sized pieces rather than biting into a whole roll. Cheese is cut preserving the point/rind shape.',
        gifting: 'High-quality chocolates, books, or flowers (avoid chrysanthemums, which are associated with November cemetery remembrance).',
        bodyLanguage: 'Composed posture, measured gestures, and direct eye contact during conversation.'
      },
      archetypes: {
        overview: 'Iconic figures of French cultural life:',
        figures: [
          { role: 'Le Flâneur (The Observant Stroller)', traits: 'Curious, aesthetically attuned, experiences the city as a living work of art.', context: 'Literature, urban architecture, and arts.' },
          { role: 'L’Intellectuel Engagé', traits: 'Eloquent, analytical, connects practical problems to universal principles.', context: 'Public life, academia, and executive strategy.' }
        ]
      },
      work: {
        hierarchy: 'Clear intellectual and organizational hierarchy; decisions are thoroughly analyzed before implementation.',
        meetings: 'Expect rigorous questioning of the theoretical logic ("Why does this work in principle?") before discussing action steps.',
        communication: 'Eloquent and nuanced; appreciation for well-structured written memos.',
        rituals: 'Protected lunch breaks and legal "Right to Disconnect" from work emails in the evening.'
      }
    },
    activities: [
      {
        id: 'fr-act-1',
        title: 'Entering a Parisian Boulangerie',
        setting: 'Rue des Martyrs, Paris',
        prompt: 'You walk into an artisan bakery at 10:00 AM to buy a baguette. What are the very first words out of your mouth?',
        nativeCue: 'La boulangère vous regarde avec le sourire.',
        phoneticCue: 'Lah boo-lahn-zhehr voo ruh-gahrd ah-vehk luh soo-reer.',
        rewardCoins: 20,
        options: [
          { text: '"Bonjour Madame ! Je voudrais une baguette de tradition, s’il vous plaît."', nativeReply: 'Bonjour ! Voici une tradition bien croustillante.', score: 100, feedback: 'Parfait ! Opening with "Bonjour Madame/Monsieur" unlocks warm French hospitality everywhere.' },
          { text: '"Une baguette, vite." (Without saying Bonjour first)', score: 10, feedback: 'Skipping "Bonjour" is the #1 cultural faux pas in France—it treats the person like a vending machine.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What is the essential first word you must say before asking any question or ordering in France?',
        options: ['S’il vous plaît', 'Bonjour (or Bonsoir in the evening)', 'Pardon', 'Salut'],
        answer: 1,
        explanation: 'In France, "Bonjour" acknowledges the other person’s humanity and dignity; skipping it is considered deeply impolite.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Euro (€ / EUR)',
      emergency: '112 (General Emergency), 15 (SAMU Medical), 17 (Police)',
      plugs: 'Type C & E (230V, 50Hz)',
      tipping: 'Service Compris (15% service is included by law). Leave €1–€3 small change on the table if delighted.',
      transport: 'TGV High-Speed Rail & Paris Métro/RER.',
      visaNote: 'Schengen Area rules apply.',
      phrases: [
        { native: 'Bonjour Monsieur, parlez-vous anglais ?', phonetic: 'Bohn-zhoor Muh-syuh, pahr-leh voo ahn-gleh ?', en: 'Hello Sir, do you speak English?' },
        { native: 'Une carafe d’eau, s’il vous plaît.', phonetic: 'Uen kah-rahf doh, seel voo pleh.', en: 'A pitcher of tap water, please.' }
      ]
    }
  },
  {
    id: 'de',
    name: 'Germany',
    nativeName: 'Deutschland',
    flag: '🇩🇪',
    region: 'Central Europe',
    langName: 'German (Deutsch)',
    langCode: 'DE',
    ttsLang: 'de-DE',
    capital: 'Berlin',
    scriptType: 'Latin Alphabet (with ä, ö, ü, ß)',
    hofstede: { powerDistance: 35, individualism: 67, contextLevel: 'Low-Context (Direct & Explicit)' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Der/Die/Das, V2 Word Order & Everyday Basics',
        desc: 'Master German vowel umlauts, the 3 grammatical genders, Verb-Second (V2) word order, and Sie vs. Du.',
        topics: ['3 Genders (der, die, das)', 'Verb-Second (V2) Rule', 'Nominative & Accusative Cases', 'Ordering at a Bäckerei'],
        sample: { native: 'Guten Tag! Ich hätte gern ein Brötchen und einen Kaffee, bitte.', phonetic: 'GOO-ten tahk! Ikh HET-tuh gern ayn BRURT-khen oont AY-nen KAH-fee, BIT-tuh.', en: 'Good day! I would like a bread roll and a coffee, please.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Perfekt Past Tense, Dative Case & Separable Verbs',
        desc: 'Use separable prefix verbs (einkaufen, anrufen), converse in Perfekt tense, and navigate Deutsche Bahn.',
        topics: ['Separable Verbs (Trennbare Verben)', 'Perfekt Tense (haben / sein)', 'Dative Case & Prepositions', 'Appointments & Punctuality'],
        sample: { native: 'Der Zug nach München fährt heute von Gleis vier ab.', phonetic: 'Dehr tsook nahkh MUEN-khen fehrt HOY-tuh fohn glays feer ahp.', en: 'The train to Munich departs from Platform 4 today.' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Subordinate Clauses (Verb-Final) & Workplace Fluency',
        desc: 'Connect ideas with weil, dass, obwohl (sending the conjugated verb to the end) and use Konjunktiv II for polite requests.',
        topics: ['Verb-Final Subordinate Clauses', 'Konjunktiv II (Könnten Sie...)', 'Genitive Case & Two-Way Prepositions', 'Structured Workplace Discussion'],
        sample: { native: 'Könnten Sie mir bitte die Unterlagen bis Freitag zusenden?', phonetic: 'KURN-ten zee meer BIT-tuh dee OON-ter-lah-gen bis FRAY-tahk TSOO-zen-den?', en: 'Could you please send me the documents by Friday?' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Technical Precision, Passive Voice & Compound Nouns',
        desc: 'Discuss engineering, economics, and policy using passive constructions and precise compound vocabulary.',
        topics: ['Vorgangspassiv vs. Zustandspassiv', 'Noun-Verb Collocations', 'Formal Argumentation (Sachlichkeit)', 'Technical & Business German'],
        sample: { native: 'Unser Ziel ist es, eine nachhaltige und zuverlässige Lösung zu entwickeln.', phonetic: 'OON-zer tseel ist ehs, AY-nuh NAHKH-hahl-ti-guh oont TSOO-fer-les-si-guh LUR-zoong tsoo ent-VIK-eln.', en: 'Our goal is to develop a sustainable and reliable solution.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Academic Nominal Style & Konjunktiv I',
        desc: 'Command journalistic reported speech (Konjunktiv I), extended participial attributes, and executive negotiations.',
        topics: ['Konjunktiv I (Indirect Speech)', 'Nominalstil vs. Verbalstil', 'Executive & Legal Precision', 'Philosophical & Scientific Discourse'],
        sample: { native: 'Angesichts der aktuellen Entwicklungen empfiehlt es sich, die Strategie frühzeitig anzupassen.', phonetic: 'AHN-guh-zikhts dehr ahk-too-EL-len ent-VIK-loong-en emp-FEELT ehs zikh, dee shtrah-tuh-GEE FRUE-tsay-tikh AHN-tsoo-pahs-sen.', en: 'In view of current developments, it is advisable to adapt the strategy at an early stage.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Dichter und Denker Mastery',
        desc: 'Native-level mastery of literary, scientific, and regional German registers.',
        topics: ['Literary & Philosophical German', 'Regional Dialect Awareness (Bairisch, Schwäbisch, Platt)', 'Executive Oratory', 'Idiomatic Nuance'],
        sample: { native: 'Wer fremde Sprachen nicht kennt, weiß nichts von seiner eigenen. — Goethe', phonetic: 'Vehr FREM-duh SHPRAH-khen nikht kent, vays nikhts fohn ZAY-ner AY-guh-nen.', en: 'Those who know nothing of foreign languages know nothing of their own. — Goethe' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Guten Morgen / Guten Tag', phonetic: 'GOO-ten MOR-gen / GOO-ten TAHK', en: 'Good morning / Good day', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Vielen Dank', phonetic: 'FEE-len DAHNK', en: 'Many thanks', pos: 'Expression', cat: 'Courtesy' },
      { native: 'Entschuldigung', phonetic: 'Ent-SHOOL-di-goong', en: 'Excuse me / Sorry', pos: 'Noun', cat: 'Courtesy' },
      { native: 'Feierabend', phonetic: 'FAY-er-ah-bent', en: 'Well-earned evening time after work ends', pos: 'Noun', cat: 'Culture' },
      { native: 'Gemütlichkeit', phonetic: 'Guh-MUET-likh-kayt', en: 'Warmth, coziness, and good cheer', pos: 'Noun', cat: 'Culture' },
      { native: 'Sachlichkeit', phonetic: 'ZAHKH-likh-kayt', en: 'Objective, fact-focused professionalism', pos: 'Noun', cat: 'Work' }
    ],
    flashcards: [
      { front: 'Feierabend', phonetic: 'FAY-er-ah-bent', back: 'Evening freedom after the workday concludes', note: 'Once Feierabend begins, Germans strictly respect personal relaxation time.' },
      { front: 'Sachlichkeit', phonetic: 'ZAHKH-likh-kayt', back: 'Objectivity / Focus on the facts', note: 'In German meetings, direct critique of a plan is about the facts (die Sache), never a personal attack.' },
      { front: 'Pünktlichkeit', phonetic: 'PUENKT-likh-kayt', back: 'Punctuality', note: 'Arriving 5 minutes early is on time; arriving 5 minutes late requires a call ahead.' }
    ],
    culture: {
      language: {
        overview: 'German is famed for its structural logic, compound nouns (Zusammensetzungen) that capture complex concepts in a single word, and low-context clarity.',
        scripts: ['Latin alphabet + 3 Umlauts (Ä/ä, Ö/ö, Ü/ü) and Eszett (ß)'],
        toneAndRegister: [
          'Distinguish formal "Sie" (Herr/Frau + Surname) from informal "Du".',
          'Modal particles (doch, mal, ja, eben) add subtle emotional warmth to otherwise direct sentences.',
          'Clarity and directness are signs of honesty and respect.'
        ],
        idioms: [
          { phrase: 'Ich verstehe nur Bahnhof', meaning: 'I only understand train station', usage: 'Humorous way to say "It’s all Greek to me."' },
          { phrase: 'Daumen drücken', meaning: 'To press thumbs', usage: 'German equivalent of crossing your fingers for good luck.' }
        ]
      },
      sociocultural: {
        overview: 'German society combines civic order (Ordnung), environmental stewardship, and deep appreciation for cozy leisure (Gemütlichkeit) and community clubs (Vereine).',
        values: [
          { name: 'Ordnung & Zuverlässigkeit', desc: 'Reliability, clear rules, and keeping one’s word.' },
          { name: 'Feierabend & Ruhezeit', desc: 'Protecting evening rest and Sunday quiet hours (Sonntagsruhe).' },
          { name: 'Umweltbewusstsein', desc: 'Rigorous recycling, Pfand bottle deposits, and green mobility.' }
        ],
        customs: [
          'Look directly into the other person’s eyes when clinking glasses for a toast ("Prost!" or "Zum Wohl!").',
          'Wait for the green pedestrian light (Ampelmännchen) even when the street appears empty.',
          'Bring a cake or pastries yourself when celebrating your own birthday at the office.'
        ],
        taboos: [
          'Never wish someone a Happy Birthday BEFORE the actual day (considered bad luck in Germany).',
          'Avoid noisy chores (mowing lawns, drilling, vacuuming) on Sundays (Ruhetag).',
          'Do not jaywalk in front of children.'
        ]
      },
      aesthetics: {
        overview: 'Bauhaus "Form follows function" industrial clarity, Romantic forest landscapes (Waldeinsamkeit), and world-renowned symphonic and architectural heritage.',
        traditions: ['Bauhaus Design & Industrial Engineering', 'Classical Symphony (Bach, Beethoven, Brahms)', 'Timber-framed Fachwerk Architecture', 'Bread Culture (3,000+ registered bread varieties)'],
        symbols: ['Brandenburg Gate', 'Black Forest Pine', 'Bauhaus Primary Geometry'],
        palette: ['Slate Charcoal (#1E293B)', 'Amber Gold (#F59E0B)', 'Forest Pine (#065F46)', 'Porcelain White (#F8FAFC)', 'Crimson (#B91C1C)']
      },
      etiquette: {
        greeting: 'Firm, brief handshake with direct eye contact. Include academic titles if applicable (e.g., "Guten Tag, Herr Doktor Müller").',
        dining: '"Guten Appetit!" before starting. Fork in left hand, knife in right (Continental style); do not cut potatoes with a knife—mash or halve them with your fork.',
        gifting: 'Unwrap flowers before handing them to the host (avoid red roses unless romantic, and avoid lilies).',
        bodyLanguage: 'Composed, respectful personal space, and steady eye contact.'
      },
      archetypes: {
        overview: 'Key cultural figures in German society:',
        figures: [
          { role: 'Der Ingenieur / Meister (The Master Craftsperson)', traits: 'Methodical, quality-obsessed, trained through dual apprenticeship.', context: 'Mittelstand engineering and industry.' },
          { role: 'Der Wanderer (Nature Explorer)', traits: 'Seeks renewal and philosophical clarity in forests and mountains.', context: 'Romantic literature and weekend outdoor life.' }
        ]
      },
      work: {
        hierarchy: 'Competence and technical expertise earn authority; flat communication paired with clear role accountability.',
        meetings: 'Stick strictly to the agenda and start on the dot. Come prepared with data and concrete specifications.',
        communication: 'Sachlichkeit (focus on the task/facts)—direct feedback is constructive and never meant personally.',
        rituals: 'Academic knocking on the table (Akademisches Klopfen) with knuckles at the end of lectures or presentations.'
      }
    },
    activities: [
      {
        id: 'de-act-1',
        title: 'Engineering Review in Stuttgart',
        setting: 'Mittelstand R&D Lab',
        prompt: 'During your technical presentation, a German lead engineer says directly: "Die Zahlen auf Folie 4 stimmen nicht mit der Spezifikation überein." How do you respond?',
        nativeCue: 'Herr Weber: "Moment mal, dieser Wert weicht um drei Prozent ab."',
        phoneticCue: 'Hehr VEH-ber: "Moh-MENT mahl, DEE-zer vehrt vaykht oom dray pro-TSENT ahp."',
        rewardCoins: 20,
        options: [
          { text: 'Appreciate the direct factual precision (Sachlichkeit), address the data point objectively without taking offense, and confirm the exact calculation.', nativeReply: 'Danke für den Hinweis, Herr Weber. Schauen wir uns die Berechnung direkt an.', score: 100, feedback: 'Genau! In Germany, direct factual critique shows they are taking your work seriously.' },
          { text: 'Feel personally insulted by the directness and try to change the subject with a joke.', score: 20, feedback: 'In German low-context work culture, separating the person from the technical fact (Sachlichkeit) is essential.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'Why should you NEVER wish a German person "Happy Birthday" a day early?',
        options: ['It is considered bad luck in German tradition', 'Birthdays are only celebrated every 5 years', 'It requires a formal written card', 'Only family members can say it'],
        answer: 0,
        explanation: 'In Germany, congratulating someone before their actual birthday (vorfeiern) is considered bad luck!',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Euro (€ / EUR) — Cards widely accepted, though smaller bakeries/kiosks still love cash ("Nur Bares ist Wahres")',
      emergency: '112 (Fire & Ambulance), 110 (Police)',
      plugs: 'Type C & F (230V, 50Hz)',
      tipping: 'Round up the bill by 5%–10% directly when telling the server the total you want to pay (e.g., if the bill is €18.20, say "Zwanzig, bitte").',
      transport: 'ICE High-Speed Rail & S-Bahn/U-Bahn networks (validate paper tickets before boarding as there are no turnstiles).',
      visaNote: 'Schengen Area rules apply.',
      phrases: [
        { native: 'Kann ich mit Karte zahlen?', phonetic: 'Kahn ikh mit KAHR-tuh TSAH-len?', en: 'Can I pay by card?' },
        { native: 'Zusammen oder getrennt?', phonetic: 'Tsoo-ZAHM-men OH-der guh-TRENT?', en: 'Together or separate (bills)?' }
      ]
    }
  },
  {
    id: 'nl',
    name: 'Netherlands',
    nativeName: 'Nederland',
    flag: '🇳🇱',
    region: 'Western Europe',
    langName: 'Dutch (Nederlands)',
    langCode: 'NL',
    ttsLang: 'nl-NL',
    capital: 'Amsterdam (Seat of Govt: The Hague)',
    scriptType: 'Latin Alphabet (with digraph ij)',
    hofstede: { powerDistance: 38, individualism: 80, contextLevel: 'Low-Context (Egalitarian & Direct)' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'De vs. Het, Guttural G & Café Basics',
        desc: 'Pronounce Dutch diphthongs (ui, ij, eu) and soft/hard G, use De and Het articles, and greet neighbors warmly.',
        topics: ['De vs. Het Articles', 'Dutch Diphthongs (ui, ij, oe)', 'Present Tense & Inversion', 'Ordering Koffie Verkeerd'],
        sample: { native: 'Goedemorgen! Mag ik een koffie verkeerd en een stroopwafel, alstublieft?', phonetic: 'KHOO-duh-mor-khen! Mahkh ik un KOF-fee ver-KAYRT en un STROHP-vah-fel, ahl-stoo-BLEEFT?', en: 'Good morning! May I have a café au lait and a stroopwafel, please?' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Separable Verbs, Cycling & Daily Life',
        desc: 'Use Diminutives (-je/-tje), Perfectum past tense, and navigate OV-chipkaart transit and cycling lanes.',
        topics: ['Diminutives (-je, -tje, -pje)', 'Perfectum Past Tense', 'Separable Verbs', 'Weather & Cycling Conversations'],
        sample: { native: 'Het regent een beetje, maar ik ga toch op de fiets naar mijn werk.', phonetic: 'Het RAY-khent un BAYT-yuh, mahr ik khah tokh op duh FEETS nahr mayn verk.', en: 'It is raining a little bit, but I am still going to work by bike.' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Er-Constructions & Polder Consensus',
        desc: 'Master the versatile word "er", subordinate clauses, and participate in egalitarian workplace discussions.',
        topics: ['The 4 Uses of "Er"', 'Subordinate Clauses (omdat, dat, als)', 'Expressing Direct Opinions Politely', 'Borrel Socializing'],
        sample: { native: 'Wat vind jij van dit voorstel? Laten we het samen bespreken.', phonetic: 'Vaht vint yay vahn dit VOR-stel? LAH-ten vuh het ZAH-men buh-SPRAY-ken.', en: 'What do you think of this proposal? Let’s discuss it together.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Dutch & Nuanced Modal Particles',
        desc: 'Deploy Dutch modal particles (hoor, toch, even, maar) to soften directness and lead professional meetings.',
        topics: ['Modal Particles (even, hoor, toch, maar)', 'Poldermodel Decision Making', 'Passive Constructions (worden / zijn)', 'Media & Policy Debates'],
        sample: { native: 'Zullen we eerst alle perspectieven op een rijtje zetten voordat we beslissen?', phonetic: 'ZUL-len vuh ayrst AHL-luh per-spek-TEE-ven op un RAYT-yuh ZET-ten VOR-daht vuh buh-SLIS-sen?', en: 'Shall we first line up all perspectives before we decide?' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Idiomatic Richness & Maritime Proverbs',
        desc: 'Command hundreds of maritime and trade idioms, academic Dutch, and executive moderation.',
        topics: ['Maritime & Trade Idioms', 'Academic & Legal Register', 'Nuanced Understatement', 'Flemish (Belgian Dutch) Variations'],
        sample: { native: 'Door open en eerlijk te communiceren, weten we precies waar we aan toe zijn.', phonetic: 'Dor OH-pen en AYR-lik tuh kom-moo-ni-SAY-ren, VAY-ten vuh pruh-SEES vahr vuh ahn too zayn.', en: 'By communicating openly and honestly, we know exactly where we stand.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Golden Age & Modern Literary Mastery',
        desc: 'Complete native-level command of Dutch syntax, humor, and cultural subtext.',
        topics: ['Literary & Journalistic Mastery', 'Subtle Irony & Polder Humor', 'Executive Diplomacy', 'Full Regional Fluency'],
        sample: { native: 'Samenwerking op basis van gelijkwaardigheid vormt het fundament van onze samenleving.', phonetic: 'ZAH-men-ver-king op BAH-sis vahn khuh-LAYK-vahr-dikh-hayt vormt het fun-dah-MENT vahn ON-zuh ZAH-men-lay-ving.', en: 'Cooperation based on equality forms the foundation of our society.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Goedemorgen / Hoi', phonetic: 'KHOO-duh-mor-khen / Hoy', en: 'Good morning / Hi', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Dank je wel / Dank u wel', phonetic: 'Dahnk yuh vel / Dahnk oo vel', en: 'Thank you (Informal / Formal)', pos: 'Expression', cat: 'Courtesy' },
      { native: 'Gezellig', phonetic: 'Khuh-ZEL-likh', en: 'Cozy, convivial, warm togetherness', pos: 'Adjective', cat: 'Culture' },
      { native: 'Lekker', phonetic: 'LEK-ker', en: 'Delicious, pleasant, nice (food, weather, mood)', pos: 'Adjective', cat: 'Daily Life' },
      { native: 'Borrel', phonetic: 'BOR-rel', en: 'Late-afternoon drinks & bitterballen snacks', pos: 'Noun', cat: 'Social' },
      { native: 'Polderen', phonetic: 'POL-duh-ren', en: 'Reaching pragmatic consensus through dialogue', pos: 'Verb', cat: 'Work' }
    ],
    flashcards: [
      { front: 'Gezellig', phonetic: 'Khuh-ZEL-likh', back: 'Cozy, warm, socially enjoyable', note: 'The single most important cultural concept in the Netherlands—describes good company, warm lighting, and convivial atmosphere.' },
      { front: 'Poldermodel', phonetic: 'POL-der-moh-del', back: 'Consensus decision-making', note: 'Originated from centuries of neighbors cooperating to maintain dikes and pump water regardless of differences.' },
      { front: 'Gefeliciteerd met...', phonetic: 'Khuh-fay-lee-see-TAYRT met...', back: 'Congratulations on [someone else’s] birthday!', note: 'At a Dutch birthday party, you congratulate EVERY family member and friend in the circle, not just the birthday person!' }
    ],
    culture: {
      language: {
        overview: 'Dutch bridges English and German with an affectionate fondness for diminutives (-je/-tje) and transparent, direct phrasing.',
        scripts: ['Latin alphabet; the digraph "IJ" is capitalized together as a single unit (e.g., IJsselmeer)'],
        toneAndRegister: [
          'Informal "jij/je" is the default in almost all workplaces and everyday stores.',
          'Dutch directness (Beslissend & Eerlijk) values honesty over sugarcoating—Adding "even" or "hoor" keeps it friendly.',
          '"Lekker" is used for everything from food ("lekker eten") to sleeping ("lekker slapen") and weather ("lekker weertje").'
        ],
        idioms: [
          { phrase: 'Nu komt de aap uit de mouw', meaning: 'Now the monkey comes out of the sleeve', usage: 'Now the true motive or hidden truth is revealed!' },
          { phrase: 'Met de deur in huis vallen', meaning: 'To fall into the house with the door', usage: 'Getting straight to the point without small talk.' }
        ]
      },
      sociocultural: {
        overview: 'Shaped by water management and merchant trade, Dutch culture champions egalitarianism ("Doe maar normaal"), pragmatic consensus, and work-life balance.',
        values: [
          { name: 'Gezelligheid (Warm Conviviality)', desc: 'Creating welcoming, unpretentious social spaces with candles, coffee, and good conversation.' },
          { name: 'Gelijkwaardigheid (Equality)', desc: 'Everyone’s voice counts equally at the table, from intern to CEO.' },
          { name: 'Nuchterheid (Down-to-Earth Pragmatism)', desc: 'Valuing modesty and practical solutions over flashy status symbols.' }
        ],
        customs: [
          'Three cheek kisses (left-right-left) among close friends/family; at birthdays, congratulate the entire circle.',
          'Keeping curtains open in ground-floor canal houses in the evening (historic transparency, though looking straight in is impolite).',
          'Sending a Tikkie (instant payment request link) to split bills evenly ("Going Dutch").'
        ],
        taboos: [
          'Never walk in the red-paved bike lanes (Fietspaden)—cyclists have the right of way and move fast.',
          'Avoid boasting about wealth, luxury cars, or hierarchy ("Doe maar normaal, dan doe je al gek genoeg").'
        ]
      },
      aesthetics: {
        overview: 'Golden Age mastery of natural light (Vermeer, Rembrandt), Delft Blue ceramics, De Stijl geometric abstraction (Mondrian), and human-centric urban cycling design.',
        traditions: ['Delftware Blue & White Pottery', 'Dutch Golden Age Portraiture & Light', 'De Stijl & Dutch Design', 'Gable Canal Architecture'],
        symbols: ['Windmill & Tulip', 'Orange Lion (Oranje)', 'Omafiets (Classic Upright Bicycle)'],
        palette: ['Oranje (#F97316)', 'Delft Blue (#1D4ED8)', 'Canal Brick (#7C2D12)', 'Polder Meadow Green (#15803D)', 'Cloud White (#F8FAFC)']
      },
      etiquette: {
        greeting: 'Warm handshake and first-name introduction; say "Hoi" or "Goedendag."',
        dining: 'Prompt dinner time (~18:00). Splitting the bill ("ieder voor zich") or using Tikkie is completely normal and expected among friends.',
        gifting: 'Flowers, wine, or a book. Gifts are opened right away.',
        bodyLanguage: 'Relaxed, approachable, and eye-level.'
      },
      archetypes: {
        overview: 'Cultural figures of the Netherlands:',
        figures: [
          { role: 'De Polderaar (Consensus Builder)', traits: 'Pragmatic, listens to every stakeholder over coffee, finds workable middle ground.', context: 'Civic planning, unions, and corporate teams.' },
          { role: 'De Fietser (All-Weather Cyclist)', traits: 'Resilient, eco-conscious, pedals calmly against headwinds with a warm smile.', context: 'Daily urban life.' }
        ]
      },
      work: {
        hierarchy: 'One of the flattest hierarchies in the world; managers are facilitators rather than commanders.',
        meetings: 'Everyone is expected to contribute their honest opinion during Polder discussions.',
        communication: 'Direct and transparent—"no" means "no," and constructive disagreement is welcomed.',
        rituals: 'VrijMiBo (Vrijdagmiddagborrel) — Friday late-afternoon drinks and bitterballen with colleagues.'
      }
    },
    activities: [
      {
        id: 'nl-act-1',
        title: 'A Dutch Circle Birthday Party (Kringverjaardag)',
        setting: 'Living Room in Utrecht',
        prompt: 'You arrive at your colleague Sanne’s birthday party. Her parents, partner, and friends are sitting in a circle of chairs. After congratulating Sanne, what do you do next?',
        nativeCue: 'Sanne: "Wat leuk dat je er bent! Dit zijn mijn moeder en mijn broer."',
        phoneticCue: 'SAHN-nuh: "Vaht lurk daht yuh er bent! Dit zayn mayn MOO-der en mayn broor."',
        rewardCoins: 20,
        options: [
          { text: 'Go around the circle and say "Gefeliciteerd met Sanne!" (Congratulations on Sanne!) to her mother, brother, and guests before taking a seat.', nativeReply: 'Gefeliciteerd met Sanne!', score: 100, feedback: 'Helemaal goed! Congratulating the whole circle on the birthday person is a beloved Dutch tradition.' },
          { text: 'Ignore the family circle and stand alone in the kitchen.', score: 15, feedback: 'In a Dutch Kringverjaardag, greeting the circle and congratulating everyone on the host’s birthday is essential.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What does the Dutch word "Gezellig" describe?',
        options: ['A type of bicycle gear', 'A warm, cozy, convivial atmosphere with good company', 'A formal tax document', 'Heavy rain'],
        answer: 1,
        explanation: 'Gezellig is the quintessential Dutch concept of warmth, coziness, and enjoyable togetherness.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Euro (€ / EUR) — Contactless Pin/Card only in many cafés and buses',
      emergency: '112',
      plugs: 'Type C & F (230V, 50Hz)',
      tipping: 'Round up 5%–10% for friendly service.',
      transport: 'NS Trains & OVpay (tap in AND tap out with any contactless bank card or phone). Watch out for red bike lanes!',
      visaNote: 'Schengen Area rules apply.',
      phrases: [
        { native: 'Mag ik pinnen, alstublieft?', phonetic: 'Mahkh ik PIN-nen, ahl-stoo-BLEEFT?', en: 'May I pay by card, please?' },
        { native: 'Proost! Wat is het hier gezellig.', phonetic: 'Prohst! Vaht is het heer khuh-ZEL-likh.', en: 'Cheers! It is so cozy here.' }
      ]
    }
  },
  {
    id: 'us',
    name: 'United States',
    nativeName: 'United States of America',
    flag: '🇺🇸',
    region: 'North America',
    langName: 'American English',
    langCode: 'EN',
    ttsLang: 'en-US',
    capital: 'Washington, D.C.',
    scriptType: 'Latin Alphabet',
    hofstede: { powerDistance: 40, individualism: 91, contextLevel: 'Low-Context (Explicit & Action-Oriented)' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Everyday Greetings, Small Talk & Service Basics',
        desc: 'Master stress-timed English rhythm, friendly small talk ("How’s it going?"), and ordering food with customization.',
        topics: ['Stress-Timed Rhythm', 'Friendly Small Talk', 'Present Simple & Continuous', 'Ordering & Tipping Basics'],
        sample: { native: 'Hi there! Could I get an iced coffee with oat milk to go, please?', phonetic: 'Hay thehr! Kood ay get an ayst KAW-fee with oht milk tuh goh, pleez?', en: 'Polite everyday café request.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Phrasal Verbs & Conversational Storytelling',
        desc: 'Use high-frequency phrasal verbs (look into, figure out, catch up), past tenses, and everyday American idioms.',
        topics: ['Core Phrasal Verbs', 'Past Simple vs. Present Perfect', 'Making Plans & Invitations', 'Travel & Directions'],
        sample: { native: 'Let’s catch up over lunch next week and figure out the schedule.', phonetic: 'Lets kach uhp OH-ver luhnch nekst week and FIG-yer owt thuh SKEJ-ool.', en: 'Friendly professional planning.' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Workplace Collaboration & Constructive Feedback',
        desc: 'Pitch ideas clearly, use conditional structures to soften feedback, and participate actively in brainstorming.',
        topics: ['Softening Feedback ("What if we...")', 'Active Listening & Follow-up Questions', 'Email & Slack Etiquette', 'Elevator Pitches'],
        sample: { native: 'That’s a great starting point—what if we also tested a simpler onboarding flow?', phonetic: 'Thats uh grayt STAHR-ting poynt—waht if wee AWL-soh TES-ted uh SIM-pler ON-bor-ding floh?', en: 'Collaborative American workplace feedback.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Executive Presentations & Persuasive Storytelling',
        desc: 'Structure data-driven narratives, handle Q&A on your feet, and decode sports/startup metaphors in business.',
        topics: ['Executive Summary First (BLUF)', 'Sports & Tech Idioms ("Ballpark figure")', 'Negotiation & Win-Win Framing', 'Cross-Functional Leadership'],
        sample: { native: 'To give you a ballpark figure, this initiative should boost retention by fifteen percent in Q3.', phonetic: 'Tuh giv yoo uh BAWL-pahrk FIG-yer, this i-NISH-uh-tiv shood boost ree-TEN-shuhn bay fif-TEEN per-SENT in kyoo three.', en: 'Executive estimate with business idiom.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Nuanced Rhetoric, Legal/Policy Precision & Humor',
        desc: 'Command persuasive rhetoric, dry humor, regional sociolects, and high-stakes diplomatic communication.',
        topics: ['Rhetorical Triads & Cadence', 'Diplomatic & Legal Framing', 'Regional Cultural Literacy', 'Crisis Communication'],
        sample: { native: 'Innovation thrives where diverse perspectives are not merely tolerated, but actively championed.', phonetic: 'In-uh-VAY-shuhn thrayvz wehr day-VERS per-SPEK-tivz ahr naht MEER-lee TAHL-er-ay-ted, buht AK-tiv-lee CHAM-pee-uhnd.', en: 'Keynote rhetorical delivery.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery of Oratory, Literature & Idiomatic Subtext',
        desc: 'Effortless command of American literary, academic, and colloquial registers.',
        topics: ['Presidential & Civic Oratory', 'Literary & Journalistic Style', 'Full Idiomatic Mastery', 'Cross-Cultural Mediation'],
        sample: { native: 'Clear communication bridges the gap between ambitious vision and tangible reality.', phonetic: 'Kleer kuh-myoo-ni-KAY-shuhn BRIJ-ez thuh gap bi-TWEEN am-BISH-uhs VIZH-uhn and TAN-juh-buhl ree-AL-i-tee.', en: 'Executive synthesis.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: "How's it going?", phonetic: 'Howz it GOH-ing?', en: 'Friendly hello (usually answered "Good, how are you?")', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Touch base', phonetic: 'Tuhch bays', en: 'Briefly connect or check in with someone', pos: 'Idiom', cat: 'Work' },
      { native: 'Ballpark figure', phonetic: 'BAWL-pahrk FIG-yer', en: 'A rough numerical estimate', pos: 'Idiom', cat: 'Work' },
      { native: 'Rain check', phonetic: 'Rayn chek', en: 'Politely rescheduling an invitation for later', pos: 'Noun', cat: 'Social' },
      { native: 'Potluck', phonetic: 'PAHT-luhk', en: 'Gathering where each guest brings a dish to share', pos: 'Noun', cat: 'Culture' }
    ],
    flashcards: [
      { front: 'Can I take a rain check?', phonetic: 'Kan ay tayk uh rayn chek?', back: 'I cannot make it this time, but I genuinely want to reschedule', note: 'Origins come from baseball tickets issued when a game was rained out.' },
      { front: 'How are you doing?', phonetic: 'How ahr yoo DOO-ing?', back: 'Friendly greeting (not a request for medical history)', note: 'Standard reply: "Doing well, thanks! How about you?"' }
    ],
    culture: {
      language: {
        overview: 'American English is low-context, enthusiastic, and rich in sports, frontier, and startup idioms. First names are used almost immediately across all levels.',
        scripts: ['Latin Alphabet'],
        toneAndRegister: [
          'Enthusiastic adjectives ("Awesome!", "Fantastic!", "Sounds great!") are standard polite encouragement.',
          'Positive sandwich feedback: Constructive criticism is often wrapped between two positive observations.',
          '"We should grab coffee sometime!" is often a warm sign-off; it becomes a real plan only when a specific date/time is proposed.'
        ],
        idioms: [
          { phrase: 'Hit it out of the park', meaning: 'Succeed spectacularly beyond expectations', usage: 'From baseball—hitting a home run.' },
          { phrase: 'Get the ball rolling', meaning: 'Start a project or process', usage: 'Common in project kickoffs.' }
        ]
      },
      sociocultural: {
        overview: 'Defined by individualism, optimism ("can-do" spirit), regional mosaic diversity, and friendly informal rapport with strangers.',
        values: [
          { name: 'Agency & Initiative', desc: 'Taking ownership, speaking up with ideas, and learning fast from iteration.' },
          { name: 'Informal Egalitarianism', desc: 'Addressing executives and professors by first name in many settings.' },
          { name: 'Time as a Resource ("Time is Money")', desc: 'Valuing efficiency, clear takeaways, and prompt action items.' }
        ],
        customs: [
          'Smiling and making brief friendly small talk with cashiers, Uber drivers, and people in elevators.',
          'Tipping 18%–22% at sit-down restaurants (waitstaff wages rely heavily on tips).',
          'Bringing a dish or beverage to backyard BBQs, tailgates, and Thanksgiving-style gatherings.'
        ],
        taboos: [
          'Do not skip tipping at sit-down restaurants unless there was a severe service issue.',
          'Respect personal physical space (roughly an arm’s length when standing and talking).'
        ]
      },
      aesthetics: {
        overview: 'From Art Deco skyscrapers and Mid-Century Modernism to Jazz improvisation, National Park grandeur, and Silicon Valley minimalism.',
        traditions: ['Jazz, Blues, Country & Hip-Hop', 'Mid-Century Modern & Skyscraper Architecture', 'National Parks Conservation', 'Cinema & Broadway'],
        symbols: ['Bald Eagle', 'Statue of Liberty Torch', 'Route 66 & Golden Gate'],
        palette: ['Navy Blue (#1E3A8A)', 'Crimson Red (#DC2626)', 'Pure White (#F8FAFC)', 'California Gold (#F59E0B)', 'Redwood Amber (#9A3412)']
      },
      etiquette: {
        greeting: 'Firm handshake with a warm smile and direct eye contact: "Hi, I’m [First Name], great to meet you!"',
        dining: 'Customizing orders (substitutions, dressing on the side) and asking for a to-go box for leftovers are completely normal.',
        gifting: 'Wine, craft coffee, or local treats for hosts; corporate gifts are kept modest due to compliance rules.',
        bodyLanguage: 'Confident posture, warm smile, and respecting a 2–3 foot personal space bubble.'
      },
      archetypes: {
        overview: 'Archetypes of American culture:',
        figures: [
          { role: 'The Self-Made Innovator / Founder', traits: 'Optimistic, experimental, resilient after setbacks, pitches bold visions.', context: 'Entrepreneurship, science, and arts.' },
          { role: 'The Community Volunteer / Neighbor', traits: 'Organizes local drives, coaches youth sports, welcomes newcomers.', context: 'Civic and neighborhood life.' }
        ]
      },
      work: {
        hierarchy: 'Approachable leadership; calling the CEO by first name is standard, though final accountability remains clear.',
        meetings: 'Action-oriented; end every meeting with clear next steps, owners, and deadlines.',
        communication: 'Low-context—summarize agreements in writing ("Per our conversation...") to ensure zero ambiguity.',
        rituals: 'Coffee chats, team offsites, and quick 15-minute stand-up syncs.'
      }
    },
    activities: [
      {
        id: 'us-act-1',
        title: 'Decoding "We Should Grab Coffee Sometime!"',
        setting: 'Tech Conference Hallway in Austin, Texas',
        prompt: 'After a great 5-minute chat, an American product director smiles warmly and says, "It was awesome meeting you! We should totally grab coffee sometime!" What does this mean?',
        nativeCue: 'Sarah: "Let’s definitely stay in touch and grab coffee soon!"',
        phoneticCue: 'SEHR-uh: "Lets DEF-uh-nit-lee stay in tuhch and grab KAW-fee soon!"',
        rewardCoins: 20,
        options: [
          { text: 'It is a genuine expression of warmth and goodwill—exchange LinkedIn/email and follow up with a concrete time slot if you want to schedule a real meeting.', nativeReply: 'I’d love that! Let’s connect on LinkedIn and set something up for next Tuesday.', score: 100, feedback: 'Spot on! In American culture, "Let’s grab coffee sometime" is a friendly rapport builder that turns into a real meeting when you follow up with a specific calendar invite.' },
          { text: 'Assume she is being fake because she did not open her calendar on the spot.', score: 25, feedback: 'It is not fake—it is a warm American conversational closing ritual.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What is the standard tipping range at a sit-down restaurant in the United States?',
        options: ['No tipping is allowed', '2%–3%', '18%–22% of the pre-tax bill', '50% mandatory surcharge'],
        answer: 2,
        explanation: 'In the US, sit-down restaurant servers rely on 18%–22% tips as the primary part of their compensation.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'US Dollar ($ / USD)',
      emergency: '911 (Police, Fire, Ambulance)',
      plugs: 'Type A & B (120V, 60Hz)',
      tipping: '18%–22% at sit-down restaurants; $1–$2 per drink at bars; 15%–20% for taxis/rideshares.',
      transport: 'Domestic flights, Amtrak in the Northeast Corridor, subway in NYC/DC/Chicago/Boston/SF, and rideshares (Uber/Lyft).',
      visaNote: 'ESTA (Visa Waiver Program) or B1/B2 tourist/business visa.',
      phrases: [
        { native: 'Could we get the check whenever you have a chance?', phonetic: 'Kood wee get thuh chek wen-EV-er yoo hav uh chans?', en: 'Polite way to ask for the bill.' },
        { native: 'Could I get this to go, please?', phonetic: 'Kood ay get this tuh goh, pleez?', en: 'Asking for a takeout container.' }
      ]
    }
  },
  {
    id: 'sa',
    name: 'Saudi Arabia',
    nativeName: 'المملكة العربية السعودية',
    flag: '🇸🇦',
    region: 'Middle East',
    langName: 'Arabic (العربية)',
    langCode: 'AR',
    ttsLang: 'ar-SA',
    capital: 'Riyadh',
    scriptType: 'Arabic Abjad (Right-to-Left • أبجدية عربية)',
    hofstede: { powerDistance: 80, individualism: 25, contextLevel: 'High-Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Right-to-Left Script, Greetings & Karam Hospitality',
        desc: 'Read connected Arabic letters, pronounce pharyngeal/uvular consonants (ح, ع, ق, خ), and exchange traditional greetings.',
        topics: ['28 Arabic Letters (Initial/Medial/Final)', 'Peace Greetings (As-salamu alaykum)', 'Gendered Pronouns (Anta / Anti)', 'Ordering Arabic Coffee & Dates'],
        sample: { native: 'السلام عليكم، أهلاً وسهلاً بكم في الرياض.', phonetic: 'As-salāmu ʿalaykum, ahlan wa sahlan bikum fī ar-Riyāḍ.', en: 'Peace be upon you, welcome to Riyadh.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Trilateral Roots, Dual/Plural & Daily Navigation',
        desc: 'Understand the 3-consonant root system (ك-ت-ب), nominal vs. verbal sentences, and navigate markets and travel.',
        topics: ['Trilateral Root System (Jathr)', 'Idafa Possessive Constructions', 'Past & Present Verb Patterns', 'Souq & Hospitality Phrases'],
        sample: { native: 'لو سمحت، كم سعر هذا؟', phonetic: 'Law samaḥt, kam siʿr hādhā?', en: 'Excuse me, how much is the price of this?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Derived Verb Forms (Awzan I–X) & Najdi/Hijazi Nuance',
        desc: 'Recognize the 10 verb patterns (Awzan), bridge Modern Standard Arabic (Fusha) with Gulf/Saudi spoken expressions.',
        topics: ['Verb Forms I–X (Awzan)', 'Fusha vs. Khaleeji/Saudi Spoken Arabic', 'Polite Blessing Formulas', 'Majlis Conversation'],
        sample: { native: 'تشرفنا بمعرفتكم، وإن شاء الله نلتقي قريباً.', phonetic: 'Tasharrafnā bi-maʿrifatikum, wa in shāʾ Allāh naltaqī qarīban.', en: 'We are honored to know you, and God willing we will meet soon.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Fusha, Media & Vision 2030 Discourse',
        desc: 'Conduct business meetings, read Arabic media without diacritics (Tashkeel), and frame proposals respectfully.',
        topics: ['Reading Unvocalized Arabic Texts', 'Commercial & Diplomatic Vocabulary', 'Honorifics (Kunyah: Abu / Umm)', 'Consultative Negotiation'],
        sample: { native: 'نسعى إلى بناء شراكة استراتيجية طويلة الأمد تخدم مصلحة الطرفين.', phonetic: 'Nasʿā ilā bināʾ sharākah istirātījiyyah ṭawīlat al-amad takhdimu maṣlaḥat aṭ-ṭarafayn.', en: 'We seek to build a long-term strategic partnership that serves the interests of both parties.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Balagha (Eloquence), Poetry & Executive Diplomacy',
        desc: 'Command classical Arabic rhetoric (Balagha), poetic proverbs, and high-level diplomatic protocol.',
        topics: ['Classical Balagha & Metaphor', 'Arabic Proverbs & Poetry', 'Executive Majlis Protocol', 'Legal & Financial Registers'],
        sample: { native: 'الكلمة الطيبة جسر يربط القلوب ويفتح آفاق التعاون.', phonetic: 'Al-kalimah aṭ-ṭayyibah jisrun yarbiṭu al-qulūb wa yaftaḥu āfāq at-taʿāwun.', en: 'A kind word is a bridge that connects hearts and opens horizons of cooperation.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Classical & Pan-Arab Rhetorical Mastery',
        desc: 'Seamless mastery of Classical Fusha, poetic heritage, and regional peninsula dialects.',
        topics: ['Classical Literary Mastery', 'Cross-Dialectal Fluency', 'Keynote Oratory', 'Cultural & Historical Depth'],
        sample: { native: 'الأصالة والمعاصرة جناحان تحلق بهما الحضارة نحو المستقبل.', phonetic: 'Al-aṣālah wal-muʿāṣarah janāḥān tuḥalliqu bihimā al-ḥaḍārah naḥwa al-mustaqbal.', en: 'Authenticity and modernity are two wings with which civilization soars toward the future.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'السلام عليكم', phonetic: 'As-salāmu ʿalaykum', en: 'Peace be upon you (Universal greeting)', pos: 'Greeting', cat: 'Greetings' },
      { native: 'وعليكم السلام', phonetic: 'Wa ʿalaykumu s-salām', en: 'And upon you be peace (Response)', pos: 'Greeting', cat: 'Greetings' },
      { native: 'شكراً جزيلاً', phonetic: 'Shukran jazīlan', en: 'Thank you very much', pos: 'Expression', cat: 'Courtesy' },
      { native: 'إن شاء الله', phonetic: 'In shāʾ Allāh', en: 'God willing (used for all future plans)', pos: 'Phrase', cat: 'Culture' },
      { native: 'ما شاء الله', phonetic: 'Mā shāʾ Allāh', en: 'What God has willed (said when admiring something)', pos: 'Phrase', cat: 'Culture' },
      { native: 'قهوة سعودية', phonetic: 'Qahwah Suʿūdiyyah', en: 'Cardamom & saffron Saudi coffee', pos: 'Noun', cat: 'Hospitality' }
    ],
    flashcards: [
      { front: 'قهوة وتمر (Qahwah & Dates)', phonetic: 'Qah-wah wa Tamr', back: 'Saudi coffee & dates hospitality ritual', note: 'Always hold the small handleless cup (Finjan) with your RIGHT hand. Gently shake the empty cup side-to-side when you have had enough.' },
      { front: 'ما شاء الله (Mā shāʾ Allāh)', phonetic: 'Maa shaa Allah', back: 'Said when complimenting someone’s success, child, or home', note: 'Shows sincere admiration and wards off envy.' },
      { front: 'سمّ (Samm) / أبشر (Abshir)', phonetic: 'Samm / Ab-shir', back: '"At your service" / "Consider it done with joy"', note: 'Beloved Saudi expressions of warm generosity and readiness to help.' }
    ],
    culture: {
      language: {
        overview: 'Arabic is a diglossic language: Modern Standard Arabic (Fusha) unifies formal media, literature, and official life, while Saudi dialects (Najdi, Hijazi, Khaleeji) bring warmth to daily conversation.',
        scripts: ['28-letter cursive Arabic Abjad written from right to left'],
        toneAndRegister: [
          'Blessings and prayers are woven naturally into every greeting and farewell ("Allah ya’tik al-afiyah" — May God grant you wellness).',
          'Using someone’s Kunyah (e.g., "Abu Faisal" — Father of Faisal, or "Umm Sara" — Mother of Sara) shows warm respect.',
          'Eloquent hospitality phrases elevate the guest.'
        ],
        idioms: [
          { phrase: 'الصبر مفتاح الفرج (Aṣ-ṣabr miftāḥ al-faraj)', meaning: 'Patience is the key to relief/breakthrough', usage: 'Encouraging steady perseverance during complex projects.' },
          { phrase: 'الدار دارك (Ad-dār dāruk)', meaning: 'The house is your house', usage: 'Classic expression of unconditional Arab hospitality.' }
        ]
      },
      sociocultural: {
        overview: 'Rooted in Bedouin hospitality (Karam), Islamic values, family honor, and rapid cultural and economic renaissance.',
        values: [
          { name: 'Karam (كرم • Generosity)', desc: 'Honoring guests with abundant coffee, dates, incense (Bakhoor), and feasts.' },
          { name: 'Respect for Elders & Family', desc: 'Standing when elders enter a Majlis and serving them first.' },
          { name: 'Haya (حياء • Modesty & Dignity)', desc: 'Graceful conduct, respectful dress, and courteous speech.' }
        ],
        customs: [
          'Use ONLY the right hand for eating, handing items, receiving business cards, and holding the coffee Finjan.',
          'When finished drinking Saudi coffee, gently tilt/wiggle the small cup side-to-side; otherwise the host will keep refilling it.',
          'Placing the right hand over the heart after a handshake (or as a respectful non-contact greeting between men and women).'
        ],
        taboos: [
          'Never show the soles of your shoes or point your feet toward someone while sitting in a Majlis.',
          'Never use the left hand to pass food or gifts.',
          'Pork and alcohol are strictly prohibited by law.'
        ]
      },
      aesthetics: {
        overview: 'Geometric Islamic arabesques, Thuluth and Diwani calligraphy, mud-brick Najdi architecture (Diriyah), and Hijazi carved wooden Roshan balconies.',
        traditions: ['Arabic Calligraphy', 'Al-Sadu Bedouin Geometric Weaving', 'Oud & Bakhoor Perfumery', 'Ardah Traditional Sword Dance'],
        symbols: ['Date Palm & Crossed Swords', 'Dallah (Golden Coffee Pot)', 'Falcon'],
        palette: ['Emerald Green (#065F46)', 'Desert Gold (#D97706)', 'Sandstone Limestone (#F5F5F4)', 'Oud Espresso (#27272A)', 'Red Sea Turquoise (#0284C7)']
      },
      etiquette: {
        greeting: '"As-salamu alaykum" with a warm handshake (among same gender) and right hand placed over the heart. Between men and women, wait to see if the woman extends her hand; otherwise place your right hand over your heart and nod respectfully.',
        dining: 'Eat and drink exclusively with the right hand. Hosts will insist you eat more out of generosity.',
        gifting: 'Premium dates, artisanal Oud/incense, or fine chocolates. Present with the right hand or both hands.',
        bodyLanguage: 'Keep feet flat on the floor; never point the sole of your shoe at another person.'
      },
      archetypes: {
        overview: 'Cultural figures of the Arabian Peninsula:',
        figures: [
          { role: 'The Karim Host (الكريم)', traits: 'Welcomes travelers and partners with open doors, coffee, and unwavering loyalty.', context: 'Majlis gatherings and business hospitality.' },
          { role: 'The Visionary Builder', traits: 'Blends deep heritage pride with ambitious global innovation.', context: 'Modern technology, arts, and architecture.' }
        ]
      },
      work: {
        hierarchy: 'Senior decision-makers hold ultimate authority; respect titles (Sheikh, Eng., Dr., Ustadh).',
        meetings: 'Never rush past the initial coffee, dates, and inquiries about family wellness—trust precedes contracts.',
        communication: 'High-context and relationship-centered; preserve dignity and handle disagreements privately.',
        rituals: 'Saudi coffee (Qahwah) and dates served at the start of every meeting; scheduling respects daily prayer times and the Sunday–Thursday workweek.'
      }
    },
    activities: [
      {
        id: 'sa-act-1',
        title: 'The Majlis Coffee Ritual (Al-Qahwah)',
        setting: 'Executive Majlis in Riyadh',
        prompt: 'Your host pours aromatic golden Saudi coffee from a Dallah into a small handleless cup (Finjan) and offers it to you. You have already enjoyed two cups and are full. How do you accept and signal when you are finished?',
        nativeCue: 'المضيف: "تفضل، قهوة عربية."',
        phoneticCue: 'Al-Muḍīf: "Tafaḍḍal, qahwah ʿarabiyyah."',
        rewardCoins: 20,
        options: [
          { text: 'Accept the Finjan with your RIGHT hand, drink it, and then gently wiggle the empty cup side-to-side as you hand it back with your right hand.', nativeReply: 'أكرمك الله، دائمة إن شاء الله.', score: 100, feedback: 'Mumtaz! Accepting with the right hand and gently wiggling the Finjan is the traditional, respectful code for "Thank you, I have had plenty."' },
          { text: 'Take the cup with your left hand and place your palm flat over the top of the cup to refuse more.', score: 10, feedback: 'Always use your right hand for food and drink in Saudi Arabia.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'In Saudi Arabia, what is the standard business workweek?',
        options: ['Monday to Friday', 'Sunday to Thursday (with Friday and Saturday as the weekend)', 'Saturday to Wednesday', 'Tuesday to Saturday'],
        answer: 1,
        explanation: 'The workweek in Saudi Arabia runs from Sunday through Thursday, with Friday (the holy day of Jumu’ah) and Saturday as the weekend.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Saudi Riyal (SAR / ﷼) — Mada & Apple Pay / contactless cards accepted everywhere',
      emergency: '911 (Unified Emergency in Riyadh/Makkah/Eastern Province), 997 (Ambulance)',
      plugs: 'Type G (230V, 60Hz — UK-style three rectangular pins)',
      tipping: '10% in upscale restaurants if service charge is not included; rounding up for porters/valets.',
      transport: 'Haramain High-Speed Railway (Makkah–Jeddah–Madinah), Riyadh Metro, and Careem/Uber.',
      visaNote: 'Fast Saudi eVisa available online for 60+ nationalities.',
      phrases: [
        { native: 'يعطيك العافية', phonetic: 'Yaʿṭīk al-ʿāfiyah', en: 'May God give you health/strength (universal thank you for service).' },
        { native: 'أبشر', phonetic: 'Abshir', en: 'Consider it done with pleasure!' }
      ]
    }
  },
  {
    id: 'ru',
    name: 'Russia',
    nativeName: 'Россия (Rossiya)',
    flag: '🇷🇺',
    region: 'Eastern Europe & Northern Eurasia',
    langName: 'Russian (Русский)',
    langCode: 'RU',
    ttsLang: 'ru-RU',
    capital: 'Moscow',
    scriptType: 'Cyrillic Alphabet (Кириллица — 33 letters)',
    hofstede: { powerDistance: 93, individualism: 39, contextLevel: 'Medium-High Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Cyrillic Script, Akanye & Polite Вы vs. Ты',
        desc: 'Read all 33 Cyrillic letters, master mobile word stress and vowel reduction (unstressed "o" → /a/), and introduce yourself.',
        topics: ['33 Cyrillic Letters', 'Vowel Reduction (Akanye)', '3 Noun Genders (М, Ж, Ср)', 'Ты (Informal) vs. Вы (Formal)'],
        sample: { native: 'Здравствуйте! Меня зовут Алексей, очень приятно.', phonetic: 'ZDRAH-stvooy-tye! Meen-YA zah-VOOT Ah-lyek-SYEY, OH-chyen pree-YAT-nah.', en: 'Hello! My name is Alexey, very nice to meet you.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'The 6 Grammatical Cases & Verbs of Motion',
        desc: 'Navigate Nominative, Accusative, Genitive, Dative, Instrumental, and Prepositional cases; distinguish идти vs. ходить.',
        topics: ['The 6 Case System', 'Unidirectional vs. Multidirectional Motion Verbs', 'Imperfective vs. Perfective Aspect Intro', 'Tea & Hospitality Phrases'],
        sample: { native: 'Скажите, пожалуйста, как пройти к станции метро?', phonetic: 'Skah-ZHY-tye, pah-ZHAH-loo-stah, kahk pray-TEE k STAHN-tsy-ee myet-ROH?', en: 'Tell me, please, how do I walk to the metro station?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Verb Aspect Mastery & Patronymic Address',
        desc: 'Master Perfective (НСВ/СВ) verb pairs, prefixed verbs of motion (прийти, уйти, зайти), and Name + Patronymic etiquette.',
        topics: ['Imperfective vs. Perfective Aspect', 'Prefixed Verbs of Motion', 'First Name + Patronymic (Имя-Отчество)', 'Expressing Nuanced Opinions'],
        sample: { native: 'Иван Петрович, мы уже подготовили все документы к встрече.', phonetic: 'Ee-VAHN Pyet-ROH-veech, my oo-ZHEH pahd-gah-TOH-vee-lee vsye dah-koo-MYEN-ty k FSTRYE-chye.', en: 'Ivan Petrovich, we have already prepared all the documents for the meeting.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Participles, Gerunds & Professional Discourse',
        desc: 'Read literature and formal reports using active/passive participles (причастия) and verbal adverbs (деепричастия).',
        topics: ['Participles (Причастия)', 'Verbal Adverbs (Деепричастия)', 'Business & Technical Negotiations', 'Diminutive Suffixes of Warmth'],
        sample: { native: 'Обсудив все детали проекта, мы пришли к взаимовыгодному решению.', phonetic: 'Ahp-soo-DEEF vsye dye-TAH-lee prah-YEK-tah, my pree-SHLEE k vzah-ee-mah-VY-gahd-nah-moo rye-SHEH-nee-yoo.', en: 'Having discussed all the project details, we arrived at a mutually beneficial decision.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Literary Allusions, Proverbs & Deep Soul (Душа)',
        desc: 'Deploy classical literary idioms (Pushkin, Chekhov, Tolstoy), proverbs (Пословицы), and high-level rhetorical syntax.',
        topics: ['Classical Literary Allusions', 'Russian Proverbs (Пословицы и поговорки)', 'Complex Intonation Contours (ИК-1 to ИК-7)', 'Executive Rhetoric'],
        sample: { native: 'Настоящая дружба проверяется временем и общими испытаниями.', phonetic: 'Nah-stah-YA-shchah-ya DROOZH-bah prah-vye-RYA-yet-sya VRYE-mye-nyem ee OHP-shchee-mee ees-py-TAH-nee-ya-mee.', en: 'True friendship is tested by time and shared trials.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery of Russian Literary & Philosophical Style',
        desc: 'Complete native-level command of Russian stylistic registers, subtle irony, and poetic expression.',
        topics: ['Stylistic Register Mastery', 'Poetic & Philosophical Discourse', 'Subtle Irony & Humor', 'Full Lexical Precision'],
        sample: { native: 'Язык — это живая память народа и ключ к пониманию его души.', phonetic: 'Yah-ZYK — EH-tah zhy-VAH-ya PAH-myat nah-ROH-dah ee klyooch k pah-nee-MAH-nee-yoo ye-VOH doo-SHY.', en: 'Language is the living memory of a people and the key to understanding its soul.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Здравствуйте', phonetic: 'ZDRAH-stvooy-tye', en: 'Hello (Formal — literally "Be healthy")', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Привет', phonetic: 'Pree-VYET', en: 'Hi (Informal with friends)', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Спасибо большое', phonetic: 'Spah-SEE-bah bahl-SHOH-ye', en: 'Thank you very much', pos: 'Expression', cat: 'Courtesy' },
      { native: 'Пожалуйста', phonetic: 'Pah-ZHAH-loo-stah', en: "Please / You're welcome", pos: 'Particle', cat: 'Courtesy' },
      { native: 'Душа', phonetic: 'Doo-SHAH', en: 'Soul / Deep emotional sincerity', pos: 'Noun', cat: 'Culture' },
      { native: 'Гостеприимство', phonetic: 'Gah-stye-pree-EEM-stvah', en: 'Generous table hospitality', pos: 'Noun', cat: 'Hospitality' }
    ],
    flashcards: [
      { front: 'Имя и Отчество (Name + Patronymic)', phonetic: 'EE-mya ee AHT-chye-stvah', back: 'Respectful formal address (e.g., Anna Sergeyevna)', note: 'Formed from a person’s first name + their father’s first name with -ovich/-evich (men) or -ovna/-evna (women).' },
      { front: 'По душам (Po dusham)', phonetic: 'Pah doo-SHAHM', back: 'Heart-to-heart / Soul-to-soul conversation', note: 'Deep, candid late-evening conversation over tea at the kitchen table.' }
    ],
    culture: {
      language: {
        overview: 'Russian is a synthetic Slavic language with 6 grammatical cases, flexible expressive word order, rich diminutive suffixes that convey affection (чай → чаёк), and respectful patronymics.',
        scripts: ['33-letter Cyrillic alphabet (А–Я)'],
        toneAndRegister: [
          'Address elders, teachers, and executives as "Вы" (Vy) + First Name + Patronymic.',
          'Rich diminutives (солнышко, минуточка) express warmth among inner circles.',
          'Direct imperatives ("Дайте, пожалуйста..." — Give me, please) are grammatically polite when paired with пожалуйста.'
        ],
        idioms: [
          { phrase: 'Ни пуха, ни пера! (Ni pukha, ni pera!)', meaning: 'Neither down nor feather! (Good luck!)', usage: 'Traditional wish before an exam or performance; the recipient replies "К чёрту!"' },
          { phrase: 'Семь раз отмерь, один раз отрежь', meaning: 'Measure seven times, cut once', usage: 'Careful preparation before decisive action.' }
        ]
      },
      sociocultural: {
        overview: 'Often described through the image of the "Coconut" (reserved exterior with strangers in public, deeply warm and generous interior once welcomed into the circle of friends).',
        values: [
          { name: 'Душа (Dusha • Sincerity of Soul)', desc: 'Valuing authentic emotional depth over superficial small talk.' },
          { name: 'Гостеприимство (Table Generosity)', desc: 'Setting a bountiful table (Застолье) so no guest ever leaves hungry.' },
          { name: 'Взаимовыручка (Mutual Loyalty)', desc: 'Standing by close friends through thick and thin.' }
        ],
        customs: [
          'Never arrive empty-handed ("с пустыми руками") when invited to a home—bring cake, chocolates, or an ODD number of flowers.',
          'Take off outdoor shoes at the entrance; the host will offer guest slippers (Тапочки).',
          'Sit down quietly for 10 seconds before departing on a long journey ("Посидеть на дорожку").'
        ],
        taboos: [
          'NEVER give an EVEN number of flowers to a living person (even numbers are strictly for funerals).',
          'Never shake hands or pass gifts across a doorway threshold (Через порог)—step inside first.',
          'Do not whistle indoors (folk belief says you will whistle away your money).'
        ]
      },
      aesthetics: {
        overview: 'Constructivist avant-garde geometry, onion-domed architectural polychromy, Bolshoi ballet grace, and the psychological depth of Golden Age literature.',
        traditions: ['Classical Ballet & Symphonic Music (Tchaikovsky, Rachmaninoff)', 'Golden Age Literature', 'Gzhel Blue-and-White & Khokhloma Lacquer Art', 'Palatial Metro Architecture'],
        symbols: ['Birch Tree (Берёза)', 'Samovar (Hospitality)', 'Firebird (Жар-птица)'],
        palette: ['Crimson Red (#B91C1C)', 'Imperial Gold (#D97706)', 'Gzhel Cobalt (#1D4ED8)', 'Birch White (#F8FAFC)', 'Malachite Green (#047857)']
      },
      etiquette: {
        greeting: 'Firm handshake (remove gloves first!) and step across the threshold before shaking hands. Smiles are reserved for genuine warmth rather than strangers on the street.',
        dining: 'Long, heartfelt toasts (Тосты) are a highlight of dinners. Keep hands visible on the table.',
        gifting: 'Odd number of flowers (1, 3, 5, 7), fine tea, or pastries for the tea table.',
        bodyLanguage: 'Sincere eye contact; reserved public demeanor that warms rapidly in private conversation.'
      },
      archetypes: {
        overview: 'Cultural archetypes in Russian tradition:',
        figures: [
          { role: 'Интеллигент (The Cultured Intellectual)', traits: 'Deeply read in poetry and philosophy, prizes moral conscience and art over materialism.', context: 'Literature, arts, and science.' },
          { role: 'Радушный Хозяин (The Generous Host)', traits: 'Pours endless tea, shares the best food in the house, listens heart-to-heart.', context: 'Home hospitality.' }
        ]
      },
      work: {
        hierarchy: 'Strong vertical leadership; decisions are confirmed at the top.',
        meetings: 'Personal trust and relationship credibility carry more weight than cold emails.',
        communication: 'Direct and substantive; avoid overly salesy hyperbole.',
        rituals: 'Tea with sweets during or after meetings; formal agreements stamped and signed carefully.'
      }
    },
    activities: [
      {
        id: 'ru-act-1',
        title: 'Bringing Flowers to a Dinner Host in Moscow',
        setting: 'Florist Shop before visiting Elena Ivanovna’s apartment',
        prompt: 'You are buying a bouquet of roses for your host, Elena Ivanovna, and are about to ring her apartment doorbell. Which bouquet and greeting do you choose?',
        nativeCue: 'Флорист: "Сколько роз вам собрать в букет?"',
        phoneticCue: 'Flah-REEST: "SKOHL-kah rohs vahm sah-BRAHT v boo-KYET?"',
        rewardCoins: 20,
        options: [
          { text: 'Choose an ODD number of roses (5 or 7), wait until you step INSIDE the threshold before shaking hands or handing over the bouquet, and put on the offered guest slippers (Тапочки).', nativeReply: 'Семь роз, пожалуйста! Спасибо за приглашение, Елена Ивановна.', score: 100, feedback: 'Молодец! Odd number of flowers + stepping across the threshold first + wearing тапочки is flawless Russian etiquette.' },
          { text: 'Buy 6 roses (an even number) and hand them across the doorway threshold before stepping inside.', score: 10, feedback: 'Even numbers of flowers are strictly for funerals in Russia, and greeting across a threshold is considered bad luck.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'When gifting flowers to a host in Russia, why must you always choose an ODD number of stems (e.g., 3, 5, 7)?',
        options: ['Even numbers are reserved exclusively for funerals and memorials', 'Odd numbers cost less', 'Florists only sell odd numbers', 'It is a modern fashion trend'],
        answer: 0,
        explanation: 'In Russian and Eastern Slavic tradition, even-numbered bouquets are brought only to funerals.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Russian Ruble (₽ / RUB)',
      emergency: '112 (Unified Emergency), 103 (Ambulance)',
      plugs: 'Type C & F (220V, 50Hz)',
      tipping: '10% in restaurants for good service.',
      transport: 'Sapsan High-Speed Train (Moscow–St. Petersburg) & historic Metro networks.',
      visaNote: 'Unified e-Visa or consulate visa required for most foreign nationals.',
      phrases: [
        { native: 'Приятного аппетита!', phonetic: 'Pree-YAT-nah-vah ah-pye-TEE-tah!', en: 'Bon appétit / Enjoy your meal!' },
        { native: 'Счёт, пожалуйста.', phonetic: 'Schyoht, pah-ZHAH-loo-stah.', en: 'The bill, please.' }
      ]
    }
  },
  {
    id: 'il',
    name: 'Israel',
    nativeName: 'יִשְׂרָאֵל (Yisra’el)',
    flag: '🇮🇱',
    region: 'Middle East / Eastern Mediterranean',
    langName: 'Hebrew (עברית)',
    langCode: 'HE',
    ttsLang: 'he-IL',
    capital: 'Jerusalem (Tech Hub: Tel Aviv)',
    scriptType: 'Hebrew Alef-Bet (Right-to-Left • אלף־בית עברי)',
    hofstede: { powerDistance: 13, individualism: 54, contextLevel: 'Ultra Low-Context (Dugri Directness)' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Alef-Bet, Present Tense & Café Culture',
        desc: 'Read the 22 Hebrew letters + 5 final forms (Sofit), master gendered verbs in the present tense, and order at a Tel Aviv café.',
        topics: ['22 Alef-Bet Letters & Final Forms', 'Masculine/Feminine Verb Agreement', 'Shalom, Todah & Bevakasha', 'Ordering Hafuch (Cappuccino) & Shakshuka'],
        sample: { native: 'שלום! אפשר קפה הפוך גדול עם חלב שיבולת שועל, בבקשה?', phonetic: 'Sha-LOM! Ef-SHAR ka-FEH ha-FUKH ga-DOL im kha-LAV shi-BO-let shu-AL, be-va-ka-SHA?', en: 'Hello! Can I get a large cappuccino with oat milk, please?' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Shoresh Roots, Past Tense & Daily Life',
        desc: 'Understand 3-letter Shoresh roots, conjugate past tense verbs, and use prefix prepositions (ב, ל, מ, כ).',
        topics: ['3-Letter Shoresh Root System', 'Past Tense Conjugations', 'Inseparable Prepositions (ב, ל, מ)', 'Shuk Market Bargaining'],
        sample: { native: 'אתמול טיילנו בשוק מחנה יהודה בירושלים.', phonetic: 'Et-MOL ti-YAL-nu be-SHUK Ma-kha-NEH Ye-hu-DAH bi-Yru-sha-LA-yim.', en: 'Yesterday we strolled through the Mahane Yehuda market in Jerusalem.' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'The 7 Binyanim & Dugri Workplace Fluency',
        desc: 'Navigate the 7 Hebrew verb patterns (Binyanim: Pa’al, Pi’el, Hif’il, Hitpa’el, etc.) and participate in fast-paced discussions.',
        topics: ['The 7 Binyanim Verb Patterns', 'Future Tense & Imperatives', 'Smikhut (Construct State)', 'Startup & Tech Brainstorming'],
        sample: { native: 'בוא נדבר תכלס — איך אנחנו פותרים את הבעיה הזאת היום?', phonetic: 'Bo ne-da-BER takh-LES — eykh a-NAKH-nu pot-RIM et ha-be-a-YAH ha-ZOT ha-YOM?', en: 'Let’s talk brass tacks (Tachles) — how do we solve this problem today?' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Unvocalized Reading, Media & Tech Negotiation',
        desc: 'Read Hebrew news and contracts smoothly without Nikud vowel points; debate constructively with zero hierarchy.',
        topics: ['Fluent Reading Without Nikud', 'High-Tech & Academic Register', 'Constructive Debate (Mahloket)', 'Idiomatic Slang & Registers'],
        sample: { native: 'החדשנות הישראלית נשענת על חשיבה יצירתית ויכולת אלתור מהירה.', phonetic: 'Ha-khad-sha-NUT ha-yis-re-e-LIT nish-E-net al kha-shi-VAH ye-tsi-ra-TIT ve-ye-KHO-let il-TUR me-hi-RAH.', en: 'Israeli innovation rests on creative thinking and rapid improvisation.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Literary Hebrew, Aramaic Idioms & Executive Pitching',
        desc: 'Integrate classical Hebrew and Talmudic/Aramaic expressions (איפכא מסתברא) into high-level executive and legal discourse.',
        topics: ['Classical & Mishnaic Idioms', 'Legal & Policy Register', 'High-Stakes Negotiation', 'Nuanced Humor & Satire'],
        sample: { native: 'מתוך מחלוקת עניינית ומכבדת צומחים הפתרונות הטובים ביותר.', phonetic: 'Mi-TOKH makh-LO-ket in-ya-NIT u-me-kha-BE-det tsom-KHIM ha-pit-ro-NOT ha-to-VIM be-yo-TER.', en: 'Out of substantive and respectful disagreement grow the very best solutions.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Ancient-to-Modern Hebrew Mastery',
        desc: 'Full command of 3,000 years of Hebrew layers—from biblical poetry to cutting-edge modern literature and tech.',
        topics: ['Multi-Layered Literary Register', 'Poetic & Philosophical Hebrew', 'Executive Oratory', 'Full Sociolect Mastery'],
        sample: { native: 'שפה עתיקה שקמה לתחייה ומחברת בין שורשים עמוקים לעתיד טכנולוגי.', phonetic: 'Sa-FAH a-ti-KAH she-KA-ma li-tkhi-YAH u-me-kha-BE-ret beyn sho-ra-SHIM a-mu-KIM le-a-TID tekh-no-LO-gi.', en: 'An ancient language revived, connecting deep roots to a technological future.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'שלום', phonetic: 'Sha-LOM', en: 'Peace / Hello / Goodbye', pos: 'Noun', cat: 'Greetings' },
      { native: 'תודה רבה', phonetic: 'To-DAH ra-BAH', en: 'Thank you very much', pos: 'Expression', cat: 'Courtesy' },
      { native: 'סבבה', phonetic: 'Sa-BA-ba', en: 'Cool / Great / No problem', pos: 'Interjection', cat: 'Daily Life' },
      { native: 'תכלס', phonetic: 'Takh-LES', en: 'Bottom line / Brass tacks / Practically speaking', pos: 'Adverb', cat: 'Work' },
      { native: 'דוגרי', phonetic: 'DOO-gri', en: 'Straight talk / Candid honesty without filter', pos: 'Adverb', cat: 'Culture' },
      { native: 'שבת שלום', phonetic: 'Sha-BAT sha-LOM', en: 'Peaceful Sabbath (said Thursday evening through Saturday)', pos: 'Greeting', cat: 'Culture' }
    ],
    flashcards: [
      { front: 'תכלס (Tachles)', phonetic: 'Takh-LES', back: 'The bottom line / Practical reality', note: 'Used constantly in Israeli meetings to cut through fluff and get to actionable results.' },
      { front: 'דוגרי (Dugri)', phonetic: 'DOO-gri', back: 'Speaking straight from the shoulder', note: 'Speaking candidly and directly is valued as a sign of respect and authenticity.' },
      { front: 'קפה הפוך (Kafe Hafuch)', phonetic: 'Ka-FEH ha-FUKH', back: '"Upside-down coffee" (Israeli Cappuccino)', note: 'Steamed milk on the bottom with espresso poured on top.' }
    ],
    culture: {
      language: {
        overview: 'Modern Hebrew is the only ancient language successfully revived as a daily mother tongue, built on mathematical 3-letter roots (Shoresh) and 7 verb patterns (Binyanim).',
        scripts: ['22-letter Hebrew Alef-Bet (Right-to-Left) + cursive handwriting script'],
        toneAndRegister: [
          'Ultra-egalitarian: Everyone—from army commanders to startup CEOs and prime ministers—is addressed by first name or nickname.',
          '"Dugri" (straight talk) and "Tachles" (getting to the point) define communication.',
          'Warm multilingual borrowings (Sababa, Yalla, Nu) give everyday speech energetic rhythm.'
        ],
        idioms: [
          { phrase: 'אל תסתכל בקנקן אלא במה שיש בו', meaning: 'Do not look at the jug, but at what is inside it', usage: 'Valuing substance and character over external formality or dress.' },
          { phrase: 'יהיה בסדר (Yihyeh Beseder)', meaning: 'It will be okay / We’ll figure it out', usage: 'Optimistic resilience and improvisation.' }
        ]
      },
      sociocultural: {
        overview: 'With the lowest Power Distance score in the world (13), Israeli society is famously informal, family-centered, communautarian, and energized by constructive debate.',
        values: [
          { name: 'Dugri & Tachles (Direct Authenticity)', desc: 'Saying what you truly think without bureaucratic ceremony.' },
          { name: 'Arvut Hadadit (Mutual Responsibility)', desc: 'Looking out for one another like an extended family in times of need.' },
          { name: 'Shabbat & Family Table', desc: 'Friday night Kiddush and family dinner as the weekly anchor.' }
        ],
        customs: [
          'Wishing everyone "Shabbat Shalom" starting Thursday afternoon through Saturday.',
          'Sharing mezze plates (hummus, tahini, salads, warm pita) at the center of the table.',
          'Casual dress code—even tech founders and executives rarely wear ties.'
        ],
        taboos: [
          'Do not mistake direct questioning in a meeting for rudeness—challenging assumptions is how Israelis show engagement.',
          'Respect Shabbat quiet and religious modesty guidelines when visiting holy sites in Jerusalem (cover shoulders and knees).'
        ]
      },
      aesthetics: {
        overview: 'Tel Aviv’s UNESCO "White City" Bauhaus architecture alongside Golden Jerusalem Stone, Mediterranean culinary vibrancy, and modern dance.',
        traditions: ['Bauhaus White City Architecture', 'Jerusalem Stone Masonry', 'Batsheva Contemporary Dance', 'Levantine-Mediterranean Culinary Fusion'],
        symbols: ['Olive Tree & Seven-Branched Menorah', 'Pomegranate', 'Jaffa Orange'],
        palette: ['Tekhelet Sky Blue (#0284C7)', 'Jerusalem Limestone Gold (#EAB308)', 'Bauhaus White (#F8FAFC)', 'Olive Grove (#4D7C0F)', 'Terracotta (#C2410C)']
      },
      etiquette: {
        greeting: 'Warm handshake or hug among friends; "Shalom" or "Ma nishma?" (How’s it going?).',
        dining: 'Many restaurants are Kosher (separating meat and dairy). Friday night dinner is the highlight of the week.',
        gifting: 'Wine (Kosher if you are unsure of the host’s observance), olive oil, flowers, or dessert before Shabbat.',
        bodyLanguage: 'Animated gestures, close conversational distance, and immediate warmth.'
      },
      archetypes: {
        overview: 'Cultural archetypes of Israel:',
        figures: [
          { role: 'The Sabra (צבר • Prickly Pear)', traits: 'Tough and direct on the outside, sweet, warm, and loyal on the inside.', context: 'Everyday social and workplace life.' },
          { role: 'The Startup Improviser', traits: 'Questions the status quo, iterates rapidly under pressure, ignores hierarchy.', context: 'Silicon Wadi R&D and entrepreneurship.' }
        ]
      },
      work: {
        hierarchy: 'Ultra-flat; junior engineers openly challenge VPs if they see a better technical solution.',
        meetings: 'Fast-paced, informal, and interactive—skip long formal preambles and get straight to the Tachles.',
        communication: 'Ultra low-context; concise emails and WhatsApp messages.',
        rituals: 'Sunday–Thursday workweek; Thursday afternoon "Happy Hour" before the Friday–Saturday weekend.'
      }
    },
    activities: [
      {
        id: 'il-act-1',
        title: 'Product Pitch in Tel Aviv ("Silicon Wadi")',
        setting: 'R&D Office on Rothschild Boulevard',
        prompt: 'Five minutes into your slide deck, the Israeli CTO interrupts with a smile: "Wait—let’s skip to slide 12. Tachles, how does this scale under peak load?" How do you respond?',
        nativeCue: 'רועי: "רגע, בוא נדבר תכלס — איך זה עובד בעומס גבוה?"',
        phoneticCue: 'Ro-EE: "RE-ga, bo ne-da-BER takh-LES — eykh zeh o-VED be-O-mes ga-VO-ah?"',
        rewardCoins: 20,
        options: [
          { text: 'Jump straight to slide 12 with enthusiasm and answer the technical question directly—interruptions in Israel signal high interest, not hostility.', nativeReply: 'שאלה מצוינת! בוא נראה את הנתונים בשקף 12.', score: 100, feedback: 'Sababa! You embraced Tachles and matched the collaborative, zero-hierarchy energy of an Israeli tech meeting.' },
          { text: 'Insist on reading slides 3 through 11 in strict order first.', score: 20, feedback: 'In Israeli business culture, rigid adherence to script over direct dialogue loses the room quickly.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What does the Israeli cultural metaphor of the "Sabra" (prickly pear cactus fruit) mean?',
        options: ['Formal on the outside, reserved on the inside', 'Prickly and direct on the outside, sweet and warm on the inside', 'Always wearing a suit and tie', 'Preferring written memos over speaking'],
        answer: 1,
        explanation: 'Like the Sabra cactus fruit, Israelis are known for being direct ("prickly") on the surface but deeply warm and loyal once you talk to them.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Israeli New Shekel (₪ / ILS)',
      emergency: '100 (Police), 101 (Magen David Adom Ambulance), 102 (Fire)',
      plugs: 'Type C & H (230V, 50Hz)',
      tipping: '10%–15% in restaurants and cafés.',
      transport: 'Israel Railways (fast electric train between Tel Aviv Airport, Tel Aviv, Jerusalem, and Haifa) & Rav-Kav / Moovit app. Note that most public transit pauses from Friday afternoon until Saturday evening for Shabbat.',
      visaNote: 'ETA-IL electronic travel authorization for visa-exempt visitors.',
      phrases: [
        { native: 'אפשר חשבון, בבקשה?', phonetic: 'Ef-SHAR khesh-BON, be-va-ka-SHA?', en: 'Could we get the bill, please?' },
        { native: 'שבת שלום!', phonetic: 'Sha-BAT sha-LOM!', en: 'Peaceful Shabbat!' }
      ]
    }
  },
  {
    id: 'ua',
    name: 'Ukraine',
    nativeName: 'Україна (Ukrayina)',
    flag: '🇺🇦',
    region: 'Eastern Europe',
    langName: 'Ukrainian (Українська)',
    langCode: 'UK',
    ttsLang: 'uk-UA',
    capital: 'Kyiv',
    scriptType: 'Ukrainian Cyrillic (Абетка — with і, ї, є, ґ)',
    hofstede: { powerDistance: 65, individualism: 45, contextLevel: 'Medium-High Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Melodic Abetka, Clear Vowels & Warm Greetings',
        desc: 'Read the 33 letters of the Ukrainian Abetka (including і, ї, є, ґ), pronounce distinct unstressed vowels, and use polite greetings.',
        topics: ['Ukrainian Abetka (і, ї, є, ґ)', 'Soft Pharyngeal Г (/ɦ/) vs. Plosive Ґ (/g/)', 'Greetings & Gratitude', 'Ordering Coffee & Varenyky'],
        sample: { native: 'Добрий день! Радий вас бачити у Києві.', phonetic: 'DOH-bryi den! RAH-dyi vas BAH-chy-ty u KY-ye-vi.', en: 'Good day! Glad to see you in Kyiv.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: '7 Cases (Including Vocative!) & Daily Life',
        desc: 'Use the distinctive Ukrainian Vocative case (Кличний відмінок: друже, пані Олено, мамо) and navigate cities and markets.',
        topics: ['The 7 Cases (including Vocative Case)', 'Past & Future Verb Forms', 'Shopping & Transit', 'Hospitality Expressions'],
        sample: { native: 'Пані Олено, підкажіть, будь ласка, де знаходиться Майдан Незалежності?', phonetic: 'PAH-ni O-LE-no, pid-ka-ZHIT, bud LAS-ka, de zna-KHO-dyt-sya May-DAN Ne-za-LEZH-nos-ti?', en: 'Ms. Olena, could you please tell me where Independence Square is located?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Euphony Rules (У/В, І/Й) & Conversational Fluency',
        desc: 'Master Ukrainian euphony (милозвучність—alternating у/в and і/й so speech flows like song) and discuss culture and work.',
        topics: ['Euphony Alternations (у/в, і/й, з/із/зі)', 'Synthetic Future Tense (робитиму)', 'Aspect Pairs', 'Community & Tech Collaboration'],
        sample: { native: 'Ми працюємо разом, щоб створити зручний і надійний сервіс.', phonetic: 'My pra-TSYU-ye-mo RA-zom, shchob stvo-RY-ty ZRUCH-nyi i na-DIY-nyi SER-vis.', en: 'We work together to create a convenient and reliable service.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Ukrainian, IT Ecosystem & Media',
        desc: 'Communicate fluently in Ukraine’s vibrant IT, civic, and business sectors using idiomatic and professional Ukrainian.',
        topics: ['Business & IT Terminology', 'Adverbial Participles (Дієприслівники)', 'Civic & Cultural Discourse', 'Persuasive Presentations'],
        sample: { native: 'Українська цифрова екосистема демонструє вражаючу гнучкість та інноваційність.', phonetic: 'Uk-ra-YIN-ska tsyf-ro-VA e-ko-sys-TE-ma de-mon-STRU-ye vra-ZHA-yu-chu HNU-chkist ta in-no-va-TSIY-nist.', en: 'The Ukrainian digital ecosystem demonstrates impressive agility and innovation.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Poetic Idioms, Proverbs & Diplomatic Eloquence',
        desc: 'Command literary Ukrainian (Shevchenko, Franko, Lesya Ukrainka, Kostenko), folk proverbs, and executive rhetoric.',
        topics: ['Literary & Poetic Heritage', 'Ukrainian Folk Proverbs (Прислів’я)', 'Diplomatic & Legal Style', 'Regional Dialect Appreciation'],
        sample: { native: 'У своїй хаті своя й правда, і сила, і воля. — Тарас Шевченко', phonetic: 'U svo-YIY KHA-ti svo-YA y PRAV-da, i SY-la, i VO-lya.', en: 'In one’s own house lies one’s own truth, strength, and freedom. — Taras Shevchenko' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery of Melodic Ukrainian Rhetoric & Literature',
        desc: 'Complete native-level command of Ukrainian literary, academic, and colloquial registers.',
        topics: ['Full Stylistic & Euphonic Mastery', 'Contemporary Literature & Essays', 'Executive Oratory', 'Cross-Cultural Diplomacy'],
        sample: { native: 'Мова — це духовний код нації, що об’єднує покоління.', phonetic: 'MO-va — tse du-KHOV-nyi kod NA-tsi-yi, shcho ob-YED-nu-ye po-ko-LIN-nya.', en: 'Language is the spiritual code of a nation that unites generations.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Добрий день / Привіт', phonetic: 'DOH-bryi den / Pry-VIT', en: 'Good day / Hi', pos: 'Greeting', cat: 'Greetings' },
      { native: 'Дякую / Дуже дякую', phonetic: 'DYA-ku-yu / DU-zhe DYA-ku-yu', en: 'Thank you / Thank you very much', pos: 'Verb', cat: 'Courtesy' },
      { native: 'Будь ласка', phonetic: 'Bud LAS-ka', en: "Please / You're welcome (Be so kind)", pos: 'Expression', cat: 'Courtesy' },
      { native: 'Смачного!', phonetic: 'Smach-NO-ho!', en: 'Bon appétit / Enjoy your meal!', pos: 'Interjection', cat: 'Dining' },
      { native: 'Толока', phonetic: 'To-lo-KA', en: 'Community coming together to build or help a neighbor', pos: 'Noun', cat: 'Culture' },
      { native: 'Вишиванка', phonetic: 'Vy-shy-VAN-ka', en: 'Traditional embroidered shirt with regional geometric code', pos: 'Noun', cat: 'Aesthetics' }
    ],
    flashcards: [
      { front: 'Кличний відмінок (Vocative Case)', phonetic: 'KLYCH-nyi vid-MI-nok', back: 'Direct address form (Друже! Пані Маріє! Пане Андрію!)', note: 'Ukrainian preserves the melodic Vocative case when calling or addressing someone directly.' },
      { front: 'Толока (Toloka)', phonetic: 'To-lo-KA', back: 'Grassroots community mutual effort', note: 'Ancient tradition where an entire village or community gathers to help a neighbor build a house or harvest—alive today in civic volunteering and open-source tech.' },
      { front: 'Милозвучність (Mylozvuchnist)', phonetic: 'My-lo-ZVUCH-nist', back: 'Melodic euphony rule', note: 'Ukrainian alternates prepositions (у/в, і/й) to prevent harsh consonant clusters so speech flows like music.' }
    ],
    culture: {
      language: {
        overview: 'Ukrainian is renowned as one of the most melodic languages in the world thanks to its grammatical euphony rules (Милозвучність), preserved Vocative case, and full vowel articulation.',
        scripts: ['33-letter Ukrainian Cyrillic Abetka (with distinctive letters І, Ї, Є, Ґ and apostrophe ’)'],
        toneAndRegister: [
          'Address professionals respectfully as "Пане [First Name in Vocative]" (Mr.) or "Пані [First Name in Vocative]" (Ms.).',
          'Unstressed "o" remains a clear /o/ (unlike Russian akanye), and "г" is a warm voiced pharyngeal /ɦ/.',
          '"Будь ласка" literally means "Be kind/gracious" and serves as both "please" and "you’re welcome."'
        ],
        idioms: [
          { phrase: 'Де два українці — там три гетьмани', meaning: 'Where there are two Ukrainians, there are three Hetmans (leaders)', usage: 'Affectionate self-deprecating humor about Ukrainian love of horizontal freedom, debate, and initiative.' },
          { phrase: 'Гуртом і батька легше бити', meaning: 'Together any task is easier to overcome', usage: 'Celebrates collective Toloka solidarity.' }
        ]
      },
      sociocultural: {
        overview: 'Rooted in Cossack horizontal democracy, agrarian love for the land, and the Toloka spirit of self-organizing community resilience.',
        values: [
          { name: 'Воля і Гідність (Freedom & Dignity)', desc: 'Deep attachment to personal agency, civic participation, and horizontal cooperation.' },
          { name: 'Толока (Self-Organized Solidarity)', desc: 'Rapid community mobilization when neighbors or colleagues need support.' },
          { name: 'Гостинність (Warm Hospitality)', desc: 'Welcoming guests with bread and salt (Хліб-сіль), borshch, and heartfelt conversation.' }
        ],
        customs: [
          'Wearing a Vyshyvanka (embroidered shirt) on national holidays, celebratory events, and Vyshyvanka Day (third Thursday of May).',
          'Bringing sweets, pastries, or an odd number of flowers when visiting a home.',
          'Using the Diia app—Ukraine was the first country in the world to make digital passports and government services 100% legally equivalent on a smartphone.'
        ],
        taboos: [
          'Always use the spelling "Kyiv" (from Ukrainian Київ) rather than colonial-era transliterations, and "Ukraine" (never "the Ukraine").',
          'Never bring an even number of flowers to a celebratory occasion.'
        ]
      },
      aesthetics: {
        overview: 'Ukrainian Baroque architecture, intricate regional Vyshyvanka embroidery codes, Petrykivka floral folk painting (UNESCO heritage), and Pysanka batik Easter eggs.',
        traditions: ['Vyshyvanka Regional Embroidery', 'Petrykivka Decorative Painting', 'UNESCO-protected Ukrainian Borshch Culture', 'Polyphonic Choral Singing'],
        symbols: ['Tryzub (Golden Trident of Volodymyr the Great)', 'Kalyna (Red Viburnum berry) & Sunflower (Соняшник)', 'Rushnyk Embroidered Ritual Cloth'],
        palette: ['Azure Sky (#0284C7)', 'Golden Wheat (#EAB308)', 'Vyshyvanka Crimson (#DC2626)', 'Linen White (#F8FAFC)', 'Carpathian Pine (#065F46)']
      },
      etiquette: {
        greeting: '"Добрий день" with a warm handshake; use "Пане" / "Пані" + First Name in professional settings.',
        dining: 'Say "Смачного!" before a meal and "Дякую, було дуже смачно!" to compliment the host afterward.',
        gifting: 'Artisanal Lviv chocolate, honey, books, or odd-numbered flower bouquets.',
        bodyLanguage: 'Open, warm, expressive, and collaborative.'
      },
      archetypes: {
        overview: 'Archetypes of Ukrainian culture:',
        figures: [
          { role: 'Берегиня (Berehynia • Guardian of the Hearth & Culture)', traits: 'Strong, wise, preserves cultural memory, family resilience, and community warmth.', context: 'Folklore, family, and civic leadership.' },
          { role: 'Козак / Волонтер (The Free-Spirited Innovator)', traits: 'Resourceful, horizontally organized, builds creative tech and logistics solutions overnight.', context: 'History, IT engineering, and civic life.' }
        ]
      },
      work: {
        hierarchy: 'Collaborative and horizontal; Ukrainian engineering and creative teams prize ownership and proactive problem-solving over bureaucracy.',
        meetings: 'Results-driven with warm human rapport; teams proactively suggest architectural improvements rather than waiting passively for specs.',
        communication: 'Clear, candid, and constructive.',
        rituals: 'Third-wave coffee culture (Kyiv and Lviv have some of Europe’s highest densities of specialty roasteries) and community hackathons.'
      }
    },
    activities: [
      {
        id: 'ua-act-1',
        title: 'Addressing a Partner in Kyiv Using the Vocative Case',
        setting: 'Specialty Coffee Roastery in Podil, Kyiv',
        prompt: 'You are meeting Olena Kovalenko, a project lead in Kyiv, for the first time. How do you greet her politely in Ukrainian?',
        nativeCue: 'Олена: "Вітаю! Дуже приємно познайомитися."',
        phoneticCue: 'O-LE-na: "Vi-TA-yu! DU-zhe pry-YEM-no poz-na-YO-my-ty-sya."',
        rewardCoins: 20,
        options: [
          { text: '"Добрий день, пані Олено! Дуже радий нашій зустрічі." (Using "Пані" + Vocative case "Олено")', nativeReply: 'Дякую! Замовляйте каву, тут чудове обсмаження.', score: 100, feedback: 'Чудово! Using "Пані Олено" (Vocative case) is warm, respectful, and authentically Ukrainian.' },
          { text: 'Use a colonial-era transliteration of the city name and skip polite titles.', score: 15, feedback: 'Using "Пане / Пані" + Vocative first name and spelling "Kyiv" correctly shows genuine cultural respect.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What is "Толока" (Toloka) in Ukrainian culture?',
        options: ['A type of winter coat', 'A tradition where a community gathers voluntarily to tackle a big task or help a neighbor together', 'A train ticket', 'A musical instrument'],
        answer: 1,
        explanation: 'Toloka is the centuries-old Ukrainian custom of community mutual effort and rapid horizontal cooperation.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Ukrainian Hryvnia (₴ / UAH) — Almost 100% cashless (Apple Pay / Google Pay accepted even at street kiosks)',
      emergency: '112 (Unified Emergency), 101 (Fire), 102 (Police), 103 (Ambulance)',
      plugs: 'Type C & F (230V, 50Hz)',
      tipping: '10% in restaurants and cafés (easily added via QR code on the receipt).',
      transport: 'Ukrzaliznytsia ( famously punctual railways) & Metro/Tram networks with contactless bank card tap.',
      visaNote: 'Visa-free up to 90 days for EU, US, UK, Canada, Japan, and many other nationalities.',
      phrases: [
        { native: 'Каву з молоком, будь ласка.', phonetic: 'KA-vu z mo-lo-KOM, bud LAS-ka.', en: 'Coffee with milk, please.' },
        { native: 'Щиро дякую за гостинність!', phonetic: 'SHCHY-ro DYA-ku-yu za hos-TYN-nist!', en: 'Thank you sincerely for the hospitality!' }
      ]
    }
  },
  {
    id: 'it',
    name: 'Italy',
    nativeName: 'Italia',
    flag: '🇮🇹',
    region: 'Southern Europe',
    langName: 'Italian (Italiano)',
    langCode: 'IT',
    ttsLang: 'it-IT',
    capital: 'Rome',
    scriptType: 'Latin Alphabet + Geminate Consonants',
    hofstede: { powerDistance: 50, individualism: 76, contextLevel: 'Medium-High Context' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Foundations & Café Bar Etiquette',
        desc: 'Master pure Italian vowels, double (geminate) consonants, polite Lei vs. tu greetings, and ordering at an espresso bar.',
        topics: ['Pure Vowels & Doppie', 'Buongiorno & Buonasera', 'Ordering at il Bar', 'Gender & Articles (il, lo, la)'],
        sample: { native: 'Buongiorno, vorrei un caffè macchiato, per favore.', phonetic: 'bwon-JOR-noh vor-RAY oon kahf-FEH mahk-KYAH-toh pehr fah-VOH-reh', en: 'Good morning, I would like a macchiato coffee, please.' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Piazza Navigation & Rail Travel',
        desc: 'Navigate Trenitalia regional and Frecciarossa high-speed trains, shop at open-air markets, and use Passato Prossimo.',
        topics: ['Passato Prossimo (essere/avere)', 'Trenitalia & Binario', 'Piazza Market Shopping', 'Civic & Community Outreach'],
        sample: { native: 'Da quale binario parte il treno per Firenze?', phonetic: 'dah KWAH-leh bee-NAH-ryoh PAHR-teh eel TREH-noh pehr fee-REHN-tseh', en: 'From which platform does the train to Florence depart?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'La Bella Figura & Civic Life',
        desc: 'Discuss civic participation, community volunteering, regional traditions, and express nuanced opinions with the Congiuntivo.',
        topics: ['Il Congiuntivo Presente', 'La Bella Figura in Social Life', 'Voter & Municipal Registration', 'Workplace Collaboration'],
        sample: { native: 'Penso che sia fondamentale partecipare attivamente alla vita civica.', phonetic: 'PEHN-soh keh SEE-ah fohn-dah-mehn-TAH-leh pahr-teh-chee-PAH-reh', en: 'I think it is fundamental to participate actively in civic life.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Design, Artisanship & Media',
        desc: 'Lead professional meetings, negotiate contracts with warmth and precision, and analyze Italian journalism.',
        topics: ['Periodo Ipotetico', 'Formal Lei Correspondence', 'Made in Italy Design Discourse', 'Public Policy Debate'],
        sample: { native: 'Il nostro obiettivo principale è coniugare qualità artigianale e innovazione sostenibile.', phonetic: 'eel NOHS-troh oh-byeht-TEE-voh preen-chee-PAH-leh eh koh-nyoo-GAH-reh', en: 'Our main objective is to combine artisanal quality and sustainable innovation.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Humanist Rhetoric & Institutional Register',
        desc: 'Command academic, legal, and diplomatic Italian with classical idioms and rhetorical elegance.',
        topics: ['Classical & Literary Idioms', 'Institutional & Legal Italian', 'Regional Linguistic Heritage', ' Diplomatic Negotiation'],
        sample: { native: 'Occorre valutare attentamente le implicazioni socioeconomiche di tale provvedimento.', phonetic: 'ohk-KOR-reh vah-loo-TAH-reh aht-tehn-tah-MEHN-teh leh eem-plee-kaht-SYOH-nee', en: 'It is necessary to carefully evaluate the socioeconomic implications of this measure.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery & Cultural Native-Equivalence',
        desc: 'Deliver keynote addresses, interpret literary and constitutional texts, and navigate regional nuances effortlessly.',
        topics: ['Constitutional & Literary Register', 'Subtle Irony & Oratory', 'Cross-Regional Dialect Awareness', 'Executive Leadership'],
        sample: { native: 'La bellezza del patrimonio culturale risiede nella capacità di rinnovarsi attraverso il dialogo civile.', phonetic: 'lah behl-LEHT-sah dehl pah-tree-MOH-nyoh kool-too-RAH-leh ree-SYEH-deh', en: 'The beauty of cultural heritage lies in the ability to renew itself through civic dialogue.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Buongiorno', phonetic: 'bwon-JOR-noh', en: 'Good morning / Good day', pos: 'Expression', cat: 'Greetings' },
      { native: 'Grazie mille', phonetic: 'GRAH-tsyeh MEEL-leh', en: 'Thank you very much', pos: 'Expression', cat: 'Courtesy' },
      { native: 'Per favore', phonetic: 'pehr fah-VOH-reh', en: 'Please', pos: 'Phrase', cat: 'Courtesy' },
      { native: 'Mi scusi', phonetic: 'mee SKOO-zee', en: 'Excuse me (Formal)', pos: 'Phrase', cat: 'Daily Life' },
      { native: 'Votare', phonetic: 'voh-TAH-reh', en: 'To vote', pos: 'Verb', cat: 'Civic' },
      { native: 'Volontario', phonetic: 'voh-lohn-TAH-ryoh', en: 'Volunteer', pos: 'Noun', cat: 'Civic' },
      { native: 'Cittadino', phonetic: 'cheet-tah-DEE-noh', en: 'Citizen', pos: 'Noun', cat: 'Civic' },
      { native: 'Indirizzo', phonetic: 'een-dee-REET-soh', en: 'Address', pos: 'Noun', cat: 'Civic' },
      { native: 'Acqua', phonetic: 'AHK-kwah', en: 'Water', pos: 'Noun', cat: 'Dining' },
      { native: 'Stazione', phonetic: 'staht-SYOH-neh', en: 'Train station', pos: 'Noun', cat: 'Transit' }
    ],
    flashcards: [
      { front: 'Buongiorno', phonetic: 'bwon-JOR-noh', back: 'Good morning / Good day', note: 'Used warmly when entering any shop, café, or community office.' },
      { front: 'Tessera elettorale', phonetic: 'TEHS-seh-rah eh-leht-toh-RAH-leh', back: 'Voter registration card', note: 'Official civic document presented at the polling station (seggio elettorale).' }
    ],
    culture: {
      language: {
        overview: 'Italian evolved from Tuscan literary Latin (Dante, Petrarca, Boccaccio) and is renowned for its penultimate syllable-timed musicality and expressive double consonants.',
        scripts: ['Latin Alphabet (21 core letters + 5 international letters J, K, W, X, Y)'],
        toneAndRegister: ['Formal "Lei" (third-person singular) for strangers, officials, and elders; warm "tu" for friends, peers, and family.'],
        idioms: [
          { phrase: 'Fare la bella figura', meaning: 'To make a dignified, harmonious impression through courtesy, presentation, and generosity', usage: 'Central social ethic across Italian daily and professional life.' }
        ]
      },
      sociocultural: {
        overview: 'Rooted in municipal civic pride (campanilismo), family solidarity, third-place piazza life, and a strong tradition of community volunteering (volontariato).',
        values: [
          { name: 'La Bella Figura (Dignity & Grace)', desc: 'Treating every interaction with aesthetic care, warmth, and mutual respect.' },
          { name: 'Volontariato & Associazionismo', desc: 'Deep civic tradition of neighborhood mutual aid, civil protection, and community kitchens.' }
        ],
        customs: ['Greeting everyone with "Buongiorno" or "Buonasera" upon entering and leaving a room or shop.', 'La Passeggiata—the early evening stroll through the town center to greet neighbors.'],
        taboos: ['Entering a small shop or civic desk without greeting the person first.', 'Rushing a shared meal or treating hospitality as purely transactional.']
      },
      aesthetics: {
        overview: 'Renaissance humanism, Roman architectural proportion, artisanal craftsmanship, and regional culinary heritage.',
        traditions: ['Renaissance Art & Architecture', 'Regional Slow Food & Espresso Culture', 'Opera & Bel Canto'],
        symbols: ['Stella d’Italia', 'Olive Branch & Oak', 'Il Tricolore'],
        palette: ['Savoy Azure (#0284C7)', 'Tuscan Terracotta (#EA580C)', 'Olive Grove (#15803D)', 'Carrara Marble (#F8FAFC)']
      },
      etiquette: {
        greeting: 'Warm handshake with direct eye contact and "Piacere" (Pleasure to meet you).',
        dining: 'Say "Buon appetito!" before dining; espresso is enjoyed standing at the bar in the morning.',
        gifting: 'Regional pastries, artisanal olive oil, or books.',
        bodyLanguage: 'Expressive hand gestures that punctuate cadence and rhetorical emphasis.'
      },
      archetypes: {
        overview: 'Archetypes of Italian culture:',
        figures: [
          { role: 'L’Artigiano / Il Maestro (The Master Craftsperson)', traits: 'Combines technical mastery with human warmth and beauty.', context: 'Design, engineering, and cuisine.' },
          { role: 'Il Volontario Civico (The Community Steward)', traits: 'Organizes local solidarity, Protezione Civile, and neighborhood voter drives.', context: 'Municipal and community life.' }
        ]
      },
      work: {
        hierarchy: 'Relationship-oriented leadership where personal trust and face-to-face dialogue accelerate execution.',
        meetings: ' expressive, collaborative, and focused on creative problem-solving.',
        communication: 'Warm, articulate, and context-aware.',
        rituals: 'Morning espresso break (pausa caffè) where cross-team alignment naturally happens.'
      }
    },
    activities: [
      {
        id: 'it-act-1',
        title: 'Greeting a Citizen at a Municipal Voter & Community Desk in Rome',
        setting: 'Municipio Community Desk, Rome',
        prompt: 'A resident approaches your volunteer desk to verify their voter registration address. How do you greet them respectfully in Italian?',
        nativeCue: 'Residente: "Buongiorno, vorrei verificare il mio indirizzo elettorale."',
        phoneticCue: 'bwon-JOR-noh vor-RAY veh-ree-fee-KAH-reh eel MEE-oh een-dee-REET-soh eh-leht-toh-RAH-leh',
        rewardCoins: 20,
        options: [
          { text: '"Buongiorno! Benvenuto, controlliamo subito la Sua iscrizione e il Suo indirizzo attuale." (Polite formal Lei)', nativeReply: 'Grazie mille, ecco il mio documento d’identità.', score: 100, feedback: 'Ottimo! Using formal "Lei" ("la Sua iscrizione") with a warm "Buongiorno" is ideal at a civic desk.' },
          { text: 'Skip the greeting and demand their ID card without explanation.', score: 15, feedback: 'In Italy, always begin with "Buongiorno" and polite formal "Lei" register.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'Which pronoun is used for polite formal address with strangers or at a civic desk in Italian?',
        options: ['Tu', 'Lei', 'Voi', 'Loro'],
        answer: 1,
        explanation: '"Lei" is the standard polite formal pronoun in Italian when speaking with voters, clients, or elders.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Euro (€ / EUR)',
      emergency: '112 (Unified European Emergency), 118 (Medical)',
      plugs: 'Type C, F & L (230V, 50Hz)',
      tipping: 'Service (coperto) is included; rounding up 1–2€ for great service is appreciated.',
      transport: 'Trenitalia Frecciarossa high-speed rail, regional trains, and municipal metro/bus networks.',
      visaNote: 'Schengen Area — 90 days visa-free for US, UK, Canada, Japan, Australia, etc.',
      phrases: [
        { native: 'Vorrei registrarmi per votare.', phonetic: 'vor-RAY reh-jees-TRAHR-mee pehr voh-TAH-reh', en: 'I would like to register to vote.' },
        { native: 'Grazie per il Suo aiuto!', phonetic: 'GRAH-tsyeh pehr eel SOO-oh ah-YOO-toh', en: 'Thank you for your help!' }
      ]
    }
  },
  {
    id: 'br',
    name: 'Brazil',
    nativeName: 'Brasil',
    flag: '🇧🇷',
    region: 'South America',
    langName: 'Portuguese (Português)',
    langCode: 'PT',
    ttsLang: 'pt-BR',
    capital: 'Brasília',
    scriptType: 'Latin Alphabet + Nasal Diacritics (ã, õ, ç)',
    hofstede: { powerDistance: 69, individualism: 38, contextLevel: 'High-Context Warm' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Foundations & Nasal Vowel Melody',
        desc: 'Master Portuguese nasal diphthongs (ão, õe), warm greetings (Bom dia, Tudo bem?), and polite requests.',
        topics: ['Nasal Diphthongs (ão, ãe, õe)', 'Bom dia & Tudo bem?', 'Obrigado vs. Obrigada', 'Numbers & Addresses'],
        sample: { native: 'Bom dia! Tudo bem? Como posso ajudar você hoje?', phonetic: 'bong JEE-ah TOO-doo bayng KOH-moo POH-soo ah-zhoo-DAHR voh-SEH OH-zhee', en: 'Good morning! How are you? How can I help you today?' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Community Mutirão & Daily Navigation',
        desc: 'Coordinate neighborhood volunteering (mutirão), navigate metro and bus lines, and complete civic registration forms.',
        topics: ['Present Continuous & Past Perfect', 'Mutirão Community Action', 'Título de Eleitor (Voter Intake)', 'Transit & Directions'],
        sample: { native: 'Você já atualizou o seu endereço no cadastro eleitoral?', phonetic: 'voh-SEH zhah ah-twah-lee-ZOH oo seh-oo eyn-deh-REH-soo noo kah-DAHS-troo', en: 'Have you updated your address in the voter registry?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Conversational Warmth & Civic Outreach',
        desc: 'Lead community workshops, explain public services clearly, and use future subjunctive clauses naturally.',
        topics: ['Futuro do Subjuntivo (Quando você for)', 'Community Clinic & Pantry Coordination', 'Polite Indirect Suggestions', 'Workplace Rapport'],
        sample: { native: 'Quando você chegar ao posto de atendimento, apresente um documento com foto.', phonetic: 'KWAHN-doo voh-SEH sheh-GAHR ow POHS-too jee ah-teyn-jee-MEYN-too', en: 'When you arrive at the service center, present a photo ID.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Discourse & Social Innovation',
        desc: 'Facilitate multi-stakeholder projects, present civic data, and navigate formal written Portuguese.',
        topics: ['Personal Infinitive (Infinitivo Pessoal)', 'Civic & Environmental Projects', 'Executive Presentations', 'Media Analysis'],
        sample: { native: 'É fundamental garantirmos que todos os cidadãos tenham acesso ao voto e aos serviços públicos.', phonetic: 'eh foon-dah-meyn-TAHW gah-rahn-CHEER-moos kee TOH-doos oos see-dah-DOWNS', en: 'It is fundamental that we ensure all citizens have access to voting and public services.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Diplomatic & Academic Portuguese',
        desc: 'Deploy Lusophone literary idioms, institutional register, and nuanced regional varieties across Brazil and Portugal.',
        topics: ['Institutional & Legal Register', 'Lusophone Literary Allusions', 'Cross-Regional Phonology', 'High-Stakes Negotiation'],
        sample: { native: 'A participação cidadã fortalece as instituições democráticas e promove a inclusão social.', phonetic: 'ah pahr-chee-see-pah-SOWN see-dah-DAHNG for-tah-LEH-see ahs eens-chee-twee-SOYNS', en: 'Citizen participation strengthens democratic institutions and promotes social inclusion.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery & Cultural Native-Equivalence',
        desc: 'Command poetic, legal, and executive Portuguese with effortless warmth and rhetorical precision.',
        topics: ['Constitutional & Diplomatic Oratory', 'Regional Sociolects', 'Subtle Humor & Warmth', 'Keynote Delivery'],
        sample: { native: 'A diversidade cultural brasileira reflete-se na riqueza musical e na solidariedade comunitária.', phonetic: 'ah jee-vehr-see-DAH-jee kool-too-RAHW brah-zee-LAY-rah heh-FLEH-chee-see', en: 'Brazilian cultural diversity is reflected in its musical richness and community solidarity.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'Bom dia', phonetic: 'bong JEE-ah', en: 'Good morning', pos: 'Expression', cat: 'Greetings' },
      { native: 'Obrigado / Obrigada', phonetic: 'oh-bree-GAH-doo / dah', en: 'Thank you', pos: 'Expression', cat: 'Courtesy' },
      { native: 'Por favor', phonetic: 'por fah-VOR', en: 'Please', pos: 'Phrase', cat: 'Courtesy' },
      { native: 'Votar', phonetic: 'voh-TAHR', en: 'To vote', pos: 'Verb', cat: 'Civic' },
      { native: 'Voluntário', phonetic: 'voh-loon-TAH-ryoo', en: 'Volunteer', pos: 'Noun', cat: 'Civic' },
      { native: 'Cidadão', phonetic: 'see-dah-DOWN', en: 'Citizen', pos: 'Noun', cat: 'Civic' },
      { native: 'Endereço', phonetic: 'eyn-deh-REH-soo', en: 'Address', pos: 'Noun', cat: 'Civic' },
      { native: 'Assinatura', phonetic: 'ah-see-nah-TOO-rah', en: 'Signature', pos: 'Noun', cat: 'Civic' },
      { native: 'Água', phonetic: 'AH-gwah', en: 'Water', pos: 'Noun', cat: 'Dining' },
      { native: 'Ajuda', phonetic: 'ah-ZHOO-dah', en: 'Help / Assistance', pos: 'Noun', cat: 'Emergency' }
    ],
    flashcards: [
      { front: 'Tudo bem?', phonetic: 'TOO-doo bayng?', back: 'How are you? / Is everything good?', note: 'Answered with "Tudo bem!" or "Tudo ótimo!"' },
      { front: 'Título de Eleitor', phonetic: 'CHEE-too-loo jee eh-lay-TOR', back: 'Voter Registration Card', note: 'Essential civic registration document in Brazil.' }
    ],
    culture: {
      language: {
        overview: 'Portuguese is spoken by over 260 million people globally; Brazilian Portuguese features melodic open vowels, nasal diphthongs (ão), and palatalized d/t sounds.',
        scripts: ['Latin Alphabet with tilde (ã, õ), cedilla (ç), acute (á, é, í, ó, ú), and circumflex (â, ê, ô)'],
        toneAndRegister: ['"Você" is universal in most of Brazil for warm everyday address; "O senhor / A senhora" shows respectful deference to elders and voters.'],
        idioms: [
          { phrase: 'Mutirão', meaning: 'Collective community effort where neighbors unite to build, clean, or register citizens together', usage: 'From Tupi origin; central to Brazilian volunteer and civic culture.' }
        ]
      },
      sociocultural: {
        overview: 'Characterized by calor humano (human warmth), collective mutirão solidarity, and one of the world’s most advanced electronic civic voting systems.',
        values: [
          { name: 'Calor Humano & Acolhimento', desc: 'Welcoming strangers and community members with genuine empathy and eye contact.' },
          { name: 'Mutirão (Collective Mobilization)', desc: 'Joining forces as volunteers to solve neighborhood challenges together.' }
        ],
        customs: ['Offering a fresh "cafezinho" (small cup of coffee) as an immediate gesture of hospitality.', 'Using "Obrigado" (if you identify as male) and "Obrigada" (if you identify as female).'],
        taboos: ['Speaking in a cold, brusque, or purely bureaucratic tone without first asking "Bom dia, tudo bem?".']
      },
      aesthetics: {
        overview: 'Modernist tropical architecture (Oscar Niemeyer), Afro-Brazilian rhythmic traditions, and vibrant street muralism.',
        traditions: ['Bossa Nova & Samba', 'Mutirão Community Architecture', 'Cordel Literature'],
        symbols: ['Southern Cross Constellation (Cruzeiro do Sul)', 'Ipê Amarelo (Golden Trumpet Tree)'],
        palette: ['Amazon Emerald (#15803D)', 'Ipanema Gold (#EAB308)', 'Atlantic Cobalt (#1D4ED8)', 'Brasília White (#F8FAFC)']
      },
      etiquette: {
        greeting: 'Warm handshake or friendly nod with "Bom dia! Tudo bem?".',
        dining: 'Say "Bom apetite!"; meals are unhurried social occasions.',
        gifting: 'Specialty Brazilian coffee, artisanal chocolates, or books.',
        bodyLanguage: 'Thumbs-up ("joinha") is universally used to confirm "all good / thank you".'
      },
      archetypes: {
        overview: 'Archetypes of Brazilian culture:',
        figures: [
          { role: 'O Voluntário do Mutirão (The Community Mobilizer)', traits: 'Brings neighbors together with warmth, music, and practical action.', context: 'Civic drives and neighborhood aid.' }
        ]
      },
      work: {
        hierarchy: 'Approachable and relationship-driven; building rapport first unlocks fast collaboration.',
        meetings: 'Begin with warm check-ins before diving into logistics.',
        communication: 'Expressive, empathetic, and collaborative.',
        rituals: 'Sharing a cafezinho before and after team briefings.'
      }
    },
    activities: [
      {
        id: 'br-act-1',
        title: 'Assisting a Voter at a Mutirão Cidadão Registration Drive',
        setting: 'Community Center in São Paulo',
        prompt: 'An older resident arrives at your volunteer booth to register and check their polling location. How do you greet them in Portuguese?',
        nativeCue: 'Morador: "Bom dia, gostaria de verificar meu cadastro para votar."',
        phoneticCue: 'bong JEE-ah gohs-tah-REE-ah jee veh-ree-fee-KAHR meh-oo kah-DAHS-troo PAH-rah voh-TAHR',
        rewardCoins: 20,
        options: [
          { text: '"Bom dia! Seja muito bem-vindo, o senhor pode me mostrar seu documento e endereço atual?"', nativeReply: 'Muito obrigado pela atenção! Aqui está meu documento.', score: 100, feedback: 'Excelente! Using "Bom dia", "Seja bem-vindo", and respectful "o senhor" creates immediate trust.' },
          { text: 'Ask for their ID without any greeting.', score: 15, feedback: 'Always open with "Bom dia! Tudo bem?" and respectful pronouns.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'What does "Mutirão" mean in Brazilian community culture?',
        options: ['A train ticket', 'A collective community mobilization where volunteers work together for the common good', 'A type of coffee cup', 'A rainy season'],
        answer: 1,
        explanation: 'Mutirão (from Tupi) is a cornerstone of Brazilian civic and volunteer life.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Brazilian Real (R$ / BRL) — Pix instant digital payment and contactless cards accepted everywhere',
      emergency: '190 (Police), 192 (SAMU Ambulance), 193 (Fire)',
      plugs: 'Type N & C (127V/220V, 60Hz)',
      tipping: '10% service charge (taxa de serviço) is standard on restaurant bills.',
      transport: 'Metro systems in São Paulo, Rio, Brasília, Salvador, and extensive intercity bus networks.',
      visaNote: 'Check e-Visa or visa-free reciprocity rules for your nationality.',
      phrases: [
        { native: 'Você está registrado para votar no seu endereço atual?', phonetic: 'voh-SEH ehs-TAH heh-zhees-TRAH-doo PAH-rah voh-TAHR noo seh-oo eyn-deh-REH-soo ah-TWAHW', en: 'Are you registered to vote at your current address?' },
        { native: 'Muito obrigado pela sua ajuda!', phonetic: 'MWEE-too oh-bree-GAH-doo PEH-lah SOO-ah ah-ZHOO-dah', en: 'Thank you very much for your help!' }
      ]
    }
  },
  {
    id: 'in',
    name: 'India',
    nativeName: 'भारत (Bhārat)',
    flag: '🇮🇳',
    region: 'South Asia',
    langName: 'Hindi (हिन्दी)',
    langCode: 'HI',
    ttsLang: 'hi-IN',
    capital: 'New Delhi',
    scriptType: 'Devanagari Abugida (देवनागरी)',
    hofstede: { powerDistance: 77, individualism: 48, contextLevel: 'High-Context Respectful' },
    scorePath: [
      {
        cefr: 'A1',
        range: '10–35',
        minScore: 10,
        maxScore: 35,
        title: 'Devanagari Literacy & Namaste Courtesy',
        desc: 'Read Devanagari vowels and consonants, use respectful "Aap" (आप) pronouns and "-jī" (जी) honorifics, and handle basic introductions.',
        topics: ['Devanagari Vowels & Matras', 'Namaste & Aap (आप) Pronoun', 'Honorific Particle जी (Jī)', 'Basic Needs & Water'],
        sample: { native: 'नमस्ते जी, आपका स्वागत है। मैं आपकी क्या मदद कर सकता हूँ?', phonetic: 'na-mas-TEH jee AAP-kaa SVAA-gat hai mayn AAP-kee kyaa MA-dad kar SAK-taa hoon', en: 'Hello (respectful), welcome. How may I help you?' },
        rewardCoins: 15
      },
      {
        cefr: 'A2',
        range: '36–55',
        minScore: 36,
        maxScore: 55,
        title: 'Seva Outreach, Metro Transit & Civic Intake',
        desc: 'Assist citizens with voter registration (मतदाता पंजीकरण), navigate Delhi Metro lines, and coordinate community seva (service).',
        topics: ['Postpositions (में, पर, को, से)', 'Voter Registration Intake', 'Metro & Auto-Rickshaw Routing', 'Food & Dietary Respect'],
        sample: { native: 'क्या आपका नाम मतदाता सूची में आपके वर्तमान पते पर दर्ज है?', phonetic: 'kyaa AAP-kaa naam mat-DAA-taa SOO-chee men AAP-ke var-ta-MAAN pa-TE par darj hai', en: 'Is your name registered on the voter roll at your current address?' },
        rewardCoins: 20
      },
      {
        cefr: 'B1',
        range: '56–75',
        minScore: 56,
        maxScore: 75,
        title: 'Conversational Fluency & Community Coordination',
        desc: 'Facilitate multilingual community camps, explain health and election deadlines, and connect clauses with "kyunki" and "isliye".',
        topics: ['Ergative ने (ne) Construction', 'Volunteer Camp Coordination', 'Polite Requests (कृपया)', 'Workplace Collaboration'],
        sample: { native: 'कृपया अपना पूरा नाम, जन्म तिथि और वर्तमान पता साफ़ अक्षरों में लिखें।', phonetic: 'KRI-pa-yaa AP-naa POO-raa naam janm TI-thi aur var-ta-MAAN pa-TAA saaf AK-sha-ron men LI-khen', en: 'Please write your full name, date of birth, and current address in clear letters.' },
        rewardCoins: 25
      },
      {
        cefr: 'B2',
        range: '76–95',
        minScore: 76,
        maxScore: 95,
        title: 'Professional Discourse & Public Administration',
        desc: 'Deliver structured briefings, discuss digital public infrastructure, and interpret formal Hindi broadcasts.',
        topics: ['Formal Sanskritized (Tatsama) Vocabulary', 'Civic & Electoral Administration', 'Passive & Indirect Constructions', 'Public Policy Discourse'],
        sample: { native: 'लोकतंत्र में प्रत्येक नागरिक का मतदान और सक्रिय भागीदारी अत्यंत महत्वपूर्ण है।', phonetic: 'lok-TAN-tra men pra-TYEK NAA-ga-rik kaa mat-DAAN aur sa-KRI-ya bhaa-gee-DAA-ree a-TYANT ma-hat-va-POORN hai', en: 'In a democracy, every citizen’s vote and active participation is extremely important.' },
        rewardCoins: 35
      },
      {
        cefr: 'C1',
        range: '96–115',
        minScore: 96,
        maxScore: 115,
        title: 'Literary Hindi & Institutional Register',
        desc: 'Master high-register literary Hindi, classical proverbs (कहावतें), and diplomatic communication.',
        topics: ['Muhavare & Lokoktiyan (Idioms & Proverbs)', 'Constitutional & Legal Hindi', 'Cross-Regional Linguistic Nuance', 'Executive Rhetoric'],
        sample: { native: 'सामुदायिक सेवा और परस्पर सहयोग से ही समाज में सकारात्मक परिवर्तन संभव है।', phonetic: 'saa-mu-DAA-yik SE-vaa aur pa-RAS-par sa-ha-YOG se hee sa-MAAJ men sa-kaa-RAAT-mak pa-ri-VAR-tan SAM-bhav hai', en: 'Only through community service and mutual cooperation is positive change possible in society.' },
        rewardCoins: 45
      },
      {
        cefr: 'C2',
        range: '116–129',
        minScore: 116,
        maxScore: 129,
        title: 'Mastery & Cultural Native-Equivalence',
        desc: 'Command formal academic, philosophical, and literary Hindi with native-level nuance.',
        topics: ['Classical & Philosophical Register', 'Oratory & Keynote Delivery', 'Multilingual Code-Switching Nuance', 'Civic Leadership'],
        sample: { native: 'वसुधैव कुटुम्बकम् की भावना हमें संपूर्ण विश्व को एक परिवार के रूप में देखने की प्रेरणा देती है।', phonetic: 'va-su-DHAI-va ku-tum-ba-KAM kee BHAAV-naa ha-men sam-POORN VISH-va ko ek pa-ri-VAAR ke roop men', en: 'The spirit of Vasudhaiva Kutumbakam inspires us to see the entire world as one family.' },
        rewardCoins: 60
      }
    ],
    dictionary: [
      { native: 'नमस्ते (Namaste)', phonetic: 'na-mas-TEH', en: 'Hello / Respectful greetings', pos: 'Expression', cat: 'Greetings' },
      { native: 'धन्यवाद (Dhanyavaad)', phonetic: 'dhan-ya-VAAD', en: 'Thank you', pos: 'Expression', cat: 'Courtesy' },
      { native: 'कृपया (Kripaya)', phonetic: 'KRI-pa-yaa', en: 'Please', pos: 'Adverb', cat: 'Courtesy' },
      { native: 'मतदान (Matdaan)', phonetic: 'mat-DAAN', en: 'Voting / Poll', pos: 'Noun', cat: 'Civic' },
      { native: 'स्वयंसेवक (Swayamsevak)', phonetic: 'sva-yam-SE-vak', en: 'Volunteer', pos: 'Noun', cat: 'Civic' },
      { native: 'नागरिक (Naagarik)', phonetic: 'NAA-ga-rik', en: 'Citizen', pos: 'Noun', cat: 'Civic' },
      { native: 'पता (Pataa)', phonetic: 'pa-TAA', en: 'Address', pos: 'Noun', cat: 'Civic' },
      { native: 'हस्ताक्षर (Hastaakshar)', phonetic: 'has-TAAK-shar', en: 'Signature', pos: 'Noun', cat: 'Civic' },
      { native: 'पानी (Paanee)', phonetic: 'PAA-nee', en: 'Water', pos: 'Noun', cat: 'Dining' },
      { native: 'सेवा (Sevaa)', phonetic: 'SE-vaa', en: 'Selfless community service', pos: 'Noun', cat: 'Culture' }
    ],
    flashcards: [
      { front: 'नमस्ते जी (Namaste Jī)', phonetic: 'na-mas-TEH jee', back: 'Respectful hello', note: 'Adding "जी" (Jī) conveys immediate warmth and respect to any citizen or elder.' },
      { front: 'मतदाता पहचान पत्र', phonetic: 'mat-DAA-taa pa-chaan PA-tra', back: 'Voter ID Card (EPIC)', note: 'Official electoral photo identity card used across India.' }
    ],
    culture: {
      language: {
        overview: 'Hindi is written in the phonetic Devanagari abugida from left to right and follows Subject–Object–Verb (SOV) word order with postpositions.',
        scripts: ['Devanagari (देवनागरी) — 11 vowels and 33 consonants with a connecting top shirorekha bar'],
        toneAndRegister: ['Always use "आप" (Aap) and plural polite verb endings (-इए / -ें) in civic, volunteer, and professional contexts; attach "जी" (Jī) for respect.'],
        idioms: [
          { phrase: 'अतिथि देवो भव (Atithi Devo Bhava)', meaning: 'The guest is equivalent to God', usage: 'Guides Indian hospitality, community kitchens (langar), and visitor care.' }
        ]
      },
      sociocultural: {
        overview: 'Home to the world’s largest democratic elections and a deep-rooted ethic of Seva (selfless volunteer service) and Langar (community meal sharing).',
        values: [
          { name: 'सेवा (Seva • Selfless Service)', desc: 'Volunteering time and care for community health, food distribution, and civic empowerment.' },
          { name: 'अतिथि सत्कार (Hospitality)', desc: 'Offering water and respectful seating to anyone who arrives at a home or community desk.' }
        ],
        customs: ['Joining palms in Anjali Mudra for "Namaste".', 'Using the right hand (or both hands) when giving or receiving forms, receipts, or food.'],
        taboos: ['Using informal "tū" (तू) with strangers or elders—always use "aap" (आप).', 'Touching books, forms, or people with shoes or feet.']
      },
      aesthetics: {
        overview: 'Intricate geometric mandalas, classical ragas, handloom textiles, and monumental stepwells and temples.',
        traditions: ['Classical Music & Raga', 'Rangoli Welcome Art', 'Handloom Block Printing'],
        symbols: ['Ashoka Chakra (24-spoked wheel of dharma)', 'Lotus (Kamal)', 'Banyan Tree'],
        palette: ['Saffron Marigold (#EA580C)', 'Peacock Indigo (#1D4ED8)', 'Cardamom Emerald (#15803D)', 'Sandstone Ivory (#FEF3C7)']
      },
      etiquette: {
        greeting: '"नमस्ते जी" (Namaste Jī) with palms folded together.',
        dining: 'Offering water first is customary; vegetarian and religious dietary preferences are respected carefully.',
        gifting: 'Sweets (mithai), dry fruits, or flowers presented with both hands.',
        bodyLanguage: 'A gentle horizontal head wobble indicates attentive listening, agreement, and warmth.'
      },
      archetypes: {
        overview: 'Archetypes of Indian civic culture:',
        figures: [
          { role: 'स्वयंसेवक (The Seva Volunteer)', traits: 'Dedicated, patient, bridges languages and helps every citizen complete their registration.', context: 'Community camps and elections.' }
        ]
      },
      work: {
        hierarchy: 'Respectful toward seniority and expertise while highly collaborative in field operations.',
        meetings: 'Begin with courteous greetings and tea/water.',
        communication: 'Polite, context-rich, and solution-oriented.',
        rituals: 'Sharing chai during team huddles and shift handoffs.'
      }
    },
    activities: [
      {
        id: 'in-act-1',
        title: 'Registering a Citizen at a Voter Help Desk in New Delhi',
        setting: 'Matdaata Sahayata Kendra (Voter Help Desk), New Delhi',
        prompt: 'An elder citizen approaches your volunteer table to register to vote. How do you address them respectfully in Hindi?',
        nativeCue: 'नागरिक: "नमस्ते, मुझे मतदाता सूची में अपना नाम दर्ज कराना है।"',
        phoneticCue: 'na-mas-TEH MOO-jhe mat-DAA-taa SOO-chee men AP-naa naam darj ka-RAA-naa hai',
        rewardCoins: 20,
        options: [
          { text: '"नमस्ते जी! कृपया बैठिए, मैं अभी आपके मतदाता पंजीकरण फ़ॉर्म में आपकी सहायता करता हूँ।" (Polite Aap + Jī)', nativeReply: 'बहुत-बहुत धन्यवाद बेटा!', score: 100, feedback: 'बहुत बढ़िया! Using "नमस्ते जी", "कृपया बैठिए", and "आप" shows exemplary respect.' },
          { text: 'Use informal "tū" (तू) and tell them to stand in line.', score: 15, feedback: 'Always use respectful "आप" (Aap) and "जी" (Jī) with citizens.' }
        ]
      }
    ],
    quiz: [
      {
        q: 'Which Hindi pronoun and honorific suffix should a volunteer use when speaking with citizens?',
        options: ['तू (Tū)', 'आप + जी (Aap + Jī)', 'वह (Vah)', 'कोई नहीं'],
        answer: 1,
        explanation: '"आप" (Aap) paired with the honorific "जी" (Jī) is the respectful standard across Hindi-speaking communities.',
        rewardCoins: 15
      }
    ],
    travel: {
      currency: 'Indian Rupee (₹ / INR) — UPI QR instant mobile payments accepted everywhere from metros to street stalls',
      emergency: '112 (National Emergency Response), 102/108 (Ambulance)',
      plugs: 'Type C, D & M (230V, 50Hz)',
      tipping: '5–10% in sit-down restaurants if service charge is not already included.',
      transport: 'Delhi Metro, Vande Bharat Express trains, and app-based auto-rickshaws/taxis.',
      visaNote: 'e-Visa available online for over 160 nationalities prior to travel.',
      phrases: [
        { native: 'क्या आप मतदाता के रूप में पंजीकृत हैं?', phonetic: 'kyaa aap mat-DAA-taa ke roop men pan-JEE-krit hain', en: 'Are you registered as a voter?' },
        { native: 'आपकी सहायता के लिए बहुत-बहुत धन्यवाद।', phonetic: 'AAP-kee sa-HAA-ya-taa ke li-ye ba-hut ba-hut dhan-ya-VAAD', en: 'Thank you very much for your help.' }
      ]
    }
  }
];
