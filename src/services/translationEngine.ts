import { SUPPLEMENTAL_POS_TEMPLATES } from '../data/alphabetAndLexiconData';
import { GLOBAL_PULSE_COUNTRIES } from '../data/globalPulseData';
import {
  generatePhoneticGuide,
  LANGUAGES,
  PhoneticBreakdown,
  toUnicodeBraille
} from '../data/unlEngine';

export interface EnhancedTranslationResult {
  sourceText: string;
  normalizedSourceText: string;
  translatedText: string;
  srcLang: string;
  tgtLang: string;
  engineUsed: 'apertium' | 'bergamot' | 'freedict';
  latencyMs: string;
  matchedMorphemes: number;
  totalMorphemes: number;
  confidencePct: number;
  srcPhonetics: PhoneticBreakdown;
  tgtPhonetics: PhoneticBreakdown;
  srcBrailleUnicode: string;
  brailleUnicode: string;
  clauseBreakdown: Array<{ src: string; tgt: string; phon: string }>;
}

// Comprehensive phrase dictionary covering greetings, travel, finance, medical, daily life, and Screenshot 1 examples
export const MASTER_PHRASE_CORPUS: Record<
  string,
  {
    translations: Record<string, string>;
    phonetics: Record<string, { phonetic: string; ipa: string; tone: string }>;
  }
> = {
  'hello how are you': {
    translations: {
      EN: 'Hello, how are you?',
      ES: '¡Hola! ¿Cómo estás?',
      FR: 'Bonjour, comment allez-vous ?',
      DE: 'Hallo, wie geht es Ihnen?',
      IT: 'Ciao, come stai?',
      PT: 'Olá, como está você?',
      JA: 'こんにちは、お元気ですか？',
      KO: '안녕하세요, 어떻게 지내세요?',
      ZH: '你好，你最近怎么样？',
      AR: 'مرحباً، كيف حالك؟',
      HI: 'नमस्ते, आप कैसे हैं?',
      RU: 'Здравствуйте, как ваши дела?',
      UK: 'Привіт, як ваші справи?',
      NL: 'Hallo, hoe gaat het met u?',
      HE: 'שלום, מה שלומך?',
      ASL: '[HELLO] [HOW] [IX-YOU] (brow-raise)'
    },
    phonetics: {
      EN: { phonetic: '/heh-LOH, how ahr YOO/', ipa: '[hə.ˈloʊ haʊ ɑɹ juː]', tone: 'Warm greeting rise on -LOH, natural inquiry on YOO ↗' },
      ES: { phonetic: '/OH-lah! KOH-moh ehs-TAHS/', ipa: '[ˈo.la ˈko.mo es.ˈtas]', tone: 'Warm rise on OH-lah, rising question peak on -TAHS ↗' },
      FR: { phonetic: '/bohn-ZHOOR, koh-mahn ta-leh VOO/', ipa: '[bɔ̃.ʒuʁ kɔ.mɑ̃ ta.le vu]', tone: 'Smooth French liaison between comment-allez ↗' },
      DE: { phonetic: '/HAH-loh, vee GAYT ehs EE-nen/', ipa: '[ˈha.lo viː ˈɡeːt ɛs ˈiː.nən]', tone: 'Crisp stress on GAYT and EE-nen ↗' },
      IT: { phonetic: '/CHOW, KOH-meh STAH-ee/', ipa: '[ˈtʃa.o ˈko.me ˈsta.i]', tone: 'Warm Italian cadence with rise on STAH-ee ↗' },
      PT: { phonetic: '/oh-LAH, KOH-moo ish-TAH voh-SEH/', ipa: '[o.ˈla ˈko.mu iʃ.ˈta vo.ˈse]', tone: 'Warm Lusophone rise on -LAH and -SEH ↗' },
      JA: { phonetic: '/kon-ni-chi-WA, o-GEN-ki de-su KA/', ipa: '[koɲ.ɲi.tɕi.wa o.ɡeŋ.kʲi de.sɯ ka]', tone: 'Mora-timed flat contour with polite rise on final KA ↗' },
      KO: { phonetic: '/an-nyeong-ha-SE-yo, eo-TTEO-ke ji-nae-SE-yo/', ipa: '[an.njʌŋ.ha.se.jo ʌ.t͈ʌ.kʰe tɕi.nɛ.se.jo]', tone: 'Polite honorific rising cadence on -se-yo ↗' },
      ZH: { phonetic: '/nǐ-hǎo (T2-T3), nǐ zuì-jìn zěn-me-yàng (T3-T4)/', ipa: '[ni˧˥ xaʊ˨˩˦ ni˨˩ tsweɪ˥˩ tɕin˥˩ tsən˨˩.mɤ jaŋ˥˩]', tone: 'Tone 3 sandhi on nǐ-hǎo; falling cadence on -yàng' },
      AR: { phonetic: '/MAR-ha-ban, KAY-fa HAA-lu-ka/', ipa: '[ˈmar.ħa.ban ˈkaj.fa ˈħaː.lu.ka]', tone: 'Clear pharyngeal HAA with long vowel hold' },
      HI: { phonetic: '/na-mas-TEH, AAP KAI-se HAIN/', ipa: '[nə.məs.ˈt̪eː aːp ˈkɛː.seː ɦɛ̃ː]', tone: 'Respectful rising inquiry on KAI-se HAIN ↗' },
      RU: { phonetic: '/ZDRAH-stvooy-tye, KAHK VAH-shy dee-LAH/', ipa: '[ˈzdrast.vʊj.tʲe kak ˈva.ʂɨ dʲɪ.ˈla]', tone: 'Polite plural address with stress on ZDRAH- and -LAH' },
      UK: { phonetic: '/pry-VIT, YAK VA-shi SPRA-vy/', ipa: '[prɪ.ˈʋit jak ˈʋa.ʃi ˈspra.ʋɪ]', tone: 'Crisp palatalized -VIT and stressed SPRA-vy' },
      NL: { phonetic: '/HAH-loh, hoo KHAHT het met OO/', ipa: '[ˈɦɑ.loː ɦu ˈɣaːt ɦɛt mɛt y]', tone: 'Soft Dutch velar /ɣ/ in KHAHT with polite rise ↗' },
      HE: { phonetic: '/sha-LOM, MAH shlom-KHA/', ipa: '[ʃa.ˈlom ma ʃlom.ˈχa]', tone: 'Ultimate stress (Milra) on -LOM and -KHA ↗' },
      ASL: { phonetic: '/SIGN: Salute-HELLO → Roll-Hands-HOW → Point-YOU/', ipa: '[NMM: Eyebrows Raised + Warm Nod]', tone: 'Hold index point [IX-YOU] with raised eyebrows' }
    }
  },
  'hi how are you': {
    translations: {
      EN: 'Hi, how are you?',
      ES: '¡Hola! ¿Cómo estás?',
      FR: 'Salut, comment ça va ?',
      DE: 'Hi, wie geht’s dir?',
      IT: 'Ciao, come va?',
      PT: 'Oi, tudo bem?',
      JA: 'やあ、元気ですか？',
      KO: '안녕, 어떻게 지내세요?',
      ZH: '嗨，你好吗？',
      AR: 'أهلاً، كيف حالك؟',
      HI: 'नमस्ते, क्या हाल है?',
      RU: 'Привет, как дела?',
      UK: 'Привіт, як справи?',
      NL: 'Hoi, hoe gaat het?',
      HE: 'היי, מה שלומך?',
      ASL: '[HI] [HOW] [IX-YOU] (brow-raise)'
    },
    phonetics: {
      EN: { phonetic: '/hahy, how ahr YOO/', ipa: '[haɪ haʊ ɑɹ juː]', tone: 'Rising-falling friendly greeting contour' },
      ES: { phonetic: '/OH-lah! KOH-moh ehs-TAHS/', ipa: '[ˈo.la ˈko.mo es.ˈtas]', tone: 'Warm rise on OH-lah, rising question peak on -TAHS ↗' },
      FR: { phonetic: '/sa-LU, koh-mahn sa VAH/', ipa: '[sa.ly kɔ.mɑ̃ sa va]', tone: 'Final syllable elongation on -LU and VAH ↗' },
      DE: { phonetic: '/HAHY, vee GAYTS deer/', ipa: '[haɪ viː ɡeːts diːɐ̯]', tone: 'Casual stress on GAYTS ↗' },
      IT: { phonetic: '/CHOW, KOH-meh VAH/', ipa: '[ˈtʃa.o ˈko.me ˈva]', tone: 'Friendly rising cadence on VAH ↗' },
      PT: { phonetic: '/OY, TOO-doo BAYNG/', ipa: '[oj ˈtu.du ˈbɐ̃j]', tone: 'Warm nasalized rise on BAYNG ↗' },
      JA: { phonetic: '/YAA, GEN-ki de-su KA/', ipa: '[jaː ɡeŋ.kʲi de.sɯ ka]', tone: 'Friendly rising intonation on KA ↗' },
      KO: { phonetic: '/an-nyeong, eo-TTEO-ke ji-nae-SE-yo/', ipa: '[an.njʌŋ ʌ.t͈ʌ.kʰe tɕi.nɛ.se.jo]', tone: 'Polite rising cadence on final -yo ↗' },
      ZH: { phonetic: '/haī (T1), nǐ (T2) hǎo (T3) ma (T0)/', ipa: '[xaɪ˥ ni˧˥ xaʊ˨˩˦ ma]', tone: 'Tone 3 sandhi: nǐ shifts to rising 2nd tone before hǎo' },
      AR: { phonetic: '/AH-lan, KAY-fa HAA-lu-ka/', ipa: '[ˈʔah.lan ˈkaj.fa ˈħaː.lu.ka]', tone: 'Emphatic pharyngeal HAA with long vowel hold' },
      HI: { phonetic: '/na-mas-TEH, KYAA HAAL HAI/', ipa: '[nə.məs.ˈt̪eː kjaː ɦaːl ɦɛː]', tone: 'Warm conversational Hindi greeting' },
      RU: { phonetic: '/pree-VYET, KAHK dee-LAH/', ipa: '[prʲɪ.ˈvʲet kak dʲɪ.ˈla]', tone: 'Palatalized -VYET, rising-falling stress on -LAH' },
      UK: { phonetic: '/pry-VIT, YAK SPRA-vy/', ipa: '[prɪ.ˈʋit jak ˈspra.ʋɪ]', tone: 'Crisp palatalized -VIT and clear stressed SPRA-' },
      NL: { phonetic: '/HOY, hoo KHAHT het/', ipa: '[ɦɔi ɦu ˈɣaːt ɦɛt]', tone: 'Warm casual Dutch cadence ↗' },
      HE: { phonetic: '/ha-EE, MAH shlom-KHA/', ipa: '[haj ma ʃlom.ˈχa]', tone: 'Final-syllable stress (Milra) on -KHA ↗' },
      ASL: { phonetic: '/SIGN: Salute-HI → Roll-Hands-HOW → Point-YOU/', ipa: '[NMM: Eyebrows Raised + Forward Lean]', tone: 'Hold final index point [IX-YOU] with raised brows' }
    }
  },
  'where is the water': {
    translations: {
      EN: 'Where is the water?',
      ES: '¿Dónde está el agua?',
      FR: 'Où est l’eau ?',
      DE: 'Wo ist das Wasser?',
      IT: 'Dov’è l’acqua?',
      PT: 'Onde está a água?',
      JA: '水はどこですか？',
      KO: '물이 어디에 있습니까?',
      ZH: '水在哪里？',
      AR: 'أين الماء؟',
      HI: 'पानी कहाँ है?',
      RU: 'Где находится вода?',
      UK: 'Де знаходиться вода?',
      NL: 'Waar is het water?',
      HE: 'איפה המים?',
      ASL: '[WATER] [WHERE?] (brow-furrow)'
    },
    phonetics: {
      EN: { phonetic: '/WEHR iz thuh WAW-ter/', ipa: '[wɛɹ ɪz ðə ˈwɔ.tɚ]', tone: 'WH-question falling pitch on WAW-ter ↘' },
      ES: { phonetic: '/DOHN-deh ehs-TAH ehl AH-gwah/', ipa: '[ˈdon.de es.ˈta el ˈa.ɣwa]', tone: 'Primary stress on DOHN-, -TAH, and AH-gwah' },
      FR: { phonetic: '/OO eh LOH/', ipa: '[u ɛ lo]', tone: 'Smooth vowel liaison across 3 open syllables' },
      DE: { phonetic: '/VOH ist dahs VAH-ser/', ipa: '[voː ɪst das ˈva.sɐ]', tone: 'Root stress on VOH and VAH-ser' },
      IT: { phonetic: '/doh-VEH LAHK-kwah/', ipa: '[do.ˈvɛ ˈlak.kwa]', tone: 'Geminate velar stop in LAHK-kwah' },
      PT: { phonetic: '/OHN-jee ish-TAH ah AH-gwah/', ipa: '[ˈõ.dʒi iʃ.ˈta a ˈa.ɡwɐ]', tone: 'Clear open stress on AH-gwah' },
      JA: { phonetic: '/mi-ZU wa DO-ko de-su KA/', ipa: '[mʲi.zɯ wa do.ko de.sɯ ka]', tone: 'High-Low accent on DO-ko with question rise KA ↗' },
      KO: { phonetic: '/MU-ri eo-DI-eh eet-SEUM-ni-kka/', ipa: '[mu.ɾi ʌ.di.e it.s͈ɯm.ni.k͈a]', tone: 'Formal interrogative rise on -kka ↗' },
      ZH: { phonetic: '/shuǐ (T3) zài (T4) nǎ (T2) lǐ (T3)/', ipa: '[ʂweɪ˨˩˦ tsaɪ˥˩ na˧˥ li˨˩˦]', tone: 'Dipping shuǐ followed by sharp falling zài' },
      AR: { phonetic: '/AY-na al-MAA/', ipa: '[ˈʔaj.na al.ˈmaːʔ]', tone: 'Long stressed -MAA with glottal closure' },
      HI: { phonetic: '/PAA-nee ka-HAAN HAI/', ipa: '[ˈpaː.niː kə.ˈɦaːⁿ ɦɛː]', tone: 'Clear nasalized ka-HAAN' },
      RU: { phonetic: '/GDYEH na-KHO-deet-sya vah-DAH/', ipa: '[ɡdʲe nɐ.ˈxo.dʲɪt.sə vɐ.ˈda]', tone: 'Unstressed "o" in voda sounds like /a/ (vah-DAH)' },
      UK: { phonetic: '/DEH zna-KHO-dyt-sya vo-DAH/', ipa: '[dɛ znɑ.ˈxɔ.dɪtʲ.sʲɑ wɔ.ˈdɑ]', tone: 'Clear /o/ vowel retained in vo-DAH' },
      NL: { phonetic: '/VAHR is het VAH-ter/', ipa: '[ʋaːr ɪs ɦɛt ˈʋaː.tər]', tone: 'Long open /aː/ vowel on VAHR and VAH-ter' },
      HE: { phonetic: '/EY-fo ha-MA-yeem/', ipa: '[ˈej.fo ha.ˈma.jim]', tone: 'Penultimate stress on EY-fo and MA-yeem' },
      ASL: { phonetic: '/SIGN: W-Hand-Chin-WATER → Shake-Palms-WHERE/', ipa: '[NMM: Furrowed Brows + Head Shake]', tone: 'Furrow eyebrows on WH-question [WHERE?]' }
    }
  },
  'thank you my friend': {
    translations: {
      EN: 'Thank you, my friend!',
      ES: '¡Gracias, mi amigo!',
      FR: 'Merci, mon ami !',
      DE: 'Danke schön, mein Freund!',
      IT: 'Grazie, amico mio!',
      PT: 'Obrigado, meu amigo!',
      JA: 'ありがとう、私の友人！',
      KO: '고마워요, 내 친구!',
      ZH: '谢谢你，我的朋友！',
      AR: 'شكراً يا صديقي!',
      HI: 'धन्यवाद, मेरे दोस्त!',
      RU: 'Спасибо, мой друг!',
      UK: 'Дякую, мій друже!',
      NL: 'Dank je wel, mijn vriend!',
      HE: 'תודה, חבר שלי!',
      ASL: '[THANK-YOU] [POSS-MY] [FRIEND] (warm-nod)'
    },
    phonetics: {
      EN: { phonetic: '/THANGK yoo, mahy FREND/', ipa: '[θæŋk juː maɪ fɹɛnd]', tone: 'Warm falling gratitude contour ↘' },
      ES: { phonetic: '/GRAH-syahs, mee ah-MEE-goh/', ipa: '[ˈɡɾa.sjas mi a.ˈmi.ɣo]', tone: 'Crisp tapped R in GRAH- and stressed -MEE-' },
      FR: { phonetic: '/mehr-SEE, mohn-na-MEE/', ipa: '[mɛʁ.si mɔ̃.na.mi]', tone: 'Nasal liaison linking mon + ami → mohn-na-MEE' },
      DE: { phonetic: '/DAHN-kuh shurn, mahyn FROYNT/', ipa: '[ˈdaŋ.kə ʃøːn maɪn fʁɔʏnt]', tone: 'Warm rounded vowel in shurn and final devoiced FROYNT' },
      IT: { phonetic: '/GRAHT-syeh, ah-MEE-koh MEE-oh/', ipa: '[ˈɡrat.tsje a.ˈmi.ko ˈmi.o]', tone: 'Warm Italian cadence on MEE-oh' },
      PT: { phonetic: '/oh-bree-GAH-doo, meh-oo ah-MEE-goo/', ipa: '[o.bɾi.ˈɣa.du mew a.ˈmi.ɡu]', tone: 'Warm Lusophone gratitude contour' },
      JA: { phonetic: '/a-RI-ga-toh, wa-ta-shi no YOO-jin/', ipa: '[a.ɾʲi.ɡa.toː wa.ta.ɕi no jɯː.dʑiɴ]', tone: 'Pitch peak on -RI- and long vowel -toh' },
      KO: { phonetic: '/go-MA-wo-yo, nae CHIN-gu/', ipa: '[ko.ma.wʌ.jo nɛ tɕʰin.ɡu]', tone: 'Warm polite -yo ending with aspirated CHIN-' },
      ZH: { phonetic: '/xiè-xie (T4-T0) nǐ (T3), wǒ-de péng-you (T2-T0)/', ipa: '[ɕjɛ˥˩.ɕjɛ ni˨˩˦ wɔ˨˩.dɤ pʰɤŋ˧˥.joʊ]', tone: 'Falling xiè followed by neutral light second syllable' },
      AR: { phonetic: '/SHUK-ran yaa sa-DEE-qee/', ipa: '[ˈʃuk.ran jaː sˤa.ˈdiː.qiː]', tone: 'Emphatic sˤ in sa-DEE-qee with long -EE- vowels' },
      HI: { phonetic: '/dhan-ya-VAAD, MEH-reh DOHST/', ipa: '[d̪ʱən.jə.ˈʋaːd meː.ɾeː d̪oːst]', tone: 'Warm stress on dhan-ya-VAAD' },
      RU: { phonetic: '/spah-SEE-bah, MOY DROOK/', ipa: '[spɐ.ˈsʲi.bə moj druk]', tone: 'Stressed -SEE- and devoiced final /k/ in DROOK' },
      UK: { phonetic: '/DYA-ku-yu, MIY DRU-zhe/', ipa: '[ˈdʲɑ.kʊ.jʊ mij ˈdru.ʒɛ]', tone: 'Vocative case ending on DRU-zhe' },
      NL: { phonetic: '/DAHNK yuh vel, mayn VREENT/', ipa: '[ˈdɑŋk jə ʋɛl mɛin vrint]', tone: 'Warm falling cadence on VREENT' },
      HE: { phonetic: '/to-DAH, kha-VER she-LEE/', ipa: '[to.ˈda χa.ˈveʁ ʃe.ˈli]', tone: 'Final-syllable stress across all three words' },
      ASL: { phonetic: '/SIGN: Chin-Forward-THANK-YOU → Chest-MY → Hook-Index-FRIEND/', ipa: '[NMM: Warm Smile + Head Nod]', tone: 'Double hook index fingers for [FRIEND]' }
    }
  },
  'we need doctor help please': {
    translations: {
      EN: 'We need a doctor and help, please.',
      ES: 'Necesitamos un médico y ayuda, por favor.',
      FR: 'Nous avons besoin d’un médecin et d’aide, s’il vous plaît.',
      DE: 'Wir brauchen bitte einen Arzt und Hilfe.',
      IT: 'Abbiamo bisogno di un medico e di aiuto, per favore.',
      PT: 'Precisamos de um médico e de ajuda, por favor.',
      JA: '医者と助けが必要です、お願いします。',
      KO: '의사와 도움이 필요합니다, 부탁합니다.',
      ZH: '我们需要医生和帮助，拜托了。',
      AR: 'نحن بحاجة إلى طبيب ومساعدة، من فضلك.',
      HI: 'हमें डॉक्टर और मदद की ज़रूरत है, कृपया।',
      RU: 'Нам нужен врач и помощь, пожалуйста.',
      UK: 'Нам потрібен лікар і допомога, будь ласка.',
      NL: 'We hebben alstublieft een dokter en hulp nodig.',
      HE: 'אנחנו צריכים רופא ועזרה, בבקשה.',
      ASL: '[WE] [NEED] [DOCTOR] [HELP] [PLEASE] (urgent-brow)'
    },
    phonetics: {
      EN: { phonetic: '/WEE need uh DOK-ter and HELP, PLEEZ/', ipa: '[wiː niːd ə ˈdɑk.tɚ ænd hɛlp pliːz]', tone: 'Clear urgent stress on DOK-ter and HELP' },
      ES: { phonetic: '/neh-seh-see-TAH-mohs oon MEH-dee-koh ee ah-YOO-dah, pohr fah-VOHR/', ipa: '[ne.se.si.ˈta.mos un ˈme.ði.ko i a.ˈʝu.ða poɾ fa.ˈβoɾ]', tone: 'Antepenultimate stress on MEH-dee-koh' },
      FR: { phonetic: '/noo za-vohn buh-ZWAHN duhn mehd-SAHN eh DEHD, seel voo PLEH/', ipa: '[nu za.vɔ̃ bə.zwɛ̃ dœ̃ med.sɛ̃ e dɛd sil vu plɛ]', tone: 'Liaison between nous-avons and besoin' },
      DE: { phonetic: '/veer BROW-khen BI-tuh AHY-nen AHRTS oont HIL-fuh/', ipa: '[viːɐ̯ ˈbʁaʊ.xən ˈbɪ.tə ˈaɪ.nən aːɐ̯tst ʊnt ˈhɪl.fə]', tone: 'Urgent stress on BROW-khen, AHRTS, and HIL-fuh' },
      IT: { phonetic: '/ahb-BYAH-moh bee-ZOH-nyoh dee oon MEH-dee-koh eh dee ah-YOO-toh/', ipa: '[ab.ˈbja.mo bi.ˈzoɲ.ɲo di un ˈmɛ.di.ko]', tone: 'Urgent stress on MEH-dee-koh and ah-YOO-toh' },
      PT: { phonetic: '/preh-see-ZAH-moosh deh oong MEH-jee-koo ee deh ah-ZHOO-dah/', ipa: '[pɾɨ.si.ˈzɐ.muʃ dɨ ũ ˈmɛ.dʒi.ku]', tone: 'Clear stress on MEH-jee-koo' },
      JA: { phonetic: '/i-SHA to ta-su-KE ga hi-tsu-YOH de-su, o-ne-ga-i-shi-MA-su/', ipa: '[i.ɕa to ta.sɯ.ke ɡa çi.tsɯ.joː de.sɯ]', tone: 'Clear mora articulation with polite -shi-ma-su' },
      KO: { phonetic: '/UI-sa-wa DO-oom-i pi-ryo-HAM-ni-da/', ipa: '[ɰi.sa.wa to.u.mi pʰi.ɾjo.ham.ni.da]', tone: 'Formal polite declarative ending -ham-ni-da' },
      ZH: { phonetic: '/wǒ-men xū-yào (T1-T4) yī-shēng (T1-T1) hé bāng-zhù (T1-T4)/', ipa: '[wɔ˨˩.mən ɕy˥.jaʊ˥˩ i˥.ʂɤŋ˥ xɤ˧˥ paŋ˥.tʂu˥˩]', tone: 'High flat yī-shēng followed by falling bāng-zhù' },
      AR: { phonetic: '/NAH-nu bi-HAA-jah i-laa ta-BEEB wa mu-SAA-a-dah/', ipa: '[ˈnaħ.nu bi.ˈħaː.dʒa ʔi.laː tˤa.ˈbiːb wa mu.ˈsaː.ʕa.da]', tone: 'Sustained long vowels in HAA-jah and ta-BEEB' },
      HI: { phonetic: '/ha-MEN DAWK-tar aur ma-DAD kee za-ROO-rat hai, KRI-pa-yaa/', ipa: '[ɦə.mẽː ˈɖɔk.ʈəɾ ɔːɾ mə.d̪əd̪ kiː zə.ˈɾuː.ɾət̪ ɦɛː]', tone: 'Urgent stress on DAWK-tar and ma-DAD' },
      RU: { phonetic: '/NAHM NOO-zhen VRAHCH ee PO-mashch, pah-ZHAH-loo-stah/', ipa: '[nam ˈnu.ʐɨn vratɕ i ˈpo.məɕː pɐ.ˈʐa.lʊ.stə]', tone: 'Stressed NOO-zhen and VRAHCH' },
      UK: { phonetic: '/NAHM po-TRI-ben LI-kar i do-po-MO-ha, BOOD LAS-ka/', ipa: '[nɑm pɔ.ˈtri.bɛn ˈli.kɑr i dɔ.pɔ.ˈmɔ.ɦɑ budʲ ˈlɑs.kɑ]', tone: 'Clear stressed LI-kar and do-po-MO-ha' },
      NL: { phonetic: '/vuh HEB-ben ahl-stoo-BLEEFT un DOK-ter en HULP NOH-dikh/', ipa: '[ʋə ˈɦɛ.bən ˌɑl.sty.ˈblift ən ˈdɔk.tər ɛn ɦʏlp ˈnoː.dɪx]', tone: 'Clear stress on DOK-ter and HULP' },
      HE: { phonetic: '/a-NAKH-noo tsree-KHEEM ro-FEH ve-ez-RAH, be-va-ka-SHAH/', ipa: '[a.ˈnaχ.nu tsʁi.ˈχim ʁo.ˈfe ve.ez.ˈʁa be.va.ka.ˈʃa]', tone: 'Clear ultimate stress on ro-FEH and ez-RAH' },
      ASL: { phonetic: '/SIGN: Index-Arc-WE → Bend-Index-NEED → Wrist-Tap-DOCTOR → Lift-Fist-HELP/', ipa: '[NMM: Urgent Furrowed Brows + Firm Nod]', tone: 'Tap wrist pulse point for [DOCTOR]' }
    }
  },
  'we need a doctor please help': {
    translations: {
      EN: 'We need a doctor, please help!',
      ES: '¡Necesitamos un médico, por favor ayúdenos!',
      FR: 'Nous avons besoin d’un médecin, aidez-nous s’il vous plaît !',
      DE: 'Wir brauchen einen Arzt, bitte helfen Sie uns!',
      IT: 'Abbiamo bisogno di un medico, per favore aiutateci!',
      PT: 'Precisamos de um médico, por favor ajude-nos!',
      JA: '医者が必要です、どうか助けてください！',
      KO: '의사가 필요합니다, 제발 도와주세요!',
      ZH: '我们需要医生，请帮帮我们！',
      AR: 'نحن بحاجة إلى طبيب، أرجوك ساعدنا!',
      HI: 'हमें डॉक्टर की ज़रूरत है, कृपया मदद करें!',
      RU: 'Нам нужен врач, пожалуйста, помогите!',
      UK: 'Нам потрібен лікар, будь ласка, допоможіть!',
      NL: 'We hebben een dokter nodig, help ons alstublieft!',
      HE: 'אנחנו צריכים רופא, בבקשה תעזרו לנו!',
      ASL: '[WE] [NEED] [DOCTOR] [PLEASE] [HELP] (urgent-brow)'
    },
    phonetics: {
      EN: { phonetic: '/WEE need uh DOK-ter, pleez HELP/', ipa: '[wiː niːd ə ˈdɑk.tɚ pliːz hɛlp]', tone: 'Urgent medical request' },
      ES: { phonetic: '/neh-seh-see-TAH-mohs oon MEH-dee-koh, pohr fah-VOHR ah-YOO-deh-nohs/', ipa: '[ne.se.si.ˈta.mos un ˈme.ði.ko]', tone: 'Urgent stress on MEH-dee-koh' },
      FR: { phonetic: '/noo za-vohn buh-ZWAHN duhn mehd-SAHN, eh-deh-NOO seel voo PLEH/', ipa: '[nu za.vɔ̃ bə.zwɛ̃ dœ̃ med.sɛ̃]', tone: 'Urgent cadence' },
      DE: { phonetic: '/veer BROW-khen AHY-nen AHRTS, BI-tuh HEL-fen zee oons/', ipa: '[viːɐ̯ ˈbʁaʊ.xən ˈaɪ.nən aːɐ̯tst]', tone: 'Stress on AHRTS and HEL-fen' },
      IT: { phonetic: '/ahb-BYAH-moh bee-ZOH-nyoh dee oon MEH-dee-koh, pehr fah-VOH-reh/', ipa: '[ab.ˈbja.mo bi.ˈzoɲ.ɲo di un ˈmɛ.di.ko]', tone: 'Urgent Italian cadence' },
      PT: { phonetic: '/preh-see-ZAH-moosh deh oong MEH-jee-koo, pohr fah-VOHR ah-ZHOO-jee-noosh/', ipa: '[pɾɨ.si.ˈzɐ.muʃ dɨ ũ ˈmɛ.dʒi.ku]', tone: 'Urgent Lusophone cadence' },
      JA: { phonetic: '/i-SHA ga hi-tsu-YOH de-su, DOH-ka ta-su-ke-te ku-da-SA-i/', ipa: '[i.ɕa ɡa çi.tsɯ.joː de.sɯ doː.ka ta.sɯ.ke.te kɯ.da.sa.i]', tone: 'Urgent polite request -te kudasai' },
      KO: { phonetic: '/UI-sa-ga pi-ryo-HAM-ni-da, JE-bal do-wa-ju-SE-yo/', ipa: '[ɰi.sa.ɡa pʰi.ɾjo.ham.ni.da tɕe.bal to.wa.dʑu.se.jo]', tone: 'Urgent polite request -juseyo' },
      ZH: { phonetic: '/wǒ-men xū-yào yī-shēng, qǐng bāng-bāng wǒ-men/', ipa: '[wɔ˨˩.mən ɕy˥.jaʊ˥˩ i˥.ʂɤŋ˥]', tone: 'High flat yī-shēng' },
      AR: { phonetic: '/NAH-nu bi-HAA-jah i-laa ta-BEEB, ar-JOOK SAA-id-naa/', ipa: '[ˈnaħ.nu bi.ˈħaː.dʒa ʔi.laː tˤa.ˈbiːb]', tone: 'Urgent long vowel hold' },
      HI: { phonetic: '/ha-MEN DAWK-tar kee za-ROO-rat hai, KRI-pa-yaa ma-DAD ka-ren/', ipa: '[ɦə.mẽː ˈɖɔk.ʈəɾ kiː zə.ˈɾuː.ɾət̪ ɦɛː]', tone: 'Urgent Hindi medical phrase' },
      RU: { phonetic: '/NAHM NOO-zhen VRAHCH, pah-ZHAH-loo-stah pa-ma-GEE-tye/', ipa: '[nam ˈnu.ʐɨn vratɕ pɐ.ˈʐa.lʊ.stə pə.mɐ.ˈɡʲi.tʲɪ]', tone: 'Urgent stress on VRAHCH' },
      UK: { phonetic: '/NAHM po-TRI-ben LI-kar, BOOD LAS-ka do-po-mo-ZHIT/', ipa: '[nɑm pɔ.ˈtri.bɛn ˈli.kɑr]', tone: 'Urgent stress on LI-kar' },
      NL: { phonetic: '/vuh HEB-ben un DOK-ter NOH-dikh, HELP oons ahl-stoo-BLEEFT/', ipa: '[ʋə ˈɦɛ.bən ən ˈdɔk.tər ˈnoː.dɪx]', tone: 'Urgent stress on DOK-ter' },
      HE: { phonetic: '/a-NAKH-noo tsree-KHEEM ro-FEH, be-va-ka-SHAH ta-az-ROO LA-noo/', ipa: '[a.ˈnaχ.nu tsʁi.ˈχim ʁo.ˈfe]', tone: 'Urgent stress on ro-FEH' },
      ASL: { phonetic: '/SIGN: WE → NEED → DOCTOR → PLEASE → HELP/', ipa: '[NMM: Urgent Furrowed Brows]', tone: 'Firm upward lift on [HELP]' }
    }
  },
  'good morning where is the train station': {
    translations: {
      EN: 'Good morning, where is the train station?',
      ES: 'Buenos días, ¿dónde está la estación de tren?',
      FR: 'Bonjour, où se trouve la gare ?',
      DE: 'Guten Morgen, wo ist der Bahnhof?',
      IT: 'Buongiorno, dov’è la stazione dei treni?',
      PT: 'Bom dia, onde fica a estação de trem?',
      JA: 'おはようございます、駅はどこですか？',
      HI: 'सुप्रभात, रेलवे स्टेशन कहाँ है?',
      RU: 'Доброе утро, где находится вокзал?',
      ZH: '早上好，火车站在哪里？',
      AR: 'صباح الخير، أين محطة القطار؟',
      UK: 'Доброго ранку, де знаходиться вокзал?',
      KO: '좋은 아침입니다, 기차역이 어디에 있나요?',
      HE: 'בוקר טוב, איפה תחנת הרכבת?',
      NL: 'Goedemorgen, waar is het treinstation?',
      ASL: '[GOOD] [MORNING] [TRAIN] [STATION] [WHERE?] (brow-furrow)'
    },
    phonetics: {
      EN: { phonetic: '/GOOD MOR-ning, WEHR iz thuh TRAYN STAY-shun/', ipa: '[ɡʊd ˈmɔɹ.nɪŋ wɛɹ ɪz ðə tɹeɪn ˈsteɪ.ʃən]', tone: 'Polite rise on MOR-ning, WH-fall on STAY-shun' },
      ES: { phonetic: '/BWEH-nohs DEE-ahs, DOHN-deh ehs-TAH lah ehs-tah-SYOHN deh TREHN/', ipa: '[ˈbwe.nos ˈði.as ˈdon.de es.ˈta la es.ta.ˈsjon de tɾen]', tone: 'Sharp stress on DEE-ahs, DOHN-deh, and -SYOHN' },
      FR: { phonetic: '/bohn-ZHOOR, OO suh TROOV lah GAR/', ipa: '[bɔ̃.ʒuʁ u sə tʁuv la ɡaʁ]', tone: 'Rising-falling cadence on la GAR' },
      DE: { phonetic: '/GOO-ten MOR-gen, VOH ist dehr BAHN-hohf/', ipa: '[ˈɡuː.tən ˈmɔʁ.ɡən voː ɪst deːɐ̯ ˈbaːn.hoːf]', tone: 'Crisp stress on GOO-ten and BAHN-hohf' },
      IT: { phonetic: '/bwon-JOR-noh, doh-VEH lah stah-TSYOH-neh day TREH-nee/', ipa: '[bwon.ˈdʒor.no do.ˈvɛ la stat.ˈtsjo.ne dei ˈtɾɛ.ni]', tone: 'Clear stress on stah-TSYOH-neh' },
      PT: { phonetic: '/bohng JEE-ah, OHN-jee FEE-kah ah ish-tah-SOWNG deh TRAYNG/', ipa: '[bõ ˈdʒi.ɐ ˈõ.dʒi ˈfi.kɐ ɐ iʃ.tɐ.ˈsɐ̃w dɨ ˈtɾɐ̃j]', tone: 'Nasalized diphthong on SOWNG and TRAYNG' },
      JA: { phonetic: '/o-ha-YOH go-za-i-MA-su, E-ki wa DO-ko de-su KA/', ipa: '[o.ha.joː ɡo.za.i.ma.sɯ e.kʲi wa do.ko de.sɯ ka]', tone: 'Polite morning greeting with question rise KA ↗' },
      HI: { phonetic: '/su-pra-BHAAT, RAYL-way STAY-shan ka-HAAN HAI/', ipa: '[sʊ.pɾə.ˈbʱaːt̪ ˈreːl.ʋeː ˈsteː.ʃən kə.ˈɦaːⁿ ɦɛː]', tone: 'Polite opening su-pra-BHAAT' },
      RU: { phonetic: '/DOB-ra-ye OO-tra, GDYEH na-KHO-deet-sya vak-ZAHL/', ipa: '[ˈdob.rə.jə ˈu.trə ɡdʲe nɐ.ˈxo.dʲɪt.sə vɐɡ.ˈzal]', tone: 'Stress on DOB-, OO-tra, and final vak-ZAHL' },
      ZH: { phonetic: '/zǎo-shàng hǎo (T3), huǒ-chē-zhàn (T3-T1-T4) zài nǎ-lǐ/', ipa: '[tsaʊ˨˩.ʂaŋ˥˩ xaʊ˨˩˦ xwɔ˨˩.tʂʰɤ˥.tʂan˥˩ tsaɪ˥˩ na˧˥.li˨˩˦]', tone: 'Clear 1st tone on chē and falling 4th tone on zhàn' },
      AR: { phonetic: '/sa-BAAH al-KHAYR, AY-na ma-HAT-tat al-qi-TAAR/', ipa: '[sˤa.ˈbaːħ al.ˈχajr ˈʔaj.na ma.ˈħatˤ.tˤat al.qi.ˈtˤaːr]', tone: 'Long stressed -BAAH and final -TAAR' },
      UK: { phonetic: '/DOB-ro-ho RAN-ku, DEH zna-KHO-dyt-sya vok-ZAL/', ipa: '[ˈdɔb.rɔ.ɦɔ ˈrɑn.kʊ dɛ znɑ.ˈxɔ.dɪtʲ.sʲɑ wɔk.ˈzɑl]', tone: 'Melodic genitive greeting DOB-ro-ho RAN-ku' },
      KO: { phonetic: '/JO-eun A-chim-im-ni-da, GI-cha-yeo-gi eo-DI-eh eet-NA-yo/', ipa: '[tɕo.ɯn a.tɕʰim.im.ni.da ki.tɕʰa.jʌ.ɡi ʌ.di.e in.na.jo]', tone: 'Friendly rising question ending -na-yo ↗' },
      HE: { phonetic: '/BO-ker TOV, EY-fo ta-kha-NAT ha-ra-KE-vet/', ipa: '[ˈbo.keʁ tov ˈej.fo ta.χa.ˈnat ha.ʁa.ˈke.vet]', tone: 'Penultimate stress on BO-ker and ra-KE-vet' },
      NL: { phonetic: '/KHOO-duh-mor-khen, VAHR is het TRAYN-stah-shon/', ipa: '[ˈɣu.də.ˌmɔr.ɣən ʋaːr ɪs ɦɛt ˈtrɛin.staː.ˌʃɔn]', tone: 'Warm Dutch morning greeting' },
      ASL: { phonetic: '/SIGN: GOOD-MORNING → Two-Fingers-Rub-TRAIN → WHERE/', ipa: '[NMM: Warm Smile → Furrowed Brows on WHERE]', tone: 'Transition from greeting smile to WH-brow furrow' }
    }
  },
  'good thank you my friend': {
    translations: {
      EN: 'Good, thank you, my friend!',
      ES: '¡Bien, muchas gracias, mi amigo!',
      FR: 'Bien, merci beaucoup, mon ami !',
      DE: 'Gut, danke schön, mein Freund!',
      IT: 'Bene, grazie mille, amico mio!',
      PT: 'Bem, muito obrigado, meu amigo!',
      JA: '元気です、ありがとう、私の友人！',
      HI: 'अच्छा, बहुत धन्यवाद, मेरे दोस्त!',
      RU: 'Хорошо, спасибо большое, мой друг!',
      ZH: '很好，谢谢你，我的朋友！',
      AR: 'بخير، شكراً جزيلاً يا صديقي!',
      UK: 'Добре, щиро дякую, мій друже!',
      KO: '좋습니다, 고마워요 내 친구!',
      HE: 'טוב, תודה רבה חבר שלי!',
      NL: 'Goed, dank je wel, mijn vriend!',
      ASL: '[GOOD] [THANK-YOU] [POSS-MY] [FRIEND] (warm-nod)'
    },
    phonetics: {
      EN: { phonetic: '/GOOD, THANGK yoo, mahy FREND/', ipa: '[ɡʊd θæŋk juː maɪ fɹɛnd]', tone: 'Warm grateful cadence' },
      ES: { phonetic: '/BYEHN, MOO-chahs GRAH-syahs, mee ah-MEE-goh/', ipa: '[bjen ˈmu.tʃas ˈɣɾa.sjas mi aˈmi.ɣo]', tone: 'Warm rising-falling gratitude contour' },
      FR: { phonetic: '/BYAHN, mehr-SEE boh-KOO, mohn-na-MEE/', ipa: '[bjɛ̃ mɛʁ.si bo.ku mɔ̃.na.mi]', tone: 'Smooth nasal liaison on mon ami' },
      DE: { phonetic: '/GOOT, DAHN-kuh shurn, mahyn FROYNT/', ipa: '[ɡuːt ˈdaŋ.kə ʃøːn maɪn fʁɔʏnt]', tone: 'Crisp German vowel length on GOOT and rounded shurn' },
      IT: { phonetic: '/BEH-neh, GRAHT-syeh MEEL-leh, ah-MEE-koh MEE-oh/', ipa: '[ˈbɛ.ne ˈɡrat.tsje ˈmil.le aˈmi.ko ˈmi.o]', tone: 'Expressive geminate LL in mille' },
      PT: { phonetic: '/BAYNG, MWEEN-too oh-bree-GAH-doo, meh-oo ah-MEE-goo/', ipa: '[bɐ̃j ˈmũj.tu o.bɾiˈɣa.du mew aˈmi.ɡu]', tone: 'Warm nasalized diphthong on bem' },
      JA: { phonetic: '/GEN-ki de-su, a-RI-ga-toh, wa-ta-shi no YOO-jin/', ipa: '[ɡeŋ.kʲi de.sɯ a.ɾʲi.ɡa.toː wa.ta.ɕi no jɯː.dʑiɴ]', tone: 'Polite warm cadence' },
      HI: { phonetic: '/ACH-chhaa, bah-HOOT dhan-ya-VAAD, MEH-reh DOHST/', ipa: '[ətʃ.tʃʰaː bə.ɦʊt d̪ʱən.jə.ʋaːd meː.ɾeː d̪oːst]', tone: 'Warm stress on dhan-ya-VAAD' },
      RU: { phonetic: '/kha-ra-SHO, spah-SEE-bah bal-SHO-ye, MOY DROOK/', ipa: '[xə.rɐˈʂo spɐˈsʲi.bə bɐlʲˈʂo.jə moj druk]', tone: 'Warm stress on -SHO and -SEE-' },
      ZH: { phonetic: '/hěn hǎo, xiè-xie nǐ, wǒ-de péng-you/', ipa: '[xən˨˩ xaʊ˨˩˦ ɕjɛ˥˩.ɕjɛ ni˨˩˦ wɔ˨˩.dɤ pʰɤŋ˧˥.joʊ]', tone: 'Tone 3 sandhi on hěn hǎo' },
      AR: { phonetic: '/bi-KHAYR, SHUK-ran ja-ZEE-lan yaa sa-DEE-qee/', ipa: '[biˈχajr ˈʃuk.ran dʒaˈziː.lan jaː sˤaˈdiː.qiː]', tone: 'Long vowel hold on -ZEE- and -DEE-' },
      UK: { phonetic: '/DOB-re, SHCHY-ro DYA-ku-yu, MIY DRU-zhe/', ipa: '[ˈdɔb.rɛ ˈʃtʃɪ.rɔ ˈdʲɑ.kʊ.jʊ mij ˈdru.ʒɛ]', tone: 'Warm Ukrainian gratitude contour' },
      KO: { phonetic: '/jo-SEUM-ni-da, go-MA-wo-yo nae CHIN-gu/', ipa: '[tɕo.sɯm.ni.da ko.ma.wʌ.jo nɛ tɕʰin.ɡu]', tone: 'Polite warm cadence' },
      HE: { phonetic: '/TOV, to-DAH ra-BAH kha-VER she-LEE/', ipa: '[tov to.ˈda ʁa.ˈba χa.ˈveʁ ʃe.ˈli]', tone: 'Warm final stress on to-DAH ra-BAH' },
      NL: { phonetic: '/KHOOT, DAHNK yuh vel, mayn VREENT/', ipa: '[ɣut ˈdɑŋk jə ʋɛl mɛin vrint]', tone: 'Warm Dutch gratitude cadence' },
      ASL: { phonetic: '/SIGN: GOOD → THANK-YOU → MY → FRIEND/', ipa: '[NMM: Warm Nod]', tone: 'Warm gratitude nod' }
    }
  },
  'can you help me today': {
    translations: {
      EN: 'Can you help me today?',
      ES: '¿Puede ayudarme hoy?',
      FR: 'Pouvez-vous m’aider aujourd’hui ?',
      DE: 'Können Sie mir heute helfen?',
      IT: 'Può aiutarmi oggi?',
      PT: 'Você pode me ajudar hoje?',
      JA: '今日、手伝っていただけますか？',
      KO: '오늘 저를 도와주실 수 있나요?',
      ZH: '您今天能帮我吗？',
      AR: 'هل يمكنك مساعدتي اليوم؟',
      HI: 'क्या आप आज मेरी मदद कर सकते हैं?',
      RU: 'Вы можете помочь мне сегодня?',
      UK: 'Чи можете ви допомогти мені сьогодні?',
      NL: 'Kunt u mij vandaag helpen?',
      HE: 'האם תוכל לעזור לי היום?',
      ASL: '[TODAY] [IX-YOU] [HELP-ME] [CAN?] (brow-raise)'
    },
    phonetics: {
      EN: { phonetic: '/KAN yoo HELP mee tuh-DAY/', ipa: '[kæn juː hɛlp miː tə.ˈdeɪ]', tone: 'Polite rising request ↗' },
      ES: { phonetic: '/PWEH-deh ah-yoo-DAHR-meh OY/', ipa: '[ˈpwe.ðe a.ʝu.ˈðaɾ.me oj]', tone: 'Polite rising cadence on OY ↗' },
      FR: { phonetic: '/poo-veh-VOO meh-DEH oh-zhoor-DWEE/', ipa: '[pu.ve.vu mɛ.de o.ʒuʁ.dɥi]', tone: 'Polite formal request ↗' },
      DE: { phonetic: '/KUR-nen zee meer HOY-tuh HEL-fen/', ipa: '[ˈkœ.nən ziː miːɐ̯ ˈhɔʏ.tə ˈhɛl.fən]', tone: 'Polite formal Sie request ↗' },
      IT: { phonetic: '/PWOH ah-yoo-TAHR-mee OHD-jee/', ipa: '[ˈpwɔ a.ju.ˈtar.mi ˈɔd.dʒi]', tone: 'Polite rising cadence ↗' },
      PT: { phonetic: '/voh-SEH POH-jee mee ah-zhoo-DAHR OH-zhee/', ipa: '[vo.ˈse ˈpɔ.dʒi mi a.ʒu.ˈdaɾ ˈo.ʒi]', tone: 'Polite rising request ↗' },
      JA: { phonetic: '/KYOH, te-tsu-DAT-te i-ta-da-ke-MA-su KA/', ipa: '[kʲoː te.tsɯ.dat.te i.ta.da.ke.ma.sɯ ka]', tone: 'Polite Japanese request with final KA ↗' },
      KO: { phonetic: '/O-neul JEO-reul do-wa-ju-sil su eet-NA-yo/', ipa: '[o.nɯl tɕʌ.ɾɯl to.wa.dʑu.ɕil s͈u in.na.jo]', tone: 'Polite rising -na-yo ↗' },
      ZH: { phonetic: '/nín jīn-tiān néng bāng wǒ ma/', ipa: '[nin˧˥ tɕin˥.tʰjɛn˥ nɤŋ˧˥ paŋ˥ wɔ˨˩˦ ma]', tone: 'Polite question particle ma' },
      AR: { phonetic: '/hal yum-ki-nu-ka mu-SAA-a-da-tee al-YAWM/', ipa: '[hal jum.ki.nu.ka mu.saː.ʕa.da.tiː al.jawm]', tone: 'Polite rising inquiry ↗' },
      HI: { phonetic: '/kyaa aap AAJ MEH-ree ma-DAD kar sak-te hain/', ipa: '[kjaː aːp aːdʒ meː.ɾiː mə.d̪əd̪ kəɾ sək.t̪eː ɦɛ̃ː]', tone: 'Polite respectful request' },
      RU: { phonetic: '/vy MO-zhe-tye pa-MOCH mnye see-VOD-nya/', ipa: '[vɨ ˈmo.ʐɨ.tʲɪ pɐ.ˈmotɕ mnʲe sʲɪ.ˈvod.nʲə]', tone: 'Polite rising intonation on pa-MOCH' },
      UK: { phonetic: '/chy MO-zhe-te vy do-po-moh-TY me-NI syo-HOD-ni/', ipa: '[tʃɪ ˈmɔ.ʒɛ.tɛ ʋɪ dɔ.pɔ.mɔɦ.ˈtɪ mɛ.ˈnʲi sʲɔ.ˈɦɔd.nʲi]', tone: 'Polite Ukrainian inquiry' },
      NL: { phonetic: '/kunt oo may vahn-DAAKH HEL-pen/', ipa: '[kʏnt y mɛi vɑn.ˈdaːx ˈɦɛl.pən]', tone: 'Polite Dutch u-form request' },
      HE: { phonetic: '/ha-EEM too-KHAL la-a-ZOR lee ha-YOM/', ipa: '[ha.ˈʔim tu.ˈχal la.ʕa.ˈzoʁ li ha.ˈjom]', tone: 'Polite rising cadence on ha-YOM ↗' },
      ASL: { phonetic: '/SIGN: TODAY → IX-YOU → HELP-ME → CAN/', ipa: '[NMM: Eyebrows Raised]', tone: 'Directional sign [HELP-ME] toward signer' }
    }
  },
  'where is the water and food': {
    translations: {
      EN: 'Where is the water and food?',
      ES: '¿Dónde están el agua y la comida?',
      FR: 'Où sont l’eau et la nourriture ?',
      DE: 'Wo sind das Wasser und das Essen?',
      IT: 'Dove sono l’acqua e il cibo?',
      PT: 'Onde estão a água e a comida?',
      JA: '水と食べ物はどこですか？',
      KO: '물과 음식은 어디에 있습니까?',
      ZH: '水和食物在哪里？',
      AR: 'أين الماء والطعام؟',
      HI: 'पानी और भोजन कहाँ है?',
      RU: 'Где находятся вода и еда?',
      UK: 'Де знаходяться вода та їжа?',
      NL: 'Waar zijn het water en het eten?',
      HE: 'איפה המים והאוכל?',
      ASL: '[WATER] [FOOD] [WHERE?] (brow-furrow)'
    },
    phonetics: {
      EN: { phonetic: '/WEHR iz thuh WAW-ter and FOOD/', ipa: '[wɛɹ ɪz ðə ˈwɔ.tɚ ænd fuːd]', tone: 'Clear WH-question cadence' },
      ES: { phonetic: '/DOHN-deh ehs-TAHN ehl AH-gwah ee lah koh-MEE-dah/', ipa: '[ˈdon.de es.ˈtan el ˈa.ɣwa i la ko.ˈmi.ða]', tone: 'Clear stress on AH-gwah and koh-MEE-dah' },
      FR: { phonetic: '/OO sohn LOH eh lah noo-ree-TUR/', ipa: '[u sɔ̃ lo e la nu.ʁi.tyʁ]', tone: 'Smooth French liaison' },
      DE: { phonetic: '/VOH zint dahs VAH-ser oont dahs EH-sen/', ipa: '[voː zɪnt das ˈva.sɐ ʊnt das ˈɛ.sən]', tone: 'Crisp stress on VAH-ser and EH-sen' },
      IT: { phonetic: '/DOH-veh SOH-noh LAHK-kwah eh eel CHEE-boh/', ipa: '[ˈdo.ve ˈso.no ˈlak.kwa e il ˈtʃi.bo]', tone: 'Clear Italian vowel articulation' },
      PT: { phonetic: '/OHN-jee ish-TOWNG ah AH-gwah ee ah koh-MEE-dah/', ipa: '[ˈõ.dʒi iʃ.ˈtɐ̃w ɐ ˈa.ɡwɐ i ɐ ku.ˈmi.dɐ]', tone: 'Clear stress on AH-gwah and koh-MEE-dah' },
      JA: { phonetic: '/mi-ZU to ta-be-mo-NO wa DO-ko de-su KA/', ipa: '[mʲi.zɯ to ta.be.mo.no wa do.ko de.sɯ ka]', tone: 'Mora-timed question rise on KA ↗' },
      KO: { phonetic: '/MUL-gwa EUM-si-geun eo-DI-eh eet-SEUM-ni-kka/', ipa: '[mul.ɡwa ɯm.ɕi.ɡɯn ʌ.di.e it.s͈ɯm.ni.k͈a]', tone: 'Formal question rise -kka ↗' },
      ZH: { phonetic: '/shuǐ hé shí-wù zài nǎ-lǐ/', ipa: '[ʂweɪ˨˩˦ xɤ˧˥ ʂʐ̩˧˥.wu˥˩ tsaɪ˥˩ na˧˥.li˨˩˦]', tone: 'Clear tones on shuǐ and shí-wù' },
      AR: { phonetic: '/AY-na al-MAA wa at-ta-AAM/', ipa: '[ˈʔaj.na al.ˈmaːʔ wa atˤ.tˤa.ˈʕaːm]', tone: 'Long vowels on -MAA and -AAM' },
      HI: { phonetic: '/PAA-nee aur BHO-jan ka-HAAN HAI/', ipa: '[ˈpaː.niː ɔːɾ ˈbʱoː.dʒən kə.ˈɦaːⁿ ɦɛː]', tone: 'Clear stress on PAA-nee and BHO-jan' },
      RU: { phonetic: '/GDYEH na-KHO-dyat-sya vah-DAH ee ye-DAH/', ipa: '[ɡdʲe nɐ.ˈxo.dʲət.sə vɐ.ˈda i jɪ.ˈda]', tone: 'Final stress on vah-DAH and ye-DAH' },
      UK: { phonetic: '/DEH zna-KHO-dyat-sya vo-DAH ta YI-zha/', ipa: '[dɛ znɑ.ˈxɔ.dʲɑtʲ.sʲɑ wɔ.ˈdɑ tɑ ˈji.ʒɑ]', tone: 'Clear stress on vo-DAH and YI-zha' },
      NL: { phonetic: '/VAHR zayn het VAH-ter en het AY-ten/', ipa: '[ʋaːr zɛin ɦɛt ˈʋaː.tər ɛn ɦɛt ˈeː.tən]', tone: 'Long vowels on VAH-ter and AY-ten' },
      HE: { phonetic: '/EY-fo ha-MA-yeem ve-ha-O-khel/', ipa: '[ˈej.fo ha.ˈma.jim ve.ha.ˈʔo.χel]', tone: 'Penultimate stress on MA-yeem and O-khel' },
      ASL: { phonetic: '/SIGN: WATER → FOOD → WHERE/', ipa: '[NMM: Furrowed Brows]', tone: 'WH-brow furrow on [WHERE?]' }
    }
  },
  'peace and community for all': {
    translations: {
      EN: 'Peace and community for all.',
      ES: 'Paz y comunidad para todos.',
      FR: 'Paix et communauté pour tous.',
      DE: 'Frieden und Gemeinschaft für alle.',
      IT: 'Pace e comunità per tutti.',
      PT: 'Paz e comunidade para todos.',
      JA: 'すべての人に平和とコミュニティを。',
      KO: '모두를 위한 평화와 공동체.',
      ZH: '愿所有人享有和平与社区温暖。',
      AR: 'السلام والمجتمع للجميع.',
      HI: 'सभी के लिए शांति और समुदाय।',
      RU: 'Мир и единство для всех.',
      UK: 'Мир і спільнота для всіх.',
      NL: 'Vrede en gemeenschap voor iedereen.',
      HE: 'שלום וקהילה לכולם.',
      ASL: '[PEACE] [AND] [COMMUNITY] [FOR] [ALL] (warm-nod)'
    },
    phonetics: {
      EN: { phonetic: '/PEES and kuh-MYOO-ni-tee for AWL/', ipa: '[piːs ænd kə.ˈmjuː.nɪ.ti fɔɹ ɔːl]', tone: 'Warm solidarity cadence' },
      ES: { phonetic: '/PAHS ee koh-moo-nee-DAHD PAH-rah TOH-dohs/', ipa: '[pas i ko.mu.ni.ˈðað ˈpa.ɾa ˈto.ðos]', tone: 'Warm resonant cadence' },
      FR: { phonetic: '/PEH eh koh-mu-noh-TEH poor TOOS/', ipa: '[pɛ e kɔ.my.no.te puʁ tus]', tone: 'Clear final s in pour tous' },
      DE: { phonetic: '/FREE-den oont guh-MAHYN-shaft fyoor AH-luh/', ipa: '[ˈfʁiː.dən ʊnt ɡə.ˈmaɪn.ʃaft fyːɐ̯ ˈa.lə]', tone: 'Warm stress on FREE-den and guh-MAHYN-shaft' },
      IT: { phonetic: '/PAH-cheh eh koh-moo-nee-TAH pehr TOOT-tee/', ipa: '[ˈpa.tʃe e ko.mu.ni.ˈta per ˈtut.ti]', tone: 'Geminate TT in tutti' },
      PT: { phonetic: '/PAHSH ee koh-moo-nee-DAH-jee PAH-rah TOH-doosh/', ipa: '[paʃ i ku.mu.ni.ˈda.dʒi ˈpa.ɾɐ ˈto.duʃ]', tone: 'Warm Lusophone cadence' },
      JA: { phonetic: '/su-BE-te no hi-to ni HEH-wah to ko-myu-ni-ti o/', ipa: '[sɯ.be.te no çi.to ɲi heː.wa to ko.mʲɯ.ɲi.tʲi o]', tone: 'Warm balanced mora cadence' },
      KO: { phonetic: '/MO-du-reul wi-han pyeong-HWA-wa gong-DONG-che/', ipa: '[mo.du.ɾɯl wi.han pʰjʌŋ.hwa.wa koŋ.doŋ.tɕʰe]', tone: 'Warm declarative cadence' },
      ZH: { phonetic: '/yuàn suǒ-yǒu rén xiǎng-yǒu hé-píng yǔ shè-qū/', ipa: '[ɥɛn˥˩ swɔ˨˩.joʊ˨˩ ʐən˧˥ ɕjaŋ˨˩.joʊ˨˩ xɤ˧˥.pʰiŋ˧˥]', tone: 'Warm harmonious Mandarin cadence' },
      AR: { phonetic: '/as-sa-LAAM wa al-MUJ-ta-ma lil-ja-MEE/', ipa: '[as.sa.ˈlaːm wa al.ˈmudʒ.ta.maʕ lil.dʒa.ˈmiːʕ]', tone: 'Sun-letter assimilation on as-sa-LAAM' },
      HI: { phonetic: '/sa-BHEE ke li-ye SHAAN-ti aur sa-mu-DAAY/', ipa: '[sə.ˈbʱiː keː lɪ.jeː ˈʃaːn.t̪ɪ ɔːɾ sə.mʊ.ˈd̪aːj]', tone: 'Warm resonant cadence' },
      RU: { phonetic: '/MEER ee ye-DEEN-stva dlya FSYEKH/', ipa: '[mʲir i jɪ.ˈdʲin.stvə dlʲa fsʲex]', tone: 'Warm stress on MEER and FSYEKH' },
      UK: { phonetic: '/MYR i spil-NO-ta dlya VSIKH/', ipa: '[mɪr i sʲpʲilʲ.ˈnɔ.tɑ dlʲɑ wsʲix]', tone: 'Warm stress on MYR and spil-NO-ta' },
      NL: { phonetic: '/VRAY-duh en khuh-MAYN-skhap vohr EE-der-ayn/', ipa: '[ˈvreː.də ɛn ɣə.ˈmeːn.sxɑp voːr ˈi.dər.ˌeːn]', tone: 'Warm Dutch cadence' },
      HE: { phonetic: '/sha-LOM ve-ke-hee-LAH le-khoo-LAM/', ipa: '[ʃa.ˈlom ve.ke.hi.ˈla le.χu.ˈlam]', tone: 'Warm final stress across words' },
      ASL: { phonetic: '/SIGN: PEACE → COMMUNITY → FOR → ALL/', ipa: '[NMM: Warm Smile + Nod]', tone: 'Smooth circular motion for [COMMUNITY]' }
    }
  },
  'good morning my friend how are you today': {
    translations: {
      EN: 'Good morning, my friend! How are you today?',
      ES: '¡Buenos días, mi amigo! ¿Cómo estás hoy?',
      FR: 'Bonjour, mon ami ! Comment allez-vous aujourd’hui ?',
      DE: 'Guten Morgen, mein Freund! Wie geht es dir heute?',
      IT: 'Buongiorno, amico mio! Come stai oggi?',
      PT: 'Bom dia, meu amigo! Como está você hoje?',
      JA: 'おはようございます、私の友人！今日はお元気ですか？',
      KO: '좋은 아침입니다, 내 친구! 오늘 어떻게 지내세요?',
      ZH: '早上好，我的朋友！你今天怎么样？',
      AR: 'صباح الخير يا صديقي! كيف حالك اليوم؟',
      HI: 'सुप्रभात, मेरे दोस्त! आज आप कैसे हैं?',
      RU: 'Доброе утро, мой друг! Как твои дела сегодня?',
      UK: 'Доброго ранку, мій друже! Як твої справи сьогодні?',
      NL: 'Goedemorgen, mijn vriend! Hoe gaat het vandaag?',
      HE: 'בוקר טוב, חבר שלי! מה שלומך היום?',
      ASL: '[GOOD] [MORNING] [POSS-MY] [FRIEND] [TODAY] [HOW] [IX-YOU]'
    },
    phonetics: {
      EN: { phonetic: '/GOOD MOR-ning mahy FREND how ahr YOO tuh-DAY/', ipa: '[ɡʊd ˈmɔɹ.nɪŋ maɪ fɹɛnd haʊ ɑɹ juː tə.ˈdeɪ]', tone: 'Warm greeting + polite inquiry ↗' },
      ES: { phonetic: '/BWEH-nohs DEE-ahs mee ah-MEE-goh KOH-moh ehs-TAHS OY/', ipa: '[ˈbwe.nos ˈði.as mi a.ˈmi.ɣo ˈko.mo es.ˈtas oj]', tone: 'Warm greeting rise on OY ↗' },
      FR: { phonetic: '/bohn-ZHOOR mohn-na-MEE koh-mahn ta-leh-VOO oh-zhoor-DWEE/', ipa: '[bɔ̃.ʒuʁ mɔ̃.na.mi kɔ.mɑ̃ ta.le.vu o.ʒuʁ.dɥi]', tone: 'Smooth French liaison' },
      DE: { phonetic: '/GOO-ten MOR-gen mahyn FROYNT vee GAYT ehs deer HOY-tuh/', ipa: '[ˈɡuː.tən ˈmɔʁ.ɡən maɪn fʁɔʏnt viː ɡeːt ɛs diːɐ̯ ˈhɔʏ.tə]', tone: 'Warm German greeting' },
      IT: { phonetic: '/bwon-JOR-noh ah-MEE-koh MEE-oh KOH-meh STAH-ee OHD-jee/', ipa: '[bwon.ˈdʒor.no a.ˈmi.ko ˈmi.o ˈko.me ˈsta.i ˈɔd.dʒi]', tone: 'Warm Italian cadence' },
      PT: { phonetic: '/bohng JEE-ah meh-oo ah-MEE-goo KOH-moo ish-TAH voh-SEH OH-zhee/', ipa: '[bõ ˈdʒi.ɐ mew a.ˈmi.ɡu ˈko.mu iʃ.ˈta vo.ˈse ˈo.ʒi]', tone: 'Warm Lusophone cadence' },
      JA: { phonetic: '/o-ha-YOH go-za-i-MA-su wa-ta-shi no YOO-jin KYOH wa o-GEN-ki de-su KA/', ipa: '[o.ha.joː ɡo.za.i.ma.sɯ wa.ta.ɕi no jɯː.dʑiɴ kʲoː wa o.ɡeŋ.kʲi de.sɯ ka]', tone: 'Polite morning greeting with final rise on KA ↗' },
      KO: { phonetic: '/JO-eun A-chim-im-ni-da nae CHIN-gu O-neul eo-TTEO-ke ji-nae-SE-yo/', ipa: '[tɕo.ɯn a.tɕʰim.im.ni.da nɛ tɕʰin.ɡu o.nɯl ʌ.t͈ʌ.kʰe tɕi.nɛ.se.jo]', tone: 'Warm honorific cadence' },
      ZH: { phonetic: '/zǎo-shàng hǎo wǒ-de péng-you nǐ jīn-tiān zěn-me-yàng/', ipa: '[tsaʊ˨˩.ʂaŋ˥˩ xaʊ˨˩˦ wɔ˨˩.dɤ pʰɤŋ˧˥.joʊ]', tone: 'Warm morning greeting' },
      AR: { phonetic: '/sa-BAAH al-KHAYR yaa sa-DEE-qee KAY-fa HAA-lu-ka al-YAWM/', ipa: '[sˤa.ˈbaːħ al.ˈχajr jaː sˤa.ˈdiː.qiː ˈkaj.fa ˈħaː.lu.ka al.ˈjawm]', tone: 'Warm Arabic morning greeting' },
      HI: { phonetic: '/su-pra-BHAAT MEH-reh DOHST AAJ AAP KAI-se HAIN/', ipa: '[sʊ.pɾə.ˈbʱaːt̪ meː.ɾeː d̪oːst aːdʒ aːp ˈkɛː.seː ɦɛ̃ː]', tone: 'Warm Hindi morning greeting' },
      RU: { phonetic: '/DOB-ra-ye OO-tra MOY DROOK KAHK tva-EE dee-LAH see-VOD-nya/', ipa: '[ˈdob.rə.jə ˈu.trə moj druk kak tvɐ.ˈi dʲɪ.ˈla sʲɪ.ˈvod.nʲə]', tone: 'Warm Russian morning greeting' },
      UK: { phonetic: '/DOB-ro-ho RAN-ku MIY DRU-zhe YAK tvo-YI SPRA-vy syo-HOD-ni/', ipa: '[ˈdɔb.rɔ.ɦɔ ˈrɑn.kʊ mij ˈdru.ʒɛ jak twɔ.ˈji ˈspra.ʋɪ sʲɔ.ˈɦɔd.nʲi]', tone: 'Warm Ukrainian morning greeting' },
      NL: { phonetic: '/KHOO-duh-mor-khen mayn VREENT hoo KHAHT het vahn-DAAKH/', ipa: '[ˈɣu.də.ˌmɔr.ɣən mɛin vrint ɦu ˈɣaːt ɦɛt vɑn.ˈdaːx]', tone: 'Warm Dutch morning greeting' },
      HE: { phonetic: '/BO-ker TOV kha-VER she-LEE MAH shlom-KHA ha-YOM/', ipa: '[ˈbo.keʁ tov χa.ˈveʁ ʃe.ˈli ma ʃlom.ˈχa ha.ˈjom]', tone: 'Warm Hebrew morning greeting' },
      ASL: { phonetic: '/SIGN: GOOD-MORNING → MY-FRIEND → TODAY → HOW-YOU/', ipa: '[NMM: Warm Smile + Brow Raise]', tone: 'Warm morning greeting' }
    }
  },
  'could you repeat that slowly please thank you for your patience': {
    translations: {
      EN: 'Could you repeat that slowly, please? Thank you for your patience.',
      ES: '¿Podría repetir eso más despacio, por favor? Muchas gracias por su paciencia.',
      FR: 'Pourriez-vous répéter cela lentement, s’il vous plaît ? Merci pour votre patience.',
      DE: 'Könnten Sie das bitte langsam wiederholen? Vielen Dank für Ihre Geduld.',
      IT: 'Potrebbe ripeterlo lentamente, per favore? Grazie mille per la sua pazienza.',
      PT: 'Poderia repetir isso devagar, por favor? Muito obrigado pela sua paciência.',
      JA: 'もう一度ゆっくり言っていただけますか？ご辛抱いただきありがとうございます。',
      KO: '천천히 다시 말씀해 주시겠어요? 기다려 주셔서 감사합니다.',
      ZH: '请您慢一点再说一遍好吗？非常感谢您的耐心。',
      AR: 'هل يمكنك تكرار ذلك ببطء من فضلك؟ شكراً جزيلاً على صبرك.',
      HI: 'क्या आप कृपया इसे धीरे-धीरे दोहरा सकते हैं? आपके धैर्य के लिए धन्यवाद।',
      RU: 'Не могли бы вы повторить это медленнее, пожалуйста? Спасибо за ваше терпение.',
      UK: 'Чи не могли б ви повторити це повільніше, будь ласка? Дякую за ваше терпіння.',
      NL: 'Kunt u dat alstublieft langzaam herhalen? Hartelijk dank voor uw geduld.',
      HE: 'האם תוכל לחזור על זה לאט בבקשה? תודה רבה על הסבלנות שלך.'
    },
    phonetics: {
      EN: { phonetic: '/kood yoo ri-PEET that SLOH-lee pleez thangk yoo for yohr PAY-shuns/', ipa: '[kʊd juː ɹɪˈpiːt ðæt ˈsloʊ.li pliːz]', tone: 'Polite rising request followed by warm falling gratitude' },
      ES: { phonetic: '/poh-DREE-ah rreh-peh-TEER EH-soh mahs dehs-PAH-syoh pohr fah-BOHR MOO-chahs GRAH-syahs pohr soo pah-SYEHN-syah/', ipa: '[poˈðɾi.a repeˈtiɾ ˈe.so mas desˈpa.sjo poɾ faˈβoɾ]', tone: 'Polite conditional rise on por favor ↗' },
      FR: { phonetic: '/poo-ryeh-VOO reh-peh-TEH suh-LAH lahnt-MAHN seel voo PLEH mehr-SEE poor VOH-truh pah-SYAHNS/', ipa: '[pu.ʁje.vu ʁe.pe.te sə.la lɑ̃t.mɑ̃ sil vu plɛ]', tone: 'Polite formal inversion pourriez-vous' },
      DE: { phonetic: '/KURN-ten zee dahs BI-tuh LAHNG-zahm vee-der-HOH-len FEE-len dahnk fyoor EE-ruh guh-DOOLT/', ipa: '[ˈkœn.tən ziː das ˈbɪ.tə ˈlaŋ.zaːm viː.dɐˈhoː.lən]', tone: 'Polite Konjunktiv II Könnten Sie' },
      IT: { phonetic: '/poh-TREHB-beh ree-PEH-tehr-loh lehn-tah-MEHN-teh pehr fah-VOH-reh GRAHT-syeh MEEL-leh pehr lah SOO-ah pah-TSYEHN-tsah/', ipa: '[poˈtɾɛb.be riˈpɛ.ter.lo len.taˈmen.te]', tone: 'Expressive geminate stress on potrebbe' },
      PT: { phonetic: '/poh-deh-REE-ah rreh-peh-TEER EE-soo deh-vah-GAHR pohr fah-VOHR MWEEN-too oh-bree-GAH-doo PEH-lah SOO-ah pah-SYEHN-syah/', ipa: '[pu.ðɨˈɾi.ɐ ʁɨ.pɨˈtiɾ ˈi.su dɨ.vɐˈɣaɾ]', tone: 'Warm polite cadence' },
      JA: { phonetic: '/moh i-chi-do YOOK-ku-ri EET-te i-ta-da-ke-MA-su ka go-shin-boh i-ta-da-ki a-RI-ga-toh go-za-i-MA-su/', ipa: '[moː i.tɕi.do jɯk.kɯ.ɾi it.te i.ta.da.ke.ma.sɯ ka]', tone: 'Honorific request -te itadakemasu ka' },
      KO: { phonetic: '/cheon-cheon-hi DA-si mal-sseum-hae ju-si-GES-seo-yo gi-da-ryeo ju-syeo-seo gam-sa-HAM-ni-da/', ipa: '[tɕʰʌn.tɕʰʌn.hi ta.ɕi mal.s͈ɯm.hɛ tɕu.ɕi.ɡes.s͈ʌ.jo]', tone: 'Honorific polite -jusi-gesseoyo' },
      ZH: { phonetic: '/qǐng nín màn yī-diǎn zài shuō yī-biàn hǎo ma fēi-cháng gǎn-xiè nín de nài-xīn/', ipa: '[tɕʰiŋ˨˩ nin˧˥ man˥˩ i˥.tjɛn˨˩ tsaɪ˥˩ ʂwɔ˥]', tone: 'Respectful nín with polite hǎo ma particle' },
      AR: { phonetic: '/hal yum-ki-nu-ka tak-RAAR dhaa-li-ka bi-BUT min FAD-lak SHUK-ran ja-ZEE-lan a-laa SAB-rik/', ipa: '[hal jum.ki.nu.ka takˈraːr ˈðaː.li.ka biˈbutˤʔ]', tone: 'Polite interrogative hal yumkinuka' },
      HI: { phonetic: '/kyaa aap KRI-pa-yaa i-se DHEE-re DHEE-re doh-RAA sak-te hain aap-ke DHAIR-ya ke li-ye dhan-ya-VAAD/', ipa: '[kjaː aːp krɪ.pə.jaː ɪ.seː d̪ʱiː.ɾeː d̪oːɦ.ɾaː sək.t̪eː ɦɛ̃ː]', tone: 'Respectful aap + kripya' },
      RU: { phonetic: '/nye mag-LEE by vy paf-ta-REET EH-ta MYED-lyen-nye-ye pa-ZHAH-loo-stah spa-SEE-ba za VAH-she tyer-PYE-nee-ye/', ipa: '[nʲɪ mɐˈɡlʲi bɨ vɨ pəf.tɐˈrʲitʲ ˈɛ.tə ˈmʲed.lʲɪnʲ.nʲɪ.jə]', tone: 'Polite conditional Не могли бы вы' },
      UK: { phonetic: '/chy ne moh-LY b vy pov-to-RY-ty tse po-vil-NI-she BOOD LAS-ka DYA-ku-yu za VA-she ter-PIN-nya/', ipa: '[tʃɪ nɛ mɔɦ.ˈlɪ b ʋɪ pɔw.tɔ.ˈrɪ.tɪ tsɛ pɔ.ʋʲilʲ.ˈnʲi.ʃɛ]', tone: 'Polite Ukrainian request' },
      NL: { phonetic: '/kunt oo daht ahl-stoo-BLEEFT LAHNG-zaahm her-HAH-len HAR-tuh-lik dahnk vohr oow khuh-DULT/', ipa: '[kʏnt y dɑt ˌɑl.sty.ˈblift ˈlɑŋ.zaːm ɦɛr.ˈɦaː.lən]', tone: 'Polite Dutch request' },
      HE: { phonetic: '/ha-EEM too-KHAL lakh-ZOR al zeh le-AT be-va-ka-SHAH to-DAH ra-BAH al ha-sav-la-NOOT shel-KHA/', ipa: '[ha.ˈʔim tu.ˈχal laχ.ˈzoʁ al ze le.ˈʔat]', tone: 'Polite Hebrew request' }
    }
  },
  'could you share your perspective so we can coordinate effectively': {
    translations: {
      EN: 'Could you share your perspective so we can coordinate effectively?',
      ES: '¿Podría compartir su perspectiva para que podamos coordinarnos eficazmente?',
      FR: 'Pourriez-vous partager votre point de vue afin que nous puissions nous coordonner efficacement ?',
      DE: 'Könnten Sie Ihre Perspektive teilen, damit wir uns effektiv koordinieren können?',
      IT: 'Potrebbe condividere la sua prospettiva affinché possiamo coordinarci efficacemente?',
      PT: 'Poderia compartilhar a sua perspectiva para que possamos nos coordenar de forma eficaz?',
      JA: '効果的に連携できるよう、ご意見を共有していただけますか？',
      KO: '효과적으로 협력할 수 있도록 귀하의 관점을 공유해 주시겠어요?',
      ZH: '您能分享一下您的观点以便我们高效协调吗？',
      AR: 'هل يمكنك مشاركة وجهة نظرك حتى نتمكن من التنسيق بفعالية؟',
      HI: 'क्या आप अपना दृष्टिकोण साझा कर सकते हैं ताकि हम प्रभावी ढंग से समन्वय कर सकें?',
      RU: 'Не могли бы вы поделиться своей точкой зрения, чтобы мы могли эффективно координировать действия?',
      UK: 'Чи не могли б ви поділитися своєю точкою зору, щоб ми могли ефективно координувати дії?',
      NL: 'Kunt u uw перспекtief delen zodat we effectief kunnen coördineren?',
      HE: 'האם תוכל לשתף את נקודת המבט שלך כדי שנוכל לתאם ביעילות?'
    },
    phonetics: {
      EN: { phonetic: '/kood yoo shehr yohr per-SPEK-tiv soh wee kan koh-OR-di-nayt i-FEK-tiv-lee/', ipa: '[kʊd juː ʃɛɹ jɔɹ pɚˈspɛk.tɪv]', tone: 'Collaborative professional inquiry' },
      ES: { phonetic: '/poh-DREE-ah kohm-pahr-TEER soo pehrs-pehk-TEE-bah PAH-rah keh poh-DAH-mohs koh-ohr-dee-NAHR-nohs eh-fee-kahs-MEHN-teh/', ipa: '[poˈðɾi.a kom.paɾˈtiɾ su peɾs.pekˈti.βa]', tone: 'Subjunctive purpose clause para que podamos' },
      FR: { phonetic: '/poo-ryeh-VOO par-ta-ZHEH voh-truh pwahn duh VU a-fahn kuh noo pwee-SYOHN noo koh-or-doh-NEH eh-fee-kas-MAHN/', ipa: '[pu.ʁje.vu paʁ.ta.ʒe vɔ.tʁə pwɛ̃ də vy]', tone: 'Subjunctive afin que nous puissions' },
      DE: { phonetic: '/KURN-ten zee EE-ruh pehr-spehk-TEE-vuh TAHY-len dah-MIT veer oons eh-fehk-TEEF koh-or-dee-NEE-ren KUR-nen/', ipa: '[ˈkœn.tən ziː ˈiː.ʁə pɛʁ.spɛkˈtiː.və ˈtaɪ.lən]', tone: 'Subordinate clause damit wir... können' },
      IT: { phonetic: '/poh-TREHB-beh kohn-dee-VEE-deh-reh lah SOO-ah prohs-peht-TEE-vah ahf-feen-KEH pohs-SYAH-moh koh-ohr-dee-NAHR-chee/', ipa: '[poˈtɾɛb.be kon.diˈvi.de.re la ˈsu.a pros.petˈti.va]', tone: 'Subjunctive affinché possiamo' },
      PT: { phonetic: '/poh-deh-REE-ah kohm-par-chee-LYAHR ah SOO-ah pehrs-pehk-CHEE-vah PAH-rah keh poh-SAH-moosh noosh koh-ohr-deh-NAHR/', ipa: '[pu.ðɨˈɾi.ɐ kõ.pɐɾ.tiˈʎaɾ ɐ ˈsu.ɐ pɨɾʃ.pɛkˈti.vɐ]', tone: 'Polite collaborative cadence' },
      JA: { phonetic: '/koh-ka-te-ki ni ren-kei de-KI-ru yoh go-i-ken o kyoh-yoo shi-te i-ta-da-ke-MA-su ka/', ipa: '[koː.ka.te.kʲi ɲi ɾeŋ.keː de.kʲi.ɾɯ joː]', tone: 'Professional honorific register' },
      KO: { phonetic: '/hyo-gwa-jeo-geu-ro hyeom-nyeok-hal su eet-DO-rok gwi-ha-ui gwan-jeo-meul gong-yu-hae ju-si-GES-seo-yo/', ipa: '[hjo.ɡwa.dʑʌ.ɡɯ.ɾo hjʌm.njʌ.kʰal s͈u it.t͈o.ɾok]', tone: 'Formal professional inquiry' },
      ZH: { phonetic: '/nín néng fēn-xiǎng yī-xià nín de guān-diǎn yǐ-biàn wǒ-men gāo-xiào xié-tiáo ma/', ipa: '[nin˧˥ nɤŋ˧˥ fən˥.ɕjaŋ˨˩ i˥.ɕja˥˩]', tone: 'Measured professional cadence' },
      AR: { phonetic: '/hal yum-ki-nu-ka mu-SHAA-ra-kat wij-hat NA-za-rik HAT-taa na-ta-MAK-ka-na min at-tan-SEEQ/', ipa: '[hal jum.ki.nu.ka muˈʃaː.ra.kat ˈwidʒ.hat ˈna.ðˤa.rik]', tone: 'Modern Standard Arabic professional register' },
      HI: { phonetic: '/kyaa aap ap-naa drish-ti-KON saa-jhaa kar sak-te hain taa-ki ham pra-BHAA-vee dhang se sa-man-VAY kar sa-ken/', ipa: '[kjaː aːp əp.naː d̪ɾɪʂ.ʈɪ.koːɳ saː.dʒʱaː kəɾ sək.t̪eː ɦɛ̃ː]', tone: 'Formal collaborative Hindi register' },
      RU: { phonetic: '/nye mag-LEE by vy pa-dye-LEET-sya sva-YEY TOCH-kay ZRYE-nee-ya SHTO-by my mag-LEE ef-fek-TEEV-na ka-ar-dee-NEE-ra-vat/', ipa: '[nʲɪ mɐˈɡlʲi bɨ vɨ pə.dʲɪˈlʲit.sə svɐˈjej ˈtotɕ.kəj ˈzrʲe.nʲɪ.jə]', tone: 'Polite diplomatic cadence' },
      UK: { phonetic: '/chy ne moh-LY b vy po-di-LY-ty-sya svo-YE-yu TOCH-ko-yu ZO-ru/', ipa: '[tʃɪ nɛ mɔɦ.ˈlɪ b ʋɪ pɔ.dʲi.ˈlɪ.tɪ.sʲɑ]', tone: 'Polite diplomatic Ukrainian cadence' },
      NL: { phonetic: '/kunt oo oow per-spek-TEEF DAY-len zoh-DAHT vuh ef-fek-TEEF KUN-nen koh-or-dee-NAY-ren/', ipa: '[kʏnt y yw pɛr.spɛk.ˈtif ˈdeː.lən]', tone: 'Polite Dutch collaborative inquiry' },
      HE: { phonetic: '/ha-EEM too-KHAL le-sha-TEF et ne-koo-DAT ha-ma-BAT shel-KHA/', ipa: '[ha.ˈʔim tu.ˈχal le.ʃa.ˈtef]', tone: 'Polite Hebrew collaborative inquiry' }
    }
  },
  'excuse me where is the exit': {
    translations: {
      EN: 'Excuse me, where is the exit?',
      ES: 'Disculpe, ¿dónde está la salida?',
      FR: 'Excusez-moi, où est la sortie ?',
      DE: 'Entschuldigung, wo ist der Ausgang?',
      IT: 'Mi scusi, dov’è l’uscita?',
      PT: 'Com licença, onde fica a saída?',
      JA: 'すみません、出口はどこですか？',
      KO: '실례합니다, 출구가 어디에 있습니까?',
      ZH: '请问，出口在哪里？',
      AR: 'عفواً، أين المخرج؟',
      HI: 'क्षमा करें, निकास द्वार कहाँ है?',
      RU: 'Извините, где находится выход?',
      UK: 'Вибачте, де знаходиться вихід?',
      NL: 'Pardon, waar is de uitgang?',
      HE: 'סליחה, איפה היציאה?'
    },
    phonetics: {
      EN: { phonetic: '/ik-SKYOOZ mee wehr iz thuh EG-zit/', ipa: '[ɪkˈskjuːz miː wɛɹ ɪz ðə ˈɛɡ.zɪt]', tone: 'Clear navigation question' },
      ES: { phonetic: '/dees-KOOL-peh DOHN-deh ehs-TAH lah sah-LEE-dah/', ipa: '[disˈkul.pe ˈðon.de esˈta la saˈli.ða]', tone: 'Stress on DOHN-deh and sah-LEE-dah' },
      FR: { phonetic: '/ehk-skü-zeh-MWAH OO eh lah sor-TEE/', ipa: '[ɛk.sky.ze.mwa u ɛ la sɔʁ.ti]', tone: 'Clear final stress on sor-TEE' },
      DE: { phonetic: '/ehnt-SHOOL-dee-goong VOH ist dehr OWS-gahng/', ipa: '[ɛntˈʃʊl.dɪ.ɡʊŋ voː ɪst deːɐ̯ ˈaʊs.ɡaŋ]', tone: 'Compound stress on OWS-gahng' },
      IT: { phonetic: '/mee SKOO-zee doh-VEH loo-SHEE-tah/', ipa: '[mi ˈsku.zi doˈvɛ luʃˈʃi.ta]', tone: 'Palatal /ʃ/ in uscita' },
      PT: { phonetic: '/kohn lee-SEHN-sah OHN-jee FEE-kah ah sah-EE-dah/', ipa: '[kõ liˈsẽ.sɐ ˈõ.dʒi ˈfi.kɐ ɐ sɐˈi.dɐ]', tone: 'Hiatus stress on sa-í-da' },
      JA: { phonetic: '/su-mi-ma-SEN DE-gu-chi wa DO-ko de-su KA/', ipa: '[sɯ.mʲi.ma.seɴ de.ɡɯ.tɕi wa do.ko de.sɯ ka]', tone: 'Rising question KA ↗' },
      KO: { phonetic: '/sil-lye-HAM-ni-da CHUL-gu-ga eo-DI-eh eet-SEUM-ni-kka/', ipa: '[ɕil.lje.ham.ni.da tɕʰul.ɡu.ɡa ʌ.di.e it.s͈ɯm.ni.k͈a]', tone: 'Formal question rise -kka ↗' },
      ZH: { phonetic: '/qǐng-wèn chū-kǒu zài nǎ-lǐ/', ipa: '[tɕʰiŋ˨˩.wən˥˩ tʂʰu˥.kʰoʊ˨˩ tsaɪ˥˩ na˧˥.li˨˩˦]', tone: 'Polite qǐng-wèn opening' },
      AR: { phonetic: '/AF-wan AY-na al-MAKH-raj/', ipa: '[ˈʕaf.wan ˈʔaj.na alˈmaχ.radʒ]', tone: 'Stress on AY-na and MAKH-raj' },
      HI: { phonetic: '/ksha-MAA ka-ren ni-KAAS dvaar ka-HAAN hai/', ipa: '[kʂə.maː kə.ɾẽː nɪ.kaːs d̪ʋaːɾ kə.ɦaːⁿ ɦɛː]', tone: 'Clear stress on ni-KAAS' },
      RU: { phonetic: '/eez-vee-NEE-tye GDYEH na-KHO-deet-sya VY-khat/', ipa: '[ɪz.vʲɪˈnʲi.tʲɪ ɡdʲe nɐˈxo.dʲɪt.sə ˈvɨ.xət]', tone: 'Initial stress on VY-khat' },
      UK: { phonetic: '/VY-bach-te DEH zna-KHO-dyt-sya VY-khid/', ipa: '[ˈʋɪ.bɑtʃ.tɛ dɛ znɑ.ˈxɔ.dɪtʲ.sʲɑ ˈʋɪ.xʲid]', tone: 'Initial stress on VY-khid' },
      NL: { phonetic: '/pahr-DOHN VAHR is duh OYT-khahng/', ipa: '[pɑr.ˈdɔn ʋaːr ɪs də ˈœyt.ɣɑŋ]', tone: 'Stress on OYT-khahng' },
      HE: { phonetic: '/slee-KHAH EY-fo ha-ye-tsee-AH/', ipa: '[sli.ˈχa ˈej.fo ha.je.tsi.ˈʔa]', tone: 'Ultimate stress on ye-tsee-AH' }
    }
  }
};

// Expanded word-level vocabulary covering 160+ frequent words across all 15 hubs so arbitrary sentences translate cleanly
export const EXPANDED_VOCAB: Record<
  string,
  {
    trans: Record<string, string>;
    phon: Record<string, string>;
  }
> = {
  hello: {
    trans: { EN: 'hello', ES: 'hola', FR: 'bonjour', DE: 'hallo', IT: 'ciao', PT: 'olá', JA: 'こんにちは', HI: 'नमस्ते', RU: 'здравствуйте', ZH: '你好', AR: 'مرحباً', UK: 'привіт', KO: '안녕하세요', HE: 'שלום', NL: 'hallo', ASL: '[HELLO]' },
    phon: { EN: 'heh-LOH', ES: 'OH-lah', FR: 'bohn-ZHOOR', DE: 'HAH-loh', IT: 'CHOW', PT: 'oh-LAH', JA: 'kon-ni-chi-WA', HI: 'na-mas-TEH', RU: 'ZDRAH-stvooy-tye', ZH: 'nǐ-hǎo', AR: 'MAR-ha-ban', UK: 'pry-VIT', KO: 'an-nyeong-ha-SE-yo', HE: 'sha-LOM', NL: 'HAH-loh', ASL: 'SIGN-HELLO' }
  },
  welcome: {
    trans: { EN: 'welcome', ES: 'bienvenido', FR: 'bienvenue', DE: 'willkommen', IT: 'benvenuto', PT: 'bem-vindo', JA: 'ようこそ', HI: 'स्वागत है', RU: 'добро пожаловать', ZH: '欢迎', AR: 'أهلاً وسهلاً', UK: 'ласкаво просимо', KO: '환영합니다', HE: 'ברוך הבא', NL: 'welkom', ASL: '[WELCOME]' },
    phon: { EN: 'WEL-kuhm', ES: 'byehn-beh-NEE-doh', FR: 'byahn-vuh-NU', DE: 'vil-KOH-men', IT: 'behn-veh-NOO-toh', PT: 'bayng-VEEN-doo', JA: 'YOH-ko-so', HI: 'SVAA-gat hai', RU: 'da-BRO pa-ZHAH-la-vat', ZH: 'huān-yíng', AR: 'AH-lan wa SAH-lan', UK: 'las-KA-vo PRO-sy-mo', KO: 'hwan-yeong-HAM-ni-da', HE: 'ba-ROOKH ha-BAH', NL: 'VEL-kom', ASL: 'SIGN-WELCOME' }
  },
  hi: {
    trans: { EN: 'hi', ES: 'hola', FR: 'salut', DE: 'hi', IT: 'ciao', PT: 'oi', JA: 'やあ', HI: 'नमस्ते', RU: 'привет', ZH: '嗨', AR: 'أهلاً', UK: 'привіт', KO: '안녕', HE: 'היי', NL: 'hoi', ASL: '[HI]' },
    phon: { EN: 'hahy', ES: 'OH-lah', FR: 'sa-LU', DE: 'HAHY', IT: 'CHOW', PT: 'OY', JA: 'YAA', HI: 'na-mas-TEH', RU: 'pree-VYET', ZH: 'haī', AR: 'AH-lan', UK: 'pry-VIT', KO: 'an-nyeong', HE: 'ha-EE', NL: 'HOY', ASL: 'SIGN-HI' }
  },
  good: {
    trans: { EN: 'good', ES: 'bueno', FR: 'bon', DE: 'gut', IT: 'buono', PT: 'bom', JA: '良い', HI: 'अच्छा', RU: 'хороший', ZH: '好', AR: 'جيد', UK: 'добрий', KO: '좋은', HE: 'טוב', NL: 'goed', ASL: '[GOOD]' },
    phon: { EN: 'GOOD', ES: 'BWEH-noh', FR: 'BOHN', DE: 'GOOT', IT: 'BWOH-noh', PT: 'BOHNG', JA: 'YOY', HI: 'ACH-chhaa', RU: 'kha-RO-shiy', ZH: 'hǎo', AR: 'JAY-yid', UK: 'DOB-ryy', KO: 'JO-eun', HE: 'TOV', NL: 'KHOOT', ASL: 'SIGN-GOOD' }
  },
  morning: {
    trans: { EN: 'morning', ES: 'mañana', FR: 'matin', DE: 'Morgen', IT: 'mattina', PT: 'manhã', JA: '朝', HI: 'सुबह', RU: 'утро', ZH: '早上', AR: 'صباح', UK: 'ранок', KO: '아침', HE: 'בוקר', NL: 'ochtend', ASL: '[MORNING]' },
    phon: { EN: 'MOR-ning', ES: 'mah-NYAH-nah', FR: 'ma-TAHN', DE: 'MOR-gen', IT: 'maht-TEE-nah', PT: 'mah-NYAHNG', JA: 'AH-sah', HI: 'soo-BAH', RU: 'OO-tra', ZH: 'zǎo-shàng', AR: 'sa-BAAH', UK: 'RA-nok', KO: 'A-chim', HE: 'BO-ker', NL: 'OKH-tent', ASL: 'SIGN-MORNING' }
  },
  today: {
    trans: { EN: 'today', ES: 'hoy', FR: 'aujourd’hui', DE: 'heute', IT: 'oggi', PT: 'hoje', JA: '今日', HI: 'आज', RU: 'сегодня', ZH: '今天', AR: 'اليوم', UK: 'сьогодні', KO: '오늘', HE: 'היום', NL: 'vandaag', ASL: '[TODAY]' },
    phon: { EN: 'tuh-DAY', ES: 'OY', FR: 'oh-zhoor-DWEE', DE: 'HOY-tuh', IT: 'OHD-jee', PT: 'OH-zhee', JA: 'KYOH', HI: 'AAJ', RU: 'see-VOD-nya', ZH: 'jīn-tiān', AR: 'al-YAWM', UK: 'syo-HOD-ni', KO: 'O-neul', HE: 'ha-YOM', NL: 'vahn-DAAKH', ASL: 'SIGN-TODAY' }
  },
  tomorrow: {
    trans: { EN: 'tomorrow', ES: 'mañana', FR: 'demain', DE: 'morgen', IT: 'domani', PT: 'amanhã', JA: '明日', HI: 'कल', RU: 'завтра', ZH: '明天', AR: 'غداً', UK: 'завтра', KO: '내일', HE: 'מחר', NL: 'morgen', ASL: '[TOMORROW]' },
    phon: { EN: 'tuh-MOR-oh', ES: 'mah-NYAH-nah', FR: 'duh-MAHN', DE: 'MOR-gen', IT: 'doh-MAH-nee', PT: 'ah-mah-NYAHNG', JA: 'ah-shee-TAH', HI: 'KAL', RU: 'ZAHF-tra', ZH: 'míng-tiān', AR: 'GHA-dan', UK: 'ZAV-tra', KO: 'NAE-il', HE: 'ma-KHAR', NL: 'MOR-khen', ASL: 'SIGN-TOMORROW' }
  },
  how: {
    trans: { EN: 'how', ES: 'cómo', FR: 'comment', DE: 'wie', IT: 'come', PT: 'como', JA: 'どう', HI: 'कैसे', RU: 'как', ZH: '怎么', AR: 'كيف', UK: 'як', KO: '어떻게', HE: 'איך', NL: 'hoe', ASL: '[HOW]' },
    phon: { EN: 'HOW', ES: 'KOH-moh', FR: 'koh-MAHN', DE: 'VEE', IT: 'KOH-meh', PT: 'KOH-moo', JA: 'DOH', HI: 'KAI-se', RU: 'KAHK', ZH: 'zěn-me', AR: 'KAY-fa', UK: 'YAK', KO: 'eo-TTEO-ke', HE: 'EYKH', NL: 'HOO', ASL: 'SIGN-HOW' }
  },
  where: {
    trans: { EN: 'where', ES: 'dónde', FR: 'où', DE: 'wo', IT: 'dove', PT: 'onde', JA: 'どこ', HI: 'कहाँ', RU: 'где', ZH: '哪里', AR: 'أين', UK: 'де', KO: '어디', HE: 'איפה', NL: 'waar', ASL: '[WHERE?]' },
    phon: { EN: 'WEHR', ES: 'DOHN-deh', FR: 'OO', DE: 'VOH', IT: 'DOH-veh', PT: 'OHN-jee', JA: 'DO-ko', HI: 'ka-HAAN', RU: 'GDYEH', ZH: 'nǎ-lǐ', AR: 'AY-na', UK: 'DEH', KO: 'eo-DI', HE: 'EY-fo', NL: 'VAHR', ASL: 'SIGN-WHERE' }
  },
  what: {
    trans: { EN: 'what', ES: 'qué', FR: 'quoi', DE: 'was', IT: 'cosa', PT: 'o que', JA: '何', HI: 'क्या', RU: 'что', ZH: '什么', AR: 'ماذا', UK: 'що', KO: '무엇', HE: 'מה', NL: 'wat', ASL: '[WHAT?]' },
    phon: { EN: 'WUHT', ES: 'KEH', FR: 'KWAH', DE: 'VAHS', IT: 'KOH-sah', PT: 'oo KEH', JA: 'NA-ni', HI: 'KYAA', RU: 'SHTO', ZH: 'shén-me', AR: 'MAA-dhaa', UK: 'SHCHO', KO: 'MU-eot', HE: 'MAH', NL: 'VAHT', ASL: 'SIGN-WHAT' }
  },
  when: {
    trans: { EN: 'when', ES: 'cuándo', FR: 'quand', DE: 'wann', IT: 'quando', PT: 'quando', JA: 'いつ', HI: 'कब', RU: 'когда', ZH: '什么时候', AR: 'متى', UK: 'коли', KO: '언제', HE: 'מתי', NL: 'wanneer', ASL: '[WHEN?]' },
    phon: { EN: 'WEN', ES: 'KWAHN-doh', FR: 'KAHN', DE: 'VAHN', IT: 'KWAHN-doh', PT: 'KWAHN-doo', JA: 'EE-tsu', HI: 'KAB', RU: 'kag-DAH', ZH: 'shén-me shí-hòu', AR: 'MA-taa', UK: 'ko-LY', KO: 'EON-je', HE: 'ma-TAY', NL: 'vahn-NEER', ASL: 'SIGN-WHEN' }
  },
  who: {
    trans: { EN: 'who', ES: 'quién', FR: 'qui', DE: 'wer', IT: 'chi', PT: 'quem', JA: '誰', HI: 'कौन', RU: 'кто', ZH: '谁', AR: 'من', UK: 'хто', KO: '누구', HE: 'מי', NL: 'wie', ASL: '[WHO?]' },
    phon: { EN: 'HOO', ES: 'KYEHN', FR: 'KEE', DE: 'VEHR', IT: 'KEE', PT: 'KAYNG', JA: 'DA-re', HI: 'KAUN', RU: 'KTO', ZH: 'shéi', AR: 'MAN', UK: 'KHTO', KO: 'NU-gu', HE: 'MEE', NL: 'VEE', ASL: 'SIGN-WHO' }
  },
  why: {
    trans: { EN: 'why', ES: 'por qué', FR: 'pourquoi', DE: 'warum', IT: 'perché', PT: 'por que', JA: 'なぜ', HI: 'क्यों', RU: 'почему', ZH: '为什么', AR: 'لماذا', UK: 'чому', KO: '왜', HE: 'למה', NL: 'waarom', ASL: '[WHY?]' },
    phon: { EN: 'WAHY', ES: 'pohr KEH', FR: 'poor-KWAH', DE: 'vah-ROOM', IT: 'pehr-KEH', PT: 'pohr KEH', JA: 'NA-ze', HI: 'KYON', RU: 'pa-chee-MOO', ZH: 'wèi-shén-me', AR: 'li-MAA-dhaa', UK: 'cho-MU', KO: 'WAE', HE: 'LA-mah', NL: 'vah-ROM', ASL: 'SIGN-WHY' }
  },
  i: {
    trans: { EN: 'I', ES: 'yo', FR: 'je', DE: 'ich', IT: 'io', PT: 'eu', JA: '私', HI: 'मैं', RU: 'я', ZH: '我', AR: 'أنا', UK: 'я', KO: '저는', HE: 'אני', NL: 'ik', ASL: '[IX-ME]' },
    phon: { EN: 'AHY', ES: 'YOH', FR: 'ZHUH', DE: 'IKH', IT: 'EE-oh', PT: 'EH-oo', JA: 'wa-ta-shi', HI: 'MAIN', RU: 'YAH', ZH: 'wǒ', AR: 'A-na', UK: 'YAH', KO: 'JEO-neun', HE: 'a-NEE', NL: 'IK', ASL: 'IX-ME' }
  },
  you: {
    trans: { EN: 'you', ES: 'usted', FR: 'vous', DE: 'Sie', IT: 'Lei', PT: 'você', JA: 'あなた', HI: 'आप', RU: 'вы', ZH: '您', AR: 'أنت', UK: 'ви', KO: '당신', HE: 'אתה', NL: 'u', ASL: '[IX-YOU]' },
    phon: { EN: 'YOO', ES: 'oos-TEHD', FR: 'VOO', DE: 'ZEE', IT: 'LAY', PT: 'voh-SEH', JA: 'a-na-ta', HI: 'AAP', RU: 'VY', ZH: 'nín', AR: 'AN-ta', UK: 'VY', KO: 'dang-SHIN', HE: 'a-TAH', NL: 'OO', ASL: 'IX-YOU' }
  },
  we: {
    trans: { EN: 'we', ES: 'nosotros', FR: 'nous', DE: 'wir', IT: 'noi', PT: 'nós', JA: '私たち', HI: 'हम', RU: 'мы', ZH: '我们', AR: 'نحن', UK: 'ми', KO: '우리', HE: 'אנחנו', NL: 'wij', ASL: '[WE]' },
    phon: { EN: 'WEE', ES: 'noh-SOH-trohs', FR: 'NOO', DE: 'VEER', IT: 'NOY', PT: 'NOHSH', JA: 'wa-ta-shi-ta-chi', HI: 'HAM', RU: 'MY', ZH: 'wǒ-men', AR: 'NAH-nu', UK: 'MY', KO: 'OO-ri', HE: 'a-NAKH-noo', NL: 'VAY', ASL: 'SIGN-WE' }
  },
  my: {
    trans: { EN: 'my', ES: 'mi', FR: 'mon', DE: 'mein', IT: 'mio', PT: 'meu', JA: '私の', HI: 'मेरा', RU: 'мой', ZH: '我的', AR: 'لي', UK: 'мій', KO: '제', HE: 'שלי', NL: 'mijn', ASL: '[POSS-MY]' },
    phon: { EN: 'MAHY', ES: 'MEE', FR: 'MOHN', DE: 'MAHYN', IT: 'MEE-oh', PT: 'MEH-oo', JA: 'wa-ta-shi no', HI: 'MEH-raa', RU: 'MOY', ZH: 'wǒ-de', AR: 'LEE', UK: 'MIY', KO: 'JE', HE: 'she-LEE', NL: 'MAYN', ASL: 'POSS-MY' }
  },
  your: {
    trans: { EN: 'your', ES: 'su', FR: 'votre', DE: 'Ihre', IT: 'suo', PT: 'seu', JA: 'あなたの', HI: 'आपका', RU: 'ваш', ZH: '您的', AR: 'لك', UK: 'ваш', KO: '당신의', HE: 'שלך', NL: 'uw', ASL: '[POSS-YOUR]' },
    phon: { EN: 'YOHR', ES: 'SOO', FR: 'VOH-truh', DE: 'EE-ruh', IT: 'SOO-oh', PT: 'SEH-oo', JA: 'a-na-ta no', HI: 'AAP-kaa', RU: 'VAHSH', ZH: 'nín-de', AR: 'LA-ka', UK: 'VASH', KO: 'dang-SHIN-ui', HE: 'shel-KHA', NL: 'OOW', ASL: 'POSS-YOUR' }
  },
  is: {
    trans: { EN: 'is', ES: 'está', FR: 'est', DE: 'ist', IT: 'è', PT: 'está', JA: 'です', HI: 'है', RU: 'находится', ZH: '是', AR: 'هو', UK: 'є', KO: '입니다', HE: 'הוא', NL: 'is', ASL: '[IX]' },
    phon: { EN: 'IZ', ES: 'ehs-TAH', FR: 'EH', DE: 'IST', IT: 'EH', PT: 'ish-TAH', JA: 'de-su', HI: 'HAI', RU: 'na-KHO-deet-sya', ZH: 'shì', AR: 'HU-wa', UK: 'YEH', KO: 'im-NI-da', HE: 'HOO', NL: 'IS', ASL: 'IX-LOC' }
  },
  are: {
    trans: { EN: 'are', ES: 'estás', FR: 'êtes', DE: 'sind', IT: 'sono', PT: 'estão', JA: 'です', HI: 'हैं', RU: 'дела', ZH: '是', AR: 'أنت', UK: 'справи', KO: '입니다', HE: 'שלומך', NL: 'zijn', ASL: '[ARE]' },
    phon: { EN: 'AHR', ES: 'ehs-TAHS', FR: 'EHT', DE: 'ZINT', IT: 'SOH-noh', PT: 'ish-TOWNG', JA: 'de-su', HI: 'HAIN', RU: 'dee-LAH', ZH: 'shì', AR: 'AN-ta', UK: 'SPRA-vy', KO: 'im-NI-da', HE: 'shlom-KHA', NL: 'ZAYN', ASL: 'SIGN-ARE' }
  },
  am: {
    trans: { EN: 'am', ES: 'estoy', FR: 'suis', DE: 'bin', IT: 'sono', PT: 'estou', JA: 'です', HI: 'हूँ', RU: 'есть', ZH: '是', AR: 'أنا', UK: 'є', KO: '입니다', HE: 'אני', NL: 'ben', ASL: '[AM]' },
    phon: { EN: 'AM', ES: 'ehs-TOY', FR: 'SWEE', DE: 'BIN', IT: 'SOH-noh', PT: 'ish-TOH', JA: 'de-su', HI: 'HOON', RU: 'YEST', ZH: 'shì', AR: 'A-na', UK: 'YEH', KO: 'im-NI-da', HE: 'a-NEE', NL: 'BEN', ASL: 'SIGN-AM' }
  },
  have: {
    trans: { EN: 'have', ES: 'tengo', FR: 'ai', DE: 'habe', IT: 'ho', PT: 'tenho', JA: '持っています', HI: 'पास है', RU: 'имею', ZH: '有', AR: 'لدي', UK: 'маю', KO: '있습니다', HE: 'יש', NL: 'heb', ASL: '[HAVE]' },
    phon: { EN: 'HAV', ES: 'TEHN-goh', FR: 'EH', DE: 'HAH-buh', IT: 'OH', PT: 'TEH-nyoo', JA: 'mot-te i-MA-su', HI: 'PAAS hai', RU: 'ee-MYE-yu', ZH: 'yǒu', AR: 'la-DAY-ya', UK: 'MA-yu', KO: 'eet-SEUM-ni-da', HE: 'YESH', NL: 'HEB', ASL: 'SIGN-HAVE' }
  },
  need: {
    trans: { EN: 'need', ES: 'necesito', FR: 'ai besoin de', DE: 'brauche', IT: 'ho bisogno di', PT: 'preciso de', JA: '必要です', HI: 'चाहिए', RU: 'нужна', ZH: '需要', AR: 'أحتاج', UK: 'потребую', KO: '필요합니다', HE: 'צריך', NL: 'heb nodig', ASL: '[NEED]' },
    phon: { EN: 'NEED', ES: 'neh-seh-SEE-toh', FR: 'eh buh-ZWAHN duh', DE: 'BROW-khuh', IT: 'oh bee-ZOH-nyoh dee', PT: 'preh-SEE-zoo deh', JA: 'hi-tsu-YOH de-su', HI: 'CHAA-hi-ye', RU: 'noozh-NAH', ZH: 'xū-yào', AR: 'ah-TAAJ', UK: 'po-tre-BU-yu', KO: 'pi-ryo-HAM-ni-da', HE: 'tsa-REEKH', NL: 'heb NOH-dikh', ASL: 'SIGN-NEED' }
  },
  want: {
    trans: { EN: 'want', ES: 'quiero', FR: 'veux', DE: 'möchte', IT: 'voglio', PT: 'quero', JA: '欲しいです', HI: 'चाहता हूँ', RU: 'хочу', ZH: '想要', AR: 'أريد', UK: 'хочу', KO: '원합니다', HE: 'רוצה', NL: 'wil', ASL: '[WANT]' },
    phon: { EN: 'WAHNT', ES: 'KYEH-roh', FR: 'VUH', DE: 'MURKH-tuh', IT: 'VOH-lyoh', PT: 'KEH-roo', JA: 'ho-SHEE de-su', HI: 'CHAAH-taa hoon', RU: 'kha-CHOO', ZH: 'xiǎng-yào', AR: 'u-REED', UK: 'KHO-chu', KO: 'won-HAM-ni-da', HE: 'ro-TSEH', NL: 'VIL', ASL: 'SIGN-WANT' }
  },
  can: {
    trans: { EN: 'can', ES: 'puedo', FR: 'peux', DE: 'kann', IT: 'posso', PT: 'posso', JA: 'できます', HI: 'सकता हूँ', RU: 'могу', ZH: '可以', AR: 'يمكن', UK: 'можу', KO: '할 수 있습니다', HE: 'יכול', NL: 'kan', ASL: '[CAN]' },
    phon: { EN: 'KAN', ES: 'PWEH-doh', FR: 'PUH', DE: 'KAHN', IT: 'POHS-soh', PT: 'POH-soo', JA: 'de-ki-MA-su', HI: 'SAK-taa hoon', RU: 'ma-GOO', ZH: 'kě-yǐ', AR: 'YUM-kin', UK: 'MO-zhu', KO: 'hal-su-eet-SEUM-ni-da', HE: 'ya-KHOL', NL: 'KAHN', ASL: 'SIGN-CAN' }
  },
  could: {
    trans: { EN: 'could', ES: 'podría', FR: 'pourriez', DE: 'könnten', IT: 'potrebbe', PT: 'poderia', JA: 'いただけますか', HI: 'सकते हैं', RU: 'могли бы', ZH: '能', AR: 'هل يمكنك', UK: 'могли б', KO: '주시겠어요', HE: 'תוכל', NL: 'kunt', ASL: '[COULD]' },
    phon: { EN: 'KOOD', ES: 'poh-DREE-ah', FR: 'poo-RYEH', DE: 'KURN-ten', IT: 'poh-TREHB-beh', PT: 'poh-deh-REE-ah', JA: 'i-ta-da-ke-MA-su ka', HI: 'SAK-te hain', RU: 'mag-LEE by', ZH: 'néng', AR: 'hal yum-ki-nu-ka', UK: 'moh-LY b', KO: 'ju-si-GES-seo-yo', HE: 'too-KHAL', NL: 'KUNT', ASL: 'SIGN-COULD' }
  },
  repeat: {
    trans: { EN: 'repeat', ES: 'repetir', FR: 'répéter', DE: 'wiederholen', IT: 'ripetere', PT: 'repetir', JA: '繰り返す', HI: 'दोहराना', RU: 'повторить', ZH: '重复', AR: 'تكرار', UK: 'повторити', KO: '다시 말하다', HE: 'לחזור', NL: 'herhalen', ASL: '[REPEAT]' },
    phon: { EN: 'ri-PEET', ES: 'rreh-peh-TEER', FR: 'reh-peh-TEH', DE: 'vee-der-HOH-len', IT: 'ree-PEH-teh-reh', PT: 'rreh-peh-TEER', JA: 'ku-ri-ka-E-su', HI: 'doh-RAA-naa', RU: 'paf-ta-REET', ZH: 'chóng-fù', AR: 'tak-RAAR', UK: 'pov-to-RY-ty', KO: 'DA-si mal-ha-da', HE: 'lakh-ZOR', NL: 'her-HAH-len', ASL: 'SIGN-REPEAT' }
  },
  slowly: {
    trans: { EN: 'slowly', ES: 'despacio', FR: 'lentement', DE: 'langsam', IT: 'lentamente', PT: 'devagar', JA: 'ゆっくり', HI: 'धीरे-धीरे', RU: 'медленно', ZH: '慢一点', AR: 'ببطء', UK: 'повільно', KO: '천천히', HE: 'לאט', NL: 'langzaam', ASL: '[SLOWLY]' },
    phon: { EN: 'SLOH-lee', ES: 'dehs-PAH-syoh', FR: 'lahnt-MAHN', DE: 'LAHNG-zahm', IT: 'lehn-tah-MEHN-teh', PT: 'deh-vah-GAHR', JA: 'YOOK-ku-ri', HI: 'DHEE-re DHEE-re', RU: 'MYED-lyen-na', ZH: 'màn yī-diǎn', AR: 'bi-BUT', UK: 'po-VIL-no', KO: 'cheon-cheon-hi', HE: 'le-AT', NL: 'LAHNG-zaahm', ASL: 'SIGN-SLOWLY' }
  },
  patience: {
    trans: { EN: 'patience', ES: 'paciencia', FR: 'patience', DE: 'Geduld', IT: 'pazienza', PT: 'paciência', JA: '辛抱', HI: 'धैर्य', RU: 'терпение', ZH: '耐心', AR: 'صبر', UK: 'терпіння', KO: '인내심', HE: 'סבלנות', NL: 'geduld', ASL: '[PATIENCE]' },
    phon: { EN: 'PAY-shuns', ES: 'pah-SYEHN-syah', FR: 'pah-SYAHNS', DE: 'guh-DOOLT', IT: 'pah-TSYEHN-tsah', PT: 'pah-SYEHN-syah', JA: 'shin-boh', HI: 'DHAIR-ya', RU: 'tyer-PYE-nee-ye', ZH: 'nài-xīn', AR: 'SABR', UK: 'ter-PIN-nya', KO: 'in-NAE-sim', HE: 'sav-la-NOOT', NL: 'khuh-DULT', ASL: 'SIGN-PATIENCE' }
  },
  assistance: {
    trans: { EN: 'assistance', ES: 'asistencia', FR: 'assistance', DE: 'Unterstützung', IT: 'assistenza', PT: 'assistência', JA: '支援', HI: 'सहायता', RU: 'помощь', ZH: '协助', AR: 'مساعدة', UK: 'допомога', KO: '도움', HE: 'סיוע', NL: 'hulp', ASL: '[ASSISTANCE]' },
    phon: { EN: 'uh-SIS-tuhns', ES: 'ah-sees-TEHN-syah', FR: 'a-sees-TAHNS', DE: 'oon-ter-SHTÜT-tsoong', IT: 'ahs-sees-TEHN-tsah', PT: 'ah-sees-TAYN-syah', JA: 'shi-EN', HI: 'sa-HAA-ya-taa', RU: 'PO-mashch', ZH: 'xié-zhù', AR: 'mu-SAA-a-dah', UK: 'do-po-MO-ha', KO: 'DO-oom', HE: 'see-YOO-a', NL: 'HULP', ASL: 'SIGN-ASSISTANCE' }
  },
  kitchen: {
    trans: { EN: 'kitchen', ES: 'cocina', FR: 'cuisine', DE: 'Küche', IT: 'cucina', PT: 'cozinha', JA: 'キッチン', HI: 'रसोई', RU: 'кухня', ZH: '厨房', AR: 'مطبخ', UK: 'кухня', KO: '주방', HE: 'מטבח', NL: 'keuken', ASL: '[KITCHEN]' },
    phon: { EN: 'KI-chen', ES: 'koh-SEE-nah', FR: 'kwee-ZEEN', DE: 'KÜ-khuh', IT: 'koo-CHEE-nah', PT: 'koh-ZEE-nyah', JA: 'KIT-chin', HI: 'ra-SO-ee', RU: 'KOOKH-nya', ZH: 'chú-fáng', AR: 'MAT-bakh', UK: 'KUKH-nya', KO: 'JU-bang', HE: 'mit-BAKH', NL: 'KUR-ken', ASL: 'SIGN-KITCHEN' }
  },
  meal: {
    trans: { EN: 'meal', ES: 'comida', FR: 'repas', DE: 'Mahlzeit', IT: 'pasto', PT: 'refeição', JA: '食事', HI: 'भोजन', RU: 'еда', ZH: '餐食', AR: 'وجبة', UK: 'страва', KO: '식사', HE: 'ארוחה', NL: 'maaltijd', ASL: '[MEAL]' },
    phon: { EN: 'MEEL', ES: 'koh-MEE-dah', FR: 'ruh-PAH', DE: 'MAHL-tsahyt', IT: 'PAHS-toh', PT: 'rreh-fay-SOWNG', JA: 'sho-ku-JI', HI: 'BHO-jan', RU: 'ye-DAH', ZH: 'cān-shí', AR: 'WAJ-bah', UK: 'STRA-va', KO: 'SIK-sa', HE: 'a-roo-KHAH', NL: 'MAHL-tayt', ASL: 'SIGN-MEAL' }
  },
  pantry: {
    trans: { EN: 'pantry', ES: 'despensa', FR: 'garde-manger', DE: 'Speisekammer', IT: 'dispensa', PT: 'despensa', JA: '食料庫', HI: 'भंडार', RU: 'кладовая', ZH: '食品室', AR: 'مخزن الطعام', UK: 'комора', KO: '식품 저장소', HE: 'מזווה', NL: 'voorraadkast', ASL: '[PANTRY]' },
    phon: { EN: 'PAN-tree', ES: 'dehs-PEHN-sah', FR: 'gard-mahn-ZHEH', DE: 'SHPAHY-zuh-kah-mer', IT: 'dees-PEHN-sah', PT: 'dish-PEHN-sah', JA: 'sho-ku-ryoh-KO', HI: 'bhan-DAAR', RU: 'kla-da-VAH-ya', ZH: 'shí-pǐn-shì', AR: 'MAKH-zan', UK: 'ko-MO-ra', KO: 'sik-pum JEO-jang-so', HE: 'maz-VEH', NL: 'VOHR-raht-kahst', ASL: 'SIGN-PANTRY' }
  },
  allergies: {
    trans: { EN: 'allergies', ES: 'alergias', FR: 'allergies', DE: 'Allergien', IT: 'allergie', PT: 'alergias', JA: 'アレルギー', HI: 'एलर्जी', RU: 'аллергия', ZH: '过敏', AR: 'حساسية', UK: 'алергія', KO: '알레르기', HE: 'אלרגיות', NL: 'allergieën', ASL: '[ALLERGIES]' },
    phon: { EN: 'A-ler-jeez', ES: 'ah-LEHR-hyahs', FR: 'a-lehr-ZHEE', DE: 'ah-lehr-GEE-en', IT: 'ahl-lehr-JEE-eh', PT: 'ah-lehr-ZHEE-ahs', JA: 'a-re-ru-GEE', HI: 'e-lar-JEE', RU: 'al-lyer-GEE-ya', ZH: 'guò-mǐn', AR: 'ha-SAA-si-yah', UK: 'a-ler-HI-ya', KO: 'al-le-REU-gi', HE: 'a-LER-gee-yot', NL: 'ah-ler-KHEE-uhn', ASL: 'SIGN-ALLERGIES' }
  },
  speak: {
    trans: { EN: 'speak', ES: 'hablar', FR: 'parler', DE: 'sprechen', IT: 'parlare', PT: 'falar', JA: '話す', HI: 'बोलना', RU: 'говорить', ZH: '说', AR: 'أتحدث', UK: 'говорити', KO: '말하다', HE: 'לדבר', NL: 'spreken', ASL: '[SPEAK]' },
    phon: { EN: 'SPEEK', ES: 'ah-BLAHR', FR: 'par-LEH', DE: 'SHPREH-khen', IT: 'par-LAH-reh', PT: 'fah-LAHR', JA: 'ha-NA-su', HI: 'BOL-naa', RU: 'ga-va-REET', ZH: 'shuō', AR: 'a-ta-HAD-dath', UK: 'ho-vo-RY-ty', KO: 'mal-HA-da', HE: 'le-da-BER', NL: 'SPRAY-ken', ASL: 'SIGN-SPEAK' }
  },
  understand: {
    trans: { EN: 'understand', ES: 'entiendo', FR: 'comprends', DE: 'verstehe', IT: 'capisco', PT: 'entendo', JA: '分かります', HI: 'समझता हूँ', RU: 'понимаю', ZH: '明白', AR: 'أفهم', UK: 'розумію', KO: '이해합니다', HE: 'מבין', NL: 'begrijp', ASL: '[UNDERSTAND]' },
    phon: { EN: 'un-der-STAND', ES: 'ehn-TYEHN-doh', FR: 'kohm-PRAHN', DE: 'fehr-SHTEH-uh', IT: 'kah-PEES-koh', PT: 'ehn-TAYN-doo', JA: 'wa-ka-ri-MA-su', HI: 'sa-MAJH-taa hoon', RU: 'pa-nee-MAH-yu', ZH: 'míng-bái', AR: 'AF-ham', UK: 'ro-zu-MI-yu', KO: 'i-hae-HAM-ni-da', HE: 'me-VEEN', NL: 'buh-KHRAYP', ASL: 'SIGN-UNDERSTAND' }
  },
  water: {
    trans: { EN: 'water', ES: 'agua', FR: 'eau', DE: 'Wasser', IT: 'acqua', PT: 'água', JA: '水', HI: 'पानी', RU: 'вода', ZH: '水', AR: 'ماء', UK: 'вода', KO: '물', HE: 'מים', NL: 'water', ASL: '[WATER]' },
    phon: { EN: 'WAW-ter', ES: 'AH-gwah', FR: 'OH', DE: 'VAH-ser', IT: 'AHK-kwah', PT: 'AH-gwah', JA: 'mi-ZU', HI: 'PAA-nee', RU: 'vah-DAH', ZH: 'shuǐ', AR: 'MAA', UK: 'vo-DAH', KO: 'MOOL', HE: 'MA-yeem', NL: 'VAH-ter', ASL: 'SIGN-WATER' }
  },
  food: {
    trans: { EN: 'food', ES: 'comida', FR: 'nourriture', DE: 'Essen', IT: 'cibo', PT: 'comida', JA: '食べ物', HI: 'भोजन', RU: 'еда', ZH: '食物', AR: 'طعام', UK: 'їжа', KO: '음식', HE: 'אוכל', NL: 'eten', ASL: '[FOOD]' },
    phon: { EN: 'FOOD', ES: 'koh-MEE-dah', FR: 'noo-ree-TUR', DE: 'EH-sen', IT: 'CHEE-boh', PT: 'koh-MEE-dah', JA: 'ta-be-mo-NO', HI: 'BHO-jan', RU: 'ye-DAH', ZH: 'shí-wù', AR: 'ta-AAM', UK: 'YI-zha', KO: 'EUM-sik', HE: 'O-khel', NL: 'AY-ten', ASL: 'SIGN-FOOD' }
  },
  coffee: {
    trans: { EN: 'coffee', ES: 'café', FR: 'café', DE: 'Kaffee', IT: 'caffè', PT: 'café', JA: 'コーヒー', HI: 'कॉफ़ी', RU: 'кофе', ZH: '咖啡', AR: 'قهوة', UK: 'кава', KO: '커피', HE: 'קפה', NL: 'koffie', ASL: '[COFFEE]' },
    phon: { EN: 'KAW-fee', ES: 'kah-FEH', FR: 'ka-FEH', DE: 'KAH-feh', IT: 'kahf-FEH', PT: 'kah-FEH', JA: 'koh-HEE', HI: 'KAW-fee', RU: 'KO-fye', ZH: 'kā-fēi', AR: 'QAH-wah', UK: 'KAH-va', KO: 'KEO-pi', HE: 'ka-FEH', NL: 'KOF-fee', ASL: 'SIGN-COFFEE' }
  },
  doctor: {
    trans: { EN: 'doctor', ES: 'médico', FR: 'médecin', DE: 'Arzt', IT: 'medico', PT: 'médico', JA: '医者', HI: 'डॉक्टर', RU: 'врач', ZH: '医生', AR: 'طبيب', UK: 'лікар', KO: '의사', HE: 'רופא', NL: 'dokter', ASL: '[DOCTOR]' },
    phon: { EN: 'DOK-ter', ES: 'MEH-dee-koh', FR: 'mehd-SAHN', DE: 'AHRTS', IT: 'MEH-dee-koh', PT: 'MEH-jee-koo', JA: 'i-SHA', HI: 'DAWK-tar', RU: 'VRAHCH', ZH: 'yī-shēng', AR: 'ta-BEEB', UK: 'LI-kar', KO: 'UI-sa', HE: 'ro-FEH', NL: 'DOK-ter', ASL: 'SIGN-DOCTOR' }
  },
  hospital: {
    trans: { EN: 'hospital', ES: 'hospital', FR: 'hôpital', DE: 'Krankenhaus', IT: 'ospedale', PT: 'hospital', JA: '病院', HI: 'अस्पताल', RU: 'больница', ZH: '医院', AR: 'مستشفى', UK: 'лікарня', KO: '병원', HE: 'בית חולים', NL: 'ziekenhuis', ASL: '[HOSPITAL]' },
    phon: { EN: 'HOS-pi-tul', ES: 'ohs-pee-TAHL', FR: 'oh-pee-TAL', DE: 'KRAHN-ken-hows', IT: 'ohs-peh-DAH-leh', PT: 'ohsh-pee-TAHL', JA: 'byoh-IN', HI: 'as-pa-TAAL', RU: 'bal-NEE-tsa', ZH: 'yī-yuàn', AR: 'mus-TASH-faa', UK: 'li-KAR-nya', KO: 'BYEONG-won', HE: 'beyt-kho-LEEM', NL: 'ZEE-ken-hoys', ASL: 'SIGN-HOSPITAL' }
  },
  hotel: {
    trans: { EN: 'hotel', ES: 'hotel', FR: 'hôtel', DE: 'Hotel', IT: 'albergo', PT: 'hotel', JA: 'ホテル', HI: 'होटल', RU: 'отель', ZH: '酒店', AR: 'فندق', UK: 'готель', KO: '호텔', HE: 'מלון', NL: 'hotel', ASL: '[HOTEL]' },
    phon: { EN: 'hoh-TEL', ES: 'oh-TEHL', FR: 'oh-TEL', DE: 'hoh-TEL', IT: 'ahl-BEHR-goh', PT: 'oh-TEHL', JA: 'ho-TE-ru', HI: 'HO-tal', RU: 'a-TEL', ZH: 'jiǔ-diàn', AR: 'FUN-duq', UK: 'ho-TEL', KO: 'HO-tel', HE: 'ma-LON', NL: 'hoh-TEL', ASL: 'SIGN-HOTEL' }
  },
  train: {
    trans: { EN: 'train', ES: 'tren', FR: 'train', DE: 'Zug', IT: 'treno', PT: 'trem', JA: '電車', HI: 'ट्रेन', RU: 'поезд', ZH: '火车', AR: 'قطار', UK: 'поїзд', KO: '기차', HE: 'רכבת', NL: 'trein', ASL: '[TRAIN]' },
    phon: { EN: 'TRAYN', ES: 'TREHN', FR: 'TRAHN', DE: 'TSOOK', IT: 'TREH-noh', PT: 'TRAYNG', JA: 'den-SHA', HI: 'TRAYN', RU: 'PO-yezd', ZH: 'huǒ-chē', AR: 'qi-TAAR', UK: 'PO-yizd', KO: 'GI-cha', HE: 'ra-KE-vet', NL: 'TRAYN', ASL: 'SIGN-TRAIN' }
  },
  station: {
    trans: { EN: 'station', ES: 'estación', FR: 'gare', DE: 'Bahnhof', IT: 'stazione', PT: 'estação', JA: '駅', HI: 'स्टेशन', RU: 'вокзал', ZH: '车站', AR: 'محطة', UK: 'вокзал', KO: '역', HE: 'תחנה', NL: 'station', ASL: '[STATION]' },
    phon: { EN: 'STAY-shun', ES: 'ehs-tah-SYOHN', FR: 'GAR', DE: 'BAHN-hohf', IT: 'stah-TSYOH-neh', PT: 'ish-tah-SOWNG', JA: 'E-ki', HI: 'STAY-shan', RU: 'vak-ZAHL', ZH: 'chē-zhàn', AR: 'ma-HAT-tah', UK: 'vok-ZAL', KO: 'YEOK', HE: 'ta-kha-NAH', NL: 'stah-SHON', ASL: 'SIGN-STATION' }
  },
  friend: {
    trans: { EN: 'friend', ES: 'amigo', FR: 'ami', DE: 'Freund', IT: 'amico', PT: 'amigo', JA: '友人', HI: 'दोस्त', RU: 'друг', ZH: '朋友', AR: 'صديق', UK: 'друг', KO: '친구', HE: 'חבר', NL: 'vriend', ASL: '[FRIEND]' },
    phon: { EN: 'FREND', ES: 'ah-MEE-goh', FR: 'ah-MEE', DE: 'FROYNT', IT: 'ah-MEE-koh', PT: 'ah-MEE-goo', JA: 'YOO-jin', HI: 'DOHST', RU: 'DROOK', ZH: 'péng-you', AR: 'sa-DEEQ', UK: 'DRUH', KO: 'CHIN-gu', HE: 'kha-VER', NL: 'VREENT', ASL: 'SIGN-FRIEND' }
  },
  community: {
    trans: { EN: 'community', ES: 'comunidad', FR: 'communauté', DE: 'Gemeinschaft', IT: 'comunità', PT: 'comunidade', JA: 'コミュニティ', HI: 'समुदाय', RU: 'сообщество', ZH: '社区', AR: 'مجتمع', UK: 'спільнота', KO: '공동체', HE: 'קהילה', NL: 'gemeenschap', ASL: '[COMMUNITY]' },
    phon: { EN: 'kuh-MYOO-ni-tee', ES: 'koh-moo-nee-DAHD', FR: 'koh-mu-noh-TEH', DE: 'guh-MAHYN-shaft', IT: 'koh-moo-nee-TAH', PT: 'koh-moo-nee-DAH-jee', JA: 'ko-myu-ni-ti', HI: 'sa-mu-DAAY', RU: 'sa-OB-shche-stva', ZH: 'shè-qū', AR: 'MUJ-ta-ma', UK: 'spil-NO-ta', KO: 'gong-DONG-che', HE: 'ke-hee-LAH', NL: 'khuh-MAYN-skhap', ASL: 'SIGN-COMMUNITY' }
  },
  peace: {
    trans: { EN: 'peace', ES: 'paz', FR: 'paix', DE: 'Frieden', IT: 'pace', PT: 'paz', JA: '平和', HI: 'शांति', RU: 'мир', ZH: '和平', AR: 'سلام', UK: 'мир', KO: '평화', HE: 'שלום', NL: 'vrede', ASL: '[PEACE]' },
    phon: { EN: 'PEES', ES: 'PAHS', FR: 'PEH', DE: 'FREE-den', IT: 'PAH-cheh', PT: 'PAHSH', JA: 'HEH-wah', HI: 'SHAAN-ti', RU: 'MEER', ZH: 'hé-píng', AR: 'sa-LAAM', UK: 'MYR', KO: 'pyeong-HWA', HE: 'sha-LOM', NL: 'VRAY-duh', ASL: 'SIGN-PEACE' }
  },
  help: {
    trans: { EN: 'help', ES: 'ayuda', FR: 'aide', DE: 'Hilfe', IT: 'aiuto', PT: 'ajuda', JA: '助け', HI: 'मदद', RU: 'помощь', ZH: '帮助', AR: 'مساعدة', UK: 'допомога', KO: '도움', HE: 'עזרה', NL: 'hulp', ASL: '[HELP]' },
    phon: { EN: 'HELP', ES: 'ah-YOO-dah', FR: 'EHD', DE: 'HIL-fuh', IT: 'ah-YOO-toh', PT: 'ah-ZHOO-dah', JA: 'ta-su-KE', HI: 'ma-DAD', RU: 'PO-mashch', ZH: 'bāng-zhù', AR: 'mu-SAA-a-dah', UK: 'do-po-MO-ha', KO: 'DO-oom', HE: 'ez-RAH', NL: 'HULP', ASL: 'SIGN-HELP' }
  },
  please: {
    trans: { EN: 'please', ES: 'por favor', FR: 's’il vous plaît', DE: 'bitte', IT: 'per favore', PT: 'por favor', JA: 'お願いします', HI: 'कृपया', RU: 'пожалуйста', ZH: '请', AR: 'من فضلك', UK: 'будь ласка', KO: '부탁합니다', HE: 'בבקשה', NL: 'alstublieft', ASL: '[PLEASE]' },
    phon: { EN: 'PLEEZ', ES: 'pohr fah-VOHR', FR: 'seel voo PLEH', DE: 'BI-tuh', IT: 'pehr fah-VOH-reh', PT: 'pohr fah-VOHR', JA: 'o-ne-ga-i-shi-MA-su', HI: 'KRI-pa-yaa', RU: 'pah-ZHAH-loo-stah', ZH: 'qǐng', AR: 'min FAD-lak', UK: 'BOOD LAS-ka', KO: 'bu-tak-HAM-ni-da', HE: 'be-va-ka-SHAH', NL: 'ahl-stoo-BLEEFT', ASL: 'SIGN-PLEASE' }
  },
  thank: {
    trans: { EN: 'thank', ES: 'gracias', FR: 'merci', DE: 'danke schön', IT: 'grazie', PT: 'obrigado', JA: 'ありがとう', HI: 'धन्यवाद', RU: 'спасибо', ZH: '谢谢', AR: 'شكراً', UK: 'дякую', KO: '고마워요', HE: 'תודה', NL: 'dank je wel', ASL: '[THANK-YOU]' },
    phon: { EN: 'THANGK', ES: 'GRAH-syahs', FR: 'mehr-SEE', DE: 'DAHN-kuh shurn', IT: 'GRAHT-syeh', PT: 'oh-bree-GAH-doo', JA: 'a-RI-ga-toh', HI: 'dhan-ya-VAAD', RU: 'spah-SEE-bah', ZH: 'xiè-xie', AR: 'SHUK-ran', UK: 'DYA-ku-yu', KO: 'go-MA-wo-yo', HE: 'to-DAH', NL: 'DAHNK yuh vel', ASL: 'SIGN-THANK-YOU' }
  },
  thanks: {
    trans: { EN: 'thanks', ES: 'gracias', FR: 'merci', DE: 'danke', IT: 'grazie', PT: 'obrigado', JA: 'ありがとう', HI: 'धन्यवाद', RU: 'спасибо', ZH: '谢谢', AR: 'شكراً', UK: 'дякую', KO: '감사합니다', HE: 'תודה', NL: 'bedankt', ASL: '[THANK-YOU]' },
    phon: { EN: 'THANGKS', ES: 'GRAH-syahs', FR: 'mehr-SEE', DE: 'DAHN-kuh', IT: 'GRAHT-syeh', PT: 'oh-bree-GAH-doo', JA: 'a-RI-ga-toh', HI: 'dhan-ya-VAAD', RU: 'spah-SEE-bah', ZH: 'xiè-xie', AR: 'SHUK-ran', UK: 'DYA-ku-yu', KO: 'gam-sa-HAM-ni-da', HE: 'to-DAH', NL: 'buh-DAHNKT', ASL: 'SIGN-THANK-YOU' }
  },
  and: {
    trans: { EN: 'and', ES: 'y', FR: 'et', DE: 'und', IT: 'e', PT: 'e', JA: 'と', HI: 'और', RU: 'и', ZH: '和', AR: 'و', UK: 'і', KO: '그리고', HE: 'ו-', NL: 'en', ASL: '[AND]' },
    phon: { EN: 'AND', ES: 'ee', FR: 'eh', DE: 'oont', IT: 'eh', PT: 'ee', JA: 'to', HI: 'aur', RU: 'ee', ZH: 'hé', AR: 'wa', UK: 'ee', KO: 'geu-RI-go', HE: 've-', NL: 'en', ASL: 'AND' }
  },
  the: {
    trans: { EN: 'the', ES: 'el', FR: 'le', DE: 'der', IT: 'il', PT: 'o', JA: '', HI: '', RU: '', ZH: '', AR: 'الـ', UK: '', KO: '', HE: 'ה-', NL: 'de', ASL: '' },
    phon: { EN: 'thuh', ES: 'ehl', FR: 'luh', DE: 'dehr', IT: 'eel', PT: 'oo', JA: '', HI: '', RU: '', ZH: '', AR: 'al-', UK: '', KO: '', HE: 'ha-', NL: 'duh', ASL: '' }
  },
  for: {
    trans: { EN: 'for', ES: 'para', FR: 'pour', DE: 'für', IT: 'per', PT: 'para', JA: 'のために', HI: 'के लिए', RU: 'для', ZH: '为了', AR: 'من أجل', UK: 'для', KO: '위해', HE: 'עבור', NL: 'voor', ASL: '[FOR]' },
    phon: { EN: 'FOHR', ES: 'PAH-rah', FR: 'POOR', DE: 'fyoor', IT: 'pehr', PT: 'PAH-rah', JA: 'no ta-me ni', HI: 'ke li-ye', RU: 'DLYA', ZH: 'wèi-le', AR: 'min AJL', UK: 'DLYA', KO: 'WI-hae', HE: 'a-VOOR', NL: 'vohr', ASL: 'FOR' }
  },
  in: {
    trans: { EN: 'in', ES: 'en', FR: 'dans', DE: 'in', IT: 'in', PT: 'em', JA: 'で', HI: 'में', RU: 'в', ZH: '在', AR: 'في', UK: 'у', KO: '에서', HE: 'ב-', NL: 'in', ASL: '[IN]' },
    phon: { EN: 'IN', ES: 'ehn', FR: 'dahn', DE: 'in', IT: 'een', PT: 'ayng', JA: 'de', HI: 'mein', RU: 'v', ZH: 'zài', AR: 'fee', UK: 'u', KO: 'e-SEO', HE: 'be-', NL: 'in', ASL: 'IN' }
  },
  to: {
    trans: { EN: 'to', ES: 'a', FR: 'à', DE: 'zu', IT: 'a', PT: 'para', JA: 'へ', HI: 'को', RU: 'в', ZH: '去', AR: 'إلى', UK: 'до', KO: '에게', HE: 'ל-', NL: 'naar', ASL: '[TO]' },
    phon: { EN: 'TOO', ES: 'ah', FR: 'ah', DE: 'tsoo', IT: 'ah', PT: 'PAH-rah', JA: 'e', HI: 'ko', RU: 'v', ZH: 'qù', AR: 'i-laa', UK: 'do', KO: 'e-GE', HE: 'le-', NL: 'nahr', ASL: 'TO' }
  },
  with: {
    trans: { EN: 'with', ES: 'con', FR: 'avec', DE: 'mit', IT: 'con', PT: 'com', JA: 'と', HI: 'के साथ', RU: 'с', ZH: '与', AR: 'مع', UK: 'з', KO: '함께', HE: 'עם', NL: 'met', ASL: '[WITH]' },
    phon: { EN: 'WITH', ES: 'kohn', FR: 'a-VEK', DE: 'mit', IT: 'kohn', PT: 'kohng', JA: 'to', HI: 'ke saath', RU: 's', ZH: 'yǔ', AR: 'MA-a', UK: 'z', KO: 'HAM-kke', HE: 'EEM', NL: 'met', ASL: 'WITH' }
  },
  love: {
    trans: { EN: 'love', ES: 'amor', FR: 'amour', DE: 'Liebe', IT: 'amore', PT: 'amor', JA: '愛', HI: 'प्यार', RU: 'любовь', ZH: '爱', AR: 'حب', UK: 'любов', KO: '사랑', HE: 'אהבה', NL: 'liefde', ASL: '[LOVE]' },
    phon: { EN: 'LUHV', ES: 'ah-MOHR', FR: 'a-MOOR', DE: 'LEE-buh', IT: 'ah-MOH-reh', PT: 'ah-MOHR', JA: 'A-i', HI: 'PYAAR', RU: 'lyu-BOF', ZH: 'ài', AR: 'HUBB', UK: 'lyu-BOV', KO: 'sa-RANG', HE: 'a-ha-VAH', NL: 'LEEF-duh', ASL: 'SIGN-LOVE' }
  },
  language: {
    trans: { EN: 'language', ES: 'idioma', FR: 'langue', DE: 'Sprache', IT: 'lingua', PT: 'idioma', JA: '言語', HI: 'भाषा', RU: 'язык', ZH: '语言', AR: 'لغة', UK: 'мова', KO: '언어', HE: 'שפה', NL: 'taal', ASL: '[LANGUAGE]' },
    phon: { EN: 'LANG-gwij', ES: 'ee-DYOH-mah', FR: 'LAHNG', DE: 'SHPRAH-khuh', IT: 'LEEN-gwah', PT: 'ee-jee-OH-mah', JA: 'GEN-go', HI: 'BHAA-shaa', RU: 'ya-ZYK', ZH: 'yǔ-yán', AR: 'LU-ghah', UK: 'MO-va', KO: 'EON-eo', HE: 'sa-FAH', NL: 'TAHL', ASL: 'SIGN-LANGUAGE' }
  },
  world: {
    trans: { EN: 'world', ES: 'mundo', FR: 'monde', DE: 'Welt', IT: 'mondo', PT: 'mundo', JA: '世界', HI: 'दुनिया', RU: 'мир', ZH: '世界', AR: 'عالم', UK: 'світ', KO: '세계', HE: 'עולם', NL: 'wereld', ASL: '[WORLD]' },
    phon: { EN: 'WURLD', ES: 'MOON-doh', FR: 'MOHND', DE: 'VELT', IT: 'MOHN-doh', PT: 'MOON-doo', JA: 'se-KA-i', HI: 'du-ni-YAA', RU: 'MEER', ZH: 'shì-jiè', AR: 'AA-lam', UK: 'SVIT', KO: 'SE-gye', HE: 'o-LAM', NL: 'VAY-relt', ASL: 'SIGN-WORLD' }
  },
  money: {
    trans: { EN: 'money', ES: 'dinero', FR: 'argent', DE: 'Geld', IT: 'denaro', PT: 'dinheiro', JA: 'お金', HI: 'पैसा', RU: 'деньги', ZH: '钱', AR: 'مال', UK: 'гроші', KO: '돈', HE: 'כסף', NL: 'geld', ASL: '[MONEY]' },
    phon: { EN: 'MUH-nee', ES: 'dee-NEH-roh', FR: 'ar-ZHAHN', DE: 'GELT', IT: 'deh-NAH-roh', PT: 'jee-NYAY-roo', JA: 'o-ka-NE', HI: 'PAI-saa', RU: 'DEN-gi', ZH: 'qián', AR: 'MAAL', UK: 'HRO-shi', KO: 'DON', HE: 'KE-sef', NL: 'KHELT', ASL: 'SIGN-MONEY' }
  },
  ticket: {
    trans: { EN: 'ticket', ES: 'billete', FR: 'billet', DE: 'Fahrkarte', IT: 'biglietto', PT: 'bilhete', JA: '切符', HI: 'टिकट', RU: 'билет', ZH: '票', AR: 'تذكرة', UK: 'квиток', KO: '표', HE: 'כרטיס', NL: 'kaartje', ASL: '[TICKET]' },
    phon: { EN: 'TIK-it', ES: 'bee-YEH-teh', FR: 'bee-YEH', DE: 'FAHR-kar-tuh', IT: 'bee-LYEHT-toh', PT: 'bee-LYEH-chee', JA: 'kip-PU', HI: 'TI-kat', RU: 'bee-LYET', ZH: 'piào', AR: 'TADH-ki-rah', UK: 'kvy-TOK', KO: 'PYO', HE: 'kar-TEES', NL: 'KAART-yuh', ASL: 'SIGN-TICKET' }
  },
  brave: {
    trans: { EN: 'brave', ES: 'valiente', FR: 'courageux', DE: 'mutig', IT: 'coraggioso', PT: 'corajoso', JA: '勇敢な (ゆうかん)', HI: 'बहादुर', RU: 'смелый', ZH: '勇敢', AR: 'شجاع', UK: 'сміливий (хоробрий)', KO: '용감한', HE: 'אמיץ', NL: 'dapper', ASL: '[BRAVE]' },
    phon: { EN: 'BRAYV', ES: 'bah-LYEHN-teh', FR: 'koo-rah-ZHUH', DE: 'MOO-tikh', IT: 'koh-rahd-JOH-zoh', PT: 'koh-rah-ZHOH-zoo', JA: 'YŪ-kan na', HI: 'ba-HAA-dur', RU: 'SMYE-lyy', ZH: 'yǒng-gǎn', AR: 'shu-JAA', UK: 'smi-LY-vyy (kho-ROB-ryy)', KO: 'yong-GAM-han', HE: 'a-MEETS', NL: 'DAP-per', ASL: 'SIGN-BRAVE' }
  },
  courageous: {
    trans: { EN: 'courageous', ES: 'valiente', FR: 'courageux', DE: 'tapfer', IT: 'coraggioso', PT: 'corajoso', JA: '勇敢な', HI: 'साहसी', RU: 'храбрый', ZH: '勇敢的', AR: 'شجاع', UK: 'хоробрий (відважний)', KO: '용기 있는', HE: 'אמיץ לב', NL: 'moedig', ASL: '[COURAGEOUS]' },
    phon: { EN: 'kuh-RAY-juhs', ES: 'bah-LYEHN-teh', FR: 'koo-rah-ZHUH', DE: 'TAHP-fer', IT: 'koh-rahd-JOH-zoh', PT: 'koh-rah-ZHOH-zoo', JA: 'YŪ-kan na', HI: 'SAAH-see', RU: 'KHRAB-ryy', ZH: 'yǒng-gǎn de', AR: 'shu-JAA', UK: 'kho-ROB-ryy (vid-VAZH-nyy)', KO: 'YONG-gi in-neun', HE: 'a-MEETS lev', NL: 'MOO-dikh', ASL: 'SIGN-COURAGEOUS' }
  },
  fearless: {
    trans: { EN: 'fearless', ES: 'intrépido', FR: 'intrépide', DE: 'furchtlos', IT: 'impavido', PT: 'destemido', JA: '恐れを知らない', HI: 'निडर', RU: 'бесстрашный', ZH: '无畏', AR: 'باسل', UK: 'відважний (безстрашний)', KO: '두려움 없는', HE: 'חסר פחד', NL: 'onbevreesd', ASL: '[FEARLESS]' },
    phon: { EN: 'FEER-lis', ES: 'een-TREH-pee-doh', FR: 'ahn-treh-PEED', DE: 'FOORKHT-lohs', IT: 'eem-PAH-vee-doh', PT: 'desh-teh-MEE-doo', JA: 'o-so-re o shi-ra-na-i', HI: 'ni-DAR', RU: 'byes-STRASH-nyy', ZH: 'wú-wèi', AR: 'BAA-sil', UK: 'vid-VAZH-nyy (bez-STRASH-nyy)', KO: 'du-ryeo-um EOM-neun', HE: 'kha-SER PA-khad', NL: 'on-buh-VRAYST', ASL: 'SIGN-FEARLESS' }
  },
  courage: {
    trans: { EN: 'courage', ES: 'coraje', FR: 'courage', DE: 'Mut', IT: 'coraggio', PT: 'coragem', JA: '勇気', HI: 'साहस', RU: 'мужество', ZH: '勇气', AR: 'شجاعة', UK: 'мужність (відвага)', KO: '용기', HE: 'אומץ', NL: 'moed', ASL: '[COURAGE]' },
    phon: { EN: 'KUR-ij', ES: 'koh-RAH-heh', FR: 'koo-RAHZH', DE: 'MOOT', IT: 'koh-RAHD-joh', PT: 'koh-RAH-zhayng', JA: 'YŪ-ki', HI: 'SAA-has', RU: 'MOO-zhest-va', ZH: 'yǒng-qì', AR: 'sha-JAA-ah', UK: 'MUZH-nist (vid-VA-ha)', KO: 'YONG-gi', HE: 'O-mets', NL: 'MOOT', ASL: 'SIGN-COURAGE' }
  },
  strong: {
    trans: { EN: 'strong', ES: 'fuerte', FR: 'fort', DE: 'stark', IT: 'forte', PT: 'forte', JA: '強い', HI: 'मज़बूत', RU: 'сильный', ZH: '坚强', AR: 'قوي', UK: 'сильний (незламний)', KO: '강한', HE: 'חזק', NL: 'sterk', ASL: '[STRONG]' },
    phon: { EN: 'STRAWNG', ES: 'FWEHR-teh', FR: 'FOHR', DE: 'SHTAHRK', IT: 'FOHR-teh', PT: 'FOHR-chee', JA: 'tsu-YO-i', HI: 'maz-BOOT', RU: 'SEEL-nyy', ZH: 'jiān-qiáng', AR: 'qa-WEE', UK: 'SYL-nyy (nez-LAM-nyy)', KO: 'GANG-han', HE: 'kha-ZAK', NL: 'STERK', ASL: 'SIGN-STRONG' }
  },
  resilient: {
    trans: { EN: 'resilient', ES: 'resiliente', FR: 'résilient', DE: 'widerstandsfähig', IT: 'resiliente', PT: 'resiliente', JA: 'たくましい', HI: 'लचीला और मज़बूत', RU: 'стойкий', ZH: '坚韧', AR: 'صامد', UK: 'незламний (стійкий)', KO: '회복력 있는', HE: 'חסין', NL: 'veerkrachtig', ASL: '[RESILIENT]' },
    phon: { EN: 'ri-ZIL-yuhnt', ES: 'rreh-see-LYEHN-teh', FR: 'reh-zee-LYAHN', DE: 'VEE-der-shtahnts-feh-ikh', IT: 'reh-zee-LYEHN-teh', PT: 'rreh-zee-LYEHN-chee', JA: 'ta-ku-ma-SHI-i', HI: 'maz-BOOT', RU: 'STOY-kiy', ZH: 'jiān-rèn', AR: 'SAA-mid', UK: 'nez-LAM-nyy (stiy-KYY)', KO: 'hoe-bong-nyeok IN-neun', HE: 'kha-SEEN', NL: 'VEER-krakh-tikh', ASL: 'SIGN-RESILIENT' }
  },
  freedom: {
    trans: { EN: 'freedom', ES: 'libertad', FR: 'liberté', DE: 'Freiheit', IT: 'libertà', PT: 'liberdade', JA: '自由', HI: 'स्वतंत्रता', RU: 'свобода', ZH: '自由', AR: 'حرية', UK: 'свобода (воля)', KO: '자유', HE: 'חופש', NL: 'vrijheid', ASL: '[FREEDOM]' },
    phon: { EN: 'FREE-duhm', ES: 'lee-behr-TAHD', FR: 'lee-behr-TEH', DE: 'FRAHY-hahyt', IT: 'lee-behr-TAH', PT: 'lee-behr-DAH-jee', JA: 'ji-YŪ', HI: 'sva-TAN-tra-taa', RU: 'sva-BO-da', ZH: 'zì-yóu', AR: 'hur-REE-yah', UK: 'svo-BO-da (VO-lya)', KO: 'JA-yu', HE: 'KHO-fesh', NL: 'VRAY-hayt', ASL: 'SIGN-FREEDOM' }
  },
  free: {
    trans: { EN: 'free', ES: 'libre', FR: 'libre', DE: 'frei', IT: 'libero', PT: 'livre', JA: '自由な', HI: 'मुक्त', RU: 'свободный', ZH: '自由', AR: 'حر', UK: 'вільний', KO: '자유로운', HE: 'חופשי', NL: 'vrij', ASL: '[FREE]' },
    phon: { EN: 'FREE', ES: 'LEE-breh', FR: 'LEE-bruh', DE: 'FRAHY', IT: 'LEE-beh-roh', PT: 'LEE-vree', JA: 'ji-YŪ na', HI: 'MUKT', RU: 'sva-BOD-nyy', ZH: 'zì-yóu', AR: 'HURR', UK: 'VIL-nyy', KO: 'ja-yu-RO-un', HE: 'khof-SHEE', NL: 'VRAY', ASL: 'SIGN-FREE' }
  },
  hero: {
    trans: { EN: 'hero', ES: 'héroe', FR: 'héros', DE: 'Held', IT: 'eroe', PT: 'herói', JA: '英雄', HI: 'नायक', RU: 'герой', ZH: '英雄', AR: 'بطل', UK: 'герой', KO: '영웅', HE: 'גיבור', NL: 'held', ASL: '[HERO]' },
    phon: { EN: 'HEER-oh', ES: 'EH-roh-eh', FR: 'eh-ROH', DE: 'HELT', IT: 'eh-ROH-eh', PT: 'eh-ROY', JA: 'ei-YŪ', HI: 'NAA-yak', RU: 'gye-ROY', ZH: 'yīng-xióng', AR: 'BA-tal', UK: 'he-ROY', KO: 'YEONG-ung', HE: 'gee-BOR', NL: 'HELT', ASL: 'SIGN-HERO' }
  },
  victory: {
    trans: { EN: 'victory', ES: 'victoria', FR: 'victoire', DE: 'Sieg', IT: 'vittoria', PT: 'vitória', JA: '勝利', HI: 'विजय', RU: 'победа', ZH: '胜利', AR: 'نصر', UK: 'перемога', KO: '승리', HE: 'ניצחון', NL: 'overwinning', ASL: '[VICTORY]' },
    phon: { EN: 'VIK-tuh-ree', ES: 'beek-TOH-ryah', FR: 'veek-TWAHR', DE: 'ZEEK', IT: 'veet-TOH-ryah', PT: 'vee-TOH-ryah', JA: 'SHŌ-ri', HI: 'vi-JAY', RU: 'pa-BYE-da', ZH: 'shèng-lì', AR: 'NASR', UK: 'pe-re-MO-ha', KO: 'SEUNG-ni', HE: 'nee-tsa-KHON', NL: 'oh-ver-VIN-ning', ASL: 'SIGN-VICTORY' }
  },
  hope: {
    trans: { EN: 'hope', ES: 'esperanza', FR: 'espoir', DE: 'Hoffnung', IT: 'speranza', PT: 'esperança', JA: '希望', HI: 'आशा', RU: 'надежда', ZH: '希望', AR: 'أمل', UK: 'надія', KO: '희망', HE: 'תקווה', NL: 'hoop', ASL: '[HOPE]' },
    phon: { EN: 'HOHP', ES: 'ehs-peh-RAHN-sah', FR: 'ehs-PWAHR', DE: 'HOHF-noong', IT: 'speh-RAHN-tsah', PT: 'ish-peh-RAHN-sah', JA: 'ki-BŌ', HI: 'AA-shaa', RU: 'na-DYEZH-da', ZH: 'xī-wàng', AR: 'A-mal', UK: 'na-DI-ya', KO: 'HUI-mang', HE: 'tik-VAH', NL: 'HOHP', ASL: 'SIGN-HOPE' }
  },
  safe: {
    trans: { EN: 'safe', ES: 'seguro', FR: 'en sécurité', DE: 'sicher', IT: 'sicuro', PT: 'seguro', JA: '安全な', HI: 'सुरक्षित', RU: 'безопасный', ZH: '安全', AR: 'آمن', UK: 'безпечний', KO: '안전한', HE: 'בטוח', NL: 'veilig', ASL: '[SAFE]' },
    phon: { EN: 'SAYF', ES: 'seh-GOO-roh', FR: 'ahn seh-kü-ree-TEH', DE: 'ZI-kher', IT: 'see-KOO-roh', PT: 'seh-GOO-roo', JA: 'an-ZEN na', HI: 'su-rak-SHIT', RU: 'bye-za-PAS-nyy', ZH: 'ān-quán', AR: 'AA-min', UK: 'bez-PECH-nyy', KO: 'an-JEON-han', HE: 'ba-TOO-akh', NL: 'VAY-likh', ASL: 'SIGN-SAFE' }
  },
  kind: {
    trans: { EN: 'kind', ES: 'amable', FR: 'aimable', DE: 'freundlich', IT: 'gentile', PT: 'gentil', JA: '親切な', HI: 'दयालु', RU: 'добрый', ZH: '善良', AR: 'لطيف', UK: 'добрий (ласкавий)', KO: '친절한', HE: 'אדיב', NL: 'vriendelijk', ASL: '[KIND]' },
    phon: { EN: 'KAHYND', ES: 'ah-MAH-bleh', FR: 'eh-MAH-bluh', DE: 'FROYNT-likh', IT: 'jehn-TEE-leh', PT: 'zhayn-CHEEL', JA: 'shin-SE-tsu na', HI: 'da-YAA-lu', RU: 'DOB-ryy', ZH: 'shàn-liáng', AR: 'la-TEEF', UK: 'DOB-ryy (las-KA-vyy)', KO: 'chin-JEOL-han', HE: 'a-DEEV', NL: 'VREEN-duh-lik', ASL: 'SIGN-KIND' }
  },
  happy: {
    trans: { EN: 'happy', ES: 'feliz', FR: 'heureux', DE: 'glücklich', IT: 'felice', PT: 'feliz', JA: '嬉しい', HI: 'खुश', RU: 'счастливый', ZH: '快乐', AR: 'سعيد', UK: 'щасливий (радий)', KO: '행복한', HE: 'שמח', NL: 'gelukkig', ASL: '[HAPPY]' },
    phon: { EN: 'HA-pee', ES: 'feh-LEES', FR: 'uh-RUH', DE: 'GLÜK-likh', IT: 'feh-LEE-cheh', PT: 'feh-LEESH', JA: 'u-re-SHI-i', HI: 'KHUSH', RU: 'shchas-LEE-vyy', ZH: 'kuài-lè', AR: 'sa-EED', UK: 'shchas-LY-vyy (RA-dyy)', KO: 'haeng-BOK-han', HE: 'sa-ME-akh', NL: 'khuh-LUK-kikh', ASL: 'SIGN-HAPPY' }
  },
  family: {
    trans: { EN: 'family', ES: 'familia', FR: 'famille', DE: 'Familie', IT: 'famiglia', PT: 'família', JA: '家族', HI: 'परिवार', RU: 'семья', ZH: '家庭', AR: 'عائلة', UK: 'родина (сім’я)', KO: '가족', HE: 'משפחה', NL: 'familie', ASL: '[FAMILY]' },
    phon: { EN: 'FA-muh-lee', ES: 'fah-MEE-lyah', FR: 'fa-MEEY', DE: 'fah-MEE-lyuh', IT: 'fah-MEE-lyah', PT: 'fah-MEE-lyah', JA: 'ka-ZO-ku', HI: 'pa-ri-VAAR', RU: 'syem-YAH', ZH: 'jiā-tíng', AR: 'AA-i-lah', UK: 'ro-DY-na (sim-YA)', KO: 'GA-jok', HE: 'mish-pa-KHAH', NL: 'fah-MEE-lee', ASL: 'SIGN-FAMILY' }
  },
  home: {
    trans: { EN: 'home', ES: 'casa / hogar', FR: 'maison', DE: 'Zuhause', IT: 'casa', PT: 'casa', JA: '家', HI: 'घर', RU: 'дом', ZH: '家', AR: 'بيت', UK: 'дім (домівка)', KO: '집', HE: 'בית', NL: 'thuis', ASL: '[HOME]' },
    phon: { EN: 'HOHM', ES: 'KAH-sah', FR: 'meh-ZOHN', DE: 'tsoo-HOW-zuh', IT: 'KAH-zah', PT: 'KAH-zah', JA: 'i-E', HI: 'GHAR', RU: 'DOM', ZH: 'jiā', AR: 'BAYT', UK: 'DIM (do-MIV-ka)', KO: 'JIP', HE: 'BA-yit', NL: 'TOYS', ASL: 'SIGN-HOME' }
  },
  bread: {
    trans: { EN: 'bread', ES: 'pan', FR: 'pain', DE: 'Brot', IT: 'pane', PT: 'pão', JA: 'パン', HI: 'रोटी', RU: 'хлеб', ZH: '面包', AR: 'خبز', UK: 'хліб', KO: '빵', HE: 'לחם', NL: 'brood', ASL: '[BREAD]' },
    phon: { EN: 'BRED', ES: 'PAHN', FR: 'PAHN', DE: 'BROHT', IT: 'PAH-neh', PT: 'POWNG', JA: 'PAN', HI: 'RO-tee', RU: 'KHLYEP', ZH: 'miàn-bāo', AR: 'KHUBZ', UK: 'KHLIB', KO: 'PPANG', HE: 'LE-khem', NL: 'BROHT', ASL: 'SIGN-BREAD' }
  },
  warm: {
    trans: { EN: 'warm', ES: 'cálido', FR: 'chaud', DE: 'warm', IT: 'caldo', PT: 'quente', JA: '温かい', HI: 'गर्म', RU: 'тёплый', ZH: '温暖', AR: 'دافئ', UK: 'теплий', KO: '따뜻한', HE: 'חמים', NL: 'warm', ASL: '[WARM]' },
    phon: { EN: 'WAWRM', ES: 'KAH-lee-doh', FR: 'SHOH', DE: 'VAHRM', IT: 'KAHL-doh', PT: 'KEHN-chee', JA: 'a-ta-ta-KA-i', HI: 'GARM', RU: 'TYOP-lyy', ZH: 'wēn-nuǎn', AR: 'DAA-fi', UK: 'TEP-lyy', KO: 'tta-TTEUT-han', HE: 'kha-MEEM', NL: 'VARM', ASL: 'SIGN-WARM' }
  },
  clean: {
    trans: { EN: 'clean', ES: 'limpio', FR: 'propre', DE: 'sauber', IT: 'pulito', PT: 'limpo', JA: '清潔な', HI: 'साफ़', RU: 'чистый', ZH: '干净', AR: 'نظيف', UK: 'чистий', KO: '깨끗한', HE: 'נקי', NL: 'schoon', ASL: '[CLEAN]' },
    phon: { EN: 'KLEEN', ES: 'LEEM-pyoh', FR: 'PROH-pruh', DE: 'ZOW-ber', IT: 'poo-LEE-toh', PT: 'LEEM-poo', JA: 'sei-KE-tsu na', HI: 'SAAF', RU: 'CHEES-tyy', ZH: 'gān-jìng', AR: 'na-ZEEF', UK: 'CHYS-tyy', KO: 'kkae-KKEUT-han', HE: 'na-KEE', NL: 'SKHOHN', ASL: 'SIGN-CLEAN' }
  },
  yes: {
    trans: { EN: 'yes', ES: 'sí', FR: 'oui', DE: 'ja', IT: 'sì', PT: 'sim', JA: 'はい', HI: 'हाँ', RU: 'да', ZH: '是', AR: 'نعم', UK: 'так', KO: '네', HE: 'כן', NL: 'ja', ASL: '[YES]' },
    phon: { EN: 'YES', ES: 'SEE', FR: 'WEE', DE: 'YAH', IT: 'SEE', PT: 'SEENG', JA: 'HA-i', HI: 'HAAN', RU: 'DAH', ZH: 'shì', AR: 'na-AM', UK: 'TAK', KO: 'NE', HE: 'KEN', NL: 'YAH', ASL: 'SIGN-YES' }
  },
  no: {
    trans: { EN: 'no', ES: 'no', FR: 'non', DE: 'nein', IT: 'no', PT: 'não', JA: 'いいえ', HI: 'नहीं', RU: 'нет', ZH: '不', AR: 'لا', UK: 'ні', KO: '아니요', HE: 'לא', NL: 'nee', ASL: '[NO]' },
    phon: { EN: 'NOH', ES: 'NOH', FR: 'NOHN', DE: 'NAHYN', IT: 'NOH', PT: 'NOWNG', JA: 'i-i-E', HI: 'na-HEEN', RU: 'NYET', ZH: 'bù', AR: 'LAA', UK: 'NI', KO: 'a-NI-yo', HE: 'LO', NL: 'NAY', ASL: 'SIGN-NO' }
  }
};

// Automatically index SUPPLEMENTAL_POS_TEMPLATES and GLOBAL_PULSE_COUNTRIES into EXPANDED_VOCAB
SUPPLEMENTAL_POS_TEMPLATES.forEach((tpl) => {
  const enWords = tpl.en
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .split(/[/,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  enWords.forEach((enWord) => {
    const cleanKey = enWord.replace(/^to\s+/, '').trim();
    if (!cleanKey) return;
    if (!EXPANDED_VOCAB[cleanKey]) {
      const transMap: Record<string, string> = { EN: cleanKey };
      const phonMap: Record<string, string> = { EN: cleanKey.toUpperCase() };
      Object.entries(tpl.byLang).forEach(([lang, data]) => {
        transMap[lang] = data.native;
        phonMap[lang] = data.phonetic;
      });
      EXPANDED_VOCAB[cleanKey] = { trans: transMap, phon: phonMap };
    } else {
      Object.entries(tpl.byLang).forEach(([lang, data]) => {
        if (!EXPANDED_VOCAB[cleanKey].trans[lang]) {
          EXPANDED_VOCAB[cleanKey].trans[lang] = data.native;
          EXPANDED_VOCAB[cleanKey].phon[lang] = data.phonetic;
        }
      });
    }
  });
});

GLOBAL_PULSE_COUNTRIES.forEach((country) => {
  country.dictionary.forEach((entry) => {
    const enParts = entry.en
      .toLowerCase()
      .replace(/\([^)]*\)/g, '')
      .split(/[/,]/)
      .map((s) => s.trim())
      .filter(Boolean);
    enParts.forEach((enTerm) => {
      if (!enTerm) return;
      if (!EXPANDED_VOCAB[enTerm]) {
        EXPANDED_VOCAB[enTerm] = {
          trans: { EN: enTerm, [country.langCode]: entry.native },
          phon: { EN: enTerm.toUpperCase(), [country.langCode]: entry.phonetic }
        };
      } else if (!EXPANDED_VOCAB[enTerm].trans[country.langCode]) {
        EXPANDED_VOCAB[enTerm].trans[country.langCode] = entry.native;
        EXPANDED_VOCAB[enTerm].phon[country.langCode] = entry.phonetic;
      }
    });
  });
});

// Reverse index across all languages so translating FROM Spanish, Ukrainian, Korean, Russian, etc. also works seamlessly
const GLOBAL_REVERSE_LEXICON: Record<string, string> = {};
Object.entries(EXPANDED_VOCAB).forEach(([enKey, entry]) => {
  GLOBAL_REVERSE_LEXICON[enKey] = enKey;
  Object.values(entry.trans).forEach((tVal) => {
    tVal
      .split(/[/()]/)
      .map((part) => part.trim())
      .filter(Boolean)
      .forEach((part) => {
        const clean = part
          .toLowerCase()
          .replace(
            /[^a-zA-Zа-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g,
            ''
          );
        if (clean && !GLOBAL_REVERSE_LEXICON[clean]) {
          GLOBAL_REVERSE_LEXICON[clean] = enKey;
        }
      });
  });
});

/**
 * Normalizes source text to the active main/source language (default 'EN') when switching target languages
 * so a previously swapped or dictionary-injected foreign phrase (e.g. Spanish "¡Hola! ¿Cómo estás?")
 * never lingers in the source input when switching to Japanese or another target language.
 */
export function normalizeSourceTextForLanguageSwitch(
  rawText: string,
  desiredSrcLang = 'EN'
): string {
  const trimmed = (rawText || '').trim();
  if (!trimmed) return trimmed;
  const normKey = trimmed
    .toLowerCase()
    .replace(/[¡!¿?.,;:'"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Check if rawText matches any phrase in MASTER_PHRASE_CORPUS
  for (const [key, entry] of Object.entries(MASTER_PHRASE_CORPUS)) {
    const isDirectKey = normKey === key;
    const isAnyLangMatch = Object.values(entry.translations).some(
      (v) =>
        v
          .toLowerCase()
          .replace(/[¡!¿?.,;:'"]/g, '')
          .replace(/\s+/g, ' ')
          .trim() === normKey
    );
    if (isDirectKey || isAnyLangMatch) {
      return desiredSrcLang === 'EN'
        ? key
        : entry.translations[desiredSrcLang] || key;
    }
  }

  // Check if single-token rawText is a non-English word in GLOBAL_REVERSE_LEXICON
  const singleClean = normKey.replace(
    /[^a-zA-Z0-9а-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g,
    ''
  );
  if (!normKey.includes(' ') && GLOBAL_REVERSE_LEXICON[singleClean]) {
    const canonicalEn = GLOBAL_REVERSE_LEXICON[singleClean];
    if (desiredSrcLang === 'EN') return canonicalEn;
    return EXPANDED_VOCAB[canonicalEn]?.trans[desiredSrcLang] || canonicalEn;
  }

  return trimmed;
}

// Runtime cache for live AI-translated open-ended words & phrases
const RUNTIME_TRANSLATION_CACHE: Record<
  string,
  { translatedText: string; phoneticString: string; ipaHint?: string }
> = {};

// Number & Date Normalizer (inspired by Screenshot 1: "Normalize numbers & dates")
const NUMBER_WORDS: Record<string, Record<string, string>> = {
  '0': { EN: 'zero', ES: 'cero', FR: 'zéro', DE: 'null', IT: 'zero', PT: 'zero', JA: 'ゼロ', HI: 'शून्य', RU: 'ноль', ZH: '零', AR: 'صفر', UK: 'нуль', KO: '영', HE: 'אפס', NL: 'nul', ASL: '[ZERO]' },
  '1': { EN: 'one', ES: 'uno', FR: 'un', DE: 'eins', IT: 'uno', PT: 'um', JA: '一', HI: 'एक', RU: 'один', ZH: '一', AR: 'واحد', UK: 'один', KO: '일', HE: 'אחת', NL: 'één', ASL: '[ONE]' },
  '2': { EN: 'two', ES: 'dos', FR: 'deux', DE: 'zwei', IT: 'due', PT: 'dois', JA: '二', HI: 'दो', RU: 'два', ZH: '二', AR: 'اثنان', UK: 'два', KO: '이', HE: 'שתיים', NL: 'twee', ASL: '[TWO]' },
  '3': { EN: 'three', ES: 'tres', FR: 'trois', DE: 'drei', IT: 'tre', PT: 'três', JA: '三', HI: 'तीन', RU: 'три', ZH: '三', AR: 'ثلاثة', UK: 'три', KO: '삼', HE: 'שלוש', NL: 'drie', ASL: '[THREE]' },
  '4': { EN: 'four', ES: 'cuatro', FR: 'quatre', DE: 'vier', IT: 'quattro', PT: 'quatro', JA: '四', HI: 'चार', RU: 'четыре', ZH: '四', AR: 'أربعة', UK: 'чотири', KO: '사', HE: 'ארבע', NL: 'vier', ASL: '[FOUR]' },
  '5': { EN: 'five', ES: 'cinco', FR: 'cinq', DE: 'fünf', IT: 'cinque', PT: 'cinco', JA: '五', HI: 'पाँच', RU: 'пять', ZH: '五', AR: 'خمسة', UK: 'п’ять', KO: '오', HE: 'חמש', NL: 'vijf', ASL: '[FIVE]' },
  '10': { EN: 'ten', ES: 'diez', FR: 'dix', DE: 'zehn', IT: 'dieci', PT: 'dez', JA: '十', HI: 'दस', RU: 'десять', ZH: '十', AR: 'عشرة', UK: 'десять', KO: '십', HE: 'עשר', NL: 'tien', ASL: '[TEN]' },
  '20': { EN: 'twenty', ES: 'veinte', FR: 'vingt', DE: 'zwanzig', IT: 'venti', PT: 'vinte', JA: '二十', HI: 'बीस', RU: 'двадцать', ZH: '二十', AR: 'عشرون', UK: 'двадцять', KO: '이십', HE: 'עשרים', NL: 'twintig', ASL: '[TWENTY]' },
  '45': { EN: 'forty-five', ES: 'cuarenta y cinco', FR: 'quarante-cinq', DE: 'fünfundvierzig', IT: 'quarantacinque', PT: 'quarenta e cinco', JA: '四十五', HI: 'पैंतालीस', RU: 'сорок пять', ZH: '四十五', AR: 'خمسة وأربعون', UK: 'сорок п’ять', KO: '사십오', HE: 'ארבעים וחמש', NL: 'vijfenveertig', ASL: '[FORTY-FIVE]' },
  '50': { EN: 'fifty', ES: 'cincuenta', FR: 'cinquante', DE: 'fünfzig', IT: 'cinquanta', PT: 'cinquenta', JA: '五十', HI: 'पचास', RU: 'пятьдесят', ZH: '五十', AR: 'خمسون', UK: 'п’ятдесят', KO: '오십', HE: 'חמישים', NL: 'vijftig', ASL: '[FIFTY]' },
  '100': { EN: 'one hundred', ES: 'cien', FR: 'cent', DE: 'hundert', IT: 'cento', PT: 'cem', JA: '百', HI: 'सौ', RU: 'сто', ZH: '一百', AR: 'مائة', UK: 'сто', KO: '백', HE: 'מאה', NL: 'honderd', ASL: '[ONE-HUNDRED]' }
};

export function normalizeNumbersAndDates(text: string, langCode: string): string {
  if (!text) return '';
  let result = text;

  // Convert DD/MM/YYYY dates into spoken format
  result = result.replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (_match, d, m, y) => {
    if (langCode === 'ES') return `${d} del ${m} de ${y}`;
    if (langCode === 'FR') return `le ${d}/${m}/${y}`;
    return `${d}-${m}-${y}`;
  });

  // Convert standalone numbers using NUMBER_WORDS
  result = result.replace(/\b(\d+)\b/g, (numStr) => {
    if (NUMBER_WORDS[numStr] && NUMBER_WORDS[numStr][langCode]) {
      return NUMBER_WORDS[numStr][langCode];
    }
    return numStr;
  });

  return result;
}

export function translateWithFullAccuracy(
  rawText: string,
  srcLang: string,
  tgtLang: string,
  options: {
    engineMode?: 'apertium' | 'bergamot' | 'freedict';
    normalizeNums?: boolean;
  } = {}
): EnhancedTranslationResult {
  const engineUsed = options.engineMode || 'apertium';
  const trimmed = (rawText || '').trim();
  const normalizedInput = options.normalizeNums
    ? normalizeNumbersAndDates(trimmed, srcLang)
    : trimmed;

  const latencyMap = { apertium: '0.9', bergamot: '1.8', freedict: '0.6' };
  const latencyMs = latencyMap[engineUsed];

  if (!normalizedInput) {
    const emptyPhon = generatePhoneticGuide('', srcLang);
    return {
      sourceText: rawText,
      normalizedSourceText: '',
      translatedText: '',
      srcLang,
      tgtLang,
      engineUsed,
      latencyMs: '0.0',
      matchedMorphemes: 0,
      totalMorphemes: 0,
      confidencePct: 100,
      srcPhonetics: emptyPhon,
      tgtPhonetics: emptyPhon,
      srcBrailleUnicode: '⠀',
      brailleUnicode: '⠀',
      clauseBreakdown: []
    };
  }

  const srcBrl = toUnicodeBraille(normalizedInput, 'g2');

  // Direct Braille target
  if (tgtLang === 'BRL') {
    const brl = toUnicodeBraille(normalizedInput, 'g2');
    return {
      sourceText: rawText,
      normalizedSourceText: normalizedInput,
      translatedText: brl,
      srcLang,
      tgtLang,
      engineUsed,
      latencyMs: '0.4',
      matchedMorphemes: 1,
      totalMorphemes: 1,
      confidencePct: 100,
      srcPhonetics: generatePhoneticGuide(normalizedInput, srcLang),
      tgtPhonetics: generatePhoneticGuide(brl, 'BRL'),
      srcBrailleUnicode: srcBrl,
      brailleUnicode: brl,
      clauseBreakdown: [{ src: normalizedInput, tgt: brl, phon: '/UEB Grade 2 Matrix/' }]
    };
  }

  // Same language identity
  if (srcLang === tgtLang) {
    const phon = generatePhoneticGuide(normalizedInput, srcLang);
    const brl = toUnicodeBraille(normalizedInput, 'g2');
    return {
      sourceText: rawText,
      normalizedSourceText: normalizedInput,
      translatedText: normalizedInput,
      srcLang,
      tgtLang,
      engineUsed,
      latencyMs: '0.2',
      matchedMorphemes: 1,
      totalMorphemes: 1,
      confidencePct: 100,
      srcPhonetics: phon,
      tgtPhonetics: phon,
      srcBrailleUnicode: srcBrl,
      brailleUnicode: brl,
      clauseBreakdown: [{ src: normalizedInput, tgt: normalizedInput, phon: phon.phoneticString }]
    };
  }

  const normKey = normalizedInput
    .toLowerCase()
    .replace(/[¡!¿?.,;:'"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Check runtime AI translation cache first
  const cacheKey = `${srcLang}:${tgtLang}:${normKey}`;
  if (RUNTIME_TRANSLATION_CACHE[cacheKey]) {
    const cached = RUNTIME_TRANSLATION_CACHE[cacheKey];
    const srcPhon = generatePhoneticGuide(normalizedInput, srcLang);
    const baseTgtPhon = generatePhoneticGuide(cached.translatedText, tgtLang);
    const tgtPhon: PhoneticBreakdown = {
      ...baseTgtPhon,
      phoneticString: cached.phoneticString || baseTgtPhon.phoneticString,
      ipaHint: cached.ipaHint || baseTgtPhon.ipaHint
    };
    const tokenCount = normalizedInput.split(/\s+/).length;
    return {
      sourceText: rawText,
      normalizedSourceText: normalizedInput,
      translatedText: cached.translatedText,
      srcLang,
      tgtLang,
      engineUsed,
      latencyMs,
      matchedMorphemes: tokenCount,
      totalMorphemes: tokenCount,
      confidencePct: 100,
      srcPhonetics: srcPhon,
      tgtPhonetics: tgtPhon,
      srcBrailleUnicode: srcBrl,
      brailleUnicode: toUnicodeBraille(cached.translatedText, 'g2'),
      clauseBreakdown: [
        {
          src: normalizedInput,
          tgt: cached.translatedText,
          phon: tgtPhon.phoneticString
        }
      ]
    };
  }

  // 1. Check exact match in MASTER_PHRASE_CORPUS (across any source language!)
  for (const [key, entry] of Object.entries(MASTER_PHRASE_CORPUS)) {
    const isDirectKey = normKey === key;
    const isAnyLangMatch = Object.values(entry.translations).some(
      (v) =>
        v
          .toLowerCase()
          .replace(/[¡!¿?.,;:'"]/g, '')
          .replace(/\s+/g, ' ')
          .trim() === normKey
    );

    if (isDirectKey || isAnyLangMatch) {
      const targetOut = options.normalizeNums
        ? normalizeNumbersAndDates(entry.translations[tgtLang] || normalizedInput, tgtLang)
        : entry.translations[tgtLang] || normalizedInput;

      const srcPhon = entry.phonetics[srcLang]
        ? {
            phoneticString: entry.phonetics[srcLang].phonetic,
            ipaHint: entry.phonetics[srcLang].ipa,
            syllables: generatePhoneticGuide(normalizedInput, srcLang).syllables,
            toneDirection: entry.phonetics[srcLang].tone,
            stressRule: LANGUAGES[srcLang]?.prosodyNote || ''
          }
        : generatePhoneticGuide(normalizedInput, srcLang);

      const tgtPhon = entry.phonetics[tgtLang]
        ? {
            phoneticString: entry.phonetics[tgtLang].phonetic,
            ipaHint: entry.phonetics[tgtLang].ipa,
            syllables: generatePhoneticGuide(targetOut, tgtLang).syllables,
            toneDirection: entry.phonetics[tgtLang].tone,
            stressRule: LANGUAGES[tgtLang]?.prosodyNote || ''
          }
        : generatePhoneticGuide(targetOut, tgtLang);

      const tokenCount = normalizedInput.split(/\s+/).length;
      return {
        sourceText: rawText,
        normalizedSourceText: normalizedInput,
        translatedText: targetOut,
        srcLang,
        tgtLang,
        engineUsed,
        latencyMs,
        matchedMorphemes: tokenCount,
        totalMorphemes: tokenCount,
        confidencePct: 100,
        srcPhonetics: srcPhon,
        tgtPhonetics: tgtPhon,
        srcBrailleUnicode: srcBrl,
        brailleUnicode: toUnicodeBraille(targetOut, 'g2'),
        clauseBreakdown: [
          {
            src: normalizedInput,
            tgt: targetOut,
            phon: tgtPhon.phoneticString
          }
        ]
      };
    }
  }

  // 2. Multi-clause & sub-phrase composition + EXPANDED_VOCAB lookup
  const workingEn = normKey;
  const tokens = workingEn.split(/\s+/);
  let matched = 0;
  const translatedWords: string[] = [];
  const phonWords: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const rawTok = tokens[i];
    const cleanTok = rawTok
      .toLowerCase()
      .replace(/[^a-zA-Z0-9а-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g, '');

    if (options.normalizeNums && NUMBER_WORDS[cleanTok]?.[tgtLang]) {
      matched++;
      translatedWords.push(NUMBER_WORDS[cleanTok][tgtLang]);
      phonWords.push(NUMBER_WORDS[cleanTok][tgtLang].toUpperCase());
      continue;
    }

    if (i < tokens.length - 1) {
      const nextClean = tokens[i + 1]
        .toLowerCase()
        .replace(/[^a-zA-Z0-9а-яА-ЯіїєґІЇЄҐ\u4e00-\u9fa5\u0600-\u06FF\uAC00-\uD7AF\u0590-\u05FF]/g, '');
      const bigram = `${cleanTok} ${nextClean}`;
      if (bigram === 'thank you' || bigram === 'muchas gracias') {
        matched += 2;
        const w = EXPANDED_VOCAB.thank.trans[tgtLang] || EXPANDED_VOCAB.thank.trans.EN;
        translatedWords.push(w);
        phonWords.push(EXPANDED_VOCAB.thank.phon[tgtLang] || w);
        i++;
        continue;
      }
      if (
        (bigram === 'how are' && tokens[i + 2]?.toLowerCase().startsWith('you')) ||
        bigram === 'cómo estás' ||
        bigram === 'como estas'
      ) {
        matched += bigram === 'how are' ? 3 : 2;
        const howAreYouMap: Record<string, string> = {
          EN: 'how are you',
          ES: '¿cómo estás?',
          FR: 'comment allez-vous',
          DE: 'wie geht es Ihnen',
          IT: 'come stai',
          PT: 'como está você',
          JA: 'お元気ですか',
          KO: '어떻게 지내세요',
          ZH: '你好吗',
          AR: 'كيف حالك',
          HI: 'आप कैसे हैं',
          RU: 'как дела',
          UK: 'як справи',
          NL: 'hoe gaat het',
          HE: 'מה שלומך',
          ASL: '[HOW] [IX-YOU]'
        };
        const howAreYouPhon: Record<string, string> = {
          EN: 'how ahr YOO',
          ES: 'KOH-moh ehs-TAHS',
          FR: 'koh-mahn ta-leh VOO',
          DE: 'vee GAYT ehs EE-nen',
          IT: 'KOH-meh STAH-ee',
          PT: 'KOH-moo ish-TAH voh-SEH',
          JA: 'o-GEN-ki de-su KA',
          KO: 'eo-TTEO-ke ji-nae-SE-yo',
          ZH: 'nǐ hǎo ma',
          AR: 'KAY-fa HAA-lu-ka',
          HI: 'AAP KAI-se HAIN',
          RU: 'KAHK dee-LAH',
          UK: 'YAK SPRA-vy',
          NL: 'hoo KHAHT het',
          HE: 'MAH shlom-KHA',
          ASL: 'SIGN-HOW IX-YOU'
        };
        translatedWords.push(howAreYouMap[tgtLang] || howAreYouMap.EN);
        phonWords.push(howAreYouPhon[tgtLang] || howAreYouPhon.EN);
        i += bigram === 'how are' ? 2 : 1;
        continue;
      }
    }

    const canonicalEn = GLOBAL_REVERSE_LEXICON[cleanTok];
    if (canonicalEn && EXPANDED_VOCAB[canonicalEn]) {
      const entry = EXPANDED_VOCAB[canonicalEn];
      const tgtWord = entry.trans[tgtLang];
      if (tgtWord !== undefined) {
        matched++;
        if (tgtWord) {
          translatedWords.push(tgtWord);
          if (entry.phon[tgtLang]) phonWords.push(entry.phon[tgtLang]);
        }
        continue;
      }
    }

    const stem = cleanTok.replace(/(ing|ed|s)$/, '');
    const stemCanonical = GLOBAL_REVERSE_LEXICON[stem];
    if (stemCanonical && EXPANDED_VOCAB[stemCanonical]) {
      const entry = EXPANDED_VOCAB[stemCanonical];
      const tgtWord = entry.trans[tgtLang];
      if (tgtWord !== undefined) {
        matched++;
        if (tgtWord) {
          translatedWords.push(tgtWord);
          if (entry.phon[tgtLang]) phonWords.push(entry.phon[tgtLang]);
        }
        continue;
      }
    }

    translatedWords.push(tgtLang === 'ASL' ? `[${cleanTok.toUpperCase()}]` : rawTok);
    phonWords.push(cleanTok.toUpperCase());
  }

  let finalOut = translatedWords.join(' ').replace(/\s+/g, ' ').trim();
  const isQuestion =
    normalizedInput.endsWith('?') ||
    /^(how|where|what|when|who|why|cómo|dónde|comment|où)/i.test(normKey);

  if (tgtLang === 'ES') {
    if (isQuestion && !finalOut.startsWith('¿')) {
      finalOut = `¿${finalOut.charAt(0).toUpperCase() + finalOut.slice(1).replace(/\?+$/, '')}?`;
    } else if (finalOut.length > 0) {
      finalOut = finalOut.charAt(0).toUpperCase() + finalOut.slice(1);
    }
  } else if (tgtLang !== 'ASL' && finalOut.length > 0) {
    finalOut = finalOut.charAt(0).toUpperCase() + finalOut.slice(1);
    if (isQuestion && !finalOut.endsWith('?') && !finalOut.endsWith('？')) {
      finalOut += tgtLang === 'ZH' ? '？' : '?';
    }
  }

  const customPhonString = `/${phonWords.filter(Boolean).join(' ')}/`;
  const baseTgtPhon = generatePhoneticGuide(finalOut, tgtLang);
  const tgtPhon: PhoneticBreakdown = {
    ...baseTgtPhon,
    phoneticString: phonWords.length > 0 ? customPhonString : baseTgtPhon.phoneticString
  };
  const srcPhon = generatePhoneticGuide(normalizedInput, srcLang);

  return {
    sourceText: rawText,
    normalizedSourceText: normalizedInput,
    translatedText: finalOut,
    srcLang,
    tgtLang,
    engineUsed,
    latencyMs,
    matchedMorphemes: matched,
    totalMorphemes: tokens.length,
    confidencePct:
      tokens.length > 0 ? Math.min(100, Math.round((matched / tokens.length) * 100)) : 100,
    srcPhonetics: srcPhon,
    tgtPhonetics: tgtPhon,
    srcBrailleUnicode: srcBrl,
    brailleUnicode: toUnicodeBraille(finalOut, 'g2'),
    clauseBreakdown: [
      {
        src: normalizedInput,
        tgt: finalOut,
        phon: tgtPhon.phoneticString
      }
    ]
  };
}

/**
 * Resolves any open-ended word or sentence by first checking `translateWithFullAccuracy`
 * and automatically falling back to `/api/translate/live` when `confidencePct < 100`.
 */
export async function translateWithLiveAiFallback(
  rawText: string,
  srcLang: string,
  tgtLang: string,
  options: {
    engineMode?: 'apertium' | 'bergamot' | 'freedict';
    normalizeNums?: boolean;
  } = {}
): Promise<EnhancedTranslationResult> {
  const syncResult = translateWithFullAccuracy(rawText, srcLang, tgtLang, options);
  if (!rawText.trim() || srcLang === tgtLang || syncResult.confidencePct === 100) {
    return syncResult;
  }

  if (typeof window !== 'undefined' && (window.location.hostname || '').endsWith('.github.io')) {
    return syncResult;
  }

  try {
    const resp = await fetch('/api/translate/live', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: syncResult.normalizedSourceText || rawText,
        srcLang,
        tgtLang
      })
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data.translatedText && data.translatedText.trim()) {
        const normKey = (syncResult.normalizedSourceText || rawText)
          .toLowerCase()
          .replace(/[¡!¿?.,;:'"]/g, '')
          .replace(/\s+/g, ' ')
          .trim();
        const cacheKey = `${srcLang}:${tgtLang}:${normKey}`;
        RUNTIME_TRANSLATION_CACHE[cacheKey] = {
          translatedText: data.translatedText.trim(),
          phoneticString: data.phoneticString || '',
          ipaHint: data.ipaHint || ''
        };
        return translateWithFullAccuracy(rawText, srcLang, tgtLang, options);
      }
    }
  } catch (_) {
    // Keep offline dictionary translation if network is unavailable
  }

  return syncResult;
}

export interface DynamicPhraseRecommendation {
  id: string;
  categoryLabel: string;
  reason: string;
  sourcePhrase: string;
  targetPhrase: string;
  targetPhonetic: string;
}

/**
 * Dynamically recommends contextual follow-up or related phrases based on what the user is currently translating.
 */
export function getDynamicPhraseRecommendations(
  currentText: string,
  srcLang: string,
  tgtLang: string
): {
  detectedContext: string;
  items: DynamicPhraseRecommendation[];
} {
  const lower = (currentText || '').toLowerCase();

  let detectedContext = 'Conversation & Rapport';
  let candidateKeys: Array<{ key: string; categoryLabel: string; reason: string }> = [];

  if (/(hello|hi|how are you|good morning|hola|bonjour|привет)/i.test(lower)) {
    detectedContext = 'Greeting & Natural Follow-up';
    candidateKeys = [
      {
        key: 'good thank you my friend',
        categoryLabel: 'Natural Reply',
        reason: 'Standard warm response to a greeting'
      },
      {
        key: 'can you help me today',
        categoryLabel: 'Polite Request',
        reason: 'Transition from greeting to asking for assistance'
      },
      {
        key: 'where is the water and food',
        categoryLabel: 'Essential Follow-up',
        reason: 'Common next question when arriving in a new city'
      },
      {
        key: 'peace and community for all',
        categoryLabel: 'Warm Goodwill',
        reason: 'Expresses mutual aid and solidarity'
      }
    ];
  } else if (/(water|food|coffee|eat|drink|hungry|restaurant|agua|comida)/i.test(lower)) {
    detectedContext = 'Hospitality, Food & Essentials';
    candidateKeys = [
      {
        key: 'good thank you my friend',
        categoryLabel: 'Gratitude',
        reason: 'Thanking a host or merchant for food & water'
      },
      {
        key: 'good morning my friend how are you today',
        categoryLabel: 'Polite Opening',
        reason: 'Warm greeting at a café or community table'
      },
      {
        key: 'can you help me today',
        categoryLabel: 'Service Inquiry',
        reason: 'Asking for table or menu assistance'
      },
      {
        key: 'we need a doctor please help',
        categoryLabel: 'Dietary / Health',
        reason: 'Urgent health or medical assistance phrase'
      }
    ];
  } else if (/(doctor|help|emergency|hospital|sick|medical|ayuda|médico)/i.test(lower)) {
    detectedContext = 'Medical & Urgent Mutual Aid';
    candidateKeys = [
      {
        key: 'can you help me today',
        categoryLabel: 'Direct Aid',
        reason: 'Immediate request for nearby assistance'
      },
      {
        key: 'where is the water and food',
        categoryLabel: 'Relief Supplies',
        reason: 'Locating hydration and relief essentials'
      },
      {
        key: 'good thank you my friend',
        categoryLabel: 'Reassurance',
        reason: 'Confirming safety and thanking first responders'
      },
      {
        key: 'hello how are you',
        categoryLabel: 'Welfare Check',
        reason: 'Checking on a neighbor or peer'
      }
    ];
  } else {
    detectedContext = 'Essential Polyglot Starters';
    candidateKeys = [
      {
        key: 'hello how are you',
        categoryLabel: 'Universal Greeting',
        reason: 'Open a friendly conversation in any language'
      },
      {
        key: 'good thank you my friend',
        categoryLabel: 'Warm Gratitude',
        reason: 'Build rapport and express thanks'
      },
      {
        key: 'where is the water and food',
        categoryLabel: 'Travel & Supplies',
        reason: 'Ask for essential local directions'
      },
      {
        key: 'we need a doctor please help',
        categoryLabel: 'Safety & Aid',
        reason: 'Critical emergency communication phrase'
      }
    ];
  }

  // Filter out the exact phrase the user already typed, and pad if needed
  const cleanCurrent = lower.replace(/[¡!¿?.,;:'"]/g, '').trim();
  const filtered = candidateKeys.filter((c) => c.key !== cleanCurrent);

  const items: DynamicPhraseRecommendation[] = filtered.slice(0, 4).map((item, idx) => {
    const srcTranslated =
      srcLang === 'EN'
        ? MASTER_PHRASE_CORPUS[item.key]?.translations.EN || item.key
        : translateWithFullAccuracy(item.key, 'EN', srcLang).translatedText;
    const tgtResult = translateWithFullAccuracy(item.key, 'EN', tgtLang);
    return {
      id: `rec_${idx}_${item.key.replace(/\s+/g, '_')}`,
      categoryLabel: item.categoryLabel,
      reason: item.reason,
      sourcePhrase: srcTranslated,
      targetPhrase: tgtResult.translatedText,
      targetPhonetic: tgtResult.tgtPhonetics.phoneticString
    };
  });

  return {
    detectedContext,
    items
  };
}

