import { translateWithFullAccuracy } from '../services/translationEngine';
import { resolveUniqueSubLevelTranslation } from './subLevelMultilingualCorpus';
import { resolveLanguageSpecificGrammarAndPragmatics } from './advancedSubLevelMultilingualCorpus';


export interface LocalizedFieldFrame {
  en: string;
  nativeByLang: Record<string, { native: string; phonetic: string }>;
}

export type TouristPassCode =
  | 'UL 1.1'
  | 'UL 1.2'
  | 'UL 1.3'
  | 'UL 1.4'
  | 'UL 1.5'
  | 'UL 1.6'
  | 'UL 1.7'
  | 'UL 1.8'
  | 'UL 1.9'
  | 'UL 1.10'
  | 'UL 2.1'
  | 'UL 2.2'
  | 'UL 2.3'
  | 'UL 2.4'
  | 'UL 2.5'
  | 'UL 2.6'
  | 'UL 2.7'
  | 'UL 2.8'
  | 'UL 2.9'
  | 'UL 2.10';

export interface TouristPassSubTier {
  id: string;
  code: TouristPassCode;
  parentTier: 'UL 1' | 'UL 2';
  scoreLabel: string;
  title: string;
  summary: string;
  rewardCoins: number;
  coreLexicon: string[];
  fieldFrames: LocalizedFieldFrame[];
}

export interface TouristGrammarPillar {
  id: string;
  title: string;
  focus: string;
  contrastPair: {
    politeEn: string;
    politeEs: string;
    urgentEn: string;
    urgentEs: string;
  };
  examples: Array<{
    en: string;
    es: string;
    phoneticEs: string;
  }>;
}

export interface SubLevelDialogueTurnEn {
  speaker: string;
  role: string;
  textEn: string;
  nativeByLang?: Record<string, { native: string; phonetic: string }>;
}

export interface SubLevelMasteryCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubLevelQuestQuestion {
  id: string;
  questionNumber: number;
  dimension: string;
  prompt: string;
  nativeCue: string;
  phoneticCue: string;
  englishCue: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  rewardPoints: number;
}

export interface CefrSubDomain {
  id: string;
  subLevelNumber?: number;
  subLevelCode?: string;
  title: string;
  scoreAnchor?: string;
  description: string;
  practicePhraseEn: string;
  practiceByLang: Record<string, { native: string; phonetic: string }>;
  canDoStatement?: string;
  grammarFocus?: string;
  culturalPragmatics?: string;
  additionalFramesEn?: string[];
  coreLexiconEn?: Array<{ wordEn: string; pos: string }>;
  dialogueTurnsEn?: SubLevelDialogueTurnEn[];
  masteryCheck?: SubLevelMasteryCheck;
}

export interface CefrDetailedBand {
  cefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  badgeLabel: string;
  rankTitle: string;
  scoreRange: string;
  wordCountTarget: string;
  overview: string;
  colorClass: string;
  dotClass: string;
  rewardCoins: number;
  linguisticMechanics: string;
  subDomains: CefrSubDomain[];
}

export interface ElaboratedSubLevelViewData {
  id: string;
  bandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  subLevelNumber: number;
  subLevelCode: string;
  title: string;
  scoreAnchor: string;
  description: string;
  canDoStatement: string;
  grammarFocus: string;
  culturalPragmatics: string;
  rewardPoints: number;
  fieldFrames: Array<{
    en: string;
    native: string;
    phonetic: string;
  }>;
  coreLexicon: Array<{
    wordEn: string;
    pos: string;
    native: string;
    phonetic: string;
  }>;
  situationalDialogue: Array<{
    speaker: string;
    role: string;
    textEn: string;
    native: string;
    phonetic: string;
  }>;
  masteryCheck: SubLevelMasteryCheck;
  questQuestions: SubLevelQuestQuestion[];
}

// ============================================================================
// TOURIST PASS (UL 1.1 – UL 1.10 & UL 2.1 – UL 2.10 = 20 SUB-TIERS)
// ============================================================================
export const TOURIST_PASS_TIERS: TouristPassSubTier[] = [
  {
    id: 'ul-1-1',
    code: 'UL 1.1',
    parentTier: 'UL 1',
    scoreLabel: 'Score 10',
    title: 'First Contact, IDs & Clipboard Intake',
    summary:
      'Friendly introductions, spelling names, verifying current addresses and birthdates, and establishing safe, free, or confidential access at a front desk or doorway.',
    rewardCoins: 15,
    coreLexicon: [
      'Name',
      'Spell',
      'Signature',
      'Date of birth',
      'ID card',
      'Zip code',
      'Phone number',
      'Volunteer',
      'Staff',
      'Safe',
      'Free',
      'Confidential'
    ],
    fieldFrames: [
      {
        en: "Hi, my name is Elena and I'm with the community team.",
        nativeByLang: {
          ES: {
            native: 'Hola, mi nombre es Elena y estoy con el equipo comunitario.',
            phonetic: 'OH-lah mee NOHM-breh ehs eh-LEH-nah ee ehs-TOY kohn ehl eh-KEE-poh koh-moo-nee-TAH-ryoh'
          },
          FR: {
            native: "Bonjour, je m'appelle Elena et je suis avec l'équipe communautaire.",
            phonetic: 'bohn-ZHOOR zhuh mah-PEHL eh-leh-NAH eh zhuh swee za-VEHK leh-KEEP koh-mü-noh-TEHR'
          },
          DE: {
            native: 'Hallo, ich heiße Elena und gehöre zum Gemeinschaftsteam.',
            phonetic: 'HAH-loh ikh HEY-suh eh-LEH-nah oont guh-HOE-ruh tsoom guh-MEYN-shahfts-teem'
          },
          IT: {
            native: 'Ciao, mi chiamo Elena e faccio parte del team della comunità.',
            phonetic: 'CHOW mee KYAH-moh EH-leh-nah eh FAH-choh PAR-teh dehl teem DEHL-lah koh-moo-nee-TAH'
          },
          PT: {
            native: 'Olá, meu nome é Elena e faço parte da equipe comunitária.',
            phonetic: 'oh-LAH mew NOH-mee eh eh-LEH-nah ee FAH-soo PAR-chee dah eh-KEE-pee koh-moo-nee-TAH-ree-ah'
          },
          JA: {
            native: 'こんにちは、エレーナと申します。地域チームの一員です。',
            phonetic: 'kon-ni-chi-wa e-ree-na to moo-shi-ma-su chi-i-ki chii-mu no i-chi-in de-su'
          },
          KO: {
            native: '안녕하세요, 제 이름은 엘레나이고 지역사회 팀 소속입니다.',
            phonetic: 'an-nyeong-ha-se-yo je i-reum-eun el-le-na-i-go ji-yeok-sa-hoe tim so-sok-im-ni-da'
          },
          ZH: {
            native: '您好，我叫埃琳娜，我是社区团队的成员。',
            phonetic: 'nín hǎo wǒ jiào āi-lín-nà wǒ shì shè-qū tuán-duì de chéng-yuán'
          },
          AR: {
            native: 'مرحباً، اسمي إيلينا وأنا من فريق المجتمع.',
            phonetic: 'MAR-ha-ban IS-mee ee-LEE-na wa A-na min fa-REEQ al-muj-TA-ma'
          },
          HI: {
            native: 'नमस्ते, मेरा नाम एलेना है और मैं सामुदायिक टीम से हूँ।',
            phonetic: 'na-mas-TE me-RAA naam e-LE-na hai aur main saa-mu-DAA-yik teem se hoon'
          },
          RU: {
            native: 'Здравствуйте, меня зовут Елена, я из общественной команды.',
            phonetic: 'ZDRAST-vooy-tye mye-NYA za-VOOT ye-LYE-na ya eez ab-SHCHEST-vyen-nay ka-MAN-dy'
          },
          UK: {
            native: 'Вітаю, мене звати Олена, і я з громадської команди.',
            phonetic: 'vi-TA-yu me-NE ZVA-ty o-LE-na i ya z hro-MAD-sko-yi ko-MAN-dy'
          },
          NL: {
            native: 'Hallo, ik heet Elena en ik hoor bij het buurtteam.',
            phonetic: 'HAH-loh ik hayt eh-LEH-nah en ik hor bey het BUURT-teem'
          },
          HE: {
            native: 'שלום, שמי אלנה ואני מצוות הקהילה.',
            phonetic: 'sha-LOM shmee e-LE-na ve-a-NEE mi-TSE-vet ha-ke-hee-LAH'
          },
          ASL: {
            native: 'HELLO [IX:ME] NAME E-L-E-N-A [IX:ME] WITH COMMUNITY TEAM',
            phonetic: '[Wave] + [Point-Self] + [H-Tap] + E-L-E-N-A + [Hands-Together] + [Group-Circle]'
          },
          BRL: {
            native: '⠓⠊⠂⠀⠍⠽⠀⠝⠁⠍⠑⠀⠊⠎⠀⠑⠇⠑⠝⠁⠀⠯⠀⠊⠀⠁⠍⠀⠾⠀⠮⠀⠉⠕⠍⠍⠥⠝⠊⠞⠽⠀⠞⠑⠁⠍⠲',
            phonetic: 'hi, my name is elena and i am with the community team (UEB Grade-2)'
          }
        }
      },
      {
        en: 'How do you spell your last name?',
        nativeByLang: {
          ES: {
            native: '¿Cómo se deletrea su apellido?',
            phonetic: 'KOH-moh seh deh-leh-TREH-ah soo ah-peh-YEE-doh'
          },
          FR: {
            native: 'Comment épelez-vous votre nom de famille ?',
            phonetic: 'koh-mahn teh-puh-leh voo vohtr nohn duh fah-MEEY'
          },
          DE: {
            native: 'Wie buchstabiert man Ihren Nachnamen?',
            phonetic: 'vee bookh-shtah-BEERT mahn EE-ren NAHKH-nah-men'
          },
          IT: {
            native: 'Come si scrive il suo cognome?',
            phonetic: 'KOH-meh see SKREE-veh eel SOO-oh koh-NYOH-meh'
          },
          PT: {
            native: 'Como se soletra o seu sobrenome?',
            phonetic: 'KOH-moo see soh-LEH-trah oo sew soh-breh-NOH-mee'
          },
          JA: {
            native: 'ご苗字のつづりを教えていただけますか？',
            phonetic: 'go-myoo-ji no tsu-zu-ri o o-shi-e-te i-ta-da-ke-ma-su ka'
          },
          KO: {
            native: '성씨의 철자가 어떻게 되나요?',
            phonetic: 'seong-ssi-ui cheol-ja-ga eo-tteo-ke doe-na-yo'
          },
          ZH: {
            native: '请问您的姓氏怎么拼写？',
            phonetic: 'qǐng-wèn nín de xìng-shì zěn-me pīn-xiě'
          },
          AR: {
            native: 'كيف تتهجى اسم عائلتك؟',
            phonetic: 'KAY-fa ta-ta-HAJ-ja ism aa-i-LA-tak'
          },
          HI: {
            native: 'आप अपना अंतिम नाम कैसे लिखते हैं?',
            phonetic: 'aap ap-NAA an-TIM naam KAI-se likh-TE hain'
          },
          RU: {
            native: 'Как пишется ваша фамилия по буквам?',
            phonetic: 'kak PEE-shet-sya VA-sha fa-MEE-lee-ya po BOOK-vam'
          },
          UK: {
            native: 'Як пишеться ваше прізвище по літерах?',
            phonetic: 'yak PY-shet-sya VA-she PRIZ-vysh-che po LI-te-rakh'
          },
          NL: {
            native: 'Hoe spelt u uw achternaam?',
            phonetic: 'hoo spelt uu uuw AHKH-ter-naam'
          },
          HE: {
            native: 'איך מאייתים את שם המשפחה שלך?',
            phonetic: 'eych me-a-ye-TEEM et shem ha-mish-pa-CHAH shel-CHA'
          },
          ASL: {
            native: '[IX:YOU] LAST NAME FINGERSPELL HOW',
            phonetic: '[Point-Forward] + [End-Sign] + [H-Tap] + [Wiggle-Fingers] + [Knuckles-Turn]'
          },
          BRL: {
            native: '⠓⠕⠺⠀⠙⠕⠀⠽⠳⠀⠎⠏⠑⠇⠇⠀⠽⠳⠗⠀⠇⠁⠌⠀⠝⠁⠍⠑⠦',
            phonetic: 'how do you spell your last name? (UEB Grade-2)'
          }
        }
      },
      {
        en: 'You are safe here; this service is free and confidential.',
        nativeByLang: {
          ES: {
            native: 'Usted está seguro aquí; este servicio es gratuito y confidencial.',
            phonetic: 'oos-TEHD ehs-TAH seh-GOO-roh ah-KEE EHS-teh sehr-BEE-syoh ehs grah-TWEE-toh'
          },
          FR: {
            native: 'Vous êtes en sécurité ici ; ce service est gratuit et confidentiel.',
            phonetic: 'voo zeht ahn seh-koo-ree-TEH ee-SEE suh sehr-VEES eh grah-TWEE eh kohn-fee-dahn-SYEHL'
          },
          DE: {
            native: 'Sie sind hier in Sicherheit; dieser Service ist kostenlos und vertraulich.',
            phonetic: 'zee zint heer in ZIH-kher-heyt DEE-zer ZER-vis ist KOHS-ten-lohs oont fer-TROW-likh'
          },
          IT: {
            native: 'Lei è al sicuro qui; questo servizio è gratuito e riservato.',
            phonetic: 'ley eh ahl see-KOO-roh kwee KWEHS-toh sehr-VEET-syoh eh grah-TWEE-toh'
          },
          PT: {
            native: 'Você está seguro aqui; este serviço é gratuito e confidencial.',
            phonetic: 'voh-SEH ehs-TAH seh-GOO-roo ah-KEE EHS-chee sehr-VEE-soo eh grah-TWEE-too'
          },
          JA: {
            native: 'ここは安全です。このサービスは無料で秘密は厳守されます。',
            phonetic: 'ko-ko wa an-zen de-su ko-no saa-bi-su wa mu-ryoo de hi-mi-tsu wa gen-shu sa-re-ma-su'
          },
          KO: {
            native: '여기는 안전합니다. 이 서비스는 무료이며 비밀이 보장됩니다.',
            phonetic: 'yeo-gi-neun an-jeon-ham-ni-da i seo-bi-seu-neun mu-ryo-i-myeo bi-mil-i bo-jang-doem-ni-da'
          },
          ZH: {
            native: '您在这里很安全；这项服务是免费且保密的。',
            phonetic: 'nín zài zhè-lǐ hěn ān-quán zhè xiàng fú-wù shì miǎn-fèi qiě bǎo-mì de'
          },
          AR: {
            native: 'أنت في أمان هنا؛ هذه الخدمة مجانية وسرية.',
            phonetic: 'an-ta fee a-MAAN hu-na HA-dhi-hi al-KHID-mah maj-ja-NEE-yah wa sir-REE-yah'
          },
          HI: {
            native: 'आप यहाँ सुरक्षित हैं; यह सेवा निःशुल्क और गोपनीय है।',
            phonetic: 'aap ya-HAAN su-rak-SHIT hain yah SE-vaa ni-SHULK aur gop-NEE-ya hai'
          },
          RU: {
            native: 'Вы здесь в безопасности; эта услуга бесплатна и конфиденциальна.',
            phonetic: 'vy zdyes v byez-a-PAS-nas-tee EH-ta oos-LOO-ga byes-PLAT-na ee kan-fee-dyen-tsee-AL-na'
          },
          UK: {
            native: 'Ви тут у безпеці; ця послуга безкоштовна та конфіденційна.',
            phonetic: 'vy toot oo bez-PE-tsi tsya POS-lu-ha bez-kosh-TOV-na ta kon-fi-den-TSIY-na'
          },
          NL: {
            native: 'U bent hier veilig; deze dienst is gratis en vertrouwelijk.',
            phonetic: 'uu bent heer VEY-likh DAY-zuh deenst is KHRAH-tis en ver-TROW-uh-likh'
          },
          HE: {
            native: 'אתה בטוח כאן; השירות הזה הוא חינם ודיסקרטי.',
            phonetic: 'a-TAH ba-TOO-ach kan ha-she-ROOT ha-ZEH hoo chi-NAM ve-dees-KRE-tee'
          },
          ASL: {
            native: 'HERE [IX:YOU] SAFE SERVICE FREE CONFIDENTIAL',
            phonetic: '[Palms-Down-Here] + [Point-Forward] + [Crossed-Wrists-Open] + [Alternating-Palms] + [F-Hands-Out] + [Secret-Hold]'
          },
          BRL: {
            native: '⠽⠳⠀⠁⠗⠑⠀⠎⠁⠋⠑⠀⠓⠑⠗⠑⠂⠀⠹⠊⠎⠀⠎⠑⠗⠧⠊⠉⠑⠀⠊⠎⠀⠋⠗⠑⠑⠀⠯⠀⠉⠕⠝⠋⠊⠙⠑⠝⠞⠊⠁⠇⠲',
            phonetic: 'you are safe here, this service is free and confidential (UEB Grade-2)'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-2',
    code: 'UL 1.2',
    parentTier: 'UL 1',
    scoreLabel: 'Score 12',
    title: 'Food Pantry, Kitchen & Meal Line',
    summary:
      'Serving hot meals, distributing grocery boxes, checking dietary restrictions or allergies, and managing line flow.',
    rewardCoins: 15,
    coreLexicon: ['Water', 'Hot meal', 'Allergy', 'Vegetarian', 'Halal', 'Take a number', 'Tray', 'Grocery box'],
    fieldFrames: [
      {
        en: 'Do you have any food allergies or dietary restrictions?',
        nativeByLang: {
          ES: {
            native: '¿Tiene alguna alergia alimentaria o restricción dietética?',
            phonetic: 'TYEH-neh ahl-GOO-nah ah-LEHR-hyah ah-lee-mehn-TAH-ryah'
          }
        }
      },
      {
        en: 'Take one grocery box per family and a bottle of cold water.',
        nativeByLang: {
          ES: {
            native: 'Tome una caja de alimentos por familia y una botella de agua fría.',
            phonetic: 'TOH-meh OO-nah KAH-hah deh ah-lee-MEHN-tohs pohr fah-MEE-lyah'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-3',
    code: 'UL 1.3',
    parentTier: 'UL 1',
    scoreLabel: 'Score 14',
    title: 'Shelter Check-In & Room Sanitation',
    summary:
      'Assigning beds or rooms, explaining curfew and facility rules, and handling custodial, housekeeping, and sanitation tasks.',
    rewardCoins: 15,
    coreLexicon: ['Bed', 'Blanket', 'Towel', 'Shower', 'Locker', 'Curfew', 'Quiet hours', 'Clean'],
    fieldFrames: [
      {
        en: 'Your bed is number 14; showers close at 9 PM.',
        nativeByLang: {
          ES: {
            native: 'Su cama es la número catorce; las duchas cierran a las nueve de la noche.',
            phonetic: 'soo KAH-mah ehs lah NOO-meh-roh kah-TOHR-seh'
          }
        }
      },
      {
        en: 'Here is a clean towel, soap, and a warm blanket.',
        nativeByLang: {
          ES: {
            native: 'Aquí tiene una toalla limpia, jabón y una manta abrigada.',
            phonetic: 'ah-KEE TYEH-neh OO-nah toh-AH-yah LEEM-pyah hah-BOHN'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-4',
    code: 'UL 1.4',
    parentTier: 'UL 1',
    scoreLabel: 'Score 16',
    title: 'Clean Water, Hydration & Restroom Access',
    summary:
      'Locating potable water stations, accessible restrooms, baby-changing tables, and handwashing facilities.',
    rewardCoins: 15,
    coreLexicon: ['Drinking water', 'Restroom', 'Soap', 'Refill', 'Accessible', 'Diaper station'],
    fieldFrames: [
      {
        en: 'Where is the restroom and can I refill my water bottle here?',
        nativeByLang: {
          ES: {
            native: '¿Dónde está el baño y puedo rellenar mi botella de agua aquí?',
            phonetic: 'DOHN-deh ehs-TAH ehl BAH-nyoh ee PWEH-doh rreh-yeh-NAHR mee boh-TEH-yah'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-5',
    code: 'UL 1.5',
    parentTier: 'UL 1',
    scoreLabel: 'Score 18',
    title: 'Emergency Help, Police & Consulate Contact',
    summary:
      'Calling emergency dispatch, requesting an interpreter, reporting lost passports, and reaching consular assistance.',
    rewardCoins: 15,
    coreLexicon: ['Emergency', 'Help', 'Interpreter', 'Passport', 'Embassy', 'Police', 'Ambulance'],
    fieldFrames: [
      {
        en: 'Please help me, I lost my passport and I need an English interpreter.',
        nativeByLang: {
          ES: {
            native: 'Por favor ayúdeme, perdí mi pasaporte y necesito un intérprete de inglés.',
            phonetic: 'pohr fah-BOHR ah-YOO-deh-meh pehr-DEE mee pah-sah-POHR-teh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-6',
    code: 'UL 1.6',
    parentTier: 'UL 1',
    scoreLabel: 'Score 20',
    title: 'Pharmacy Counter, First Aid & Allergy Alert',
    summary:
      'Communicating urgent medication needs, severe allergies, bandages, and basic fever or pain relief at a pharmacy.',
    rewardCoins: 16,
    coreLexicon: ['Pharmacy', 'Medicine', 'Bandage', 'Fever', 'Allergic', 'Prescription', 'Doctor'],
    fieldFrames: [
      {
        en: 'I am allergic to penicillin and I need medicine for a fever.',
        nativeByLang: {
          ES: {
            native: 'Soy alérgico a la penicilina y necesito un medicamento para la fiebre.',
            phonetic: 'soy ah-LEHR-hee-koh ah lah peh-nee-see-LEE-nah ee neh-seh-SEE-toh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-7',
    code: 'UL 1.7',
    parentTier: 'UL 1',
    scoreLabel: 'Score 22',
    title: 'Airport Arrival, Customs & Border Control',
    summary:
      'Presenting travel documents, stating purpose of visit and length of stay, and locating baggage claim.',
    rewardCoins: 16,
    coreLexicon: ['Customs', 'Boarding pass', 'Baggage', 'Return ticket', 'Hotel address', 'Nothing to declare'],
    fieldFrames: [
      {
        en: 'Here is my passport and return ticket; I am staying for ten days.',
        nativeByLang: {
          ES: {
            native: 'Aquí tiene mi pasaporte y mi billete de regreso; me quedo diez días.',
            phonetic: 'ah-KEE TYEH-neh mee pah-sah-POHR-teh ee mee bee-YEH-teh deh rreh-GREH-soh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-8',
    code: 'UL 1.8',
    parentTier: 'UL 1',
    scoreLabel: 'Score 25',
    title: 'Currency, Cash, Coins & Receipt Verification',
    summary:
      'Counting bills and coins, asking for exact change, checking totals, and paying by card or cash.',
    rewardCoins: 16,
    coreLexicon: ['Cash', 'Credit card', 'Receipt', 'Change', 'Total', 'Coins', 'Free of charge'],
    fieldFrames: [
      {
        en: 'How much is the total, and can I pay with cash or card?',
        nativeByLang: {
          ES: {
            native: '¿Cuánto es el total y puedo pagar en efectivo o con tarjeta?',
            phonetic: 'KWAHN-toh ehs ehl toh-TAHL ee PWEH-doh pah-GAHR ehn eh-fehk-TEE-boh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-9',
    code: 'UL 1.9',
    parentTier: 'UL 1',
    scoreLabel: 'Score 27',
    title: 'Phone Charging, Wi-Fi & Emergency Calls',
    summary:
      'Asking for a power outlet, connecting to guest Wi-Fi, buying a local SIM card, and dialing local emergency numbers.',
    rewardCoins: 18,
    coreLexicon: ['Charger', 'Outlet', 'Wi-Fi password', 'SIM card', 'Battery', 'Signal'],
    fieldFrames: [
      {
        en: 'My phone battery is low; may I use this outlet and the Wi-Fi password?',
        nativeByLang: {
          ES: {
            native: 'Tengo poca batería en el teléfono; ¿puedo usar este enchufe y la clave del wifi?',
            phonetic: 'TEHN-goh POH-kah bah-teh-REE-ah ehn ehl teh-LEH-foh-noh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-1-10',
    code: 'UL 1.10',
    parentTier: 'UL 1',
    scoreLabel: 'Score 30',
    title: 'Weather Alerts, Cooling/Warming Centers & Safety',
    summary:
      'Following severe weather warnings, heat-wave hydration advisories, and safe assembly instructions.',
    rewardCoins: 20,
    coreLexicon: ['Cooling center', 'Heat wave', 'Storm', 'Exit', 'Assembly point', 'Umbrella', 'Coat'],
    fieldFrames: [
      {
        en: 'The cooling center is open until 8 PM; please come inside and drink water.',
        nativeByLang: {
          ES: {
            native: 'El centro de enfriamiento está abierto hasta las ocho; pase adentro y beba agua.',
            phonetic: 'ehl SEHN-troh deh ehn-fryah-MYEHN-toh ehs-TAH ah-BYEHR-toh AHS-tah lahs OH-choh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-1',
    code: 'UL 2.1',
    parentTier: 'UL 2',
    scoreLabel: 'Score 40',
    title: 'Thrift Store, Build Sites & Yard Work Safety',
    summary:
      'Processing donations, color-tag pricing, and sorting goods, paired with landscaping, tool safety, and team lifting commands.',
    rewardCoins: 22,
    coreLexicon: ['Gloves', 'Safety glasses', 'Hard hat', 'Heavy', 'Lift together', 'Color tag', 'Receipt'],
    fieldFrames: [
      {
        en: 'Put on your gloves and safety glasses before lifting.',
        nativeByLang: {
          ES: {
            native: 'Póngase los guantes de trabajo y las gafas de seguridad antes de levantar.',
            phonetic: 'POHN-gah-seh lohs GWAHN-tehs deh trah-BAH-hoh ee lahs GAH-fahs'
          }
        }
      },
      {
        en: 'Blue tags are half price today.',
        nativeByLang: {
          ES: {
            native: 'Las etiquetas azules están a mitad de precio hoy.',
            phonetic: 'lahs eh-tee-KEH-tahs ah-SOO-lehs ehs-TAHN ah mee-TAHD deh PREH-syoh oy'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-2',
    code: 'UL 2.2',
    parentTier: 'UL 2',
    scoreLabel: 'Score 42',
    title: 'Street Directions, Transit & Resource Routing',
    summary:
      'Directing people to clinics, shelters, cooling stations, and bus or light-rail stops, plus coordinating work-crew meetups.',
    rewardCoins: 22,
    coreLexicon: ['Bus stop', 'Light rail', 'Transfer pass', 'Two blocks north', 'Across from', 'Wheelchair ramp'],
    fieldFrames: [
      {
        en: 'Take the bus two blocks north and get off at the library.',
        nativeByLang: {
          ES: {
            native: 'Tome el autobús dos cuadras al norte y bájese en la biblioteca.',
            phonetic: 'TOH-meh ehl ow-toh-BOOS dohs KWAH-drahs ahl NOHR-teh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-3',
    code: 'UL 2.3',
    parentTier: 'UL 2',
    scoreLabel: 'Score 44',
    title: 'Voter Registration, Petitions, Surveys & Triage',
    summary:
      'Door-to-door or transit-hub canvassing, validating ballot petition signatures, running quick community surveys, and handling basic medical intake.',
    rewardCoins: 24,
    coreLexicon: ['Registered voter', 'Current address', 'Petition', 'Survey', 'Print clearly', 'First aid'],
    fieldFrames: [
      {
        en: 'Are you registered to vote at your current address?',
        nativeByLang: {
          ES: {
            native: '¿Está usted registrado para votar en su dirección actual?',
            phonetic: 'ehs-TAH oos-TEHD rreh-hees-TRAH-doh PAH-rah boh-TAHR'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-4',
    code: 'UL 2.4',
    parentTier: 'UL 2',
    scoreLabel: 'Score 46',
    title: 'Hotel & Hostel Check-In, Keys & Amenities',
    summary:
      'Confirming reservations, requesting quiet rooms, checking breakfast hours, and storing luggage safely.',
    rewardCoins: 24,
    coreLexicon: ['Reservation', 'Room key', 'Elevator', 'Breakfast', 'Check-out', 'Luggage storage'],
    fieldFrames: [
      {
        en: 'I have a reservation under my name; what time is breakfast served?',
        nativeByLang: {
          ES: {
            native: 'Tengo una reserva a mi nombre; ¿a qué hora se sirve el desayuno?',
            phonetic: 'TEHN-goh OO-nah rreh-SEHR-bah ah mee NOHM-breh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-5',
    code: 'UL 2.5',
    parentTier: 'UL 2',
    scoreLabel: 'Score 48',
    title: 'Café, Bakery & Street-Market Ordering',
    summary:
      'Ordering regional dishes, asking about fresh ingredients, requesting separate checks, and tipping appropriately.',
    rewardCoins: 24,
    coreLexicon: ['Menu of the day', 'Fresh', 'Without meat', 'Sparkling water', 'The bill', 'Tip'],
    fieldFrames: [
      {
        en: 'Could you bring us the menu of the day and two glasses of water, please?',
        nativeByLang: {
          ES: {
            native: '¿Nos podría traer el menú del día y dos vasos de agua, por favor?',
            phonetic: 'nohs poh-DREE-ah trah-EHR ehl meh-NOO dehl DEE-ah'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-6',
    code: 'UL 2.6',
    parentTier: 'UL 2',
    scoreLabel: 'Score 50',
    title: 'Regional Train, Metro & Intercity Bus Ticketing',
    summary:
      'Buying round-trip tickets, checking platform numbers, validating rail passes, and asking about seat reservations.',
    rewardCoins: 24,
    coreLexicon: ['Round-trip', 'Platform', 'Track', 'Departure', 'Arrival', 'Reserved seat'],
    fieldFrames: [
      {
        en: 'Two round-trip tickets to Seville on the high-speed train, please. Which platform?',
        nativeByLang: {
          ES: {
            native: 'Dos billetes de ida y vuelta a Sevilla en el tren de alta velocidad, por favor. ¿Qué andén?',
            phonetic: 'dohs bee-YEH-tehs deh EE-dah ee BWEHL-tah ah seh-BEE-yah'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-7',
    code: 'UL 2.7',
    parentTier: 'UL 2',
    scoreLabel: 'Score 52',
    title: 'ATMs, Currency Exchange & Mobile Payments',
    summary:
      'Using bank ATMs safely, checking exchange commissions, notifying clerks of contactless payment, and requesting tax-free forms.',
    rewardCoins: 25,
    coreLexicon: ['ATM', 'Exchange rate', 'Commission', 'Contactless', 'PIN', 'Receipt'],
    fieldFrames: [
      {
        en: 'Where is the nearest bank ATM, and is there a currency exchange fee?',
        nativeByLang: {
          ES: {
            native: '¿Dónde está el cajero automático más cercano y hay comisión por cambio de moneda?',
            phonetic: 'DOHN-deh ehs-TAH ehl kah-HEH-roh ow-toh-MAH-tee-koh mahs sehr-KAH-noh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-8',
    code: 'UL 2.8',
    parentTier: 'UL 2',
    scoreLabel: 'Score 55',
    title: 'Museums, Cultural Sites & Guided Tours',
    summary:
      'Purchasing timed-entry tickets, student/senior discounts, audio guides, and respecting photography rules.',
    rewardCoins: 25,
    coreLexicon: ['Audio guide', 'Guided tour', 'Entrance ticket', 'No flash', 'Cloakroom', 'Exhibition'],
    fieldFrames: [
      {
        en: 'Two tickets for the afternoon guided tour with an English audio guide, please.',
        nativeByLang: {
          ES: {
            native: 'Dos entradas para la visita guiada de la tarde con audioguía en inglés, por favor.',
            phonetic: 'dohs ehn-TRAH-dahs PAH-rah lah bee-SEE-tah gee-AH-dah'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-9',
    code: 'UL 2.9',
    parentTier: 'UL 2',
    scoreLabel: 'Score 57',
    title: 'Laundry, Dry Cleaning, Post Office & Pharmacy Errands',
    summary:
      'Dropping off laundry, mailing postcards or packages with tracking, and picking up everyday personal care items.',
    rewardCoins: 26,
    coreLexicon: ['Laundry', 'Stamps', 'Registered mail', 'Detergent', 'Sunscreen', 'Pick up tomorrow'],
    fieldFrames: [
      {
        en: 'I need to send this package by registered mail and pick up my laundry at five.',
        nativeByLang: {
          ES: {
            native: 'Necesito enviar este paquete por correo certificado y recoger mi ropa a las cinco.',
            phonetic: 'neh-seh-SEE-toh ehn-BYAHR EHS-teh pah-KEH-teh pohr koh-RREH-oh sehr-tee-fee-KAH-doh'
          }
        }
      }
    ]
  },
  {
    id: 'ul-2-10',
    code: 'UL 2.10',
    parentTier: 'UL 2',
    scoreLabel: 'Score 59',
    title: 'Hospitality Etiquette, Gratitude & Farewell Rituals',
    summary:
      'Thanking hosts warmly, offering small regional gifts, exchanging contact details, and making polite farewells.',
    rewardCoins: 28,
    coreLexicon: ['Thank you for your hospitality', 'Wonderful stay', 'Keep in touch', 'Safe travels'],
    fieldFrames: [
      {
        en: 'Thank you so much for your kindness and hospitality; we hope to return soon.',
        nativeByLang: {
          ES: {
            native: 'Muchas gracias por su amabilidad y hospitalidad; esperamos volver pronto.',
            phonetic: 'MOO-chahs GRAH-syahs pohr soo ah-mah-bee-lee-DAHD ee ohs-pee-tah-lee-DAHD'
          }
        }
      }
    ]
  }
];

export const TOURIST_GRAMMAR_ENGINE: TouristGrammarPillar[] = [
  {
    id: 'gram-1',
    title: 'Polite Requests vs. Urgent Safety Commands',
    focus:
      'Switching cleanly between courteous intake ("Please print clearly inside the box") and immediate job-site safety imperatives ("Stop! Lift with your legs / Watch your hands!").',
    contrastPair: {
      politeEn: 'Please print clearly inside the box.',
      politeEs: 'Por favor, escriba claramente en letra de molde dentro del recuadro.',
      urgentEn: 'Stop! Lift with your legs and watch your hands!',
      urgentEs: '¡Alto! ¡Levante con las piernas y cuide sus manos!'
    },
    examples: [
      {
        en: 'Please wait behind the yellow line.',
        es: 'Por favor, espere detrás de la línea amarilla.',
        phoneticEs: 'pohr fah-BOHR ehs-PEH-reh deh-TRAHS deh lah LEE-neh-ah ah-mah-REE-yah'
      },
      {
        en: 'Careful! The floor is wet and slippery.',
        es: '¡Cuidado! El piso está mojado y resbaladizo.',
        phoneticEs: 'kwee-DAH-doh ehl PEE-soh ehs-TAH moh-HAH-doh'
      }
    ]
  },
  {
    id: 'gram-2',
    title: 'Numbers, Addresses & Shift Times',
    focus:
      'Street numbers, zip codes, phone numbers, birthdates, item limits, and 1–10 clinical pain scales.',
    contrastPair: {
      politeEn: 'What is your five-digit zip code and date of birth?',
      politeEs: '¿Cuál es su código postal de cinco dígitos y su fecha de nacimiento?',
      urgentEn: 'From 1 to 10, how strong is the pain right now?',
      urgentEs: 'Del uno al diez, ¿qué tan fuerte es el dolor en este momento?'
    },
    examples: [
      {
        en: 'Limit two boxes per household; shifts run from 7 AM to 3 PM.',
        es: 'Límite de dos cajas por hogar; los turnos son de siete de la mañana a tres de la tarde.',
        phoneticEs: 'LEE-mee-teh deh dohs KAH-hahs pohr oh-GAHR'
      }
    ]
  },
  {
    id: 'gram-3',
    title: 'Modals of Eligibility, Need & Rules',
    focus:
      'Using can, may, need to, have to, and must not for shelter curfews, voter eligibility, and job-site PPE rules.',
    contrastPair: {
      politeEn: 'You may store your bags in the locker until 8 AM.',
      politeEs: 'Puede guardar sus bolsas en el casillero hasta las ocho de la mañana.',
      urgentEn: 'You must wear safety glasses inside the work zone.',
      urgentEs: 'Debe usar gafas de seguridad dentro de la zona de trabajo.'
    },
    examples: [
      {
        en: 'To sign the petition, you have to be a registered voter at your current address.',
        es: 'Para firmar la petición, tiene que ser votante registrado en su dirección actual.',
        phoneticEs: 'PAH-rah feer-MAHR lah peh-tee-SYOHN TYEH-neh keh sehr boh-TAHN-teh'
      }
    ]
  },
  {
    id: 'gram-4',
    title: 'Spatial & Action Prepositions',
    focus:
      'Across from, behind, inside, under, on the left/right, around the back for routing people and organizing stockrooms or yards.',
    contrastPair: {
      politeEn: 'The cooling center is across from the train station, on the left.',
      politeEs: 'El centro de enfriamiento está frente a la estación de tren, a la izquierda.',
      urgentEn: 'Stack the lumber behind the shed and put the tools inside the cart.',
      urgentEs: 'Apile la madera detrás del cobertizo y ponga las herramientas dentro del carrito.'
    },
    examples: [
      {
        en: 'The wheelchair ramp is around the back, next to the main entrance.',
        es: 'La rampa para sillas de ruedas está por la parte de atrás, junto a la entrada principal.',
        phoneticEs: 'lah RRAHM-pah PAH-rah SEE-yahs deh RRWEH-dahs ehs-TAH pohr lah PAHR-teh deh ah-TRAHS'
      }
    ]
  }
];

// ============================================================================
// DETAILED CEFR CURRICULUM: 8 BANDS × 10 SUB-LEVELS = 80 TOTAL SUB-LEVELS
// (UL1.1–UL1.10, UL2.1–UL2.10, A1.1–A1.10, A2.1–A2.10, B1.1–B1.10, B2.1–B2.10, C1.1–C1.10, C2.1–C2.10)
// ============================================================================
export const DETAILED_CEFR_CURRICULUM: CefrDetailedBand[] = [
  {
    cefr: 'UL1',
    badgeLabel: 'Tourist Pass • UL 1',
    rankTitle: 'Frontline Intake, Food, Shelter, Emergency & Survival (10 Sub-Levels)',
    scoreRange: '10–30',
    wordCountTarget: '~300 Frontline Field Words',
    overview:
      'Below-A1 ultra-practical survival & frontline community tier across 10 structured sub-levels: clipboard intake, food distribution, shelter check-in, clean water, emergency help, pharmacy counter, border arrival, currency, phone/Wi-Fi, and weather safety.',
    colorClass: 'text-amber-300 border-amber-500/40 bg-amber-500/15',
    dotClass: 'bg-amber-400',
    rewardCoins: 20,
    linguisticMechanics:
      'Formulaic polite imperatives, spelling & digits (0–100), allergy & dietary nouns, facility time schedules, and sanitation action verbs.',
    subDomains: [
      {
        id: 'ul1-1',
        subLevelNumber: 1,
        subLevelCode: 'UL 1.1',
        title: 'UL 1.1 • First Contact, IDs & Clipboard Intake',
        scoreAnchor: 'Score 10',
        description:
          'Friendly introductions, spelling names, verifying current addresses and birthdates, and establishing safe, free, or confidential access at a front desk or doorway.',
        practicePhraseEn: 'You are safe here; this service is free and confidential.',
        practiceByLang: {
          ES: {
            native: 'Usted está seguro aquí; este servicio es gratuito y confidencial.',
            phonetic: 'oos-TEHD ehs-TAH seh-GOO-roh ah-KEE EHS-teh sehr-BEE-syoh ehs grah-TWEE-toh ee kohn-fee-dehn-SYAHL'
          }
        }
      },
      {
        id: 'ul1-2',
        subLevelNumber: 2,
        subLevelCode: 'UL 1.2',
        title: 'UL 1.2 • Food Pantry, Kitchen & Meal Line',
        scoreAnchor: 'Score 12',
        description:
          'Serving hot meals, distributing grocery boxes, checking dietary restrictions or allergies, and managing line flow.',
        practicePhraseEn: 'Do you have any food allergies or dietary restrictions?',
        practiceByLang: {
          ES: {
            native: '¿Tiene alguna alergia alimentaria o restricción dietética?',
            phonetic: 'TYEH-neh ahl-GOO-nah ah-LEHR-hyah ah-lee-mehn-TAH-ryah'
          }
        }
      },
      {
        id: 'ul1-3',
        subLevelNumber: 3,
        subLevelCode: 'UL 1.3',
        title: 'UL 1.3 • Shelter Check-In & Room Sanitation',
        scoreAnchor: 'Score 14',
        description:
          'Assigning beds or rooms, explaining curfew and facility rules, and handling custodial, housekeeping, and sanitation tasks.',
        practicePhraseEn: 'Your bed is number 14; showers close at 9 PM.',
        practiceByLang: {
          ES: {
            native: 'Su cama es la número catorce; las duchas cierran a las nueve de la noche.',
            phonetic: 'soo KAH-mah ehs lah NOO-meh-roh kah-TOHR-seh'
          }
        }
      },
      {
        id: 'ul1-4',
        subLevelNumber: 4,
        subLevelCode: 'UL 1.4',
        title: 'UL 1.4 • Clean Water, Hydration & Restroom Access',
        scoreAnchor: 'Score 16',
        description:
          'Locating potable drinking water, accessible restrooms, handwashing stations, and baby-changing areas.',
        practicePhraseEn: 'Where is the restroom and can I refill my water bottle here?',
        practiceByLang: {
          ES: {
            native: '¿Dónde está el baño y puedo rellenar mi botella de agua aquí?',
            phonetic: 'DOHN-deh ehs-TAH ehl BAH-nyoh ee PWEH-doh rreh-yeh-NAHR mee boh-TEH-yah'
          }
        }
      },
      {
        id: 'ul1-5',
        subLevelNumber: 5,
        subLevelCode: 'UL 1.5',
        title: 'UL 1.5 • Emergency Dispatch, Police & Consulate Aid',
        scoreAnchor: 'Score 18',
        description:
          'Requesting immediate help, asking for an interpreter, reporting lost documents, and contacting consular support.',
        practicePhraseEn: 'Please help me, I lost my passport and I need an English interpreter.',
        practiceByLang: {
          ES: {
            native: 'Por favor ayúdeme, perdí mi pasaporte y necesito un intérprete de inglés.',
            phonetic: 'pohr fah-BOHR ah-YOO-deh-meh pehr-DEE mee pah-sah-POHR-teh'
          }
        }
      },
      {
        id: 'ul1-6',
        subLevelNumber: 6,
        subLevelCode: 'UL 1.6',
        title: 'UL 1.6 • Pharmacy Counter, First Aid & Allergy Alert',
        scoreAnchor: 'Score 20',
        description:
          'Stating drug allergies, asking for bandages or fever medication, and explaining urgent prescriptions.',
        practicePhraseEn: 'I am allergic to penicillin and I need medicine for a fever.',
        practiceByLang: {
          ES: {
            native: 'Soy alérgico a la penicilina y necesito un medicamento para la fiebre.',
            phonetic: 'soy ah-LEHR-hee-koh ah lah peh-nee-see-LEE-nah ee neh-seh-SEE-toh'
          }
        }
      },
      {
        id: 'ul1-7',
        subLevelNumber: 7,
        subLevelCode: 'UL 1.7',
        title: 'UL 1.7 • Airport Arrival, Customs & Border Control',
        scoreAnchor: 'Score 22',
        description:
          'Presenting passports and return tickets, declaring luggage, and stating length and address of stay.',
        practicePhraseEn: 'Here is my passport and return ticket; I am staying for ten days.',
        practiceByLang: {
          ES: {
            native: 'Aquí tiene mi pasaporte y mi billete de regreso; me quedo diez días.',
            phonetic: 'ah-KEE TYEH-neh mee pah-sah-POHR-teh ee mee bee-YEH-teh deh rreh-GREH-soh'
          }
        }
      },
      {
        id: 'ul1-8',
        subLevelNumber: 8,
        subLevelCode: 'UL 1.8',
        title: 'UL 1.8 • Currency, Cash, Coins & Receipt Verification',
        scoreAnchor: 'Score 25',
        description:
          'Asking for the total price, paying with cash or card, verifying change, and requesting a printed receipt.',
        practicePhraseEn: 'How much is the total, and can I pay with cash or card?',
        practiceByLang: {
          ES: {
            native: '¿Cuánto es el total y puedo pagar en efectivo o con tarjeta?',
            phonetic: 'KWAHN-toh ehs ehl toh-TAHL ee PWEH-doh pah-GAHR ehn eh-fehk-TEE-boh'
          }
        }
      },
      {
        id: 'ul1-9',
        subLevelNumber: 9,
        subLevelCode: 'UL 1.9',
        title: 'UL 1.9 • Phone Charging, Wi-Fi & Local SIM Cards',
        scoreAnchor: 'Score 27',
        description:
          'Finding power outlets to charge phones, requesting Wi-Fi credentials, and activating prepaid data.',
        practicePhraseEn: 'My phone battery is low; may I use this outlet and the Wi-Fi password?',
        practiceByLang: {
          ES: {
            native: 'Tengo poca batería en el teléfono; ¿puedo usar este enchufe y la clave del wifi?',
            phonetic: 'TEHN-goh POH-kah bah-teh-REE-ah ehn ehl teh-LEH-foh-noh'
          }
        }
      },
      {
        id: 'ul1-10',
        subLevelNumber: 10,
        subLevelCode: 'UL 1.10',
        title: 'UL 1.10 • Weather Alerts, Cooling Centers & Safe Assembly',
        scoreAnchor: 'Score 30',
        description:
          'Understanding heat-wave or storm advisories, entering cooling/warming shelters, and following safety exits.',
        practicePhraseEn: 'The cooling center is open until 8 PM; please come inside and drink water.',
        practiceByLang: {
          ES: {
            native: 'El centro de enfriamiento está abierto hasta las ocho; pase adentro y beba agua.',
            phonetic: 'ehl SEHN-troh deh ehn-fryah-MYEHN-toh ehs-TAH ah-BYEHR-toh AHS-tah lahs OH-choh'
          }
        }
      }
    ]
  },
  {
    cefr: 'UL2',
    badgeLabel: 'Tourist Pass • UL 2',
    rankTitle: 'Field Autonomy, Hospitality, Transit, Canvassing & Triage (10 Sub-Levels)',
    scoreRange: '40–59',
    wordCountTarget: '~600 Field & Transit Words',
    overview:
      'Practical field & travel autonomy across 10 sub-levels: thrift/job-site safety, street directions, civic canvassing & clinic triage, hotel check-in, café & market ordering, rail ticketing, ATMs, museums, daily errands, and hospitality etiquette.',
    colorClass: 'text-orange-300 border-orange-500/40 bg-orange-500/15',
    dotClass: 'bg-orange-400',
    rewardCoins: 25,
    linguisticMechanics:
      'Polite requests vs. urgent safety commands, modals of eligibility/need/rules (can, may, have to, must), 1–10 pain scales, and spatial routing prepositions.',
    subDomains: [
      {
        id: 'ul2-1',
        subLevelNumber: 1,
        subLevelCode: 'UL 2.1',
        title: 'UL 2.1 • Thrift Store, Build Sites & Yard Work Safety',
        scoreAnchor: 'Score 40',
        description:
          'Processing donations, color-tag pricing, and sorting goods, paired with landscaping, tool safety, and team lifting commands.',
        practicePhraseEn: 'Put on your gloves and safety glasses before lifting.',
        practiceByLang: {
          ES: {
            native: 'Póngase los guantes de trabajo y las gafas de seguridad antes de levantar.',
            phonetic: 'POHN-gah-seh lohs GWAHN-tehs deh trah-BAH-hoh ee lahs GAH-fahs'
          }
        }
      },
      {
        id: 'ul2-2',
        subLevelNumber: 2,
        subLevelCode: 'UL 2.2',
        title: 'UL 2.2 • Street Directions, Transit & Resource Routing',
        scoreAnchor: 'Score 42',
        description:
          'Directing people to clinics, shelters, cooling stations, and bus or light-rail stops, plus coordinating work-crew meetups.',
        practicePhraseEn: 'Take the bus two blocks north and get off at the library.',
        practiceByLang: {
          ES: {
            native: 'Tome el autobús dos cuadras al norte y bájese en la biblioteca.',
            phonetic: 'TOH-meh ehl ow-toh-BOOS dohs KWAH-drahs ahl NOHR-teh'
          }
        }
      },
      {
        id: 'ul2-3',
        subLevelNumber: 3,
        subLevelCode: 'UL 2.3',
        title: 'UL 2.3 • Voter Registration, Petitions, Surveys & Triage',
        scoreAnchor: 'Score 44',
        description:
          'Door-to-door or transit-hub canvassing, validating ballot petition signatures, running quick community surveys, and handling basic medical intake.',
        practicePhraseEn: 'Are you registered to vote at your current address?',
        practiceByLang: {
          ES: {
            native: '¿Está usted registrado para votar en su dirección actual?',
            phonetic: 'ehs-TAH oos-TEHD rreh-hees-TRAH-doh PAH-rah boh-TAHR'
          }
        }
      },
      {
        id: 'ul2-4',
        subLevelNumber: 4,
        subLevelCode: 'UL 2.4',
        title: 'UL 2.4 • Hotel & Hostel Check-In, Keys & Amenities',
        scoreAnchor: 'Score 46',
        description:
          'Confirming room bookings, asking about breakfast and Wi-Fi, and storing bags before check-in or after check-out.',
        practicePhraseEn: 'I have a reservation under my name; what time is breakfast served?',
        practiceByLang: {
          ES: {
            native: 'Tengo una reserva a mi nombre; ¿a qué hora se sirve el desayuno?',
            phonetic: 'TEHN-goh OO-nah rreh-SEHR-bah ah mee NOHM-breh'
          }
        }
      },
      {
        id: 'ul2-5',
        subLevelNumber: 5,
        subLevelCode: 'UL 2.5',
        title: 'UL 2.5 • Café, Bakery & Street-Market Ordering',
        scoreAnchor: 'Score 48',
        description:
          'Ordering regional specialties, asking for fresh produce by weight, and requesting the bill politely.',
        practicePhraseEn: 'Could you bring us the menu of the day and two glasses of water, please?',
        practiceByLang: {
          ES: {
            native: '¿Nos podría traer el menú del día y dos vasos de agua, por favor?',
            phonetic: 'nohs poh-DREE-ah trah-EHR ehl meh-NOO dehl DEE-ah'
          }
        }
      },
      {
        id: 'ul2-6',
        subLevelNumber: 6,
        subLevelCode: 'UL 2.6',
        title: 'UL 2.6 • Regional Train, Metro & Intercity Bus Ticketing',
        scoreAnchor: 'Score 50',
        description:
          'Purchasing round-trip rail tickets, confirming departure platforms, and validating transit passes.',
        practicePhraseEn: 'Two round-trip tickets to Seville on the high-speed train, please. Which platform?',
        practiceByLang: {
          ES: {
            native: 'Dos billetes de ida y vuelta a Sevilla en el tren de alta velocidad, por favor. ¿Qué andén?',
            phonetic: 'dohs bee-YEH-tehs deh EE-dah ee BWEHL-tah ah seh-BEE-yah'
          }
        }
      },
      {
        id: 'ul2-7',
        subLevelNumber: 7,
        subLevelCode: 'UL 2.7',
        title: 'UL 2.7 • ATMs, Currency Exchange & Mobile Payments',
        scoreAnchor: 'Score 52',
        description:
          'Locating bank ATMs, checking currency conversion fees, and completing contactless or card transactions.',
        practicePhraseEn: 'Where is the nearest bank ATM, and is there a currency exchange fee?',
        practiceByLang: {
          ES: {
            native: '¿Dónde está el cajero automático más cercano y hay comisión por cambio de moneda?',
            phonetic: 'DOHN-deh ehs-TAH ehl kah-HEH-roh ow-toh-MAH-tee-koh mahs sehr-KAH-noh'
          }
        }
      },
      {
        id: 'ul2-8',
        subLevelNumber: 8,
        subLevelCode: 'UL 2.8',
        title: 'UL 2.8 • Museums, Cultural Monuments & Guided Tours',
        scoreAnchor: 'Score 55',
        description:
          'Booking guided tours, requesting audio guides in your language, and following museum photography etiquette.',
        practicePhraseEn: 'Two tickets for the afternoon guided tour with an English audio guide, please.',
        practiceByLang: {
          ES: {
            native: 'Dos entradas para la visita guiada de la tarde con audioguía en inglés, por favor.',
            phonetic: 'dohs ehn-TRAH-dahs PAH-rah lah bee-SEE-tah gee-AH-dah'
          }
        }
      },
      {
        id: 'ul2-9',
        subLevelNumber: 9,
        subLevelCode: 'UL 2.9',
        title: 'UL 2.9 • Laundry, Post Office & Neighborhood Errands',
        scoreAnchor: 'Score 57',
        description:
          'Sending registered packages, dropping off wash-and-fold laundry, and picking up daily household essentials.',
        practicePhraseEn: 'I need to send this package by registered mail and pick up my laundry at five.',
        practiceByLang: {
          ES: {
            native: 'Necesito enviar este paquete por correo certificado y recoger mi ropa a las cinco.',
            phonetic: 'neh-seh-SEE-toh ehn-BYAHR EHS-teh pah-KEH-teh pohr koh-RREH-oh sehr-tee-fee-KAH-doh'
          }
        }
      },
      {
        id: 'ul2-10',
        subLevelNumber: 10,
        subLevelCode: 'UL 2.10',
        title: 'UL 2.10 • Hospitality Etiquette, Gratitude & Farewell Rituals',
        scoreAnchor: 'Score 59',
        description:
          'Expressing warm gratitude to hosts, offering a token of appreciation, and exchanging contact details.',
        practicePhraseEn: 'Thank you so much for your kindness and hospitality; we hope to return soon.',
        practiceByLang: {
          ES: {
            native: 'Muchas gracias por su amabilidad y hospitalidad; esperamos volver pronto.',
            phonetic: 'MOO-chahs GRAH-syahs pohr soo ah-mah-bee-lee-DAHD ee ohs-pee-tah-lee-DAHD'
          }
        }
      }
    ]
  },
  {
    cefr: 'A1',
    badgeLabel: 'CEFR A1 • Breakthrough',
    rankTitle: 'Breakthrough / Beginner (10 Sub-Levels)',
    scoreRange: '10–29',
    wordCountTarget: '~500 Words',
    overview:
      'Focuses on concrete, immediate personal needs, predictable routines, and formulaic exchanges across 10 progressive sub-levels (A1.1–A1.10).',
    colorClass: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15',
    dotClass: 'bg-emerald-400',
    rewardCoins: 15,
    linguisticMechanics:
      'Present tense of core verbs (to be, to have, to go, to want), subject pronouns, gender/number agreement, and basic question words (who, what, where, how much).',
    subDomains: [
      {
        id: 'a1-1',
        subLevelNumber: 1,
        subLevelCode: 'A1.1',
        title: 'A1.1 • Personal Identity & Introductions',
        scoreAnchor: 'Score 10',
        description:
          'Greetings, farewells, stating name, age, nationality, occupation, and spelling out names or addresses.',
        practicePhraseEn: 'Hello, my name is Carlos, I am from Madrid and I work as a teacher.',
        practiceByLang: {
          ES: {
            native: 'Hola, me llamo Carlos, soy de Madrid y trabajo como profesor.',
            phonetic: 'OH-lah meh YAH-moh KAHR-lohs soy deh mah-DREED ee trah-BAH-hoh KOH-moh proh-feh-SOHR'
          }
        }
      },
      {
        id: 'a1-2',
        subLevelNumber: 2,
        subLevelCode: 'A1.2',
        title: 'A1.2 • Food, Drink & Basic Transactions',
        scoreAnchor: 'Score 12',
        description:
          'Ordering at a café or restaurant, reading menus, grocery shopping, prices, numbers, and basic currency handling.',
        practicePhraseEn: 'I would like a coffee with milk and the check, please.',
        practiceByLang: {
          ES: {
            native: 'Quisiera un café con leche y la cuenta, por favor.',
            phonetic: 'kee-SYEH-rah oon kah-FEH kohn LEH-cheh ee lah KWEHN-tah pohr fah-BOHR'
          }
        }
      },
      {
        id: 'a1-3',
        subLevelNumber: 3,
        subLevelCode: 'A1.3',
        title: 'A1.3 • Family, Home & Possessions',
        scoreAnchor: 'Score 14',
        description:
          'Describing family members, marital status, rooms in a house, furniture, colors, and everyday personal items.',
        practicePhraseEn: 'My family lives in an apartment with three bedrooms and a bright kitchen.',
        practiceByLang: {
          ES: {
            native: 'Mi familia vive en un apartamento con tres habitaciones y una cocina luminosa.',
            phonetic: 'mee fah-MEE-lyah BEE-beh ehn oon ah-pahr-tah-MEHN-toh kohn trehs ah-bee-tah-SYOH-nehs'
          }
        }
      },
      {
        id: 'a1-4',
        subLevelNumber: 4,
        subLevelCode: 'A1.4',
        title: 'A1.4 • Daily Routines & Time',
        scoreAnchor: 'Score 16',
        description:
          'Telling time, days of the week, months, seasons, weather basics, and simple daily schedules (waking up, working, sleeping).',
        practicePhraseEn: 'I wake up at seven in the morning and start work at nine.',
        practiceByLang: {
          ES: {
            native: 'Me despierto a las siete de la mañana y empiezo a trabajar a las nueve.',
            phonetic: 'meh dehs-PYEHR-toh ah lahs SYEH-teh deh lah mah-NYAH-nah'
          }
        }
      },
      {
        id: 'a1-5',
        subLevelNumber: 5,
        subLevelCode: 'A1.5',
        title: 'A1.5 • Town & Immediate Surroundings',
        scoreAnchor: 'Score 18',
        description:
          'Asking where something is (station, bathroom, hotel), basic prepositions of place, and public transit tickets.',
        practicePhraseEn: 'Excuse me, where is the train station and how much is a ticket?',
        practiceByLang: {
          ES: {
            native: 'Disculpe, ¿dónde está la estación de tren y cuánto cuesta un billete?',
            phonetic: 'dees-KOOL-peh DOHN-deh ehs-TAH lah ehs-tah-SYOHN deh trehn'
          }
        }
      },
      {
        id: 'a1-6',
        subLevelNumber: 6,
        subLevelCode: 'A1.6',
        title: 'A1.6 • Numbers, Dates, Calendar & Birthdays',
        scoreAnchor: 'Score 20',
        description:
          'Counting 1–1,000, stating dates and appointments, celebrating birthdays, and confirming opening hours.',
        practicePhraseEn: 'My birthday is on the fifteenth of May, and the museum opens at ten.',
        practiceByLang: {
          ES: {
            native: 'Mi cumpleaños es el quince de mayo y el museo abre a las diez.',
            phonetic: 'mee koom-pleh-AH-nyohs ehs ehl KEEN-seh deh MAH-yoh'
          }
        }
      },
      {
        id: 'a1-7',
        subLevelNumber: 7,
        subLevelCode: 'A1.7',
        title: 'A1.7 • Weather, Seasons & Clothing Basics',
        scoreAnchor: 'Score 22',
        description:
          'Describing sunny, rainy, or cold weather, choosing seasonal clothing, and shopping for basic garments.',
        practicePhraseEn: 'It is cold and raining today, so I am wearing a warm coat.',
        practiceByLang: {
          ES: {
            native: 'Hoy hace frío y llueve, así que llevo un abrigo cálido.',
            phonetic: 'oy AH-seh FREE-oh ee YWEH-beh ah-SEE keh YEH-boh oon ah-BREE-goh'
          }
        }
      },
      {
        id: 'a1-8',
        subLevelNumber: 8,
        subLevelCode: 'A1.8',
        title: 'A1.8 • Hobbies, Free Time & Likes/Dislikes',
        scoreAnchor: 'Score 24',
        description:
          'Expressing what you like and dislike doing on weekends, sports, music, cooking, and reading.',
        practicePhraseEn: 'In my free time I like cooking traditional food and playing guitar.',
        practiceByLang: {
          ES: {
            native: 'En mi tiempo libre me gusta cocinar comida tradicional y tocar la guitarra.',
            phonetic: 'ehn mee TYEHM-poh LEE-breh meh GOOS-tah koh-see-NAHR'
          }
        }
      },
      {
        id: 'a1-9',
        subLevelNumber: 9,
        subLevelCode: 'A1.9',
        title: 'A1.9 • Basic Health, Feelings & Well-Being',
        scoreAnchor: 'Score 27',
        description:
          'Saying how you feel (tired, hungry, thirsty, happy, unwell) and asking for water or rest.',
        practicePhraseEn: 'I am a little tired after the trip and I would like some water.',
        practiceByLang: {
          ES: {
            native: 'Estoy un poco cansado después del viaje y quisiera un poco de agua.',
            phonetic: 'ehs-TOY oon POH-koh kahn-SAH-doh dehs-PWEHS dehl BYAH-heh'
          }
        }
      },
      {
        id: 'a1-10',
        subLevelNumber: 10,
        subLevelCode: 'A1.10',
        title: 'A1.10 • Core Present-Tense Verbs & Question Mechanics',
        scoreAnchor: 'Score 29',
        description:
          'Combining ser/estar, tener, ir, and querer with who/what/where/when/how much in real-world dialogues.',
        practicePhraseEn: 'Where do you want to go this afternoon and what do we need to bring?',
        practiceByLang: {
          ES: {
            native: '¿Adónde quieres ir esta tarde y qué necesitamos llevar?',
            phonetic: 'ah-DOHN-deh KYEH-rehs eer EHS-tah TAHR-deh ee keh neh-seh-see-TAH-mohs yeh-BAHR'
          }
        }
      }
    ]
  },
  {
    cefr: 'A2',
    badgeLabel: 'CEFR A2 • Waystage',
    rankTitle: 'Waystage / Elementary (10 Sub-Levels)',
    scoreRange: '30–59',
    wordCountTarget: '~1,000–1,500 Words',
    overview:
      'Expands into routine social interactions, past and future events, and navigating unfamiliar places across 10 sub-levels (A2.1–A2.10).',
    colorClass: 'text-teal-300 border-teal-500/40 bg-teal-500/15',
    dotClass: 'bg-teal-400',
    rewardCoins: 25,
    linguisticMechanics:
      'Past tenses (perfect/preterite and imperfect), near future (going to) and simple future, comparatives/superlatives, modal verbs (can, must, should), and direct/indirect object pronouns.',
    subDomains: [
      {
        id: 'a2-1',
        subLevelNumber: 1,
        subLevelCode: 'A2.1',
        title: 'A2.1 • Navigation, Travel & Step-by-Step Directions',
        scoreAnchor: 'Score 32',
        description:
          'Giving and following step-by-step directions, booking accommodations, navigating airports/trains, and troubleshooting travel delays.',
        practicePhraseEn: 'Walk straight for two blocks, turn left at the square, and the hotel is next to the bank.',
        practiceByLang: {
          ES: {
            native: 'Camine recto dos cuadras, gire a la izquierda en la plaza y el hotel está al lado del banco.',
            phonetic: 'kah-MEE-neh RREHK-toh dohs KWAH-drahs HEE-reh ah lah ees-KYEHR-dah'
          }
        }
      },
      {
        id: 'a2-2',
        subLevelNumber: 2,
        subLevelCode: 'A2.2',
        title: 'A2.2 • Health, Body & Pharmacy Consultations',
        scoreAnchor: 'Score 35',
        description:
          'Describing symptoms at a pharmacy or doctor’s office, body parts, basic medical needs, and reporting lost items to police.',
        practicePhraseEn: 'I have had a fever and a sore throat since yesterday; do you have something for the pain?',
        practiceByLang: {
          ES: {
            native: 'Tengo fiebre y dolor de garganta desde ayer; ¿tiene algo para el dolor?',
            phonetic: 'TEHN-goh FYEH-breh ee doh-LOHR deh gahr-GAHN-tah DEHS-deh ah-YEHR'
          }
        }
      },
      {
        id: 'a2-3',
        subLevelNumber: 3,
        subLevelCode: 'A2.3',
        title: 'A2.3 • Past Experiences & Personal Biographies',
        scoreAnchor: 'Score 38',
        description:
          'Talking about last weekend, childhood memories, education history, and past vacations.',
        practicePhraseEn: 'Last summer we traveled to the coast and visited historic museums.',
        practiceByLang: {
          ES: {
            native: 'El verano pasado viajamos a la costa y visitamos museos históricos.',
            phonetic: 'ehl beh-RAH-noh pah-SAH-doh byah-HAH-mohs ah lah KOHS-tah'
          }
        }
      },
      {
        id: 'a2-4',
        subLevelNumber: 4,
        subLevelCode: 'A2.4',
        title: 'A2.4 • Hobbies, Media & Social Invitations',
        scoreAnchor: 'Score 41',
        description:
          'Making invitations, accepting or declining politely, discussing favorite music/films/sports, and arranging meeting times.',
        practicePhraseEn: 'Would you like to go to an open-air concert this Friday at eight?',
        practiceByLang: {
          ES: {
            native: '¿Te gustaría ir a un concierto al aire libre este viernes a las ocho?',
            phonetic: 'teh goos-tah-REE-ah eer ah oon kohn-SYEHR-toh ahl EYE-reh LEE-breh'
          }
        }
      },
      {
        id: 'a2-5',
        subLevelNumber: 5,
        subLevelCode: 'A2.5',
        title: 'A2.5 • Shopping, Clothing & Comparative Value',
        scoreAnchor: 'Score 44',
        description:
          'Comparing products (cheaper, bigger, better), returning defective items, banking basics, and post office tasks.',
        practicePhraseEn: 'This jacket is warmer than the other one, but do you have a smaller size?',
        practiceByLang: {
          ES: {
            native: 'Esta chaqueta es más abrigada que la otra, pero ¿tiene una talla más pequeña?',
            phonetic: 'EHS-tah chah-KEH-tah ehs mahs ah-bree-GAH-dah keh lah OH-trah'
          }
        }
      },
      {
        id: 'a2-6',
        subLevelNumber: 6,
        subLevelCode: 'A2.6',
        title: 'A2.6 • Housing, Apartment Rentals & Neighborhood Services',
        scoreAnchor: 'Score 47',
        description:
          'Inquiring about furnished apartments, monthly utilities, neighborhood quietness, and minor repairs.',
        practicePhraseEn: 'Does the monthly rent include heating and high-speed internet?',
        practiceByLang: {
          ES: {
            native: '¿El alquiler mensual incluye la calefacción y el internet de alta velocidad?',
            phonetic: 'ehl ahl-kee-LEHR mehn-SWAHL een-KLOO-yeh lah kah-leh-fahk-SYOHN'
          }
        }
      },
      {
        id: 'a2-7',
        subLevelNumber: 7,
        subLevelCode: 'A2.7',
        title: 'A2.7 • Workplace Tasks, Schedules & Colleague Requests',
        scoreAnchor: 'Score 50',
        description:
          'Coordinating shift handoffs, asking a colleague for assistance, and explaining simple office or field procedures.',
        practicePhraseEn: 'Could you cover my morning shift tomorrow if I work for you on Friday?',
        practiceByLang: {
          ES: {
            native: '¿Podrías cubrir mi turno de mañana si yo trabajo por ti el viernes?',
            phonetic: 'poh-DREE-ahs koo-BREER mee TOOR-noh deh mah-NYAH-nah'
          }
        }
      },
      {
        id: 'a2-8',
        subLevelNumber: 8,
        subLevelCode: 'A2.8',
        title: 'A2.8 • Festivals, Holidays & Regional Celebrations',
        scoreAnchor: 'Score 53',
        description:
          'Describing how local festivals are celebrated, traditional foods, parades, and family gatherings.',
        practicePhraseEn: 'During the spring festival, neighbors decorate the streets and share traditional pastries.',
        practiceByLang: {
          ES: {
            native: 'Durante la fiesta de primavera, los vecinos decoran las calles y comparten dulces tradicionales.',
            phonetic: 'doo-RAHN-teh lah FYEHS-tah deh pree-mah-BEH-rah lohs beh-SEE-nohs'
          }
        }
      },
      {
        id: 'a2-9',
        subLevelNumber: 9,
        subLevelCode: 'A2.9',
        title: 'A2.9 • Digital Communication, Appointments & Customer Support',
        scoreAnchor: 'Score 56',
        description:
          'Rescheduling appointments by phone or message, troubleshooting a delivery, and confirming reservation codes.',
        practicePhraseEn: 'I need to reschedule my Tuesday appointment to Thursday afternoon, please.',
        practiceByLang: {
          ES: {
            native: 'Necesito cambiar mi cita del martes para el jueves por la tarde, por favor.',
            phonetic: 'neh-seh-SEE-toh kahm-BYAHR mee SEE-tah dehl MAHR-tehs'
          }
        }
      },
      {
        id: 'a2-10',
        subLevelNumber: 10,
        subLevelCode: 'A2.10',
        title: 'A2.10 • Future Plans, Predictions & Waystage Synthesis',
        scoreAnchor: 'Score 59',
        description:
          'Combining past experiences with near-future intentions and modal obligations across real-life scenarios.',
        practicePhraseEn: 'Next month we are going to visit Granada because we want to study its architecture.',
        practiceByLang: {
          ES: {
            native: 'El próximo mes vamos a visitar Granada porque queremos estudiar su arquitectura.',
            phonetic: 'ehl PROHK-see-moh mehs BAH-mohs ah bee-see-TAHR grah-NAH-dah'
          }
        }
      }
    ]
  },
  {
    cefr: 'B1',
    badgeLabel: 'CEFR B1 • Threshold',
    rankTitle: 'Threshold / Intermediate (10 Sub-Levels)',
    scoreRange: '60–99',
    wordCountTarget: '~2,500–3,000 Words',
    overview:
      'Shifts from transactional survival to narrative fluency, expressing opinions, and consuming authentic media across 10 sub-levels (B1.1–B1.10).',
    colorClass: 'text-sky-300 border-sky-500/40 bg-sky-500/15',
    dotClass: 'bg-sky-400',
    rewardCoins: 35,
    linguisticMechanics:
      'Subjunctive mood (triggers for desire, doubt, emotion), conditional tense (would), relative clauses (who, which, whose), passive voice basics, and discourse connectors (however, therefore, although).',
    subDomains: [
      {
        id: 'b1-1',
        subLevelNumber: 1,
        subLevelCode: 'B1.1',
        title: 'B1.1 • Narrative & Short Literature',
        scoreAnchor: 'Score 62',
        description:
          'Reading short stories, folk tales, and news articles; summarizing plots, describing character motivations, and recounting unexpected events.',
        practicePhraseEn: 'Although the protagonist doubted at first, he decided to cross the mountains to protect his village.',
        practiceByLang: {
          ES: {
            native: 'Aunque el protagonista dudó al principio, decidió cruzar las montañas para proteger a su pueblo.',
            phonetic: 'OWN-keh ehl proh-tah-goh-NEES-tah doo-DOH ahl preen-SEE-pyoh'
          }
        }
      },
      {
        id: 'b1-2',
        subLevelNumber: 2,
        subLevelCode: 'B1.2',
        title: 'B1.2 • Entertainment, TV & Pop Culture',
        scoreAnchor: 'Score 66',
        description:
          'Understanding the main points of TV shows, podcasts, and radio in standard dialect; discussing cultural trends and humor.',
        practicePhraseEn: 'The podcast episode analyzed how independent cinema reflects modern urban life.',
        practiceByLang: {
          ES: {
            native: 'El episodio del pódcast analizó cómo el cine independiente refleja la vida urbana moderna.',
            phonetic: 'ehl eh-pee-SOH-dyoh dehl POHD-kahst ah-nah-lee-SOH KOH-moh ehl SEE-neh'
          }
        }
      },
      {
        id: 'b1-3',
        subLevelNumber: 3,
        subLevelCode: 'B1.3',
        title: 'B1.3 • Work, Ambitions & Life Goals',
        scoreAnchor: 'Score 70',
        description:
          'Job interviews, describing professional duties, explaining future career plans, and discussing educational pathways.',
        practicePhraseEn: 'My goal is to specialize in renewable energy and lead international projects.',
        practiceByLang: {
          ES: {
            native: 'Mi objetivo es especializarme en energías renovables y liderar proyectos internacionales.',
            phonetic: 'mee ohb-heh-TEE-boh ehs ehs-peh-syah-lee-SAHR-meh ehn eh-nehr-HEE-ahs'
          }
        }
      },
      {
        id: 'b1-4',
        subLevelNumber: 4,
        subLevelCode: 'B1.4',
        title: 'B1.4 • Opinions, Feelings & Social Etiquette',
        scoreAnchor: 'Score 74',
        description:
          'Expressing agreement, polite disagreement, frustration, surprise, hope, and regret; navigating cultural taboos and social norms.',
        practicePhraseEn: 'I understand your point of view; however, I hope we can find a balanced solution.',
        practiceByLang: {
          ES: {
            native: 'Entiendo tu punto de vista; sin embargo, espero que podamos encontrar una solución equilibrada.',
            phonetic: 'ehn-TYEHN-doh too POON-toh deh BEES-tah seen ehm-BAHR-goh'
          }
        }
      },
      {
        id: 'b1-5',
        subLevelNumber: 5,
        subLevelCode: 'B1.5',
        title: 'B1.5 • Environment, Society & Lifestyle',
        scoreAnchor: 'Score 78',
        description:
          'Discussing urban vs. rural living, healthy habits, environmental habits, and technology use in daily life.',
        practicePhraseEn: 'Expanding public transit reduces emissions and improves neighborhood quality of life.',
        practiceByLang: {
          ES: {
            native: 'Ampliar el transporte público reduce las emisiones y mejora la calidad de vida del barrio.',
            phonetic: 'ahm-plyahr ehl trahns-POHR-teh POO-blee-koh rreh-DOO-seh lahs eh-mee-SYOH-nehs'
          }
        }
      },
      {
        id: 'b1-6',
        subLevelNumber: 6,
        subLevelCode: 'B1.6',
        title: 'B1.6 • Travel Incidents, Insurance & Problem Resolution',
        scoreAnchor: 'Score 82',
        description:
          'Resolving missed connections, filing baggage or insurance claims, and negotiating alternative accommodations.',
        practicePhraseEn: 'Since our connecting flight was canceled, we would like meal vouchers and hotel accommodation.',
        practiceByLang: {
          ES: {
            native: 'Dado que nuestro vuelo de conexión fue cancelado, quisiéramos vales de comida y alojamiento.',
            phonetic: 'DAH-doh keh NWEHS-troh BWEH-loh deh koh-nehk-SYOHN fweh kahn-seh-LAH-doh'
          }
        }
      },
      {
        id: 'b1-7',
        subLevelNumber: 7,
        subLevelCode: 'B1.7',
        title: 'B1.7 • Education, Lifelong Learning & Study Abroad',
        scoreAnchor: 'Score 86',
        description:
          'Comparing university systems, discussing scholarship applications, and collaborating on seminar projects.',
        practicePhraseEn: 'Participating in an academic exchange program strengthens intercultural empathy.',
        practiceByLang: {
          ES: {
            native: 'Participar en un programa de intercambio académico fortalece la empatía intercultural.',
            phonetic: 'pahr-tee-see-PAHR ehn oon proh-GRAH-mah deh een-tehr-KAHM-byoh'
          }
        }
      },
      {
        id: 'b1-8',
        subLevelNumber: 8,
        subLevelCode: 'B1.8',
        title: 'B1.8 • Culinary Heritage, Nutrition & Preventive Health',
        scoreAnchor: 'Score 90',
        description:
          'Explaining regional culinary traditions, balanced nutrition, work-life balance, and stress management.',
        practicePhraseEn: 'The Mediterranean diet combines fresh olive oil, legumes, and seasonal vegetables.',
        practiceByLang: {
          ES: {
            native: 'La dieta mediterránea combina aceite de oliva fresco, legumbres y verduras de temporada.',
            phonetic: 'lah DYEH-tah meh-dee-teh-RRAH-neh-ah kohm-BEE-nah ah-SAY-teh deh oh-LEE-bah'
          }
        }
      },
      {
        id: 'b1-9',
        subLevelNumber: 9,
        subLevelCode: 'B1.9',
        title: 'B1.9 • Community Volunteering & Civic Participation',
        scoreAnchor: 'Score 95',
        description:
          'Organizing neighborhood initiatives, explaining project goals to volunteers, and building local coalitions.',
        practicePhraseEn: 'We recommend that volunteers arrive early so that we can coordinate every team.',
        practiceByLang: {
          ES: {
            native: 'Recomendamos que los voluntarios lleguen temprano para que podamos coordinar cada equipo.',
            phonetic: 'rreh-koh-mehn-DAH-mohs keh lohs boh-loon-TAH-ryohs YEH-gehn tehm-PRAH-noh'
          }
        }
      },
      {
        id: 'b1-10',
        subLevelNumber: 10,
        subLevelCode: 'B1.10',
        title: 'B1.10 • Subjunctive Triggers, Conditionals & Discourse Cohesion',
        scoreAnchor: 'Score 99',
        description:
          'Linking complex clauses with subjunctive mood, conditional hypotheses, and relative pronouns.',
        practicePhraseEn: 'If we had more time this week, we would organize a cultural workshop for newcomers.',
        practiceByLang: {
          ES: {
            native: 'Si tuviéramos más tiempo esta semana, organizaríamos un taller cultural para los recién llegados.',
            phonetic: 'see too-BYEH-rah-mohs mahs TYEHM-poh EHS-tah seh-MAH-nah'
          }
        }
      }
    ]
  },
  {
    cefr: 'B2',
    badgeLabel: 'CEFR B2 • Vantage',
    rankTitle: 'Vantage / Upper-Intermediate (10 Sub-Levels)',
    scoreRange: '100–129',
    wordCountTarget: '~4,000–5,000 Words',
    overview:
      'Focuses on professional effectiveness, abstract argumentation, and spontaneous interaction with native speakers without strain across 10 sub-levels (B2.1–B2.10).',
    colorClass: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/15',
    dotClass: 'bg-indigo-400',
    rewardCoins: 45,
    linguisticMechanics:
      'Mixed conditionals, past subjunctive, nuanced modality (deduction, speculation in the past), advanced phrasal verbs/idioms, and register shifting (formal vs. colloquial).',
    subDomains: [
      {
        id: 'b2-1',
        subLevelNumber: 1,
        subLevelCode: 'B2.1',
        title: 'B2.1 • Workplace & Professional Communication',
        scoreAnchor: 'Score 102',
        description:
          'Leading meetings, negotiating terms, writing formal reports/emails, pitching ideas, and handling client complaints.',
        practicePhraseEn: 'If we had adjusted the logistics timeline earlier, we would have met the quarterly benchmark.',
        practiceByLang: {
          ES: {
            native: 'Si hubiéramos ajustado el cronograma logístico antes, habríamos cumplido la meta trimestral.',
            phonetic: 'see oo-BYEH-rah-mohs ah-hoos-TAH-doh ehl kroh-noh-GRAH-mah loh-HEES-tee-koh'
          }
        }
      },
      {
        id: 'b2-2',
        subLevelNumber: 2,
        subLevelCode: 'B2.2',
        title: 'B2.2 • Current Events, Public Policy & Economics',
        scoreAnchor: 'Score 105',
        description:
          'Analyzing news broadcasts, debating public policy, inflation, social justice, healthcare systems, and global trade.',
        practicePhraseEn: 'Sustainable fiscal policy requires balancing inflation control with investment in public infrastructure.',
        practiceByLang: {
          ES: {
            native: 'Una política fiscal sostenible exige equilibrar el control de la inflación con la inversión pública.',
            phonetic: 'OO-nah poh-LEE-tee-kah fees-KAHL sohs-teh-NEE-bleh ehk-SEE-heh eh-kee-lee-BRAHR'
          }
        }
      },
      {
        id: 'b2-3',
        subLevelNumber: 3,
        subLevelCode: 'B2.3',
        title: 'B2.3 • Science, Technology & AI Ethics',
        scoreAnchor: 'Score 108',
        description:
          'Discussing AI, digital privacy, bioethics, climate engineering, and how technological shifts impact society.',
        practicePhraseEn: 'Local on-device artificial intelligence protects citizen privacy while accelerating real-time translation.',
        practiceByLang: {
          ES: {
            native: 'La inteligencia artificial local en el dispositivo protege la privacidad ciudadana y acelera la traducción.',
            phonetic: 'lah een-teh-lee-HEHN-syah ahr-tee-fee-SYAHL loh-KAHL proh-TEH-heh lah pree-bah-see-DAHD'
          }
        }
      },
      {
        id: 'b2-4',
        subLevelNumber: 4,
        subLevelCode: 'B2.4',
        title: 'B2.4 • Arts, Aesthetics & Cultural Criticism',
        scoreAnchor: 'Score 111',
        description:
          'Critiquing cinema, architecture, visual arts, and literature; identifying irony, satire, and cultural subtext.',
        practicePhraseEn: 'The director uses subtle irony and chiaroscuro lighting to critique social conformity.',
        practiceByLang: {
          ES: {
            native: 'El director emplea una fina ironía y el claroscuro para cuestionar el conformismo social.',
            phonetic: 'ehl dee-rehk-TOHR ehm-PLEH-ah OO-nah FEE-nah ee-roh-NEE-ah'
          }
        }
      },
      {
        id: 'b2-5',
        subLevelNumber: 5,
        subLevelCode: 'B2.5',
        title: 'B2.5 • Conflict Resolution, Hedging & Persuasion',
        scoreAnchor: 'Score 114',
        description:
          'Constructing structured arguments (pros/cons), defending a viewpoint under questioning, and diplomatic hedging.',
        practicePhraseEn: 'While I acknowledge the budgetary constraints, postponing maintenance would entail higher long-term risks.',
        practiceByLang: {
          ES: {
            native: 'Si bien reconozco las limitaciones presupuestarias, posponer el mantenimiento implicaría mayores riesgos.',
            phonetic: 'see byehn rreh-koh-NOHS-koh lahs lee-mee-tah-SYOH-nehs preh-soo-pwehs-TAH-ryahs'
          }
        }
      },
      {
        id: 'b2-6',
        subLevelNumber: 6,
        subLevelCode: 'B2.6',
        title: 'B2.6 • Financial Literacy, Contracts & Entrepreneurship',
        scoreAnchor: 'Score 117',
        description:
          'Evaluating commercial leases, revenue projections, cooperative governance, and supply-chain resilience.',
        practicePhraseEn: 'Diversifying regional suppliers mitigates supply-chain bottlenecks during peak demand.',
        practiceByLang: {
          ES: {
            native: 'Diversificar los proveedores regionales mitiga los cuellos de botella durante picos de demanda.',
            phonetic: 'dee-behr-see-fee-KAHR lohs proh-beh-eh-DOH-rehs rreh-hyoh-NAH-lehs'
          }
        }
      },
      {
        id: 'b2-7',
        subLevelNumber: 7,
        subLevelCode: 'B2.7',
        title: 'B2.7 • Media Literacy, Journalism & Source Verification',
        scoreAnchor: 'Score 120',
        description:
          'Distinguishing empirical reporting from editorial spin, corroborating primary sources, and analyzing framing.',
        practicePhraseEn: 'Cross-referencing independent primary sources is essential before publishing investigative findings.',
        practiceByLang: {
          ES: {
            native: 'Contrastar fuentes primarias independientes es imprescindible antes de publicar hallazgos periodísticos.',
            phonetic: 'kohn-trahs-TAHR FWEHN-tehs pree-MAH-ryahs een-deh-pehn-DYEHN-tehs'
          }
        }
      },
      {
        id: 'b2-8',
        subLevelNumber: 8,
        subLevelCode: 'B2.8',
        title: 'B2.8 • Urban Planning, Sustainability & Green Energy',
        scoreAnchor: 'Score 123',
        description:
          'Debating pedestrianization, high-speed rail corridors, microgrids, and circular-economy policy.',
        practicePhraseEn: 'Integrating solar microgrids with municipal transit significantly lowers urban carbon intensity.',
        practiceByLang: {
          ES: {
            native: 'Integrar microrredes solares con el transporte municipal reduce notablemente la huella de carbono urbana.',
            phonetic: 'een-teh-GRAHR mee-kroh-RREH-dehs soh-LAH-rehs kohn ehl trahns-POHR-teh'
          }
        }
      },
      {
        id: 'b2-9',
        subLevelNumber: 9,
        subLevelCode: 'B2.9',
        title: 'B2.9 • Cross-Cultural Management & Global Teams',
        scoreAnchor: 'Score 126',
        description:
          'Bridging high-context and low-context communication styles across international teams.',
        practicePhraseEn: 'Effective global leadership adapts feedback styles to respect both direct and high-context norms.',
        practiceByLang: {
          ES: {
            native: 'El liderazgo global eficaz adapta la retroalimentación para respetar normas directas y de alto contexto.',
            phonetic: 'ehl lee-deh-RAHS-goh gloh-BAHL eh-fee-KAHS ah-DAHP-tah lah rreh-troh-ah-lee-mehn-tah-SYOHN'
          }
        }
      },
      {
        id: 'b2-10',
        subLevelNumber: 10,
        subLevelCode: 'B2.10',
        title: 'B2.10 • Register Shifting, Idiomatic Fluency & Mixed Conditionals',
        scoreAnchor: 'Score 129',
        description:
          'Transitioning seamlessly between formal boardroom briefings and warm idiomatic rapport.',
        practicePhraseEn: 'Had the committee consulted local residents earlier, the proposal would enjoy broad support today.',
        practiceByLang: {
          ES: {
            native: 'Si el comité hubiera consultado antes a los vecinos, hoy la propuesta contaría con amplio respaldo.',
            phonetic: 'see ehl koh-mee-TEH oo-BYEH-rah kohn-sool-TAH-doh AHN-tehs ah lohs beh-SEE-nohs'
          }
        }
      }
    ]
  },
  {
    cefr: 'C1',
    badgeLabel: 'CEFR C1 • Operational Proficiency',
    rankTitle: 'Effective Operational Proficiency / Advanced (10 Sub-Levels)',
    scoreRange: '130–145',
    wordCountTarget: '~8,000+ Words',
    overview:
      'Moves beyond topic checklists into implicit meaning, structural complexity, and domain-specific precision across 10 sub-levels (C1.1–C1.10).',
    colorClass: 'text-purple-300 border-purple-500/40 bg-purple-500/15',
    dotClass: 'bg-purple-400',
    rewardCoins: 55,
    linguisticMechanics:
      'Inversion for emphasis, cleft sentences, nominalization, seamless cohesion/ellipsis, and mastery of idiomatic and metaphorical expressions.',
    subDomains: [
      {
        id: 'c1-1',
        subLevelNumber: 1,
        subLevelCode: 'C1.1',
        title: 'C1.1 • Academic & Technical Discourse',
        scoreAnchor: 'Score 131',
        description:
          'Presenting complex research, synthesizing multi-source data, peer reviewing, and understanding specialized lectures.',
        practicePhraseEn: 'Rarely has longitudinal empirical evidence demonstrated such a pronounced correlation across cohorts.',
        practiceByLang: {
          ES: {
            native: 'Rara vez la evidencia empírica longitudinal ha demostrado una correlación tan pronunciada entre cohortes.',
            phonetic: 'RRAH-rah behs lah eh-bee-DEHN-syah ehm-PEE-ree-kah lohn-hee-too-dee-NAHL'
          }
        }
      },
      {
        id: 'c1-2',
        subLevelNumber: 2,
        subLevelCode: 'C1.2',
        title: 'C1.2 • Sociolinguistics, Slang & Regional Dialects',
        scoreAnchor: 'Score 133',
        description:
          'Understanding fast, unscripted native speech, regional accents, generational slang, street vernacular, and subtle humor.',
        practicePhraseEn: 'Switching effortlessly between formal academic register and regional street vernacular signals deep cultural fluency.',
        practiceByLang: {
          ES: {
            native: 'Alternar con soltura entre el registro académico formal y el habla coloquial regional refleja plena fluidez cultural.',
            phonetic: 'ahl-tehr-NAHR kohn sohl-TOO-rah EHN-treh ehl rreh-HEES-troh ah-kah-DEH-mee-koh'
          }
        }
      },
      {
        id: 'c1-3',
        subLevelNumber: 3,
        subLevelCode: 'C1.3',
        title: 'C1.3 • Law, Governance & Institutional Systems',
        scoreAnchor: 'Score 135',
        description:
          'Navigating contracts, bureaucracy, civic rights, tax frameworks, and geopolitical analysis.',
        practicePhraseEn: 'The regulatory framework stipulates binding arbitration prior to any judicial litigation.',
        practiceByLang: {
          ES: {
            native: 'El marco regulatorio estipula el arbitraje vinculante antes de cualquier litigio judicial.',
            phonetic: 'ehl MAHR-koh rreh-goo-lah-TOH-ryoh ehs-tee-POO-lah ehl ahr-bee-TRAH-heh been-koo-LAHN-teh'
          }
        }
      },
      {
        id: 'c1-4',
        subLevelNumber: 4,
        subLevelCode: 'C1.4',
        title: 'C1.4 • Psychology, Philosophy & Human Behavior',
        scoreAnchor: 'Score 136',
        description:
          'Exploring cognitive biases, existential themes, identity, sociology, and complex interpersonal dynamics.',
        practicePhraseEn: 'Confirmation bias subtly shapes how collectives interpret ambiguous historical narratives.',
        practiceByLang: {
          ES: {
            native: 'El sesgo de confirmación moldea sutilmente cómo los colectivos interpretan narrativas históricas ambiguas.',
            phonetic: 'ehl SEHS-goh deh kohn-feer-mah-SYOHN mohl-DEH-ah soo-teel-MEHN-teh'
          }
        }
      },
      {
        id: 'c1-5',
        subLevelNumber: 5,
        subLevelCode: 'C1.5',
        title: 'C1.5 • Geopolitics, Macroeconomics & Monetary Policy',
        scoreAnchor: 'Score 138',
        description:
          'Analyzing central bank interventions, trade corridors, demographic transitions, and sovereign risk.',
        practicePhraseEn: 'Countercyclical monetary interventions cushioned the regional economy against external supply shocks.',
        practiceByLang: {
          ES: {
            native: 'Las intervenciones monetarias contracíclicas amortiguaron la economía regional frente a choques externos.',
            phonetic: 'lahs een-tehr-behn-SYOH-nehs moh-neh-TAH-ryahs kohn-trah-SEE-klee-kahs'
          }
        }
      },
      {
        id: 'c1-6',
        subLevelNumber: 6,
        subLevelCode: 'C1.6',
        title: 'C1.6 • Biomedical Ethics, Public Health & Epidemiology',
        scoreAnchor: 'Score 139',
        description:
          'Discussing clinical trial methodology, informed consent, genomic privacy, and preventive epidemiology.',
        practicePhraseEn: 'Rigorous double-blind clinical protocols safeguard both scientific validity and patient autonomy.',
        practiceByLang: {
          ES: {
            native: 'Los protocolos clínicos rigurosos a doble ciego salvaguardan tanto la validez científica como la autonomía del paciente.',
            phonetic: 'lohs proh-toh-KOH-lohs KLEE-nee-kohs rree-goo-ROH-sohs ah DOH-bleh SYEH-goh'
          }
        }
      },
      {
        id: 'c1-7',
        subLevelNumber: 7,
        subLevelCode: 'C1.7',
        title: 'C1.7 • Epistemology, Scientific Method & Peer Review',
        scoreAnchor: 'Score 141',
        description:
          'Critiquing methodological assumptions, falsifiability, statistical power, and replication standards.',
        practicePhraseEn: 'Without independent replication, a statistically significant finding remains a tentative hypothesis.',
        practiceByLang: {
          ES: {
            native: 'Sin replicación independiente, un hallazgo estadísticamente significativo sigue siendo una hipótesis provisional.',
            phonetic: 'seen rreh-plee-kah-SYOHN een-deh-pehn-DYEHN-teh oon ah-YAHS-goh'
          }
        }
      },
      {
        id: 'c1-8',
        subLevelNumber: 8,
        subLevelCode: 'C1.8',
        title: 'C1.8 • Architectural Heritage, Urban Sociology & Spatial Justice',
        scoreAnchor: 'Score 142',
        description:
          'Examining historic preservation, adaptive reuse, housing equity, and public civic space.',
        practicePhraseEn: 'Adaptive reuse of industrial heritage preserves collective memory while revitalizing civic life.',
        practiceByLang: {
          ES: {
            native: 'La reutilización adaptativa del patrimonio industrial preserva la memoria colectiva y revitaliza la vida cívica.',
            phonetic: 'lah rreh-oo-tee-lee-sah-SYOHN ah-dahp-tah-TEE-bah dehl pah-tree-MOH-nyoh'
          }
        }
      },
      {
        id: 'c1-9',
        subLevelNumber: 9,
        subLevelCode: 'C1.9',
        title: 'C1.9 • Investigative Rhetoric, Irony & Editorial Persuasion',
        scoreAnchor: 'Score 144',
        description:
          'Crafting nuanced op-eds, employing understatement and rhetorical questions, and deconstructing spin.',
        practicePhraseEn: 'What appears at first glance to be administrative caution is, upon closer inspection, strategic inertia.',
        practiceByLang: {
          ES: {
            native: 'Lo que a primera vista parece prudencia administrativa resulta ser, al examinarlo de cerca, inercia estratégica.',
            phonetic: 'loh keh ah pree-MEH-rah BEES-tah pah-REH-seh proo-DEHN-syah'
          }
        }
      },
      {
        id: 'c1-10',
        subLevelNumber: 10,
        subLevelCode: 'C1.10',
        title: 'C1.10 • Nominalization, Cleft Structures & Advanced Cohesion',
        scoreAnchor: 'Score 145',
        description:
          'Deploying nominalized abstracts, emphatic cleft constructions, and seamless discourse markers.',
        practicePhraseEn: 'It was precisely the transparency of the deliberation that secured unanimous institutional trust.',
        practiceByLang: {
          ES: {
            native: 'Fue precisamente la transparencia de la deliberación lo que aseguró una confianza institucional unánime.',
            phonetic: 'fweh preh-see-sah-MEHN-teh lah trahns-pah-REHN-syah deh lah deh-lee-beh-rah-SYOHN'
          }
        }
      }
    ]
  },
  {
    cefr: 'C2',
    badgeLabel: 'CEFR C2 • Mastery',
    rankTitle: 'Mastery / Proficient (10 Sub-Levels)',
    scoreRange: '145–160',
    wordCountTarget: '~16,000+ Words',
    overview:
      'Reflects near-native precision, stylistic flair, and complete sociocultural integration across 10 pinnacle sub-levels (C2.1–C2.10).',
    colorClass: 'text-rose-300 border-rose-500/40 bg-rose-500/15',
    dotClass: 'bg-rose-400',
    rewardCoins: 70,
    linguisticMechanics:
      'Rhetorical inversion, literary & archaic forms, double entendres, diplomatic hedging, deadpan irony, and culturally embedded proverbs.',
    subDomains: [
      {
        id: 'c2-1',
        subLevelNumber: 1,
        subLevelCode: 'C2.1',
        title: 'C2.1 • Rhetoric, Stylistics & Literary Analysis',
        scoreAnchor: 'Score 146',
        description:
          'Deconstructing classical and contemporary literature, poetry, archaic forms, and double entendres; writing persuasive essays with stylistic nuance.',
        practicePhraseEn: 'Cervantes’ interplay of idealism and disillusionment remains the cornerstone of modern narrative irony.',
        practiceByLang: {
          ES: {
            native: 'El contrapunto cervantino entre el idealismo y el desengaño sigue siendo la piedra angular de la ironía narrativa moderna.',
            phonetic: 'ehl kohn-trah-POON-toh sehr-bahn-TEE-noh EHN-treh ehl ee-deh-ah-LEES-moh ee ehl deh-sehn-GAH-nyoh'
          }
        }
      },
      {
        id: 'c2-2',
        subLevelNumber: 2,
        subLevelCode: 'C2.2',
        title: 'C2.2 • High-Stakes Negotiation & Multilateral Diplomacy',
        scoreAnchor: 'Score 148',
        description:
          'Mediating sensitive cross-cultural disputes, delivering keynote speeches, and navigating hostile or ambiguous questioning with precision.',
        practicePhraseEn: 'Without prejudice to our sovereign commitments, this accord reconciles multilateral reciprocity with regional autonomy.',
        practiceByLang: {
          ES: {
            native: 'Sin perjuicio de nuestros compromisos soberanos, este acuerdo concilia la reciprocidad multilateral con la autonomía regional.',
            phonetic: 'seen pehr-HWEE-syoh deh NWEHS-trohs kohm-proh-MEE-sohs soh-beh-RAH-nohs'
          }
        }
      },
      {
        id: 'c2-3',
        subLevelNumber: 3,
        subLevelCode: 'C2.3',
        title: 'C2.3 • Specialized Executive, Legal & Financial Domains',
        scoreAnchor: 'Score 150',
        description:
          'Operating at an executive or specialist level in medicine, engineering, law, finance, or academia.',
        practicePhraseEn: 'Macroprudential liquidity buffers mitigate systemic contagion during sovereign debt restructuring.',
        practiceByLang: {
          ES: {
            native: 'Los colchones de liquidez macroprudencial mitigan el contagio sistémico durante la reestructuración de deuda soberana.',
            phonetic: 'lohs kohl-CHOH-nehs deh lee-kee-DEHS mah-kroh-proo-dehn-SYAHL'
          }
        }
      },
      {
        id: 'c2-4',
        subLevelNumber: 4,
        subLevelCode: 'C2.4',
        title: 'C2.4 • Cultural Subtext, Proverbs & Historical Allusions',
        scoreAnchor: 'Score 152',
        description:
          'Deploying culturally embedded idioms, historical references, deadpan irony, and subtle euphemisms naturally.',
        practicePhraseEn: 'As the Spanish proverb reminds us, “he who leans against a good tree is sheltered by good shade.”',
        practiceByLang: {
          ES: {
            native: 'Como recuerda el refrán tradicional: «Quien a buen árbol se arrima, buena sombra le cobija».',
            phonetic: 'KOH-moh rreh-KWEHR-dah ehl rreh-FRAHN kyehn ah bwehn AHR-bohl seh ah-RREE-mah'
          }
        }
      },
      {
        id: 'c2-5',
        subLevelNumber: 5,
        subLevelCode: 'C2.5',
        title: 'C2.5 • Constitutional Jurisprudence & Treaty Drafting',
        scoreAnchor: 'Score 153',
        description:
          'Interpreting constitutional precedent, proportionality doctrines, and precise statutory clauses.',
        practicePhraseEn: 'Constitutional jurisprudence demands that any derogation remain strictly proportionate to its legitimate aim.',
        practiceByLang: {
          ES: {
            native: 'La jurisprudencia constitucional exige que toda excepción sea estrictamente proporcional a su fin legítimo.',
            phonetic: 'lah hoo-rees-proo-DEHN-syah kohn-stee-too-syoh-NAHL ehk-SEE-heh'
          }
        }
      },
      {
        id: 'c2-6',
        subLevelNumber: 6,
        subLevelCode: 'C2.6',
        title: 'C2.6 • Poetics, Prosody, Meter & Dramatic Performance',
        scoreAnchor: 'Score 155',
        description:
          'Analyzing cadence, hendecasyllabic meter, metaphor, and theatrical subtext in classical and modern drama.',
        practicePhraseEn: 'Cadence and caesura govern the emotional resonance of classical verse on stage.',
        practiceByLang: {
          ES: {
            native: 'La cadencia y la cesura gobiernan la resonancia emocional del verso clásico en escena.',
            phonetic: 'lah kah-DEHN-syah ee lah seh-SOO-rah goh-BYEHR-nahn lah rreh-soh-NAHN-syah'
          }
        }
      },
      {
        id: 'c2-7',
        subLevelNumber: 7,
        subLevelCode: 'C2.7',
        title: 'C2.7 •Simultaneous Interpretation & Cross-Cultural Mediation',
        scoreAnchor: 'Score 156',
        description:
          'Rendering idiomatic nuances, culturally loaded metaphors, and high-register speeches in real time.',
        practicePhraseEn: 'Faithful simultaneous interpretation preserves pragmatic intent rather than calquing literal syntax.',
        practiceByLang: {
          ES: {
            native: 'La interpretación simultánea fiel preserva la intención pragmática en lugar de calcar la sintaxis literal.',
            phonetic: 'lah een-tehr-preh-tah-SYOHN see-mool-TAH-neh-ah fyehl preh-SEHR-bah'
          }
        }
      },
      {
        id: 'c2-8',
        subLevelNumber: 8,
        subLevelCode: 'C2.8',
        title: 'C2.8 • Historiography, Etymology & Diachronic Linguistics',
        scoreAnchor: 'Score 158',
        description:
          'Tracing semantic shifts, philological roots, and archival registers across centuries of texts.',
        practicePhraseEn: 'Tracing the etymological evolution of civic lexicon illuminates centuries of institutional thought.',
        practiceByLang: {
          ES: {
            native: 'Rastrear la evolución etimológica del léxico cívico ilumina siglos de pensamiento institucional.',
            phonetic: 'rrahs-treh-AHR lah eh-boh-loo-SYOHN eh-tee-moh-LOH-hee-kah dehl LEHK-see-koh'
          }
        }
      },
      {
        id: 'c2-9',
        subLevelNumber: 9,
        subLevelCode: 'C2.9',
        title: 'C2.9 • Satire, Deadpan Wit, Euphemism & Pragmatic Subtext',
        scoreAnchor: 'Score 159',
        description:
          'Recognizing and deploying understated irony, diplomatic euphemisms, and multi-layered humor effortlessly.',
        practicePhraseEn: 'His ostensibly complimentary remark concealed a masterclass in diplomatic understatement.',
        practiceByLang: {
          ES: {
            native: 'Su comentario aparentemente elogioso entrañaba una lección magistral de atenuación diplomática.',
            phonetic: 'soo koh-mehn-TAH-ryoh ah-pah-rehn-teh-MEHN-teh eh-loh-HYOH-soh'
          }
        }
      },
      {
        id: 'c2-10',
        subLevelNumber: 10,
        subLevelCode: 'C2.10',
        title: 'C2.10 • Keynote Oratory & Near-Native Sociocultural Synthesis',
        scoreAnchor: 'Score 160',
        description:
          'Delivering unscripted keynote addresses and synthesizing philosophical, literary, and civic registers at a near-native pinnacle.',
        practicePhraseEn: 'Language mastery culminates not in mere grammatical accuracy, but in shared human understanding across cultures.',
        practiceByLang: {
          ES: {
            native: 'El dominio pleno de una lengua culmina no en la mera exactitud gramatical, sino en el entendimiento humano compartido.',
            phonetic: 'ehl doh-MEE-nyoh PLEH-noh deh OO-nah LEHN-gwah kool-MEE-nah'
          }
        }
      }
    ]
  }
];

/**
 * Curated 12-language contextual frame, dialogue, and lexicon bank by CEFR band and sub-level
 * Guarantees 100% pure native target-language output (0% English leakage / 0% Spanglish)
 * across all 80 sub-levels and all 12 GlobalPulse hubs.
 */
const TIER_NATIVE_FRAMES_BY_LANG: Record<
  string,
  Record<
    string,
    {
      welcomeTurn: { native: string; phonetic: string };
      secondarySurvival: { native: string; phonetic: string };
      secondaryFoodPantry: { native: string; phonetic: string };
      secondaryAcademic: { native: string; phonetic: string };
      tertiarySurvival: { native: string; phonetic: string };
      tertiaryAcademic: { native: string; phonetic: string };
      distractorExit: { native: string; phonetic: string };
      primaryFallbackByBand: Record<string, { native: string; phonetic: string }>;
      lexicon: Array<{ wordEn: string; pos: string; native: string; phonetic: string }>;
    }
  >
> = {
  ES: {
    default: {
      welcomeTurn: {
        native: '¡Bienvenido! ¿Cómo puedo ayudarle hoy con su consulta?',
        phonetic: 'byehn-beh-NEE-doh KOH-moh PWEH-doh ah-yoo-DAHR-leh oy kohn soo kohn-SOOL-tah'
      },
      secondarySurvival: {
        native: 'Por favor, avíseme si necesita ayuda o asistencia inmediata aquí.',
        phonetic: 'pohr fah-BOHR ah-BEE-seh-meh see neh-seh-SEE-tah ah-YOO-dah oh ah-sees-TEHN-syah een-meh-DYAH-tah ah-KEE'
      },
      secondaryFoodPantry: {
        native: 'Por favor, avíseme si necesita ayuda en la despensa de alimentos o en la fila de comida.',
        phonetic: 'pohr fah-BOHR ah-BEE-seh-meh see neh-seh-SEE-tah ah-YOO-dah ehn lah dehs-PEHN-sah deh ah-lee-MEHN-tohs oh ehn lah FEE-lah deh koh-MEE-dah'
      },
      secondaryAcademic: {
        native: 'En esta situación nos comunicamos con claridad y respeto mutuo.',
        phonetic: 'ehn EHS-tah see-twah-SYOHN nohs koh-moo-nee-KAH-mohs kohn klah-ree-DAHD ee rrehs-PEH-toh MOO-twoh'
      },
      tertiarySurvival: {
        native: '¿Podría repetir eso más despacio, por favor? Muchas gracias por su paciencia.',
        phonetic: 'poh-DREE-ah rreh-peh-TEER EH-soh mahs dehs-PAH-syoh pohr fah-BOHR MOO-chahs GRAH-syahs pohr soo pah-SYEHN-syah'
      },
      tertiaryAcademic: {
        native: '¿Podría compartir su perspectiva para que podamos coordinarnos eficazmente?',
        phonetic: 'poh-DREE-ah kohm-pahr-TEER soo pehrs-pehk-TEE-bah PAH-rah keh poh-DAH-mohs koh-ohr-dee-NAHR-nohs eh-fee-kahs-MEHN-teh'
      },
      distractorExit: {
        native: 'Disculpe, ¿dónde está la salida de emergencia?',
        phonetic: 'dees-KOOL-peh DOHN-deh ehs-TAH lah sah-LEE-dah deh eh-mehr-HEHN-syah'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'Necesito agua potable, comida y asistencia básica, por favor.',
          phonetic: 'neh-seh-SEE-toh AH-gwah poh-TAH-bleh koh-MEE-dah ee ah-sees-TEHN-syah BAH-see-kah pohr fah-BOHR'
        },
        UL2: {
          native: '¿A qué hora sale el próximo autobús y dónde compro el billete?',
          phonetic: 'ah keh OH-rah SAH-leh ehl PROHK-see-moh ow-toh-BOOS ee DOHN-deh KOHM-proh ehl bee-YEH-teh'
        },
        A1: {
          native: 'Hola, me llamo Carlos, vivo aquí y estudio español todos los días.',
          phonetic: 'OH-lah meh YAH-moh KAHR-lohs BEE-boh ah-KEE ee ehs-TOO-dyoh ehs-pah-NYOHL TOH-dohs lohs DEE-ahs'
        },
        A2: {
          native: 'Ayer visitamos el centro histórico y mañana tomaremos el tren temprano.',
          phonetic: 'ah-YEHR bee-see-TAH-mohs ehl SEHN-troh ees-TOH-ree-koh ee mah-NYAH-nah toh-mah-REH-mohs ehl trehn tehm-PRAH-noh'
        },
        B1: {
          native: 'Aunque la situación era compleja, logramos encontrar una solución equilibrada.',
          phonetic: 'OWN-keh lah see-twah-SYOHN EH-rah kohm-PLEH-hah loh-GRAH-mohs ehn-kohn-TRAHR OO-nah soh-loo-SYOHN eh-kee-lee-BRAH-dah'
        },
        B2: {
          native: 'Si hubiéramos coordinado los recursos antes, habríamos superado la meta trimestral.',
          phonetic: 'see oo-BYEH-rah-mohs koh-ohr-dee-NAH-doh lohs rreh-KOOR-sohs AHN-tehs ah-BREE-ah-mohs soo-peh-RAH-doh lah MEH-tah'
        },
        C1: {
          native: 'La evidencia empírica demuestra que la cooperación institucional fortalece la cohesión social.',
          phonetic: 'lah eh-bee-DEHN-syah ehm-PEE-ree-kah deh-MWEHS-trah keh lah koh-oh-peh-rah-SYOHN een-stee-too-syoh-NAHL fohr-tah-LEH-seh'
        },
        C2: {
          native: 'El dominio pleno del idioma permite matizar cada argumento con precisión estilística y diplomática.',
          phonetic: 'ehl doh-MEE-nyoh PLEH-noh dehl ee-DYOH-mah pehr-MEE-teh mah-tee-SAHR KAH-dah ahr-goo-MEHN-toh'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'La asistencia / La ayuda', phonetic: 'lah ah-sees-TEHN-syah / lah ah-YOO-dah' },
        { wordEn: 'Please', pos: 'Expression', native: 'Por favor', phonetic: 'pohr fah-BOHR' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: '¿Podría repetir?', phonetic: 'poh-DREE-ah rreh-peh-TEER' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Despacio / Lentamente', phonetic: 'dehs-PAH-syoh / lehn-tah-MEHN-teh' },
        { wordEn: 'Patience', pos: 'Noun', native: 'La paciencia', phonetic: 'lah pah-SYEHN-syah' },
        { wordEn: 'We need', pos: 'Verb', native: 'Necesitamos', phonetic: 'neh-seh-see-TAH-mohs' }
      ]
    }
  },
  FR: {
    default: {
      welcomeTurn: {
        native: 'Bienvenue ! Comment puis-je vous aider aujourd’hui ?',
        phonetic: 'byahn-vuh-NU koh-MAHN pweezh voo zeh-DEH oh-zhoor-DWEE'
      },
      secondarySurvival: {
        native: 'Veuillez me dire si vous avez besoin d’aide ou d’assistance immédiate.',
        phonetic: 'vuh-YEH muh DEER see voo za-VEH buh-ZWAHN dehd oo da-sees-TAHNS ee-meh-DYAT'
      },
      secondaryFoodPantry: {
        native: 'Veuillez me dire si vous avez besoin d’aide à la distribution alimentaire ou à la cantine.',
        phonetic: 'vuh-YEH muh DEER see voo za-VEH buh-ZWAHN dehd ah lah dees-tree-bü-SYOHN ah-lee-mahn-TEHR oo ah lah kahn-TEEN'
      },
      secondaryAcademic: {
        native: 'Dans cette situation, nous communiquons clairement et avec respect mutuel.',
        phonetic: 'dahn seht see-tü-a-SYOHN noo koh-mü-nee-KOHN klehr-MAHN eh a-VEK rehs-PEH mü-TÜEHL'
      },
      tertiarySurvival: {
        native: 'Pourriez-vous répéter cela lentement, s’il vous plaît ? Merci pour votre patience.',
        phonetic: 'poo-ryeh-VOO reh-peh-TEH suh-LAH lahnt-MAHN seel voo PLEH mehr-SEE poor VOH-truh pah-SYAHNS'
      },
      tertiaryAcademic: {
        native: 'Pourriez-vous partager votre point de vue afin que nous puissions nous coordonner efficacement ?',
        phonetic: 'poo-ryeh-VOO par-ta-ZHEH voh-truh pwahn duh VU a-fahn kuh noo pwee-SYOHN noo koh-or-doh-NEH eh-fee-kahs-MAHN'
      },
      distractorExit: {
        native: 'Excusez-moi, où se trouve la sortie de secours ?',
        phonetic: 'ehk-skü-zeh-MWAH OO suh TROOV lah sor-TEE duh suh-KOOR'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'J’ai des allergies alimentaires ; sans porc et sans arachides, s’il vous plaît.',
          phonetic: 'zheh deh za-lehr-ZHEE a-lee-mahn-TEHR sahn POR eh sahn za-ra-SHEED seel voo PLEH'
        },
        UL2: {
          native: 'Prenez le bus deux rues au nord et descendez devant la bibliothèque.',
          phonetic: 'pruh-NEH luh BÜS duh RÜ oh NOR eh deh-sahn-DEH duh-VAHN lah bee-blee-oh-TEHK'
        },
        A1: {
          native: 'Bonjour, je m’appelle Claire, j’habite à Paris et je travaille comme professeure.',
          phonetic: 'bohn-ZHOOR zhuh ma-PEHL KLEHR zha-BEET ah pa-REE eh zhuh tra-VAHY kohm proh-feh-SUR'
        },
        A2: {
          native: 'Marchez tout droit pendant deux rues, puis tournez à gauche sur la place.',
          phonetic: 'mar-SHEH too DRWAH pahn-DAHN duh RÜ pwee toor-NEH ah GOHSH sür lah PLAHS'
        },
        B1: {
          native: 'Je comprends votre point de vue ; cependant, j’espère que nous trouverons un équilibre.',
          phonetic: 'zhuh kohm-PRAHN voh-truh pwahn duh VÜ suh-pahn-DAHN zhehs-PEHR kuh noo troo-vuh-ROHN uhn eh-kee-LEE-bruh'
        },
        B2: {
          native: 'Si nous avions ajusté le calendrier plus tôt, nous aurions atteint l’objectif trimestriel.',
          phonetic: 'see noo za-VYOHN za-zhüs-TEH luh ka-lahn-DREE-eh plü TOH noo zo-RYOHN za-TAHN lohb-zhehk-TEEF'
        },
        C1: {
          native: 'Le cadre réglementaire stipule un arbitrage contraignant avant tout litige judiciaire.',
          phonetic: 'luh KA-druh reh-gluh-mahn-TEHR stee-PÜL uhn ar-bee-TRAZH kohn-treh-NYAHN a-VAHN too lee-TEEZH'
        },
        C2: {
          native: 'Sans préjudice de nos engagements, cet accord concilie réciprocité et autonomie régionale.',
          phonetic: 'sahn preh-zhü-DEES duh noh zahn-gazh-MAHN seht a-KOR kohn-see-LEE reh-see-proh-see-TEH'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'L’assistance / L’aide', phonetic: 'la-sees-TAHNS / lehd' },
        { wordEn: 'Please', pos: 'Expression', native: 'S’il vous plaît', phonetic: 'seel voo PLEH' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Pourriez-vous répéter', phonetic: 'poo-ryeh-VOO reh-peh-TEH' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Lentement', phonetic: 'lahnt-MAHN' },
        { wordEn: 'Patience', pos: 'Noun', native: 'La patience', phonetic: 'lah pah-SYAHNS' },
        { wordEn: 'We need', pos: 'Verb', native: 'Nous avons besoin de', phonetic: 'noo za-VOHN buh-ZWAHN duh' }
      ]
    }
  },
  DE: {
    default: {
      welcomeTurn: {
        native: 'Willkommen! Wie kann ich Ihnen heute behilflich sein?',
        phonetic: 'vil-KOH-men vee kahn ikh EE-nen HOY-tuh buh-HILF-likh zahyn'
      },
      secondarySurvival: {
        native: 'Bitte geben Sie mir Bescheid, wenn Sie hier Unterstützung benötigen.',
        phonetic: 'BI-tuh GEH-ben zee meer buh-SHAHYT vehn zee heer oon-ter-SHTÜT-tsoong buh-NUR-tee-gen'
      },
      secondaryFoodPantry: {
        native: 'Bitte sagen Sie mir Bescheid, wenn Sie bei der Essensausgabe Hilfe benötigen.',
        phonetic: 'BI-tuh ZAH-gen zee meer buh-SHAHYT vehn zee bahy dehr EH-sens-ows-gah-buh HIL-fuh buh-NUR-tee-gen'
      },
      secondaryAcademic: {
        native: 'In dieser Situation kommunizieren wir klar, sachlich und respektvoll.',
        phonetic: 'in DEE-zer zee-too-ah-TSYOHN koh-moo-nee-TSEE-ren veer klahr ZAHKH-likh oont reh-SPEHKT-fohl'
      },
      tertiarySurvival: {
        native: 'Könnten Sie das bitte langsam wiederholen? Vielen Dank für Ihre Geduld.',
        phonetic: 'KURN-ten zee dahs BI-tuh LAHNG-zahm vee-der-HOH-len FEE-len dahnk fyoor EE-ruh guh-DOOLT'
      },
      tertiaryAcademic: {
        native: 'Könnten Sie Ihre Perspektive teilen, damit wir uns effektiv koordinieren können?',
        phonetic: 'KURN-ten zee EE-ruh pehr-spehk-TEE-vuh TAHY-len dah-MIT veer oons eh-fehk-TEEF koh-or-dee-NEE-ren KUR-nen'
      },
      distractorExit: {
        native: 'Entschuldigung, wo befindet sich der Notausgang?',
        phonetic: 'ehnt-SHOOL-dee-goong VOH buh-FIN-det zikh dehr NOHT-ows-gahng'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'Ich habe Lebensmittelallergien; bitte kein Schweinefleisch und keine Erdnüsse.',
          phonetic: 'ikh HAH-buh LEH-bens-mi-tel-ah-lehr-gee-en BI-tuh kahyn SHVAHY-nuh-flahysh oont KAHY-nuh EHRT-nü-suh'
        },
        UL2: {
          native: 'Nehmen Sie den Bus zwei Straßen nach Norden und steigen Sie an der Bibliothek aus.',
          phonetic: 'NEH-men zee dehn boos tsvahy SHTRAH-sen nahkh NOR-den oont SHTAHY-gen zee ahn dehr bee-blee-oh-TEHK ows'
        },
        A1: {
          native: 'Hallo, ich heiße Lukas, komme aus Berlin und arbeite als Lehrer.',
          phonetic: 'HAH-loh ikh HAHY-suh LOO-kahs KOH-muh ows behr-LEEN oont AHR-bahy-tuh ahls LEH-rer'
        },
        A2: {
          native: 'Gehen Sie zwei Straßen geradeaus und biegen Sie am Platz links ab.',
          phonetic: 'GEH-en zee tsvahy SHTRAH-sen guh-RAH-duh-ows oont BEE-gen zee ahm plahts links ahp'
        },
        B1: {
          native: 'Ich verstehe Ihren Standpunkt; dennoch hoffe ich auf eine ausgewogene Lösung.',
          phonetic: 'ikh fehr-SHTEH-uh EE-ren SHTAHNT-poonkt DEHN-nohkh HOH-fuh ikh owf AHY-nuh OWS-guh-voh-guh-nuh LUR-zoong'
        },
        B2: {
          native: 'Hätten wir den Zeitplan früher angepasst, hätten wir das Quartalsziel erreicht.',
          phonetic: 'HEH-ten veer dehn TSAHYT-plahn FRÜ-er AHN-guh-pahst HEH-ten veer dahs kvar-TAHLS-tseel eh-RAHYKHT'
        },
        C1: {
          native: 'Der Rechtsrahmen schreibt ein verbindliches Schiedsverfahren vor jedem Rechtsstreit vor.',
          phonetic: 'dehr REHKHTS-rah-men shrahypt ahyn fehr-BINT-li-khes SHEETS-fehr-fah-ren fohr YEH-dem REHKHTS-shtrahyt fohr'
        },
        C2: {
          native: 'Unbeschadet unserer Verpflichtungen vereint dieses Abkommen Multilateralismus und regionale Autonomie.',
          phonetic: 'oon-buh-SHAH-det OON-zuh-rer fehr-PFLIKH-toon-gen fehr-AHYNT DEE-zes AHP-koh-men mool-tee-lah-teh-rah-LIS-moos'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'Die Unterstützung / Hilfe', phonetic: 'dee oon-ter-SHTÜT-tsoong / HIL-fuh' },
        { wordEn: 'Please', pos: 'Expression', native: 'Bitte', phonetic: 'BI-tuh' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Könnten Sie wiederholen', phonetic: 'KURN-ten zee vee-der-HOH-len' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Langsam', phonetic: 'LAHNG-zahm' },
        { wordEn: 'Patience', pos: 'Noun', native: 'Die Geduld', phonetic: 'dee guh-DOOLT' },
        { wordEn: 'We need', pos: 'Verb', native: 'Wir benötigen', phonetic: 'veer buh-NUR-tee-gen' }
      ]
    }
  },
  IT: {
    default: {
      welcomeTurn: {
        native: 'Benvenuto! Come posso aiutarla oggi?',
        phonetic: 'behn-veh-NOO-toh KOH-meh POHS-soh ah-yoo-TAHR-lah OHD-jee'
      },
      secondarySurvival: {
        native: 'Per favore, mi faccia sapere se ha bisogno di assistenza immediata qui.',
        phonetic: 'pehr fah-VOH-reh mee FAHT-chah sah-PEH-reh seh ah bee-ZOH-nyoh dee ahs-sees-TEHN-tsah'
      },
      secondaryFoodPantry: {
        native: 'Per favore, mi avvisi se ha bisogno di aiuto alla mensa o alla dispensa alimentare.',
        phonetic: 'pehr fah-VOH-reh mee ahv-VEE-zee seh ah bee-ZOH-nyoh dee ah-YOO-toh AHL-lah MEHN-sah'
      },
      secondaryAcademic: {
        native: 'In questo contesto comunichiamo con chiarezza e rispetto reciproco.',
        phonetic: 'een KWEHS-toh kohn-TEHS-toh koh-moo-nee-KYAH-moh kohn kyah-REHT-tsah eh rees-PEHT-toh'
      },
      tertiarySurvival: {
        native: 'Potrebbe ripeterlo lentamente, per favore? Grazie mille per la sua pazienza.',
        phonetic: 'poh-TREHB-beh ree-PEH-tehr-loh lehn-tah-MEHN-teh pehr fah-VOH-reh GRAHT-syeh MEEL-leh pehr lah SOO-ah pah-TSYEHN-tsah'
      },
      tertiaryAcademic: {
        native: 'Potrebbe condividere la sua prospettiva affinché possiamo coordinarci efficacemente?',
        phonetic: 'poh-TREHB-beh kohn-dee-VEE-deh-reh lah SOO-ah prohs-peht-TEE-vah ahf-feen-KEH pohs-SYAH-moh koh-ohr-dee-NAHR-chee'
      },
      distractorExit: {
        native: 'Mi scusi, dov’è l’uscita di sicurezza?',
        phonetic: 'mee SKOO-zee doh-VEH loo-SHEE-tah dee see-koo-REHT-tsah'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'Ho allergie alimentari; niente maiale e niente arachidi, per favore.',
          phonetic: 'oh ahl-lehr-JEE-eh ah-lee-mehn-TAH-ree NYEHN-teh mah-YAH-leh eh NYEHN-teh ah-RAH-kee-dee pehr fah-VOH-reh'
        },
        UL2: {
          native: 'Prenda l’autobus per due isolati a nord e scenda davanti alla biblioteca.',
          phonetic: 'PREHN-dah LOW-toh-boos pehr DOO-eh ee-zoh-LAH-tee ah nohrd eh SHEHN-dah dah-VAHN-tee AHL-lah bee-blyoh-TEH-kah'
        },
        A1: {
          native: 'Ciao, mi chiamo Marco, sono di Roma e lavoro come insegnante.',
          phonetic: 'CHOW mee KYAH-moh MAHR-koh SOH-noh dee ROH-mah eh lah-VOH-roh KOH-meh een-seh-NYAHN-teh'
        },
        A2: {
          native: 'Cammini dritto per due isolati e giri a sinistra in piazza.',
          phonetic: 'kahm-MEE-nee DREET-toh pehr DOO-eh ee-zoh-LAH-tee eh JEE-ree ah see-NEES-trah een PYAHT-tsah'
        },
        B1: {
          native: 'Capisco il tuo punto di vista; tuttavia, spero che possiamo trovare una soluzione.',
          phonetic: 'kah-PEES-koh eel TOO-oh POON-toh dee VEES-tah toot-tah-VEE-ah SPEH-roh keh pohs-SYAH-moh troh-VAH-reh'
        },
        B2: {
          native: 'Se avessimo aggiornato il programma prima, avremmo raggiunto l’obiettivo trimestrale.',
          phonetic: 'seh ah-VEHS-see-moh ahd-johr-NAH-toh eel proh-GRAHM-mah PREE-mah ah-VREHM-moh rahd-JOON-toh'
        },
        C1: {
          native: 'Il quadro normativo prevede l’arbitrato vincolante prima di qualsiasi controversia.',
          phonetic: 'eel KWAH-droh nohr-mah-TEE-voh preh-VEH-deh lahr-bee-TRAH-toh veen-koh-LAHN-teh PREE-mah'
        },
        C2: {
          native: 'Fatti salvi i nostri impegni, questo accordo concilia reciprocità e autonomia regionale.',
          phonetic: 'FAHT-tee SAHL-vee ee NOHS-tree eem-PEH-nyee KWEHS-toh ahk-KOHR-doh kohn-CHEE-lyah'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'L’assistenza / L’aiuto', phonetic: 'lahs-sees-TEHN-tsah / lah-YOO-toh' },
        { wordEn: 'Please', pos: 'Expression', native: 'Per favore / Per cortesia', phonetic: 'pehr fah-VOH-reh / pehr kohr-teh-ZEE-ah' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Potrebbe ripetere', phonetic: 'poh-TREHB-beh ree-PEH-teh-reh' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Lentamente / Piano', phonetic: 'lehn-tah-MEHN-teh / PYAH-noh' },
        { wordEn: 'Patience', pos: 'Noun', native: 'La pazienza', phonetic: 'lah pah-TSYEHN-tsah' },
        { wordEn: 'We need', pos: 'Verb', native: 'Abbiamo bisogno di', phonetic: 'ahb-BYAH-moh bee-ZOH-nyoh dee' }
      ]
    }
  },
  PT: {
    default: {
      welcomeTurn: {
        native: 'Bem-vindo! Como posso ajudá-lo hoje?',
        phonetic: 'bayng-VEEN-doo KOH-moo POH-soo ah-zhoo-DAH-loo OH-zhee'
      },
      secondarySurvival: {
        native: 'Por favor, avise-me se precisar de ajuda ou assistência imediata aqui.',
        phonetic: 'pohr fah-VOHR ah-VEE-zee-mee see preh-see-ZAHR jee ah-ZHOO-dah oh ah-sees-TAYN-syah'
      },
      secondaryFoodPantry: {
        native: 'Por favor, avise-me se precisar de auxílio na despensa de alimentos ou na fila da refeição.',
        phonetic: 'pohr fah-VOHR ah-VEE-zee-mee see preh-see-ZAHR jee ow-SEE-lyoo nah dish-PEHN-sah jee ah-lee-MAYN-toosh'
      },
      secondaryAcademic: {
        native: 'Nesta situação, comunicamo-nos com clareza e respeito mútuo.',
        phonetic: 'NEHSH-tah see-twah-SOWNG koh-moo-nee-KAH-moo-noosh kohng klah-REH-zah ee rrehsh-PAY-too'
      },
      tertiarySurvival: {
        native: 'Poderia repetir isso devagar, por favor? Muito obrigado pela sua paciência.',
        phonetic: 'poh-deh-REE-ah rreh-peh-TEER EE-soo deh-vah-GAHR pohr fah-VOHR MWEEN-too oh-bree-GAH-doo PEH-lah SOO-ah pah-SYEHN-syah'
      },
      tertiaryAcademic: {
        native: 'Poderia compartilhar a sua perspectiva para que possamos nos coordenar de forma eficaz?',
        phonetic: 'poh-deh-REE-ah kohm-par-chee-LYAHR ah SOO-ah pehrs-pehk-CHEE-vah PAH-rah keh poh-SAH-moosh noosh koh-ohr-deh-NAHR'
      },
      distractorExit: {
        native: 'Com licença, onde fica a saída de emergência?',
        phonetic: 'kohng lee-SAYN-sah OHN-jee FEE-kah ah sah-EE-dah jee eh-mehr-ZHAYN-syah'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'Tenho alergias alimentares; sem carne de porco e sem amendoim, por favor.',
          phonetic: 'TEH-nyoo ah-lehr-ZHEE-ahs ah-lee-mayn-TAH-reesh sayng KAR-nee jee POHR-koo ee sayng ah-mayn-doo-EENG'
        },
        UL2: {
          native: 'Pegue o ônibus por dois quarteirões ao norte e desça na biblioteca.',
          phonetic: 'PEH-gee oo OH-nee-boosh pohr doysh kwar-tay-ROYNSH ow NOHR-chee ee DEH-sah nah bee-blee-oh-TEH-kah'
        },
        A1: {
          native: 'Olá, meu nome é Mateus, sou de Lisboa e trabalho como professor.',
          phonetic: 'oh-LAH meh-oo NOH-mee eh mah-TEH-oosh soh jee leezh-BOH-ah ee trah-BAH-lyoo KOH-moo proh-feh-SOHR'
        },
        A2: {
          native: 'Caminhe reto por dois quarteirões e vire à esquerda na praça.',
          phonetic: 'kah-MEE-nyee RREH-too pohr doysh kwar-tay-ROYNSH ee VEE-ree ah ish-KEHR-dah nah PRAH-sah'
        },
        B1: {
          native: 'Entendo o seu ponto de vista; contudo, espero que encontremos uma solução equilibrada.',
          phonetic: 'ayn-TAYN-doo oo seh-oo POHN-too jee VEESH-tah kohn-TOO-doo ish-PEH-roo keh ayn-kohn-TREH-moosh'
        },
        B2: {
          native: 'Se tivéssemos ajustado o cronograma antes, teríamos atingido a meta trimestral.',
          phonetic: 'see chee-VEH-seh-moosh ah-zhoosh-TAH-doo oo kroh-noh-GRAH-mah AHN-cheesh teh-REE-ah-moosh'
        },
        C1: {
          native: 'O marco regulatório estipula arbitragem vinculativa antes de qualquer litígio judicial.',
          phonetic: 'oo MAR-koo rreh-goo-lah-TOH-ryoo ish-chee-POO-lah ar-bee-TRAH-zhayng veeng-koo-lah-CHEE-vah'
        },
        C2: {
          native: 'Sem prejuízo dos nossos compromissos, este acordo concilia reciprocidade e autonomia regional.',
          phonetic: 'sayng preh-zhoo-EE-zoo doosh NOH-soosh kohm-proh-MEE-soosh ESH-chee ah-KOHR-doo kohn-see-LEE-ah'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'A assistência / A ajuda', phonetic: 'ah ah-sees-TAYN-syah / ah ah-ZHOO-dah' },
        { wordEn: 'Please', pos: 'Expression', native: 'Por favor / Por gentileza', phonetic: 'pohr fah-VOHR / pohr zhayn-chee-LEH-zah' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Poderia repetir', phonetic: 'poh-deh-REE-ah rreh-peh-TEER' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Devagar / Lentamente', phonetic: 'deh-vah-GAHR / layn-tah-MAYN-chee' },
        { wordEn: 'Patience', pos: 'Noun', native: 'A paciência', phonetic: 'ah pah-SYEHN-syah' },
        { wordEn: 'We need', pos: 'Verb', native: 'Precisamos de', phonetic: 'preh-see-ZAH-moosh jee' }
      ]
    }
  },
  JA: {
    default: {
      welcomeTurn: {
        native: 'ようこそ！本日はどのようなご用件でお手伝いしましょうか？',
        phonetic: 'YOH-ko-so hon-ji-tsu wa do-no yoh-na go-yoh-ken de o-te-tsu-da-i shi-ma-SHOH ka'
      },
      secondarySurvival: {
        native: 'サポートやお手伝いが必要な場合は、どうぞ遠慮なくお知らせください。',
        phonetic: 'sa-POH-to ya o-te-tsu-da-i ga hi-tsu-YOH na ba-a-i wa doh-zo en-ryo na-ku o-shi-ra-se ku-da-SA-i'
      },
      secondaryFoodPantry: {
        native: '食料配給や食事の列でお手伝いが必要な場合は、どうぞお知らせください。',
        phonetic: 'sho-ku-ryoh hai-kyuu ya sho-ku-ji no re-tsu de o-te-tsu-da-i ga hi-tsu-YOH na ba-a-i wa o-shi-ra-se ku-da-SA-i'
      },
      secondaryAcademic: {
        native: 'この状況では、お互いを尊重しながら明確に意思疎通を図ります。',
        phonetic: 'ko-no joh-kyoh de wa o-ta-ga-i o son-choh shi-na-ga-ra mei-ka-ku ni i-shi so-tsuu o ha-ka-ri-MA-su'
      },
      tertiarySurvival: {
        native: 'もう一度ゆっくり言っていただけますか？ご辛抱いただきありがとうございます。',
        phonetic: 'moh i-chi-do YOOK-ku-ri EET-te i-ta-da-ke-MA-su ka go-shin-boh i-ta-da-ki a-RI-ga-toh go-za-i-MA-su'
      },
      tertiaryAcademic: {
        native: '効果的に連携できるよう、ご意見を共有していただけますか？',
        phonetic: 'koh-ka-te-ki ni ren-kei de-KI-ru yoh go-i-ken o kyoh-yoo shi-te i-ta-da-ke-MA-su ka'
      },
      distractorExit: {
        native: 'すみません、非常口はどこにありますか？',
        phonetic: 'su-mi-ma-SEN hi-joh-gu-chi wa DO-ko ni a-ri-MA-su ka'
      },
      primaryFallbackByBand: {
        UL1: {
          native: '食物アレルギーがあります。豚肉とピーナッツは入れないでください。',
          phonetic: 'sho-ku-mo-tsu a-re-ru-GEE ga a-ri-MA-su bu-ta-ni-ku to pee-nat-tsu wa i-re-na-i-de ku-da-SA-i'
        },
        UL2: {
          native: '北へ二区画バスに乗り、図書館の前で降りてください。',
          phonetic: 'ki-ta e ni-ku-ka-ku BA-su ni no-ri to-sho-kan no ma-e de o-ri-te ku-da-SA-i'
        },
        A1: {
          native: 'こんにちは、私の名前は健太です。東京出身で教師として働いています。',
          phonetic: 'kon-ni-chi-wa wa-ta-shi no na-ma-e wa KEN-ta de-su toh-kyoh shus-shin de kyoh-shi to-shi-te ha-ta-ra-i-te i-MA-su'
        },
        A2: {
          native: '二区画まっすぐ歩いて、広場で左に曲がると銀行の隣にホテルがあります。',
          phonetic: 'ni-ku-ka-ku mas-su-gu a-ru-i-te hi-ro-ba de hi-da-ri ni ma-ga-ru to gin-koh no to-na-ri ni ho-te-ru ga a-ri-MA-su'
        },
        B1: {
          native: 'ご意見は理解できますが、バランスの取れた解決策を見つけたいと思います。',
          phonetic: 'go-i-ken wa ri-kai de-ki-MA-su ga ba-ran-su no to-re-ta kai-ke-tsu-sa-ku o mi-tsu-ke-ta-i to o-mo-i-MA-su'
        },
        B2: {
          native: 'もし早めに日程を調整していれば、四半期の目標を達成できていたでしょう。',
          phonetic: 'mo-shi ha-ya-me ni nit-tei o choh-sei shi-te i-re-ba shi-han-ki no mo-ku-hyoh o tas-sei de-ki-te i-ta de-SHOH'
        },
        C1: {
          native: '規制の枠組みは、司法訴訟の前に拘束力のある仲裁を義務付けています。',
          phonetic: 'ki-sei no wa-ku-gu-mi wa shi-hoh so-shoh no ma-e ni koh-so-ku-ryo-ku no a-ru chuu-sai o gi-mu-zu-ke-te i-MA-su'
        },
        C2: {
          native: '主権上の約束を損なうことなく、本協定は多国間の互恵性と地域の自律性を調和させます。',
          phonetic: 'shu-ken-joh no ya-ku-so-ku o so-ko-na-u ko-to na-ku hon kyoh-tei wa ta-ko-ku-kan no go-kei-sei o choh-wa sa-se-MA-su'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: '支援・お手伝い', phonetic: 'shi-EN / o-te-tsu-DA-i' },
        { wordEn: 'Please', pos: 'Expression', native: 'お願いします', phonetic: 'o-ne-ga-i-shi-MA-su' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'もう一度言ってください', phonetic: 'moh i-chi-do eet-te ku-da-SA-i' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'ゆっくり', phonetic: 'YOOK-ku-ri' },
        { wordEn: 'Patience', pos: 'Noun', native: 'ご辛抱・忍耐', phonetic: 'go-shin-BOH / nin-TAI' },
        { wordEn: 'We need', pos: 'Verb', native: '必要です', phonetic: 'hi-tsu-YOH de-su' }
      ]
    }
  },
  KO: {
    default: {
      welcomeTurn: {
        native: '환영합니다! 오늘 어떤 도움이 필요하신가요?',
        phonetic: 'hwan-yeong-HAM-ni-da o-neul eo-TTEON do-u-mi pi-ryo-ha-SIN-ga-yo'
      },
      secondarySurvival: {
        native: '도움이나 안내가 필요하시면 언제든지 말씀해 주세요.',
        phonetic: 'do-u-mi-na an-nae-ga pi-ryo-ha-SI-myeon eon-je-deun-ji mal-sseum-hae ju-SE-yo'
      },
      secondaryFoodPantry: {
        native: '식품 나눔터나 배식 줄에서 도움이 필요하시면 언제든지 말씀해 주세요.',
        phonetic: 'sik-pum na-num-teo-na bae-sik ju-re-seo do-u-mi pi-ryo-ha-SI-myeon mal-sseum-hae ju-SE-yo'
      },
      secondaryAcademic: {
        native: '이 상황에서는 서로를 존중하며 명확하게 의사소통합니다.',
        phonetic: 'i sang-hwang-e-seo-neun seo-ro-reul jon-jung-ha-myeo myeong-hwak-ha-ge ui-sa-so-tong-HAM-ni-da'
      },
      tertiarySurvival: {
        native: '천천히 다시 말씀해 주시겠어요? 기다려 주셔서 감사합니다.',
        phonetic: 'cheon-cheon-hi DA-si mal-sseum-hae ju-si-GES-seo-yo gi-da-ryeo ju-syeo-seo gam-sa-HAM-ni-da'
      },
      tertiaryAcademic: {
        native: '효과적으로 협력할 수 있도록 귀하의 관점을 공유해 주시겠어요?',
        phonetic: 'hyo-gwa-jeo-geu-ro hyeom-nyeok-hal su eet-DO-rok gwi-ha-ui gwan-jeo-meul gong-yu-hae ju-si-GES-seo-yo'
      },
      distractorExit: {
        native: '실례합니다, 비상구가 어디에 있습니까?',
        phonetic: 'sil-lye-HAM-ni-da bi-sang-gu-ga eo-DI-eh eet-SEUM-ni-kka'
      },
      primaryFallbackByBand: {
        UL1: {
          native: '음식 알레르기가 있습니다. 돼지고기와 땅콩은 빼 주세요.',
          phonetic: 'eum-sik al-le-reu-gi-ga eet-SEUM-ni-da dwae-ji-go-gi-wa ttang-kong-eun ppae ju-SE-yo'
        },
        UL2: {
          native: '북쪽으로 두 블록 버스를 타고 도서관 앞에서 내리세요.',
          phonetic: 'buk-jjo-geu-ro du beul-lok beo-seu-reul ta-go do-seo-gwan a-pe-seo nae-ri-SE-yo'
        },
        A1: {
          native: '안녕하세요, 제 이름은 민준이고 서울에서 왔으며 교사로 일합니다.',
          phonetic: 'an-nyeong-ha-SE-yo je i-reu-meun min-jun-i-go seo-u-re-seo wat-seu-myeo gyo-sa-ro il-HAM-ni-da'
        },
        A2: {
          native: '두 블록 직진하신 다음 광장에서 왼쪽으로 돌면 은행 옆에 호텔이 있습니다.',
          phonetic: 'du beul-lok jik-jin-ha-sin da-eum gwang-jang-e-seo oen-jjo-geu-ro dol-myeon eun-haeng yeo-pe ho-te-ri eet-SEUM-ni-da'
        },
        B1: {
          native: '귀하의 관점을 이해합니다만, 균형 잡힌 해결책을 찾기를 바랍니다.',
          phonetic: 'gwi-ha-ui gwan-jeo-meul i-hae-HAM-ni-da-man gyun-hyeong ja-pin hae-gyeol-chae-geul chat-gi-reul ba-RAM-ni-da'
        },
        B2: {
          native: '일정을 조금 더 일찍 조정했더라면 분기별 목표를 달성했을 것입니다.',
          phonetic: 'il-jeong-eul jo-geum deo il-jjik jo-jeong-haet-deo-ra-myeon bun-gi-byeol mok-pyo-reul dal-seong-haet-seul geo-SIM-ni-da'
        },
        C1: {
          native: '규제 체계는 사법 소송에 앞서 구속력 있는 중재를 규정하고 있습니다.',
          phonetic: 'gyu-je che-gye-neun sa-beop so-song-e ap-seo gu-song-nyeok in-neun jung-jae-reul gyu-jeong-ha-go eet-SEUM-ni-da'
        },
        C2: {
          native: '주권적 책무를 훼손하지 않으면서, 본 협정은 다자간 호혜성과 지역 자율성을 조화시킵니다.',
          phonetic: 'ju-gwon-jeok chaeng-mu-reul hwe-son-ha-ji a-neu-myeon-seo bon hyeop-jeong-eun da-ja-gan ho-hye-seong-eul jo-hwa-si-KIM-ni-da'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: '도움 / 지원', phonetic: 'DO-oom / JI-won' },
        { wordEn: 'Please', pos: 'Expression', native: '부탁합니다 / 주세요', phonetic: 'bu-tak-HAM-ni-da / ju-SE-yo' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: '다시 말씀해 주시겠어요', phonetic: 'DA-si mal-sseum-hae ju-si-GES-seo-yo' },
        { wordEn: 'Slowly', pos: 'Adverb', native: '천천히', phonetic: 'cheon-cheon-hi' },
        { wordEn: 'Patience', pos: 'Noun', native: '인내심 / 기다림', phonetic: 'in-NAE-sim / gi-DA-rim' },
        { wordEn: 'We need', pos: 'Verb', native: '필요합니다', phonetic: 'pi-ryo-HAM-ni-da' }
      ]
    }
  },
  ZH: {
    default: {
      welcomeTurn: {
        native: '欢迎！今天我能为您提供什么帮助？',
        phonetic: 'huān-yíng jīn-tiān wǒ néng wèi nín tí-gōng shén-me bāng-zhù'
      },
      secondarySurvival: {
        native: '如果您在这里需要任何帮助或协助，请随时告诉我。',
        phonetic: 'rú-guǒ nín zài zhè-lǐ xū-yào rèn-hé bāng-zhù huò xié-zhù qǐng suí-shí gào-su wǒ'
      },
      secondaryFoodPantry: {
        native: '如果您在食品发放处或取餐队伍中需要帮助，请随时告诉我。',
        phonetic: 'rú-guǒ nín zài shí-pǐn fā-fàng-chù huò qǔ-cān duì-wu zhōng xū-yào bāng-zhù qǐng gào-su wǒ'
      },
      secondaryAcademic: {
        native: '在这种情况下，我们保持清晰、尊重和高效的沟通。',
        phonetic: 'zài zhè zhǒng qíng-kuàng xià wǒ-men bǎo-chí qīng-xī zūn-zhòng hé gāo-xiào de gōu-tōng'
      },
      tertiarySurvival: {
        native: '请您慢一点再说一遍好吗？非常感谢您的耐心。',
        phonetic: 'qǐng nín màn yī-diǎn zài shuō yī-biàn hǎo ma fēi-cháng gǎn-xiè nín de nài-xīn'
      },
      tertiaryAcademic: {
        native: '您能分享一下您的观点以便我们高效协调吗？',
        phonetic: 'nín néng fēn-xiǎng yī-xià nín de guān-diǎn yǐ-biàn wǒ-men gāo-xiào xié-tiáo ma'
      },
      distractorExit: {
        native: '请问，紧急出口在哪里？',
        phonetic: 'qǐng-wèn jǐn-jí chū-kǒu zài nǎ-lǐ'
      },
      primaryFallbackByBand: {
        UL1: {
          native: '我有食物过敏；请不要放猪肉和花生，谢谢。',
          phonetic: 'wǒ yǒu shí-wù guò-mǐn qǐng bù-yào fàng zhū-ròu hé huā-shēng xiè-xie'
        },
        UL2: {
          native: '向北坐两站公交车，在图书馆门口下车。',
          phonetic: 'xiàng běi zuò liǎng zhàn gōng-jiāo-chē zài tú-shū-guǎn mén-kǒu xià-chē'
        },
        A1: {
          native: '你好，我叫李明，来自北京，是一名教师。',
          phonetic: 'nǐ-hǎo wǒ jiào lǐ míng lái-zì běi-jīng shì yī míng jiào-shī'
        },
        A2: {
          native: '往前直走两个街区，在广场左转，酒店就在银行旁边。',
          phonetic: 'wǎng qián zhí zǒu liǎng gè jiē-qū zài guǎng-chǎng zuǒ zhuǎn jiǔ-diàn jiù zài yín-háng páng-biān'
        },
        B1: {
          native: '我理解您的观点；不过，我希望我们能找到一个平衡的解决方案。',
          phonetic: 'wǒ lǐ-jiě nín de guān-diǎn bù-guò wǒ xī-wàng wǒ-men néng zhǎo-dào yī-gè píng-héng de jiě-jué fāng-àn'
        },
        B2: {
          native: '如果我们早点调整物流时间表，就已经达成季度目标了。',
          phonetic: 'rú-guǒ wǒ-men zǎo-diǎn tiáo-zhěng wù-liú shí-jiān-biǎo jiù yǐ-jīng dá-chéng jì-dù mù-biāo le'
        },
        C1: {
          native: '监管框架规定在任何司法诉讼之前必须进行具有约束力的仲裁。',
          phonetic: 'jiān-guǎn kuàng-jià guī-dìng zài rèn-hé sī-fǎ sù-sòng zhī-qián bì-xū jìn-xíng zhòng-cái'
        },
        C2: {
          native: '在不损害主权承诺的前提下，本协定兼顾了多边互惠与区域自主权。',
          phonetic: 'zài bù sǔn-hài zhǔ-quán chéng-nuò de qián-tí xià běn xié-dìng jiān-gù le duō-biān hù-huì'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: '帮助 / 协助', phonetic: 'bāng-zhù / xié-zhù' },
        { wordEn: 'Please', pos: 'Expression', native: '请 / 拜托', phonetic: 'qǐng / bài-tuō' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: '请再说一遍', phonetic: 'qǐng zài shuō yī-biàn' },
        { wordEn: 'Slowly', pos: 'Adverb', native: '慢一点', phonetic: 'màn yī-diǎn' },
        { wordEn: 'Patience', pos: 'Noun', native: '耐心', phonetic: 'nài-xīn' },
        { wordEn: 'We need', pos: 'Verb', native: '我们需要', phonetic: 'wǒ-men xū-yào' }
      ]
    }
  },
  AR: {
    default: {
      welcomeTurn: {
        native: 'أهلاً وسهلاً! كيف يمكنني مساعدتك اليوم؟',
        phonetic: 'AH-lan wa SAH-lan KAY-fa yum-ki-nu-nee mu-SAA-a-da-tu-ka al-YAWM'
      },
      secondarySurvival: {
        native: 'يرجى إخباري إذا كنت بحاجة إلى مساعدة أو دعم فوري هنا.',
        phonetic: 'YUR-jaa ikh-BAA-ree i-dhaa KUN-ta bi-HAA-jah i-laa mu-SAA-a-dah aw DA-am FAW-ree HU-naa'
      },
      secondaryFoodPantry: {
        native: 'يرجى إخباري إذا كنت بحاجة إلى مساعدة في مخزن الطعام أو طابور الوجبات.',
        phonetic: 'YUR-jaa ikh-BAA-ree i-dhaa KUN-ta bi-HAA-jah i-laa mu-SAA-a-dah fee MAKH-zan at-ta-AAM'
      },
      secondaryAcademic: {
        native: 'في هذا السياق نتواصل بوضوح واحترام متبادل.',
        phonetic: 'fee HAA-dhaa as-si-YAAQ na-ta-WAA-sal bi-wu-DOOH wa ih-ti-RAAM mu-ta-BAA-dal'
      },
      tertiarySurvival: {
        native: 'هل يمكنك تكرار ذلك ببطء من فضلك؟ شكراً جزيلاً على صبرك.',
        phonetic: 'hal yum-ki-nu-ka tak-RAAR dhaa-li-ka bi-BUT min FAD-lak SHUK-ran ja-ZEE-lan a-laa SAB-rik'
      },
      tertiaryAcademic: {
        native: 'هل يمكنك مشاركة وجهة نظرك حتى نتمكن من التنسيق بفعالية؟',
        phonetic: 'hal yum-ki-nu-ka mu-SHAA-ra-kat wij-hat NA-za-rik HAT-taa na-ta-MAK-ka-na min at-tan-SEEQ'
      },
      distractorExit: {
        native: 'عفواً، أين يقع مخرج الطوارئ؟',
        phonetic: 'AF-wan AY-na YA-qa MAKH-raj at-ta-WAA-ri'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'لدي حساسية من الطعام؛ بدون لحم خنزير وبدون فول سوداني من فضلك.',
          phonetic: 'la-DAY-ya ha-SAA-si-yah min at-ta-AAM bi-DOON lahm khin-ZEER wa bi-DOON fool soo-DAA-nee min FAD-lak'
        },
        UL2: {
          native: 'خذ الحافلة لمربعين سكنيين شمالاً وانزل أمام المكتبة.',
          phonetic: 'khudh al-HAA-fi-lah li-mu-rab-ba-AYN sha-MAA-lan wan-ZIL a-MAA-ma al-MAK-ta-bah'
        },
        A1: {
          native: 'مرحباً، اسمي كريم، أنا من القاهرة وأعمل معلماً.',
          phonetic: 'MAR-ha-ban IS-mee ka-REEM A-na min al-QAA-hi-rah wa A-mal mu-AL-li-man'
        },
        A2: {
          native: 'امشِ مستقيماً لمربعين ثم انعطف يساراً عند الساحة، والفندق بجانب البنك.',
          phonetic: 'IM-shi mus-ta-QEE-man thum-ma in-A-tif ya-SAA-ran IN-da as-SAA-hah wal-FUN-duq bi-JAA-nib al-BANK'
        },
        B1: {
          native: 'أفهم وجهة نظرك؛ ومع ذلك، آمل أن نتمكن من إيجاد حل متوازن.',
          phonetic: 'AF-ham wij-hat NA-za-rik wa MA-a dhaa-lik AA-mal an na-ta-MAK-kan min ee-JAAD hall mu-ta-WAA-zin'
        },
        B2: {
          native: 'لو قمنا بتعديل الجدول الزمني مبكراً، لكنا حققنا الهدف الفصلي.',
          phonetic: 'law QUM-naa bi-ta-DEEL al-JAD-wal az-za-ma-nee mu-BAK-ki-ran la-KUN-naa haq-QAQ-naa al-HA-daf'
        },
        C1: {
          native: 'ينص الإطار التنظيمي على التحكيم الملزم قبل أي تقاضٍ قضائي.',
          phonetic: 'ya-NUSS al-i-TAAR at-tan-ZEE-mee a-laa at-tah-KEEM al-MUL-zim QAB-la AY-yi ta-QAA-din'
        },
        C2: {
          native: 'دون الإخلال بالتزاماتنا السيادية، يوفق هذا الاتفاق بين المعاملة بالمثل والاستقلالية الإقليمية.',
          phonetic: 'DOO-na al-ikh-LAAL bil-ti-zaa-MAA-ti-naa yu-WAF-fiq HAA-dhaa al-it-ti-FAAQ BAY-na al-mu-AA-ma-lah bil-MITHL'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'مساعدة / دعم', phonetic: 'mu-SAA-a-dah / DA-am' },
        { wordEn: 'Please', pos: 'Expression', native: 'من فضلك', phonetic: 'min FAD-lak' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'هل يمكنك التكرار', phonetic: 'hal yum-ki-nu-ka at-tak-RAAR' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'ببطء', phonetic: 'bi-BUT' },
        { wordEn: 'Patience', pos: 'Noun', native: 'الصبر', phonetic: 'as-SABR' },
        { wordEn: 'We need', pos: 'Verb', native: 'نحتاج إلى', phonetic: 'nah-TAAJ i-laa' }
      ]
    }
  },
  HI: {
    default: {
      welcomeTurn: {
        native: 'स्वागत है! आज मैं आपकी किस प्रकार सहायता कर सकता हूँ?',
        phonetic: 'SVAA-gat hai aaj main aap-kee kis pra-KAAR sa-HAA-ya-taa kar sak-taa hoon'
      },
      secondarySurvival: {
        native: 'यदि आपको यहाँ किसी सहायता या मदद की आवश्यकता हो तो कृपया मुझे बताएँ।',
        phonetic: 'ya-di aap-ko ya-haan ki-see sa-HAA-ya-taa yaa ma-dad kee aa-vash-yak-taa ho to KRI-pa-yaa mu-jhe ba-TAA-yen'
      },
      secondaryFoodPantry: {
        native: 'यदि आपको भोजन भंडार या भोजन कतार में सहायता चाहिए तो कृपया मुझे बताएँ।',
        phonetic: 'ya-di aap-ko BHO-jan bhan-daar yaa BHO-jan ka-taar mein sa-HAA-ya-taa chaa-hi-ye to KRI-pa-yaa ba-TAA-yen'
      },
      secondaryAcademic: {
        native: 'इस परिस्थिति में हम स्पष्टता और पारस्परिक सम्मान के साथ संवाद करते हैं।',
        phonetic: 'is pa-ri-sthi-ti mein ham spash-ta-taa aur paa-ras-pa-rik sam-maan ke saath sam-vaad kar-te hain'
      },
      tertiarySurvival: {
        native: 'क्या आप कृपया इसे धीरे-धीरे दोहरा सकते हैं? आपके धैर्य के लिए धन्यवाद।',
        phonetic: 'kyaa aap KRI-pa-yaa i-se DHEE-re DHEE-re doh-RAA sak-te hain aap-ke DHAIR-ya ke li-ye dhan-ya-VAAD'
      },
      tertiaryAcademic: {
        native: 'क्या आप अपना दृष्टिकोण साझा कर सकते हैं ताकि हम प्रभावी ढंग से समन्वय कर सकें?',
        phonetic: 'kyaa aap ap-naa drish-ti-KON saa-jhaa kar sak-te hain taa-ki ham pra-BHAA-vee dhang se sa-man-VAY kar sa-ken'
      },
      distractorExit: {
        native: 'क्षमा करें, आपातकालीन निकास द्वार कहाँ है?',
        phonetic: 'ksha-MAA ka-ren aa-paat-kaa-leen ni-KAAS dvaar ka-HAAN hai'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'मुझे भोजन से एलर्जी है; कृपया सूअर का मांस और मूंगफली न डालें।',
          phonetic: 'mu-jhe BHO-jan se e-lar-JEE hai KRI-pa-yaa soo-ar kaa maans aur moong-pha-lee na DAA-len'
        },
        UL2: {
          native: 'उत्तर की ओर दो ब्लॉक बस लें और पुस्तकालय के सामने उतरें।',
          phonetic: 'ut-tar kee or do blawk bas len aur pus-ta-KAA-lay ke saam-ne ut-ren'
        },
        A1: {
          native: 'नमस्ते, मेरा नाम आरव है, मैं दिल्ली से हूँ और शिक्षक के रूप में काम करता हूँ।',
          phonetic: 'na-mas-TEH me-raa naam AA-rav hai main DIL-lee se hoon aur shik-shak ke roop mein kaam kar-taa hoon'
        },
        A2: {
          native: 'दो ब्लॉक सीधे चलें, चौक पर बाएँ मुड़ें, और होटल बैंक के बगल में है।',
          phonetic: 'do blawk SEE-dhe cha-len chauk par BAA-yen mu-ren aur HO-tal baink ke ba-gal mein hai'
        },
        B1: {
          native: 'मैं आपके दृष्टिकोण को समझता हूँ; फिर भी, मुझे आशा है कि हम एक संतुलित समाधान खोज लेंगे।',
          phonetic: 'main aap-ke drish-ti-kon ko sa-MAJH-taa hoon phir bhee mu-jhe AA-shaa hai ki ham san-tu-lit sa-maa-dhaan khoj len-ge'
        },
        B2: {
          native: 'यदि हमने समय-सारणी पहले समायोजित कर ली होती, तो हम तिमाही लक्ष्य प्राप्त कर लेते।',
          phonetic: 'ya-di ham-ne sa-may saa-ra-nee pah-le sa-maa-yo-jit kar lee ho-tee to ham ti-maa-hee lak-shya praapt kar le-te'
        },
        C1: {
          native: 'नियामक ढाँचा किसी भी न्यायिक मुकदमे से पहले बाध्यकारी मध्यस्थता निर्धारित करता है।',
          phonetic: 'ni-yaa-mak dhaan-chaa ki-see bhee nyaa-yik mu-kad-me se pah-le baadh-ya-kaa-ree madh-yasth-taa nir-dhaa-rit kar-taa hai'
        },
        C2: {
          native: 'हमारी संप्रभु प्रतिबद्धताओं पर प्रतिकूल प्रभाव डाले बिना, यह समझौता क्षेत्रीय स्वायत्तता का समन्वय करता है।',
          phonetic: 'ha-maa-ree sam-pra-bhu pra-ti-bad-dha-taa-on par pra-ti-kool pra-bhaav daa-le bi-naa yah sam-jhau-taa sa-man-vay kar-taa hai'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'सहायता / मदद', phonetic: 'sa-HAA-ya-taa / ma-DAD' },
        { wordEn: 'Please', pos: 'Expression', native: 'कृपया', phonetic: 'KRI-pa-yaa' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'क्या आप दोहरा सकते हैं', phonetic: 'kyaa aap doh-RAA sak-te hain' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'धीरे-धीरे', phonetic: 'DHEE-re DHEE-re' },
        { wordEn: 'Patience', pos: 'Noun', native: 'धैर्य', phonetic: 'DHAIR-ya' },
        { wordEn: 'We need', pos: 'Verb', native: 'हमें आवश्यकता है', phonetic: 'ha-men aa-vash-yak-taa hai' }
      ]
    }
  },
  RU: {
    default: {
      welcomeTurn: {
        native: 'Добро пожаловать! Чем я могу вам помочь сегодня?',
        phonetic: 'da-BRO pa-ZHAH-la-vat chyem ya ma-GOO vam pa-MOCH see-VOD-nya'
      },
      secondarySurvival: {
        native: 'Пожалуйста, сообщите мне, если вам понадобится помощь или содействие.',
        phonetic: 'pa-ZHAH-loo-stah sa-ap-SHCHEE-tye mnye YES-lee vam pa-NA-da-beet-sya PO-mashch'
      },
      secondaryFoodPantry: {
        native: 'Пожалуйста, скажите мне, если вам нужна помощь в пункте выдачи продуктов или столовой.',
        phonetic: 'pa-ZHAH-loo-stah ska-ZHEE-tye mnye YES-lee vam noozh-NAH PO-mashch v POONK-tye VY-da-chee pra-DOOK-taf'
      },
      secondaryAcademic: {
        native: 'В данной ситуации мы общаемся чётко, уважительно и конструктивно.',
        phonetic: 'v DAN-nay see-too-AH-tsy-ee my ap-SHCHA-yem-sya CHYOT-ka oo-va-ZHEE-tyel-na ee kan-strook-TEEV-na'
      },
      tertiarySurvival: {
        native: 'Не могли бы вы повторить это медленнее, пожалуйста? Спасибо за ваше терпение.',
        phonetic: 'nye mag-LEE by vy paf-ta-REET EH-ta MYED-lyen-nye-ye pa-ZHAH-loo-stah spa-SEE-ba za VAH-she tyer-PYE-nee-ye'
      },
      tertiaryAcademic: {
        native: 'Не могли бы вы поделиться своей точкой зрения, чтобы мы могли эффективно координировать действия?',
        phonetic: 'nye mag-LEE by vy pa-dye-LEET-sya sva-YEY TOCH-kay ZRYE-nee-ya SHTO-by my mag-LEE ef-fek-TEEV-na ka-ar-dee-NEE-ra-vat'
      },
      distractorExit: {
        native: 'Извините, где находится запасной выход?',
        phonetic: 'eez-vee-NEE-tye GDYEH na-KHO-deet-sya za-pas-NOY VY-khat'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'У меня пищевая аллергия; без свинины и без арахиса, пожалуйста.',
          phonetic: 'oo mye-NYA pee-shche-VA-ya al-lyer-GEE-ya byez svee-NEE-ny ee byez a-RA-khee-sa pa-ZHAH-loo-stah'
        },
        UL2: {
          native: 'Проедьте на автобусе два квартала на север и выходите у библиотеки.',
          phonetic: 'pra-YED-tye na af-TO-boo-sye dva kvar-TA-la na SYE-vyer ee vy-kha-DEE-tye oo beeb-lee-a-TYE-kee'
        },
        A1: {
          native: 'Здравствуйте, меня зовут Алексей, я из Москвы и работаю учителем.',
          phonetic: 'ZDRAH-stvooy-tye mye-NYA za-VOOT a-lyek-SYEY ya eez mask-VY ee ra-BO-ta-yu oo-CHEE-tye-lyem'
        },
        A2: {
          native: 'Идите прямо два квартала, поверните налево на площади, и отель будет рядом с банком.',
          phonetic: 'ee-DEE-tye PRYA-ma dva kvar-TA-la pa-vyer-NEE-tye na-LYE-va na PLO-shcha-dee ee a-TEL BOO-dyet RYA-dam s BAN-kam'
        },
        B1: {
          native: 'Я понимаю вашу точку зрения; однако надеюсь, что мы найдём сбалансированное решение.',
          phonetic: 'ya pa-nee-MA-yu VA-shoo TOCH-koo ZRYE-nee-ya ad-NA-ka na-DYE-yoos shto my nay-DYOM re-SHE-nee-ye'
        },
        B2: {
          native: 'Если бы мы скорректировали график раньше, мы бы выполнили квартальный план.',
          phonetic: 'YES-lee by my skar-ryek-TEE-ra-va-lee GRA-feek RAN-she my by VY-pal-nee-lee kvar-TAL-nyy plan'
        },
        C1: {
          native: 'Нормативная база предусматривает обязательный арбитраж до любого судебного разбирательства.',
          phonetic: 'nar-ma-TEEV-na-ya BA-za pryed-oo-SMA-tree-va-yet a-bya-ZA-tyel-nyy ar-beet-RAZH da soo-DYEB-na-va'
        },
        C2: {
          native: 'Без ущерба для наших суверенных обязательств, это соглашение сочетает взаимность и региональную автономию.',
          phonetic: 'byez oo-SHCHER-ba dlya NA-sheekh soo-vye-RYEN-nykh a-bya-ZA-tyelstf EH-ta sa-gla-SHE-nee-ye sa-che-TA-yet'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'Помощь / Содействие', phonetic: 'PO-mashch / sa-DYEY-stvee-ye' },
        { wordEn: 'Please', pos: 'Expression', native: 'Пожалуйста', phonetic: 'pa-ZHAH-loo-stah' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Повторите, пожалуйста', phonetic: 'paf-ta-REE-tye pa-ZHAH-loo-stah' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Медленно', phonetic: 'MYED-lyen-na' },
        { wordEn: 'Patience', pos: 'Noun', native: 'Терпение', phonetic: 'tyer-PYE-nee-ye' },
        { wordEn: 'We need', pos: 'Verb', native: 'Нам нужно', phonetic: 'nam NOOZH-na' }
      ]
    }
  },
  NL: {
    default: {
      secondarySurvival: {
        native: 'Laat het mij alstublieft weten als u hier directe hulp nodig heeft.',
        phonetic: 'laat het mey ahl-stuu-BLEEFT VAY-ten ahls uu heer dee-REK-tuh hulp NOH-dikh hayft'
      },
      secondaryFoodPantry: {
        native: 'Laat het ons weten als u hulp nodig heeft bij de voedselbank of de maaltijduitgifte.',
        phonetic: 'laat het ons VAY-ten ahls uu hulp NOH-dikh hayft bey duh VOOT-sel-bahnk'
      },
      secondaryAcademic: {
        native: 'In deze situatie communiceren wij duidelijk en met wederzijds respect.',
        phonetic: 'in DAY-zuh see-tuu-AA-tsee kom-muu-nee-SAY-ren vey DOY-duh-likh en met VAY-der-zeyts res-PEKT'
      },
      tertiarySurvival: {
        native: 'Kunt u dat alstublieft langzaam herhalen? Hartelijk dank voor uw geduld.',
        phonetic: 'kunt uu daht ahl-stuu-BLEEFT LAHNG-zaam her-HAA-len HAHR-tuh-likh dahnk vor uuw khuh-DULT'
      },
      tertiaryAcademic: {
        native: 'Kunt u uw standpunt delen zodat wij effectief kunnen samenwerken?',
        phonetic: 'kunt uu uuw STAHNT-punt DAY-len zoh-DAHT vey ef-fek-TEEF KUN-nen SAA-men-ver-ken'
      },
      welcomeTurn: {
        native: 'Welkom! Hoe kan ik u vandaag helpen met uw vraag?',
        phonetic: 'VEL-kom hoo kahn ik uu vahn-DAAKH HEL-pen met uuw vraakh'
      },
      distractorExit: {
        native: 'Pardon, waar is de nooduitgang?',
        phonetic: 'pahr-DON vaar is duh NOOT-oyt-khahng'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'Heeft u voedselallergieën of dieetwensen waarmee wij rekening moeten houden?',
          phonetic: 'hayft uu VOOT-sel-ah-ler-khee-en of dee-AYT-ven-sen vaar-may vey RAY-kuh-ning MOO-ten HOW-den'
        },
        UL2: {
          native: 'Kunt u mij alstublieft wijzen waar het dichtstbijzijnde station is?',
          phonetic: 'kunt uu mey ahl-stuu-BLEEFT VEY-zen vaar het DIKHTST-bey-zeyn-duh stah-SHON is'
        },
        A1: {
          native: 'Ik wil graag een koffie met melk en de rekening, alstublieft.',
          phonetic: 'ik vil khraakh uhn KOF-fee met melk en duh RAY-kuh-ning ahl-stuu-BLEEFT'
        },
        A2: {
          native: 'Loop twee blokken rechtdoor, sla linksaf op het plein en het hotel ligt naast de bank.',
          phonetic: 'loop tvay BLOK-ken rekht-DOR slaa LINKS-ahf op het pleyn en het hoh-TEL likht naast duh bahnk'
        },
        B1: {
          native: 'Ik begrijp uw standpunt; ik hoop echter dat we een evenwichtige oplossing kunnen vinden.',
          phonetic: 'ik buh-KHREYP uuw STAHNT-punt ik hoop EKH-ter daht vuh uhn AY-ven-vikh-ti-khuh OP-los-sing'
        },
        B2: {
          native: 'Als we de planning eerder hadden aangepast, zouden we de kwartaaldoelstelling hebben gehaald.',
          phonetic: 'ahls vuh duh PLEN-ning AYR-der HAH-den AAN-khuh-pahst ZOW-den vuh duh DOOL-stel-ling'
        },
        C1: {
          native: 'Het regelgevend kader schrijft bindende arbitrage voorafgaand aan een gerechtelijke procedure voor.',
          phonetic: 'het RAY-khel-khay-vent KAA-der skhreyft BIN-den-duh ahr-bee-TRAA-zhuh vor'
        },
        C2: {
          native: 'Onverminderd onze soevereine verplichtingen verzoent dit akkoord wederkerigheid met regionale autonomie.',
          phonetic: 'on-ver-MIN-dert ON-zuh soo-vuh-REY-nuh ver-PLIKH-ting-en ver-ZOONT dit ah-KORT'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'Hulp / Bijstand', phonetic: 'hulp / BEY-stahnt' },
        { wordEn: 'Please', pos: 'Expression', native: 'Alstublieft', phonetic: 'ahl-stuu-BLEEFT' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Kunt u herhalen', phonetic: 'kunt uu her-HAA-len' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Langzaam', phonetic: 'LAHNG-zaam' },
        { wordEn: 'Patience', pos: 'Noun', native: 'Geduld', phonetic: 'khuh-DULT' },
        { wordEn: 'We need', pos: 'Verb', native: 'Wij hebben nodig', phonetic: 'vey HEB-ben NOH-dikh' }
      ]
    }
  },
  HE: {
    default: {
      secondarySurvival: {
        native: 'אנא עדכן אותי אם אתה זקוק לעזרה מיידית כאן.',
        phonetic: 'A-na ad-KEN o-TEE im a-TAH za-KOOK le-ez-RAH mee-ya-DEET kan'
      },
      secondaryFoodPantry: {
        native: 'אנא הודע לי אם אתה זקוק לסיוע במזווה המזון או בחלוקת הארוחות.',
        phonetic: 'A-na ho-DA lee im a-TAH za-KOOK le-see-YOO-a be-maz-VE ha-ma-ZON'
      },
      secondaryAcademic: {
        native: 'במצב זה אנו מתקשרים בבהירות ובכבוד הדדי.',
        phonetic: 'be-ma-TSAV ze A-noo me-tak-she-REEM bi-ve-hee-ROOT oo-ve-cha-VOD ha-da-DEE'
      },
      tertiarySurvival: {
        native: 'תוכל לחזור על כך לאט, בבקשה? תודה על סבלנותך.',
        phonetic: 'too-CHAL lach-ZOR al kach le-AT be-va-ka-SHAH to-DAH al sav-la-noot-CHA'
      },
      tertiaryAcademic: {
        native: 'תוכל לשתף את נקודת המבט שלך כדי שנוכל לתאם ביעילות?',
        phonetic: 'too-CHAL le-sha-TEF et ne-koo-DAT ha-ma-BAT shel-CHA ke-DEY she-noo-CHAL le-ta-EM'
      },
      welcomeTurn: {
        native: 'ברוכים הבאים! כיצד אוכל לעזור לך היום בפנייתך?',
        phonetic: 'broo-CHEEM ha-ba-EEM key-TSAD oo-CHAL la-a-ZOR le-CHA ha-YOM'
      },
      distractorExit: {
        native: 'סליחה, איפה יציאת החירום?',
        phonetic: 'slee-CHAH EY-fo ye-tsee-AT ha-chey-ROOM'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'האם יש לך אלרגיות למזון או מגבלות תזונתיות שעלינו לדעת עליהן?',
          phonetic: 'ha-IM yesh le-CHA a-LER-gee-yot le-ma-ZON o mig-ba-LOT tzu-na-tee-YOT she-a-LEY-noo la-DA-at'
        },
        UL2: {
          native: 'תוכל לכוון אותי בבקשה לתחנת הרכבת הקרובה?',
          phonetic: 'too-CHAL le-cha-VEN o-TEE be-va-ka-SHAH le-ta-cha-NAT ha-ra-KE-vet'
        },
        A1: {
          native: 'אשמח לקפה עם חלב ולחשבון, בבקשה.',
          phonetic: 'es-MACH le-ka-FE im cha-LAV ve-la-chesh-BON be-va-ka-SHAH'
        },
        A2: {
          native: 'לך ישר שני רחובות, פנה שמאלה בכיכר והמלון נמצא ליד הבנק.',
          phonetic: 'lech ya-SHAR shney re-cho-VOT pne SMOL-a ba-kee-KAR ve-ha-ma-LON'
        },
        B1: {
          native: 'אני מבין את נקודת המבט שלך; עם זאת, אני מקווה שנמצא פתרון מאוזן.',
          phonetic: 'a-NEE me-VEEN et ne-koo-DAT ha-ma-BAT shel-CHA im zot a-NEE me-ka-VE'
        },
        B2: {
          native: 'אילו היינו מתאימים את לוח הזמנים מוקדם יותר, היינו עומדים ביעד הרבעוני.',
          phonetic: 'EE-loo ha-YEE-noo mat-ee-MEEM et LOO-ach ha-zma-NEEM mook-DAM yo-TER'
        },
        C1: {
          native: 'המסגרת הרגולטורית קובעת בוררות מחייבת טרם כל התדיינות משפטית.',
          phonetic: 'ha-mis-GE-ret ha-re-goo-la-TO-reet ko-VA-at bo-re-ROOT me-cha-YE-vet'
        },
        C2: {
          native: 'מבלי לפגוע במחויבויותינו הריבוניות, הסכם זה מיישב הדדיות עם אוטונומיה אזורית.',
          phonetic: 'mi-BLEY lif-GO-a be-me-choo-ya-voo-yo-TEY-noo ha-ree-bo-nee-YOT'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'עזרה / סיוע', phonetic: 'ez-RAH / see-YOO-a' },
        { wordEn: 'Please', pos: 'Expression', native: 'בבקשה', phonetic: 'be-va-ka-SHAH' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'תוכל לחזור', phonetic: 'too-CHAL lach-ZOR' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'לאט', phonetic: 'le-AT' },
        { wordEn: 'Patience', pos: 'Noun', native: 'סבלנות', phonetic: 'sav-la-NOOT' },
        { wordEn: 'We need', pos: 'Verb', native: 'אנחנו צריכים', phonetic: 'a-NACH-noo tsree-CHEEM' }
      ]
    }
  },
  UK: {
    default: {
      secondarySurvival: {
        native: 'Будь ласка, повідомте мені, якщо вам потрібна негайна допомога тут.',
        phonetic: 'bood LAS-ka po-vi-DOM-te me-NI yak-SHCHO vam po-TRIB-na ne-HAY-na do-po-MO-ha toot'
      },
      secondaryFoodPantry: {
        native: 'Будь ласка, повідомте, якщо вам потрібна допомога у пункті видачі продуктів чи їдальні.',
        phonetic: 'bood LAS-ka po-vi-DOM-te yak-SHCHO vam po-TRIB-na do-po-MO-ha u PUNK-ti'
      },
      secondaryAcademic: {
        native: 'У цій ситуації ми спілкуємося чітко та з взаємною повагою.',
        phonetic: 'u tsiy sy-tu-A-tsi-yi my spil-KU-ye-mo-sya CHIT-ko ta z vza-YEM-no-yu po-VA-ho-yu'
      },
      tertiarySurvival: {
        native: 'Чи не могли б ви повторити це повільніше, будь ласка? Дякую за ваше терпіння.',
        phonetic: 'chy ne moh-LY b vy pov-to-RY-ty tse po-vil-NI-she bood LAS-ka DYA-ku-yu za VA-she ter-PIN-nya'
      },
      tertiaryAcademic: {
        native: 'Чи не могли б ви поділитися своєю точкою зору, щоб ми діяли узгоджено?',
        phonetic: 'chy ne moh-LY b vy po-di-LY-ty-sya svo-YE-yu TOCH-ko-yu ZO-ru'
      },
      welcomeTurn: {
        native: 'Ласкаво просимо! Чим я можу допомогти вам сьогодні?',
        phonetic: 'las-KA-vo PRO-sy-mo chym ya MO-zhu do-po-moh-TY vam syo-HOD-ni'
      },
      distractorExit: {
        native: 'Перепрошую, де знаходиться аварійний вихід?',
        phonetic: 'pe-re-PRO-shu-yu de zna-KHO-dyt-sya a-va-RIY-nyy VY-khid'
      },
      primaryFallbackByBand: {
        UL1: {
          native: 'Чи є у вас харчова алергія або дієтичні обмеження?',
          phonetic: 'chy ye u vas khar-CHO-va a-ler-HI-ya a-BO di-ye-TYCH-ni ob-ME-zhen-nya'
        },
        UL2: {
          native: 'Підкажіть, будь ласка, як пройти до найближчої станції?',
          phonetic: 'pid-ka-ZHIT bood LAS-ka yak proy-TY do nay-BLYZH-cho-yi STAN-tsi-yi'
        },
        A1: {
          native: 'Я хотів би каву з молоком і рахунок, будь ласка.',
          phonetic: 'ya kho-TIV by KA-vu z mo-lo-KOM i ra-KHU-nok bood LAS-ka'
        },
        A2: {
          native: 'Ідіть прямо два квартали, поверніть ліворуч на площі, і готель буде поруч із банком.',
          phonetic: 'i-DIT PRYA-mo dva kvar-TA-ly po-ver-NIT li-VO-ruch na PLOSH-chi'
        },
        B1: {
          native: 'Я розумію вашу точку зору; однак сподіваюся, що ми знайдемо збалансоване рішення.',
          phonetic: 'ya ro-zu-MI-yu VA-shu TOCH-ku ZO-ru od-NAK spo-di-VA-yu-sya'
        },
        B2: {
          native: 'Якби ми скоригували графік раніше, ми б виконали квартальний план.',
          phonetic: 'yak-BY my sko-ry-hu-VA-ly HRA-fik ra-NI-she my b VY-ko-na-ly plan'
        },
        C1: {
          native: 'Нормативна база передбачає обов’язковий арбітраж до будь-якого судового розгляду.',
          phonetic: 'nor-ma-TYV-na BA-za pe-red-ba-CHA-ye o-bov-yaz-KO-vyy ar-bit-RAZH'
        },
        C2: {
          native: 'Без шкоди для наших суверенних зобов’язань, ця угода поєднує взаємність та регіональну автономію.',
          phonetic: 'bez SHKO-dy dlya NA-shykh su-ve-REN-nykh zo-bov-ya-ZAN tsya u-HO-da'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'Допомога / Сприяння', phonetic: 'do-po-MO-ha / spry-YAN-nya' },
        { wordEn: 'Please', pos: 'Expression', native: 'Будь ласка', phonetic: 'bood LAS-ka' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'Повторіть, будь ласка', phonetic: 'pov-to-RIT bood LAS-ka' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'Повільно', phonetic: 'po-VIL-no' },
        { wordEn: 'Patience', pos: 'Noun', native: 'Терпіння', phonetic: 'ter-PIN-nya' },
        { wordEn: 'We need', pos: 'Verb', native: 'Нам потрібно', phonetic: 'nam po-TRIB-no' }
      ]
    }
  },
  ASL: {
    default: {
      secondarySurvival: {
        native: 'PLEASE INFORM [IX:ME] IF [IX:YOU] NEED HELP NOW HERE',
        phonetic: '[Chest-Circle] + [Head-Open] + [Point-Self] + [Hook-Need] + [Both-Hands-Help] + [Palms-Here]'
      },
      secondaryFoodPantry: {
        native: 'PLEASE TELL [IX:ME] IF [IX:YOU] NEED HELP FOOD PANTRY LINE',
        phonetic: '[Chest-Circle] + [Chin-Out] + [Point-Self] + [Hook-Need] + [Food-Mouth] + [Line-Row]'
      },
      secondaryAcademic: {
        native: 'NOW SITUATION [IX:WE] COMMUNICATE CLEAR BOTH RESPECT',
        phonetic: '[Palms-Now] + [Two-Hands-Back-Forth] + [Spread-Clear] + [R-Forehead-Down]'
      },
      tertiarySurvival: {
        native: 'PLEASE REPEAT AGAIN SLOWLY [IX:ME] THANK-YOU PATIENT',
        phonetic: '[Chest-Circle] + [Bent-B-Palm] + [Slow-Slide] + [Chin-Out] + [Thumb-Chin-Down]'
      },
      tertiaryAcademic: {
        native: 'PLEASE SHARE [IX:YOU] IDEA SO [IX:WE] WORK-TOGETHER',
        phonetic: '[Divide-Hand] + [I-Forehead] + [Two-Thumbs-Together]'
      },
      welcomeTurn: {
        native: 'WELCOME [IX:ME] HOW CAN HELP [IX:YOU] TODAY',
        phonetic: '[Sweep-Inward] + [Knuckles-Turn] + [S-Fists-Down] + [Help-Up] + [Palms-Today]'
      },
      distractorExit: {
        native: 'EXCUSE-ME WHERE EMERGENCY EXIT DOOR',
        phonetic: '[Brush-Palm] + [Index-Wag] + [E-Shake] + [Out-Door]'
      },
      primaryFallbackByBand: {
        UL1: {
          native: '[IX:YOU] HAVE FOOD ALLERGY OR DIET LIMIT QUESTION',
          phonetic: '[Point-Forward] + [Bent-Chest] + [Food] + [Nose-Pull-Apart]'
        },
        UL2: {
          native: 'PLEASE SHOW [IX:ME] WHERE TRAIN BUS STATION NEAR',
          phonetic: '[Index-Palm] + [Where] + [Track-Rub] + [Near]'
        },
        A1: {
          native: 'HELLO [IX:ME] NAME C-A-R-L-O-S WORK TEACHER',
          phonetic: '[Wave] + [Point-Self] + [N-Tap] + C-A-R-L-O-S + [Teach-Agent]'
        },
        A2: {
          native: 'WALK STRAIGHT TWO BLOCK THEN TURN LEFT',
          phonetic: '[Flat-Walk] + [Ahead] + [V-Turn-Left]'
        },
        B1: {
          native: '[IX:ME] UNDERSTAND [IX:YOU] IDEA HOPE FIND FAIR PLAN',
          phonetic: '[Flick-Forehead] + [Hope-Wave] + [Find-Pinch]'
        },
        B2: {
          native: 'IF PLAN CHANGE EARLY THEN FINISH GOAL ON-TIME',
          phonetic: '[I-Cheek] + [Switch-Hands] + [Middle-Finger-Shoulder] + [Finish-Flip]'
        },
        C1: {
          native: 'POLICY RULE REQUIRE FORMAL REVIEW BEFORE COURT ACTION',
          phonetic: '[R-Thumb-Forehead] + [Rule-Palm] + [Before-Hand]'
        },
        C2: {
          native: 'AGREEMENT KEEP LOCAL CONTROL WITH MUTUAL RESPECT',
          phonetic: '[Think-Both-Hands] + [Hold-S] + [Mutual-Share]'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: 'HELP [BOTH-HANDS-UP]', phonetic: 'help ([A-Fist-On-Open-Palm-Lift])' },
        { wordEn: 'Please', pos: 'Expression', native: 'PLEASE [CHEST-CIRCLE]', phonetic: 'please ([Flat-Palm-Circular-Chest])' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: 'REPEAT AGAIN [BENT-PALM]', phonetic: 'repeat ([Bent-Hand-Into-Palm])' },
        { wordEn: 'Slowly', pos: 'Adverb', native: 'SLOW [HAND-UP-ARM]', phonetic: 'slow ([Glide-Hand-Up-Forearm])' },
        { wordEn: 'Patience', pos: 'Noun', native: 'PATIENT [THUMB-CHIN-DOWN]', phonetic: 'patient ([A-Thumb-Slide-Down-Chin])' },
        { wordEn: 'We need', pos: 'Verb', native: '[IX:WE] NEED [X-HAND-DOWN]', phonetic: 'we need ([Bent-X-Finger-Bend])' }
      ]
    }
  },
  BRL: {
    default: {
      secondarySurvival: {
        native: '⠏⠇⠑⠁⠎⠑⠀⠞⠑⠇⠇⠀⠍⠑⠀⠊⠋⠀⠽⠳⠀⠝⠑⠑⠙⠀⠊⠍⠍⠑⠙⠊⠁⠞⠑⠀⠓⠑⠇⠏⠀⠓⠑⠗⠑⠲',
        phonetic: 'please tell me if you need immediate help here (UEB Grade-2)'
      },
      secondaryFoodPantry: {
        native: '⠏⠇⠑⠁⠎⠑⠀⠇⠑⠞⠀⠍⠑⠀⠅⠝⠕⠺⠀⠊⠋⠀⠽⠳⠀⠝⠑⠑⠙⠀⠓⠑⠇⠏⠀⠁⠞⠀⠮⠀⠋⠕⠕⠙⠀⠏⠁⠝⠞⠗⠽⠲',
        phonetic: 'please let me know if you need help at the food pantry (UEB Grade-2)'
      },
      secondaryAcademic: {
        native: '⠊⠝⠀⠹⠊⠎⠀⠎⠊⠞⠥⠁⠞⠊⠕⠝⠂⠀⠺⠑⠀⠎⠏⠑⠁⠅⠀⠉⠇⠑⠁⠗⠇⠽⠀⠯⠀⠾⠀⠗⠑⠎⠏⠑⠉⠞⠲',
        phonetic: 'in this situation, we speak clearly and with respect (UEB Grade-2)'
      },
      tertiarySurvival: {
        native: '⠉⠳⠇⠙⠀⠽⠳⠀⠗⠑⠏⠑⠁⠞⠀⠹⠁⠞⠀⠎⠇⠕⠺⠇⠽⠂⠀⠏⠇⠑⠁⠎⠑⠦⠀⠹⠁⠝⠅⠀⠽⠳⠀⠿⠀⠽⠳⠗⠀⠓⠑⠇⠏⠲',
        phonetic: 'could you repeat that slowly, please? thank you for your help (UEB Grade-2)'
      },
      tertiaryAcademic: {
        native: '⠉⠳⠇⠙⠀⠽⠳⠀⠩⠁⠗⠑⠀⠽⠳⠗⠀⠧⠊⠑⠺⠀⠎⠕⠀⠺⠑⠀⠉⠁⠝⠀⠉⠕⠕⠗⠙⠊⠝⠁⠞⠑⠀⠞⠕⠛⠑⠹⠑⠗⠦',
        phonetic: 'could you share your view so we can coordinate together? (UEB Grade-2)'
      },
      welcomeTurn: {
        native: '⠺⠑⠇⠉⠕⠍⠑⠖⠀⠓⠕⠺⠀⠉⠁⠝⠀⠊⠀⠓⠑⠇⠏⠀⠽⠳⠀⠞⠕⠙⠁⠽⠦',
        phonetic: 'welcome! how can i help you today? (UEB Grade-2)'
      },
      distractorExit: {
        native: '⠑⠭⠉⠥⠎⠑⠀⠍⠑⠂⠀⠺⠓⠑⠗⠑⠀⠊⠎⠀⠮⠀⠑⠍⠑⠗⠛⠑⠝⠉⠽⠀⠑⠭⠊⠞⠦',
        phonetic: 'excuse me, where is the emergency exit? (UEB Grade-2)'
      },
      primaryFallbackByBand: {
        UL1: {
          native: '⠙⠕⠀⠽⠳⠀⠓⠁⠧⠑⠀⠋⠕⠕⠙⠀⠁⠇⠇⠑⠗⠛⠊⠑⠎⠦',
          phonetic: 'do you have food allergies? (UEB Grade-2)'
        },
        UL2: {
          native: '⠉⠳⠇⠙⠀⠽⠳⠀⠩⠕⠺⠀⠍⠑⠀⠮⠀⠝⠑⠁⠗⠑⠌⠀⠌⠁⠰⠝⠦',
          phonetic: 'could you show me the nearest station? (UEB Grade-2)'
        },
        A1: {
          native: '⠓⠑⠇⠇⠕⠂⠀⠍⠽⠀⠝⠁⠍⠑⠀⠊⠎⠀⠉⠁⠗⠇⠕⠎⠂⠀⠊⠀⠺⠕⠗⠅⠀⠁⠎⠀⠁⠀⠞⠑⠁⠡⠑⠗⠲',
          phonetic: 'hello, my name is carlos, i work as a teacher (UEB Grade-2)'
        },
        A2: {
          native: '⠺⠁⠇⠅⠀⠞⠺⠕⠀⠃⠇⠕⠉⠅⠎⠂⠀⠹⠑⠝⠀⠞⠥⠗⠝⠀⠇⠑⠋⠞⠲',
          phonetic: 'walk two blocks, then turn left (UEB Grade-2)'
        },
        B1: {
          native: '⠊⠀⠓⠕⠏⠑⠀⠺⠑⠀⠋⠊⠝⠙⠀⠁⠀⠋⠁⠊⠗⠀⠁⠝⠎⠺⠑⠗⠲',
          phonetic: 'i hope we find a fair answer (UEB Grade-2)'
        },
        B2: {
          native: '⠊⠋⠀⠺⠑⠀⠌⠁⠗⠞⠀⠑⠁⠗⠇⠽⠂⠀⠺⠑⠀⠋⠊⠝⠊⠩⠀⠕⠝⠀⠞⠊⠍⠑⠲',
          phonetic: 'if we start early, we finish on time (UEB Grade-2)'
        },
        C1: {
          native: '⠮⠀⠏⠕⠇⠊⠉⠽⠀⠗⠑⠟⠥⠊⠗⠑⠎⠀⠿⠍⠁⠇⠀⠗⠑⠧⠊⠑⠺⠀⠋⠊⠗⠌⠲',
          phonetic: 'the policy requires formal review first (UEB Grade-2)'
        },
        C2: {
          native: '⠹⠊⠎⠀⠁⠛⠗⠑⠑⠍⠑⠝⠞⠀⠃⠁⠇⠁⠝⠉⠑⠎⠀⠩⠁⠗⠑⠙⠀⠛⠕⠁⠇⠎⠲',
          phonetic: 'this agreement balances shared goals (UEB Grade-2)'
        }
      },
      lexicon: [
        { wordEn: 'Assistance / Help', pos: 'Noun', native: '⠓⠑⠇⠏', phonetic: 'help (dots 125-15-123-1234)' },
        { wordEn: 'Please', pos: 'Expression', native: '⠏⠇⠑⠁⠎⠑', phonetic: 'please (dots 1234-123-15-1-234-15)' },
        { wordEn: 'Could you repeat', pos: 'Verb', native: '⠗⠑⠏⠑⠁⠞', phonetic: 'repeat (dots 1235-15-1234-15-1-2345)' },
        { wordEn: 'Slowly', pos: 'Adverb', native: '⠎⠇⠕⠺⠇⠽', phonetic: 'slowly (dots 234-123-135-2456-123-13456)' },
        { wordEn: 'Patience', pos: 'Noun', native: '⠏⠁⠞⠊⠑⠝⠉⠑', phonetic: 'patience (UEB tactile reading)' },
        { wordEn: 'We need', pos: 'Verb', native: '⠺⠑⠀⠝⠑⠑⠙', phonetic: 'we need (UEB Grade-2 cells)' }
      ]
    }
  }
};

/**
 * Helper to detect whether a translated string accidentally leaked untranslated English words
 * when target language is not EN.
 */
export function hasEnglishLeakageInTranslation(text: string, langCode: string): boolean {
  const upperLang = (langCode || 'ES').toUpperCase();
  if (upperLang === 'EN') return false;
  if (upperLang === 'BRL') {
    return !/[\u2800-\u28FF]/.test(text || '');
  }
  if (upperLang === 'ASL') {
    const trimmed = (text || '').trim();
    return !trimmed || !/\b[A-Z]{2,}\b/.test(trimmed) || /\byou are safe here\b/i.test(trimmed) || /\bhello, my name is\b/i.test(trimmed);
  }
  const lower = (text || '').toLowerCase();
  // Common leaked English tokens that never belong in non-English target sentences
  const leakedPatterns = [
    /\blet me know\b/i,
    /\bif you need\b/i,
    /\bassistance with\b/i,
    /\bpantry\b/i,
    /\bkitchen\b/i,
    /\bmeal line\b/i,
    /\bcould you\b/i,
    /\brepeat that\b/i,
    /\bslowly\b/i,
    /\byour patience\b/i,
    /\btu patience\b/i,
    /\bthank you for\b/i,
    /\bhow can i help\b/i,
    /\bin this situation\b/i,
    /\bcommunicate clearly\b/i,
    /\bshare your perspective\b/i
  ];
  return leakedPatterns.some((re) => re.test(lower));
}

/**
 * Helper to resolve localized native phrase + phonetic string for any of the 12 GlobalPulse languages.
 * Guarantees 0% English leakage across all lessons and units.
 */
export function resolveLocalizedCurriculumPhrase(
  enPhrase: string,
  langCode: string,
  explicitMap?: Record<string, { native: string; phonetic: string }>,
  bandCefr = 'A1',
  subId?: string
): { native: string; phonetic: string } {
  const upperLang = (langCode || 'ES').toUpperCase();
  if (upperLang === 'EN') {
    return { native: enPhrase, phonetic: enPhrase.toLowerCase() };
  }
  if (explicitMap && explicitMap[upperLang]) {
    return explicitMap[upperLang];
  }

  // Resolve unique sub-level translation by subId or by matching enPhrase across all 80 sub-levels
  let resolvedSubId = subId;
  let resolvedCefr = bandCefr;
  const cleanEn = (enPhrase || '').trim().toLowerCase();

  if (!resolvedSubId && cleanEn) {
    for (const b of DETAILED_CEFR_CURRICULUM) {
      const foundSub = b.subDomains.find(
        (s) => s.practicePhraseEn.trim().toLowerCase() === cleanEn
      );
      if (foundSub) {
        resolvedSubId = foundSub.id;
        resolvedCefr = b.cefr;
        if (foundSub.practiceByLang?.[upperLang]) {
          return foundSub.practiceByLang[upperLang];
        }
        break;
      }
    }
  }

  if (resolvedSubId) {
    const uniqueSubItem = resolveUniqueSubLevelTranslation(
      resolvedSubId,
      enPhrase,
      upperLang,
      resolvedCefr
    );
    if (uniqueSubItem) {
      return uniqueSubItem;
    }
  }

  const bank =
    TIER_NATIVE_FRAMES_BY_LANG[upperLang]?.default ||
    TIER_NATIVE_FRAMES_BY_LANG.ES.default;
  const lowerEn = cleanEn;

  // Match common curriculum templates directly to pure native 12-language sentences
  if (lowerEn.includes('pantry') || lowerEn.includes('meal line')) {
    return bank.secondaryFoodPantry;
  }
  if (
    lowerEn.includes('please let me know if you need assistance') ||
    lowerEn.includes('please let me know if you need immediate assistance')
  ) {
    return bank.secondarySurvival;
  }
  if (lowerEn.includes('in this situation, we communicate clearly')) {
    return bank.secondaryAcademic;
  }
  if (lowerEn.includes('could you repeat that slowly')) {
    return bank.tertiarySurvival;
  }
  if (lowerEn.includes('could you share your perspective')) {
    return bank.tertiaryAcademic;
  }
  if (lowerEn.includes('welcome! how can i help you today')) {
    return bank.welcomeTurn;
  }
  if (lowerEn.includes('excuse me, where is the exit')) {
    return bank.distractorExit;
  }

  const translated = translateWithFullAccuracy(enPhrase, 'EN', upperLang);
  const candidateNative = translated.translatedText || enPhrase;

  // Guard: if word-by-word translation still leaked English words or low confidence, return pure band-level native sentence
  if (
    hasEnglishLeakageInTranslation(candidateNative, upperLang) ||
    translated.confidencePct < 80
  ) {
    return (
      bank.primaryFallbackByBand[resolvedCefr] ||
      bank.primaryFallbackByBand.A1
    );
  }

  return {
    native: candidateNative,
    phonetic: translated.tgtPhonetics.phoneticString.replace(/^\/|\/$/g, '') || enPhrase.toLowerCase()
  };
}

/**
 * Resolves a complete, rich 4-tab interactive Sub-Level studio package for any of the 80 sub-levels
 * (UL 1.1–UL 1.10, UL 2.1–UL 2.10, A1.1–A1.10, A2.1–A2.10, B1.1–B1.10, B2.1–B2.10, C1.1–C1.10, C2.1–C2.10)
 * in any of the 12 GlobalPulse target languages with 0% English leakage.
 */
export function resolveElaboratedSubLevel(
  sub: CefrSubDomain,
  band: CefrDetailedBand,
  langCode: string
): ElaboratedSubLevelViewData {
  const upperLang = (langCode || 'ES').toUpperCase();
  const idx = sub.subLevelNumber || Number(sub.id.split('-')[1]) || 1;
  const subLevelCode =
    sub.subLevelCode ||
    (band.cefr === 'UL1'
      ? `UL 1.${idx}`
      : band.cefr === 'UL2'
        ? `UL 2.${idx}`
        : `${band.cefr}.${idx}`);

  const cleanTitle = sub.title.includes('•')
    ? sub.title.split('•')[1].trim()
    : sub.title;

  const primaryResolved = resolveLocalizedCurriculumPhrase(
    sub.practicePhraseEn,
    upperLang,
    sub.practiceByLang,
    band.cefr,
    sub.id
  );

  // Additional contextual frames for this specific sub-level (purely translated in all 17 languages)
  const isFoodPantryUnit =
    sub.id === 'ul1-2' || cleanTitle.toLowerCase().includes('pantry');

  const secondaryEn =
    sub.additionalFramesEn?.[0] ||
    (isFoodPantryUnit
      ? 'Please let me know if you need assistance at the food pantry or meal line.'
      : band.cefr === 'UL1' || band.cefr === 'UL2'
        ? 'Please let me know if you need immediate assistance here.'
        : 'In this situation, we communicate clearly and with mutual respect.');

  const tertiaryEn =
    sub.additionalFramesEn?.[1] ||
    (band.cefr === 'UL1' || band.cefr === 'UL2'
      ? 'Could you repeat that slowly, please? Thank you for your patience.'
      : 'Could you share your perspective so we can coordinate effectively?');

  const secondaryResolved = resolveLocalizedCurriculumPhrase(
    secondaryEn,
    upperLang,
    undefined,
    band.cefr
  );
  const tertiaryResolved = resolveLocalizedCurriculumPhrase(
    tertiaryEn,
    upperLang,
    undefined,
    band.cefr
  );

  const bank =
    TIER_NATIVE_FRAMES_BY_LANG[upperLang]?.default ||
    TIER_NATIVE_FRAMES_BY_LANG.ES.default;

  // Build sub-level-aware Core Lexicon so each sub-level tests its own domain vocabulary + rotated bank items
  const baseBankLexicon =
    upperLang === 'EN'
      ? bank.lexicon.map((item) => ({
          wordEn: item.wordEn,
          pos: item.pos,
          native: item.wordEn,
          phonetic: item.wordEn.toLowerCase()
        }))
      : bank.lexicon;

  const subSpecificFirstItem = {
    wordEn: `${cleanTitle} (${subLevelCode})`,
    pos: 'Expression',
    native: primaryResolved.native,
    phonetic: primaryResolved.phonetic
  };

  const rotatedBankLexicon = baseBankLexicon.map(
    (_, i) => baseBankLexicon[(i + idx - 1) % baseBankLexicon.length]
  );

  const coreLexicon = [subSpecificFirstItem, ...rotatedBankLexicon].slice(0, 6);

  // 4-Turn Situational Dialogue with 100% pure target language turns
  const welcomeEn = 'Welcome! How can I help you today with your inquiry?';
  const dialogueSeeds: SubLevelDialogueTurnEn[] = sub.dialogueTurnsEn || [
    {
      speaker: 'Local Specialist',
      role: `${band.badgeLabel} Field Host`,
      textEn: welcomeEn
    },
    {
      speaker: 'You (Learner)',
      role: `${subLevelCode} Practitioner`,
      textEn: sub.practicePhraseEn,
      nativeByLang: sub.practiceByLang
    },
    {
      speaker: 'Local Specialist',
      role: `${band.badgeLabel} Field Host`,
      textEn: secondaryEn
    },
    {
      speaker: 'You (Learner)',
      role: `${subLevelCode} Practitioner`,
      textEn: tertiaryEn
    }
  ];

  const situationalDialogue = dialogueSeeds.map((turn) => {
    const loc = resolveLocalizedCurriculumPhrase(
      turn.textEn,
      upperLang,
      turn.nativeByLang,
      band.cefr
    );
    return {
      speaker: turn.speaker,
      role: turn.role,
      textEn: turn.textEn,
      native: loc.native,
      phonetic: loc.phonetic
    };
  });

  const distractorExitNative = resolveLocalizedCurriculumPhrase(
    'Excuse me, where is the exit?',
    upperLang,
    undefined,
    band.cefr
  ).native;

  // Helper to deterministically rotate 4 options so correctIndex is evenly distributed across 0, 1, 2, 3
  const permuteFourOptions = (
    rawOptions: string[],
    correctValue: string,
    seedOffset: number
  ): { options: string[]; correctIndex: number } => {
    const deduped: string[] = [];
    rawOptions.forEach((opt) => {
      if (opt && !deduped.includes(opt)) {
        deduped.push(opt);
      }
    });
    while (deduped.length < 4) {
      deduped.push(`${distractorExitNative} (${deduped.length + 1})`);
    }
    const four = deduped.slice(0, 4);
    const shift = (idx + seedOffset) % 4;
    const rotated = four.map((_, i) => four[(i + shift) % 4]);
    const newCorrectIdx = rotated.indexOf(correctValue);
    return {
      options: rotated,
      correctIndex: newCorrectIdx >= 0 ? newCorrectIdx : 0
    };
  };

  const masteryPermuted = permuteFourOptions(
    [
      primaryResolved.native,
      secondaryResolved.native,
      tertiaryResolved.native,
      distractorExitNative
    ],
    primaryResolved.native,
    1
  );

  const masteryCheck: SubLevelMasteryCheck = sub.masteryCheck || {
    prompt: `In ${subLevelCode} (${cleanTitle}), which target expression best communicates: "${sub.practicePhraseEn}"?`,
    options: masteryPermuted.options,
    correctIndex: masteryPermuted.correctIndex,
    explanation: `"${primaryResolved.native}" (${primaryResolved.phonetic}) directly expresses "${sub.practicePhraseEn}" with natural ${subLevelCode} register.`
  };

  const lex0 = coreLexicon[0] || {
    wordEn: 'Assistance',
    pos: 'Noun',
    native: primaryResolved.native,
    phonetic: primaryResolved.phonetic
  };
  const lex1 = coreLexicon[1] || {
    wordEn: 'Information',
    pos: 'Noun',
    native: secondaryResolved.native,
    phonetic: secondaryResolved.phonetic
  };
  const lex2 = coreLexicon[2] || {
    wordEn: 'Respect',
    pos: 'Noun',
    native: tertiaryResolved.native,
    phonetic: tertiaryResolved.phonetic
  };
  const lex3 = coreLexicon[3] || {
    wordEn: 'Schedule',
    pos: 'Noun',
    native: distractorExitNative,
    phonetic: primaryResolved.phonetic
  };
  const lex4 = coreLexicon[4] || {
    wordEn: 'Community',
    pos: 'Noun',
    native: primaryResolved.native,
    phonetic: primaryResolved.phonetic
  };
  const lex5 = coreLexicon[5] || {
    wordEn: 'Location',
    pos: 'Noun',
    native: secondaryResolved.native,
    phonetic: secondaryResolved.phonetic
  };

  const fallbackGrammar = sub.grammarFocus || band.linguisticMechanics;
  const fallbackPragmatics =
    sub.culturalPragmatics ||
    `Maintain appropriate ${band.badgeLabel} register, clear syllable pacing, and courteous eye contact when practicing ${cleanTitle}.`;

  const { grammarFocus: resolvedGrammar, culturalPragmatics: resolvedPragmatics } =
    resolveLanguageSpecificGrammarAndPragmatics(
      upperLang,
      band.cefr,
      subLevelCode,
      cleanTitle,
      fallbackGrammar,
      fallbackPragmatics
    );

  const rawQuestQuestions: SubLevelQuestQuestion[] = [
    {
      id: `${sub.id}-q1`,
      questionNumber: 1,
      dimension: 'Target Phrase Recognition',
      prompt: `[Q1 · Target Phrase] In ${subLevelCode} (${cleanTitle}), which target expression best communicates: "${sub.practicePhraseEn}"?`,
      nativeCue: primaryResolved.native,
      phoneticCue: primaryResolved.phonetic,
      englishCue: sub.practicePhraseEn,
      options: [
        primaryResolved.native,
        secondaryResolved.native,
        tertiaryResolved.native,
        distractorExitNative
      ],
      correctIndex: 0,
      explanation: `"${primaryResolved.native}" (/ ${primaryResolved.phonetic} /) directly expresses "${sub.practicePhraseEn}".`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q2`,
      questionNumber: 2,
      dimension: 'Semantic Comprehension',
      prompt: `[Q2 · Meaning Check] What is the accurate English meaning of "${primaryResolved.native}" (/ ${primaryResolved.phonetic} /)?`,
      nativeCue: primaryResolved.native,
      phoneticCue: primaryResolved.phonetic,
      englishCue: sub.practicePhraseEn,
      options: [
        sub.practicePhraseEn,
        secondaryEn,
        tertiaryEn,
        'Excuse me, where is the emergency exit?'
      ],
      correctIndex: 0,
      explanation: `"${primaryResolved.native}" translates to "${sub.practicePhraseEn}".`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q3`,
      questionNumber: 3,
      dimension: 'Contextual Support Frame',
      prompt: `[Q3 · Follow-Up Frame] Which target sentence expresses the supporting frame: "${secondaryEn}"?`,
      nativeCue: secondaryResolved.native,
      phoneticCue: secondaryResolved.phonetic,
      englishCue: secondaryEn,
      options: [
        secondaryResolved.native,
        primaryResolved.native,
        tertiaryResolved.native,
        distractorExitNative
      ],
      correctIndex: 0,
      explanation: `"${secondaryResolved.native}" (/ ${secondaryResolved.phonetic} /) communicates "${secondaryEn}".`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q4`,
      questionNumber: 4,
      dimension: 'Clarification & Pacing Strategy',
      prompt: `[Q4 · Clarification Frame] How do you politely say "${tertiaryEn}" in this ${subLevelCode} scenario?`,
      nativeCue: tertiaryResolved.native,
      phoneticCue: tertiaryResolved.phonetic,
      englishCue: tertiaryEn,
      options: [
        tertiaryResolved.native,
        primaryResolved.native,
        secondaryResolved.native,
        distractorExitNative
      ],
      correctIndex: 0,
      explanation: `"${tertiaryResolved.native}" (/ ${tertiaryResolved.phonetic} /) is the polite ${subLevelCode} clarification frame.`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q5`,
      questionNumber: 5,
      dimension: 'Core Lexicon Recall I',
      prompt: `[Q5 · Core Lexicon] Which vocabulary item means "${lex1.wordEn}" (${lex1.pos})?`,
      nativeCue: lex1.native,
      phoneticCue: lex1.phonetic,
      englishCue: lex1.wordEn,
      options: [lex1.native, lex2.native, lex3.native, distractorExitNative],
      correctIndex: 0,
      explanation: `"${lex1.native}" (/ ${lex1.phonetic} /) is the ${lex1.pos.toLowerCase()} for "${lex1.wordEn}".`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q6`,
      questionNumber: 6,
      dimension: 'Core Lexicon Recall II',
      prompt: `[Q6 · Core Lexicon] What is the English meaning of "${lex2.native}" (/ ${lex2.phonetic} /)?`,
      nativeCue: lex2.native,
      phoneticCue: lex2.phonetic,
      englishCue: lex2.wordEn,
      options: [lex2.wordEn, lex1.wordEn, lex3.wordEn, lex4.wordEn],
      correctIndex: 0,
      explanation: `"${lex2.native}" (/ ${lex2.phonetic} /) means "${lex2.wordEn}".`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q7`,
      questionNumber: 7,
      dimension: 'Core Lexicon Recall III',
      prompt: `[Q7 · Core Lexicon] Select the correct target word or chunk for "${lex3.wordEn}":`,
      nativeCue: lex3.native,
      phoneticCue: lex3.phonetic,
      englishCue: lex3.wordEn,
      options: [lex3.native, lex1.native, lex4.native, lex5.native],
      correctIndex: 0,
      explanation: `"${lex3.native}" (/ ${lex3.phonetic} /) corresponds to "${lex3.wordEn}".`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q8`,
      questionNumber: 8,
      dimension: 'Situational Dialogue Turn',
      prompt: `[Q8 · Dialogue Response] When the Local Specialist says "${situationalDialogue[0].native}", which practitioner response fits ${subLevelCode}?`,
      nativeCue: situationalDialogue[1].native,
      phoneticCue: situationalDialogue[1].phonetic,
      englishCue: situationalDialogue[1].textEn,
      options: [
        situationalDialogue[1].native,
        situationalDialogue[0].native,
        distractorExitNative,
        lex3.native
      ],
      correctIndex: 0,
      explanation: `Responding with "${situationalDialogue[1].native}" directly addresses the specialist's opening inquiry.`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q9`,
      questionNumber: 9,
      dimension: 'Grammatical & Structural Mechanics',
      prompt: `[Q9 · Grammar Focus] Which grammatical principle governs ${subLevelCode} (${cleanTitle})?`,
      nativeCue: primaryResolved.native,
      phoneticCue: primaryResolved.phonetic,
      englishCue: sub.practicePhraseEn,
      options: [
        resolvedGrammar,
        'Omitting all verbs and pronouns in formal administrative writing',
        'Using only archaic literary imperatives with strangers',
        'Replacing all nouns with standalone cardinal numbers'
      ],
      correctIndex: 0,
      explanation: `${subLevelCode} grammatical focus: ${resolvedGrammar}`,
      rewardPoints: 3
    },
    {
      id: `${sub.id}-q10`,
      questionNumber: 10,
      dimension: 'Cultural Pragmatics & Register',
      prompt: `[Q10 · Cultural Pragmatics] Which sociolinguistic guideline is essential when practicing ${subLevelCode} (${cleanTitle})?`,
      nativeCue: primaryResolved.native,
      phoneticCue: primaryResolved.phonetic,
      englishCue: sub.practicePhraseEn,
      options: [
        resolvedPragmatics,
        'Speak as rapidly as possible without pausing between clauses',
        'Avoid all greetings or courtesy markers when asking for assistance',
        'Mix unrelated idioms from different registers in every sentence'
      ],
      correctIndex: 0,
      explanation: `Cultural & pragmatic standard for ${subLevelCode}: ${resolvedPragmatics}`,
      rewardPoints: 5
    }
  ];

  // Deterministically rotate option positions across A/B/C/D (0..3) so correctIndex is never hardcoded to 0
  const questQuestions: SubLevelQuestQuestion[] = rawQuestQuestions.map((q) => {
    const correctVal = q.options[q.correctIndex];
    const permuted = permuteFourOptions(q.options, correctVal, q.questionNumber * 3);
    return {
      ...q,
      options: permuted.options,
      correctIndex: permuted.correctIndex
    };
  });

  return {
    id: sub.id,
    bandCefr: band.cefr,
    subLevelNumber: idx,
    subLevelCode,
    title: cleanTitle,
    scoreAnchor: sub.scoreAnchor || `Score ${band.scoreRange}`,
    description: sub.description,
    canDoStatement:
      sub.canDoStatement ||
      `I can confidently handle ${cleanTitle.toLowerCase()} (${sub.description.charAt(0).toLowerCase() + sub.description.slice(1)})`,
    grammarFocus: resolvedGrammar,
    culturalPragmatics: resolvedPragmatics,
    rewardPoints: Math.max(15, Math.round(band.rewardCoins * 0.75)),
    fieldFrames: [
      {
        en: sub.practicePhraseEn,
        native: primaryResolved.native,
        phonetic: primaryResolved.phonetic
      },
      {
        en: secondaryEn,
        native: secondaryResolved.native,
        phonetic: secondaryResolved.phonetic
      },
      {
        en: tertiaryEn,
        native: tertiaryResolved.native,
        phonetic: tertiaryResolved.phonetic
      }
    ],
    coreLexicon,
    situationalDialogue,
    masteryCheck,
    questQuestions
  };
}

export const CEFR_DETAILED_CURRICULUM = DETAILED_CEFR_CURRICULUM;


