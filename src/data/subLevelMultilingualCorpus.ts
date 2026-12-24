/**
 * Complete Sub-Level Multilingual Translation & Phonetic Corpus (`subLevelMultilingualCorpus.ts`)
 *
 * Maps every single one of the 80 CEFR / Tourist Pass sub-levels (`ul1-1` through `c2-10`)
 * to its exact, unique, idiomatic native translation and syllable-stressed phonetic guide
 * across all GlobalPulse languages (`FR`, `DE`, `KO`, `JA`, `ZH`, `AR`, `RU`, `NL`, `HE`, `UK`, `IT`, `PT`, `HI`).
 *
 * Fixes the bug seen in Screenshot 3 where non-Spanish languages fell back to a single
 * band-level greeting ("Bonjour, je m'appelle Claire...") across all sub-level cards.
 */

import { ADVANCED_SUBLEVEL_MULTILINGUAL_CORPUS } from './advancedSubLevelMultilingualCorpus';

export interface SubLevelTranslationItem {
  native: string;
  phonetic: string;
}


export const SUBLEVEL_MULTILINGUAL_CORPUS: Record<
  string,
  Record<string, SubLevelTranslationItem>
> = {
  // ============================================================================
  // TOURIST PASS • UL 1 (ul1-1 to ul1-10)
  // ============================================================================
  'ul1-1': {
    FR: {
      native: 'Vous êtes en sécurité ici ; ce service est gratuit et confidentiel.',
      phonetic: 'voo zeht ahn seh-koo-ree-TEH ee-SEE suh sehr-VEES eh grah-TWEE eh kohn-fee-dahn-SYEHL'
    },
    DE: {
      native: 'Sie sind hier in Sicherheit; dieser Service ist kostenlos und vertraulich.',
      phonetic: 'zee zint heer in ZIH-kher-heyt DEE-zer ZER-vis ist KOHS-ten-lohs oont fer-TROW-likh'
    },
    KO: {
      native: '여기는 안전합니다. 이 서비스는 무료이며 비밀이 보장됩니다.',
      phonetic: 'yeo-gi-neun an-jeon-ham-ni-da i seo-bi-seu-neun mu-ryo-i-myeo bi-mil-i bo-jang-doem-ni-da'
    },
    JA: {
      native: 'ここは安全です。このサービスは無料で秘密は厳守されます。',
      phonetic: 'ko-ko wa an-zen de-su ko-no saa-bi-su wa mu-ryoo de hi-mi-tsu wa gen-shu sa-re-ma-su'
    },
    ZH: {
      native: '您在这里很安全；这项服务是免费且保密的。',
      phonetic: 'nín zài zhè-lǐ hěn ān-quán zhè xiàng fú-wù shì miǎn-fèi qiě bǎo-mì de'
    },
    AR: {
      native: 'أنت في أمان هنا؛ هذه الخدمة مجانية وسرية.',
      phonetic: 'an-ta fee a-MAAN hu-na HA-dhi-hi al-KHID-mah maj-ja-NEE-yah wa sir-REE-yah'
    },
    RU: {
      native: 'Вы здесь в безопасности; эта услуга бесплатна и конфиденциальна.',
      phonetic: 'vy zdyes v byez-a-PAS-nas-tee EH-ta oos-LOO-ga byes-PLAT-na ee kan-fee-dyen-tsee-AL-na'
    },
    NL: {
      native: 'U bent hier veilig; deze dienst is gratis en vertrouwelijk.',
      phonetic: 'uu bent heer VEY-likh DAY-zuh deenst is KHRAH-tis en ver-TROW-uh-likh'
    },
    HE: {
      native: 'אתה בטוח כאן; השירות הזה הוא חינם ודיסקרטי.',
      phonetic: 'a-TAH ba-TOO-ach kan ha-she-ROOT ha-ZEH hoo chi-NAM ve-dees-KRE-tee'
    },
    UK: {
      native: 'Ви тут у безпеці; ця послуга безкоштовна та конфіденційна.',
      phonetic: 'vy toot oo bez-PE-tsi tsya POS-lu-ha bez-kosh-TOV-na ta kon-fi-den-TSIY-na'
    },
    IT: {
      native: 'Lei è al sicuro qui; questo servizio è gratuito e riservato.',
      phonetic: 'ley eh ahl see-KOO-roh kwee KWEHS-toh sehr-VEET-syoh eh grah-TWEE-toh'
    },
    PT: {
      native: 'Você está seguro aqui; este serviço é gratuito e confidencial.',
      phonetic: 'voh-SEH ehs-TAH seh-GOO-roo ah-KEE EHS-chee sehr-VEE-soo eh grah-TWEE-too'
    },
    HI: {
      native: 'आप यहाँ सुरक्षित हैं; यह सेवा निःशुल्क और गोपनीय है।',
      phonetic: 'aap ya-HAAN su-rak-SHIT hain yah SE-vaa ni-SHULK aur gop-NEE-ya hai'
    },
    ASL: {
      native: 'HERE [IX:YOU] SAFE SERVICE FREE CONFIDENTIAL',
      phonetic: '[Palms-Down-Here] + [Point-Forward] + [Crossed-Wrists-Open] + [Alternating-Palms] + [F-Hands-Out] + [Secret-Hold]'
    },
    BRL: {
      native: '⠽⠳⠀⠁⠗⠑⠀⠎⠁⠋⠑⠀⠓⠑⠗⠑⠂⠀⠹⠊⠎⠀⠎⠑⠗⠧⠊⠉⠑⠀⠊⠎⠀⠋⠗⠑⠑⠀⠯⠀⠉⠕⠝⠋⠊⠙⠑⠝⠞⠊⠁⠇⠲',
      phonetic: 'you are safe here, this service is free and confidential (UEB Grade-2)'
    }
  },
  'ul1-2': {
    FR: {
      native: 'Avez-vous des allergies alimentaires ou des restrictions alimentaires ?',
      phonetic: 'ah-veh-VOO deh zah-lehr-ZHEE ah-lee-mahn-TEHR oo deh rehs-treek-SYOHN ah-lee-mahn-TEHR'
    },
    DE: {
      native: 'Haben Sie Lebensmittelallergien oder besondere Ernährungsvorschriften?',
      phonetic: 'HAH-ben zee LAY-bens-mih-tel-ah-ler-geen OH-der er-NEH-roongs-for-shrif-ten'
    },
    KO: {
      native: '식품 알레르기나 식단 제한 사항이 있으신가요?',
      phonetic: 'sik-pum al-le-reu-gi-na sik-dan je-han sa-hang-i i-sseu-sin-ga-yo'
    },
    JA: {
      native: '食物アレルギーや食事制限はありますか？',
      phonetic: 'sho-ku-mo-tsu a-re-ru-gii ya sho-ku-ji sei-gen wa a-ri-ma-su ka'
    },
    ZH: {
      native: '您有任何食物过敏或饮食禁忌吗？',
      phonetic: 'nín yǒu rén-hé shí-wù guò-mǐn huò yǐn-shí jìn-jì ma'
    },
    AR: {
      native: 'هل لديك أي حساسية غذائية أو قيود في الطعام؟',
      phonetic: 'hal la-DAY-ka ay ha-sa-SEE-yah ghi-dha-EE-yah aw qu-YOOD fee at-ta-AAM'
    },
    RU: {
      native: 'У вас есть пищевая аллергия или диетические ограничения?',
      phonetic: 'oo vas yest pee-shche-VA-ya al-lyer-GEE-ya EE-lee dee-ye-TEE-ches-kee-ye a-gra-nee-CHE-nee-ya'
    },
    NL: {
      native: 'Heeft u voedselallergieën of dieetwensen?',
      phonetic: 'hayft uu VOOT-sel-ah-ler-khee-en of dee-AYT-ven-sen'
    },
    HE: {
      native: 'האם יש לך אלרגיות למזון או מגבלות תזונתיות?',
      phonetic: 'ha-EEM yesh le-CHA a-LER-gi-yot le-ma-ZON o mig-ba-LOT tzo-na-ti-YOT'
    },
    UK: {
      native: 'Чи є у вас харчова алергія або дієтичні обмеження?',
      phonetic: 'chy ye oo vas khar-cho-VA a-ler-HI-ya a-BO di-ye-TYCH-ni ob-ME-zhen-nya'
    },
    IT: {
      native: 'Ha allergie alimentari o restrizioni dietetiche?',
      phonetic: 'ah ahl-lehr-JEE-eh ah-lee-mehn-TAH-ree oh rehs-treet-SYOH-nee dyeh-TEH-tee-keh'
    },
    PT: {
      native: 'Você tem alguma alergia alimentar ou restrição dietética?',
      phonetic: 'voh-SEH taym ahl-GOO-mah ah-lehr-ZHEE-ah ah-lee-mehn-TAHR'
    },
    HI: {
      native: 'क्या आपको किसी भोजन से एलर्जी या खान-पान संबंधी परहेज़ है?',
      phonetic: 'kyaa AAP-ko ki-see BHO-jan se e-lar-jee yaa khaan-paan par-HEZ hai'
    }
  },
  'ul1-3': {
    FR: {
      native: 'Votre lit est le numéro quatorze ; les douches ferment à vingt et une heures.',
      phonetic: 'VOH-truh lee eh luh noo-meh-ROH kah-TORZ leh doosh fehrm ah vahn-teh-oon UR'
    },
    DE: {
      native: 'Ihr Bett hat die Nummer vierzehn; die Duschen schließen um einundzwanzig Uhr.',
      phonetic: 'eer bet haht dee NOO-mer FEER-tsayn dee DOO-shen SHLEE-sen oom EYN-oont-tsvan-tsikh oor'
    },
    KO: {
      native: '침대는 14번이며, 샤워실은 밤 9시에 닫습니다.',
      phonetic: 'chim-dae-neun sip-sa-beon-i-myeo sya-wo-sil-eun bam a-hop-si-e dat-seum-ni-da'
    },
    JA: {
      native: 'あなたのベッドは14番です。シャワーは夜9時に閉まります。',
      phonetic: 'a-na-ta no bed-do wa juu-yon-ban de-su sha-waa wa yo-ru ku-ji ni shi-ma-ri-ma-su'
    },
    ZH: {
      native: '您的床位是14号；淋浴间晚上9点关闭。',
      phonetic: 'nín de chuáng-wèi shì shí-sì hào lín-yù-jiān wǎn-shàng jiǔ diǎn guān-bì'
    },
    AR: {
      native: 'سريرك رقم أربعة عشر؛ تُغلق الحمامات الساعة التاسعة مساءً.',
      phonetic: 'sa-REE-ru-ka RA-qam ar-ba-a-ta A-shar TUGH-laq al-ham-ma-MAAT as-SAA-ah at-TAA-si-ah'
    },
    RU: {
      native: 'Ваша кровать номер четырнадцать; душевые закрываются в девять вечера.',
      phonetic: 'VA-sha kra-VAT NO-myer che-TYR-nad-tsat doo-she-VY-ye za-kry-VA-yoot-sya v DYE-vyat VYE-che-ra'
    },
    NL: {
      native: 'Uw bed is nummer veertien; de douches sluiten om negen uur ’s avonds.',
      phonetic: 'uuw bet is NUH-mer VEER-teen duh DOO-shes SLOY-ten om NAY-khen uur'
    },
    HE: {
      native: 'המיטה שלך היא מספר ארבע-עשרה; המקלחות נסגרות בתשע בערב.',
      phonetic: 'ha-mi-TAH shel-CHA hee mis-PAR ar-ba-es-RE ha-mik-la-CHOT nis-ga-ROT be-TE-sha'
    },
    UK: {
      native: 'Ваше ліжко номер чотирнадцять; душові зачиняються о дев’ятій вечора.',
      phonetic: 'VA-she LIZH-ko NO-mer cho-tyr-NAD-tsyat du-sho-VI za-chy-NYA-yut-sya o dev-YA-tiy'
    },
    IT: {
      native: 'Il suo letto è il numero quattordici; le docce chiudono alle ventuno.',
      phonetic: 'eel SOO-oh LEHT-toh eh eel NOO-meh-roh kwah-TOR-dee-chee leh DOHT-cheh KYOO-doh-noh'
    },
    PT: {
      native: 'Sua cama é a número quatorze; os chuveiros fecham às nove da noite.',
      phonetic: 'SOO-ah KAH-mah eh ah NOO-meh-roo kah-TOR-zee oos shoo-VEY-roos FEH-shahm'
    },
    HI: {
      native: 'आपका बिस्तर नंबर चौदह है; स्नानघर रात नौ बजे बंद हो जाते हैं।',
      phonetic: 'AAP-kaa bis-tar nam-bar CHAU-dah hai snaan-ghar raat nau ba-je band ho JAA-te hain'
    }
  },
  'ul1-4': {
    FR: {
      native: 'Où sont les toilettes et puis-je remplir ma bouteille d’eau ici ?',
      phonetic: 'oo sohn leh twah-LEHT eh pwee-zhuh rahm-PLEER mah boo-TEHY doh ee-SEE'
    },
    DE: {
      native: 'Wo ist die Toilette und kann ich hier meine Wasserflasche auffüllen?',
      phonetic: 'voh ist dee twah-LEH-tuh oont kahn ikh heer MEY-nuh VAH-ser-flah-shuh OWF-fue-len'
    },
    KO: {
      native: '화장실이 어디에 있나요? 그리고 여기서 물병에 물을 채울 수 있나요?',
      phonetic: 'hwa-jang-sil-i eo-di-e in-na-yo geu-ri-go yeo-gi-seo mul-byeong-e mul-eul chae-ul su in-na-yo'
    },
    JA: {
      native: 'お手洗いはどこですか？また、ここで水筒に水を入れられますか？',
      phonetic: 'o-te-a-ra-i wa do-ko de-su ka ma-ta ko-ko de sui-too ni mi-zu o i-re-ra-re-ma-su ka'
    },
    ZH: {
      native: '请问洗手间在哪里？我可以在这里给水瓶装水吗？',
      phonetic: 'qǐng-wèn xǐ-shǒu-jiān zài nǎ-lǐ wǒ kě-yǐ zài zhè-lǐ gěi shuǐ-píng zhuāng shuǐ ma'
    },
    AR: {
      native: 'أين دورة المياه وهل يمكنني ملء زجاجة الماء هنا؟',
      phonetic: 'AY-na daw-rat al-mi-YAAH wa hal yum-ki-nu-nee mal zu-JAA-jat al-MAA hu-na'
    },
    RU: {
      native: 'Где находится туалет и можно ли здесь наполнить бутылку водой?',
      phonetic: 'gdye na-KHO-deet-sya too-a-LYET ee MOZH-na lee zdyes na-POL-neet boo-TYL-koo va-DOY'
    },
    NL: {
      native: 'Waar is het toilet en kan ik hier mijn waterfles bijvullen?',
      phonetic: 'vaar is het twah-LET en kahn ik heer meyn VAA-ter-fles BEY-vuh-len'
    },
    HE: {
      native: 'איפה השירותים והאם אפשר למלא כאן את בקבוק המים שלי?',
      phonetic: 'EY-fo ha-she-roo-TEEM ve-ha-EEM ef-SHAR le-ma-LE kan et bak-BOOK ha-MA-yim she-LEE'
    },
    UK: {
      native: 'Де знаходиться туалет і чи можна тут наповнити пляшку водою?',
      phonetic: 'de zna-KHO-dyt-sya tu-a-LET i chy MOZH-na toot na-POV-ny-ty PLYASH-ku vo-DO-yu'
    },
    IT: {
      native: 'Dov’è il bagno e posso riempire qui la mia borraccia d’acqua?',
      phonetic: 'doh-VEH eel BAH-nyoh eh POHS-soh ryehm-PEE-reh kwee lah MEE-ah bohr-RAHT-chah'
    },
    PT: {
      native: 'Onde fica o banheiro e posso encher minha garrafa de água aqui?',
      phonetic: 'OHN-jee FEE-kah oo bahn-YEY-roo ee POHS-soo ehn-SHER MEEN-yah gah-RRAH-fah'
    },
    HI: {
      native: 'शौचालय कहाँ है और क्या मैं यहाँ अपनी पानी की बोतल भर सकता हूँ?',
      phonetic: 'shau-CHAA-lay ka-HAAN hai aur kyaa main ya-HAAN ap-nee PAA-nee kee bo-tal bhar sak-taa hoon'
    }
  },
  'ul1-5': {
    FR: {
      native: 'Aidez-moi s’il vous plaît, j’ai perdu mon passeport et j’ai besoin d’un interprète.',
      phonetic: 'eh-deh-MWAH seel voo PLEH zheh pehr-DOO mohn pahs-POR eh zheh buh-ZWAHN duhn ahn-tehr-PREHT'
    },
    DE: {
      native: 'Bitte helfen Sie mir, ich habe meinen Reisepass verloren und brauche einen Dolmetscher.',
      phonetic: 'BIH-tuh HEL-fen zee meer ikh HAH-buh MEY-nen REY-zuh-pahs fer-LOH-ren oont BROW-khuh EYN-en DOL-met-sher'
    },
    KO: {
      native: '도와주세요, 여권을 분실해서 영어 통역사가 필요합니다.',
      phonetic: 'do-wa-ju-se-yo yeo-gwon-eul bun-sil-hae-seo yeong-eo tong-yeok-sa-ga pil-yo-ham-ni-da'
    },
    JA: {
      native: '助けてください、パスポートを紛失したので英語の通訳が必要です。',
      phonetic: 'ta-su-ke-te ku-da-sai pa-su-poo-to o fun-shi-tsu shi-ta no de ei-go no tsuu-ya-ku ga hi-tsu-yoo de-su'
    },
    ZH: {
      native: '请帮帮我，我的护照丢了，我需要一位英语口译员。',
      phonetic: 'qǐng bāng-bāng wǒ wǒ de hù-zhào diū le wǒ xū-yào yī wèi yīng-yǔ kǒu-yì-yuán'
    },
    AR: {
      native: 'أرجو المساعدة، لقد فقدت جواز سفري وأحتاج إلى مترجم فوري.',
      phonetic: 'AR-joo al-mu-SAA-a-dah la-qad fa-QAD-tu ja-WAAZ sa-fa-ree wa ah-TAAJ i-la mu-TAR-jim'
    },
    RU: {
      native: 'Пожалуйста, помогите, я потерял паспорт, и мне нужен переводчик.',
      phonetic: 'pa-ZHAH-loo-sta pa-ma-GEE-tye ya pa-tye-RYAL PAS-part ee mnye NOO-zhen pye-rye-VOD-cheek'
    },
    NL: {
      native: 'Help mij alstublieft, ik ben mijn paspoort kwijt en heb een tolk nodig.',
      phonetic: 'help mey ahl-stuu-BLEEFT ik ben meyn PAHS-port kveyt en hep uhn tolk NOH-dikh'
    },
    HE: {
      native: 'אנא עזרו לי, איבדתי את הדרכון שלי ואני זקוק למתורגמן.',
      phonetic: 'A-na az-ROO lee ee-BAD-tee et ha-dar-KON she-LEE ve-a-NEE za-KOOK le-me-toor-ge-MAN'
    },
    UK: {
      native: 'Будь ласка, допоможіть, я загубив паспорт і мені потрібен перекладач.',
      phonetic: 'bood LAS-ka do-po-mo-ZHIT ya za-hu-BYV PAS-port i me-NI po-TRI-ben pe-re-kla-DACH'
    },
    IT: {
      native: 'Mi aiuti per favore, ho perso il passaporto e ho bisogno di un interprete.',
      phonetic: 'mee ah-YOO-tee pehr fah-VOH-reh oh PEHR-soh eel pahs-sah-POR-toh'
    },
    PT: {
      native: 'Por favor me ajude, perdi meu passaporte e preciso de um intérprete.',
      phonetic: 'por fah-VOR mee ah-ZHOO-jee pehr-JEE mew pah-sah-POR-chee'
    },
    HI: {
      native: 'कृपया मेरी मदद करें, मेरा पासपोर्ट खो गया है और मुझे दुभाषिए की ज़रूरत है।',
      phonetic: 'kri-pa-yaa ME-ree ma-dad ka-rein ME-raa paas-port kho ga-yaa hai'
    }
  },
  'ul1-6': {
    FR: {
      native: 'Je suis allergique à la pénicilline et j’ai besoin d’un médicament contre la fièvre.',
      phonetic: 'zhuh swee zah-lehr-ZHEEK ah lah peh-nee-see-LEEN eh zheh buh-ZWAHN duhn meh-dee-kah-MAHN kohn-truh lah FYEH-vruh'
    },
    DE: {
      native: 'Ich bin allergisch gegen Penicillin und brauche ein Medikament gegen Fieber.',
      phonetic: 'ikh bin ah-LER-gish GAY-gen pe-ni-tsi-LEEN oont BROW-khuh eyn me-di-kah-MENT GAY-gen FEE-ber'
    },
    KO: {
      native: '저는 페니실린 알레르기가 있으며 해열제가 필요합니다.',
      phonetic: 'jeo-neun pe-ni-sil-lin al-le-reu-gi-ga i-sseu-myeo hae-yeol-je-ga pil-yo-ham-ni-da'
    },
    JA: {
      native: '私はペニシリンアレルギーがあり、解熱剤が必要です。',
      phonetic: 'wa-ta-shi wa pe-ni-shi-rin a-re-ru-gii ga a-ri ge-ne-tsu-zai ga hi-tsu-yoo de-su'
    },
    ZH: {
      native: '我对青霉素过敏，我需要退烧药。',
      phonetic: 'wǒ duì qīng-méisù guò-mǐn wǒ xū-yào tuì-shāo-yào'
    },
    AR: {
      native: 'لدي حساسية من البنسلين وأحتاج إلى دواء للحمى.',
      phonetic: 'la-DAY-ya ha-sa-SEE-yah min al-bin-si-LEEN wa ah-TAAJ i-la da-WAA lil-HUM-mah'
    },
    RU: {
      native: 'У меня аллергия на пенициллин, и мне нужно лекарство от жара.',
      phonetic: 'oo mye-NYA al-lyer-GEE-ya na pye-nee-tsee-LEEN ee mnye NOOZH-na lye-KAR-stva at ZHA-ra'
    },
    NL: {
      native: 'Ik ben allergisch voor penicilline en heb een medicijn tegen koorts nodig.',
      phonetic: 'ik ben ah-LER-khis vor pe-ni-si-LEE-nuh en hep uhn me-dee-SEYN TAY-khen korts NOH-dikh'
    },
    HE: {
      native: 'אני אלרגי לפניצילין וזקוק לתרופה להורדת חום.',
      phonetic: 'a-NEE a-LER-gee le-pe-nee-tsee-LEEN ve-za-KOOK le-troo-FAH le-ho-ra-DAT choom'
    },
    UK: {
      native: 'У мене алергія на пеніцилін, і мені потрібні ліки від гарячки.',
      phonetic: 'oo ME-ne a-ler-HI-ya na pe-ni-tsy-LIN i me-NI po-TRIB-ni LI-ky vid ha-RYACH-ky'
    },
    IT: {
      native: 'Sono allergico alla penicillina e ho bisogno di un farmaco per la febbre.',
      phonetic: 'SOH-noh ahl-LEHR-jee-koh AHL-lah peh-nee-cheel-LEE-nah eh oh bee-ZOH-nyoh'
    },
    PT: {
      native: 'Sou alérgico a penicilina e preciso de um remédio para febre.',
      phonetic: 'sow ah-LEHR-zhee-koo ah peh-nee-see-LEE-nah ee preh-SEE-zoo jee oom reh-MEH-jyoo'
    },
    HI: {
      native: 'मुझे पेनिसिलिन से एलर्जी है और मुझे बुखार की दवा चाहिए।',
      phonetic: 'MU-jhe pe-ni-si-lin se e-lar-jee hai aur mu-jhe bu-KHAAR kee da-vaa CHAA-hi-ye'
    }
  },
  'ul1-7': {
    FR: {
      native: 'Voici mon passeport et mon billet retour ; je reste dix jours.',
      phonetic: 'vwah-SEE mohn pahs-POR eh mohn bee-YEH ruh-TOOR zhuh rehst dee ZHOOR'
    },
    DE: {
      native: 'Hier sind mein Reisepass und mein Rückflugticket; ich bleibe zehn Tage.',
      phonetic: 'heer zint meyn REY-zuh-pahs oont meyn RUEK-flook-ti-ket ikh BLEY-buh tsayn TAH-guh'
    },
    KO: {
      native: '여기 여권과 왕복 항공권이 있습니다. 10일 동안 체류할 예정입니다.',
      phonetic: 'yeo-gi yeo-gwon-gwa wang-bok hang-gong-gwon-i it-seum-ni-da sip-il dong-an che-ryu-hal ye-jeong-im-ni-da'
    },
    JA: {
      native: 'こちらがパスポートと帰りの航空券です。10日間滞在します。',
      phonetic: 'ko-chi-ra ga pa-su-poo-to to ka-e-ri no koo-kuu-ken de-su too-ka-kan tai-zai shi-ma-su'
    },
    ZH: {
      native: '这是我的护照和返程机票；我将停留十天。',
      phonetic: 'zhè shì wǒ de hù-zhào hé fǎn-chéng jī-piào wǒ jiāng tíng-liú shí tiān'
    },
    AR: {
      native: 'تفضل جواز سفري وتذكرة العودة؛ سأقيم لمدة عشرة أيام.',
      phonetic: 'ta-FAD-dal ja-WAAZ sa-fa-ree wa tadh-KA-rat al-AW-dah sa-u-QEEM li-mud-dat A-sha-rat ay-YAAM'
    },
    RU: {
      native: 'Вот мой паспорт и обратный билет; я остаюсь на десять дней.',
      phonetic: 'vot moy PAS-part ee ab-RAT-nyy bee-LYET ya as-ta-YOOS na DYE-syat dnyey'
    },
    NL: {
      native: 'Hier is mijn paspoort en retourticket; ik blijf tien dagen.',
      phonetic: 'heer is meyn PAHS-port en ruh-TOOR-ti-ket ik bleyf teen DAA-khen'
    },
    HE: {
      native: 'הנה הדרכון שלי וכרטיס החזרה; אני נשאר לעשרה ימים.',
      phonetic: 'hee-NE ha-dar-KON she-LEE ve-kar-TEES ha-cha-za-RAH a-NEE nish-AR le-a-sa-RAH ya-MEEM'
    },
    UK: {
      native: 'Ось мій паспорт і зворотний квиток; я залишаюся на десять днів.',
      phonetic: 'os miy PAS-port i zvo-ROT-nyy kvy-TOK ya za-ly-SHA-yu-sya na DE-syat dniv'
    },
    IT: {
      native: 'Ecco il mio passaporto e il biglietto di ritorno; mi fermo dieci giorni.',
      phonetic: 'EHK-koh eel MEE-oh pahs-sah-POR-toh eh eel bee-LYEHT-toh dee ree-TOR-noh'
    },
    PT: {
      native: 'Aqui está meu passaporte e a passagem de volta; vou ficar dez dias.',
      phonetic: 'ah-KEE ehs-TAH mew pah-sah-POR-chee ee ah pah-SAH-zheym jee VOHL-tah'
    },
    HI: {
      native: 'यह रहा मेरा पासपोर्ट और वापसी का टिकट; मैं दस दिनों के लिए रुक रहा हूँ।',
      phonetic: 'yah ra-haa ME-raa paas-port aur vaap-see kaa ti-kat main das di-non ke li-ye ruk ra-haa hoon'
    }
  },
  'ul1-8': {
    FR: {
      native: 'Quel est le montant total et puis-je payer en espèces ou par carte ?',
      phonetic: 'kehl eh luh mohn-TAHN toh-TAHL eh pwee-zhuh peh-YEH ahn ehs-PEHS oo pahr KAHRT'
    },
    DE: {
      native: 'Wie hoch ist der Gesamtbetrag und kann ich bar oder mit Karte bezahlen?',
      phonetic: 'vee hohkh ist der guh-ZAMT-buh-trahk oont kahn ikh bahr OH-der mit KAR-tuh buh-TSAH-len'
    },
    KO: {
      native: '총액이 얼마인가요? 현금이나 카드로 결제할 수 있나요?',
      phonetic: 'chong-aek-i eol-ma-in-ga-yo hyeon-geum-i-na ka-deu-ro gyeol-je-hal su in-na-yo'
    },
    JA: {
      native: '合計はいくらですか？現金またはカードで支払えますか？',
      phonetic: 'goo-kei wa i-ku-ra de-su ka gen-kin ma-ta wa kaa-do de shi-ha-ra-e-ma-su ka'
    },
    ZH: {
      native: '总共多少钱？我可以付现金或刷卡吗？',
      phonetic: 'zǒng-gòng duō-shǎo qián wǒ kě-yǐ fù xiàn-jīn huò shuā-kǎ ma'
    },
    AR: {
      native: 'كم المبلغ الإجمالي، وهل يمكنني الدفع نقداً أو بالبطاقة؟',
      phonetic: 'kam al-MAB-lagh al-ij-MAA-lee wa hal yum-ki-nu-nee ad-DAF naq-dan aw bil-bi-TAA-qah'
    },
    RU: {
      native: 'Какова общая сумма, и могу ли я заплатить наличными или картой?',
      phonetic: 'ka-ka-VA OP-shcha-ya SOOM-ma ee ma-GOO lee ya za-pla-TEET na-LEECH-ny-mee EE-lee KAR-tay'
    },
    NL: {
      native: 'Wat is het totaalbedrag en kan ik contant of met pinpas betalen?',
      phonetic: 'vaht is het toh-TAAL-buh-drahkh en kahn ik kon-TAHNT of met PIN-pahs buh-TAA-len'
    },
    HE: {
      native: 'כמה זה יוצא בסך הכל, והאם אפשר לשלם במזומן או בכרטיס אשראי?',
      phonetic: 'KA-ma ze yo-TSE be-SACH ha-KOL ve-ha-EEM ef-SHAR le-sha-LEM be-me-zoo-MAN o be-kar-TEES'
    },
    UK: {
      native: 'Яка загальна сума і чи можу я заплатити готівкою або карткою?',
      phonetic: 'ya-KA za-HAL-na SU-ma i chy MO-zhu ya za-pla-TY-ty ho-TIV-ko-yu a-BO KART-ko-yu'
    },
    IT: {
      native: 'Quant’è il totale e posso pagare in contanti o con la carta?',
      phonetic: 'kwahn-TEH eel toh-TAH-leh eh POHS-soh pah-GAH-reh een kohn-TAHN-tee oh kohn lah KAHR-tah'
    },
    PT: {
      native: 'Quanto é o total e posso pagar em dinheiro ou com cartão?',
      phonetic: 'KWAHN-too eh oo toh-TAHL ee POHS-soo pah-GAHR eym jeen-YEY-roo ow kohm kahr-TAOWN'
    },
    HI: {
      native: 'कुल राशि कितनी है, और क्या मैं नकद या कार्ड से भुगतान कर सकता हूँ?',
      phonetic: 'kul RAA-shi kit-nee hai aur kyaa main na-kad yaa kaard se bhug-taan kar sak-taa hoon'
    }
  },
  'ul1-9': {
    FR: {
      native: 'Ma batterie est faible ; puis-je utiliser cette prise et le mot de passe Wi-Fi ?',
      phonetic: 'mah bah-TREE eh FEH-bluh pwee-zhuh oo-tee-lee-ZEH seht preez eh luh moh duh pahs wee-FEE'
    },
    DE: {
      native: 'Mein Handyakku ist fast leer; darf ich diese Steckdose und das WLAN-Passwort nutzen?',
      phonetic: 'meyn HAN-dee-ah-koo ist fahst lehr dahrf ikh DEE-zuh SHTEK-doh-zuh oont dahs VEE-lahn PAHS-vort NOOT-sen'
    },
    KO: {
      native: '휴대폰 배터리가 부족합니다. 이 콘센트와 와이파이 비밀번호를 사용해도 될까요?',
      phonetic: 'hyu-dae-pon bae-teo-ri-ga bu-jok-ham-ni-da i kon-sen-teu-wa wa-i-pa-i bi-mil-beon-ho-reul sa-yong-hae-do doel-kka-yo'
    },
    JA: {
      native: 'スマホの電池が切れそうです。このコンセントとWi-Fiパスワードを使ってもいいですか？',
      phonetic: 'su-ma-ho no den-chi ga ki-re-soo de-su ko-no kon-sen-to to wai-fai pa-su-waa-do o tsu-kat-te mo i-i de-su ka'
    },
    ZH: {
      native: '我的手机快没电了；我可以用这个插座和Wi-Fi密码吗？',
      phonetic: 'wǒ de shǒu-jī kuài méi diàn le wǒ kě-yǐ yòng zhè-ge chā-zuò hé wú-xiàn-wǎng mì-mǎ ma'
    },
    AR: {
      native: 'بطارية هاتفي ضعيفة؛ هل يمكنني استخدام هذا القابس وكلمة مرور الواي فاي؟',
      phonetic: 'bat-taa-REE-yat HAA-ti-fee da-EE-fah hal yum-ki-nu-nee is-tikh-DAAM ha-dha al-QAA-bis'
    },
    RU: {
      native: 'У меня садится телефон; можно воспользоваться этой розеткой и паролем от Wi-Fi?',
      phonetic: 'oo mye-NYA sa-DEET-sya tye-lye-FON MOZH-na vas-POL-za-vat-sya EH-tay ra-ZYET-kay ee pa-RO-lyem'
    },
    NL: {
      native: 'Mijn telefoonbatterij is bijna leeg; mag ik dit stopcontact en het wifi-wachtwoord gebruiken?',
      phonetic: 'meyn tay-luh-FOON-bah-tuh-rey is BEY-nah laykh mahkh ik dit STOP-kon-tahkt en het WEE-fee VAHKHT-vort'
    },
    HE: {
      native: 'הסוללה בטלפון שלי חלשה; אפשר להשתמש בשקע הזה ובסיסמת הוויי-פיי?',
      phonetic: 'ha-so-le-LAH ba-TE-le-fon she-LEE cha-la-SHAH ef-SHAR le-hish-ta-MESH ba-SHE-ka ha-ZE'
    },
    UK: {
      native: 'Мій телефон розряджається; чи можна скористатися цією розеткою та паролем від Wi-Fi?',
      phonetic: 'miy te-le-FON roz-rya-DZHA-yet-sya chy MOZH-na sko-rys-TA-ty-sya tsi-YE-yu ro-ZET-ko-yu'
    },
    IT: {
      native: 'Ho la batteria del telefono scarica; posso usare questa presa e la password del Wi-Fi?',
      phonetic: 'oh lah baht-teh-REE-ah dehl teh-LEH-foh-noh SKAH-ree-kah POHS-soh oo-ZAH-reh KWEHS-tah PREH-zah'
    },
    PT: {
      native: 'A bateria do meu celular está fraca; posso usar esta tomada e a senha do Wi-Fi?',
      phonetic: 'ah bah-teh-REE-ah doo mew seh-loo-LAHR ehs-TAH FRAH-kah POHS-soo oo-ZAHR EHS-tah toh-MAH-dah'
    },
    HI: {
      native: 'मेरे फ़ोन की बैटरी कम है; क्या मैं इस सॉकेट और वाई-फ़ाई पासवर्ड का उपयोग कर सकता हूँ?',
      phonetic: 'ME-re fon kee bai-tree kam hai kyaa main is SO-ket aur waai-faai paas-ward kaa up-yog kar sak-taa hoon'
    }
  },
  'ul1-10': {
    FR: {
      native: 'Le centre climatisé est ouvert jusqu’à vingt heures ; entrez et buvez de l’eau.',
      phonetic: 'luh SAHN-truh klee-mah-tee-ZEH eh oo-VEHR zhoos-KAH vahn-TUR ahn-TREH eh boo-VEH duh LOH'
    },
    DE: {
      native: 'Das Kühlzentrum ist bis zwanzig Uhr geöffnet; bitte kommen Sie herein und trinken Sie Wasser.',
      phonetic: 'dahs KUEL-tsen-troom ist bis TSVAN-tsikh oor guh-OEF-net BIH-tuh KOH-men zee he-REYN oont TRING-ken zee VAH-ser'
    },
    KO: {
      native: '무더위 쉼터는 저녁 8시까지 운영합니다. 안으로 들어오셔서 물을 드세요.',
      phonetic: 'mu-deo-wi swim-teo-neun jeo-nyeok yeo-deol-si-kka-ji un-yeong-ham-ni-da an-eu-ro deu-reo-o-syeo-seo mul-eul deu-se-yo'
    },
    JA: {
      native: 'クーリングセンターは夜8時まで開いています。中に入って水を飲んでください。',
      phonetic: 'kuu-rin-gu sen-taa wa yo-ru ha-chi-ji ma-de a-i-te i-ma-su na-ka ni hait-te mi-zu o non-de ku-da-sai'
    },
    ZH: {
      native: '避暑中心开放到晚上8点；请进来喝点水。',
      phonetic: 'bì-shǔ zhōng-xīn kāi-fàng dào wǎn-shàng bā diǎn qǐng jìn-lái hē diǎn shuǐ'
    },
    AR: {
      native: 'مركز التبريد مفتوح حتى الثامنة مساءً؛ تفضل بالدخول واشرب الماء.',
      phonetic: 'MAR-kaz at-tab-REED maf-TOOH hat-ta ath-THAA-mi-nah ma-SAA-an ta-FAD-dal bid-du-KHOOL wash-rab al-MAA'
    },
    RU: {
      native: 'Пункт охлаждения открыт до восьми вечера; пожалуйста, заходите и выпейте воды.',
      phonetic: 'poonkt akh-lazh-DYE-nee-ya at-KRYT da vas-MEE VYE-che-ra pa-ZHAH-loo-sta za-kha-DEE-tye ee VY-pyey-tye va-DY'
    },
    NL: {
      native: 'Het koelcentrum is open tot acht uur ’s avonds; kom binnen en drink wat water.',
      phonetic: 'het KOOL-sen-trum is OH-pen tot ahkht uur kom BIH-nen en drink vaht VAA-ter'
    },
    HE: {
      native: 'מרכז הקירור פתוח עד שמונה בערב; אנא היכנסו ושתו מים.',
      phonetic: 'mer-KAZ ha-kee-ROOR pa-TOO-ach ad shmo-NE ba-E-rev A-na hee-kan-SOO oo-sh-TOO MA-yim'
    },
    UK: {
      native: 'Пункт охолодження відкритий до восьмої вечора; будь ласка, заходьте та випийте води.',
      phonetic: 'poonkt o-kho-LO-dzhen-nya vid-KRY-tyy do vos-MO-yi VE-cho-ra bood LAS-ka za-KHOD-te ta VY-pyy-te vo-DY'
    },
    IT: {
      native: 'Il centro climatizzato è aperto fino alle venti; entri pure e beva dell’acqua.',
      phonetic: 'eel CHEHN-troh klee-mah-teed-ZAH-toh eh ah-PEHR-toh FEE-noh AHL-leh VEHN-tee'
    },
    PT: {
      native: 'O centro de resfriamento está aberto até as oito; entre e beba água.',
      phonetic: 'oo SEYN-troo jee rehs-free-ah-MEYN-too ehs-TAH ah-BEHR-too ah-TEH ahs OY-too'
    },
    HI: {
      native: 'कूलिंग सेंटर रात आठ बजे तक खुला है; कृपया अंदर आएँ और पानी पिएँ।',
      phonetic: 'KOO-ling sen-tar raat aath ba-je tak khu-laa hai kri-pa-yaa an-dar AA-yen aur paa-nee PI-yen'
    }
  },

  // ============================================================================
  // TOURIST PASS • UL 2 (ul2-1 to ul2-10)
  // ============================================================================
  'ul2-1': {
    FR: {
      native: 'Mettez vos gants de travail et vos lunettes de sécurité avant de soulever.',
      phonetic: 'meh-TEH voh gahn duh trah-VAHY eh voh loo-NEHT duh seh-koo-ree-TEH ah-VAHN duh sool-VEH'
    },
    DE: {
      native: 'Ziehen Sie vor dem Heben Ihre Arbeitshandschuhe und Ihre Schutzbrille an.',
      phonetic: 'TSEE-en zee for daym HAY-ben EE-ruh AR-beyts-hant-shoo-uh oont SHOOTS-bri-luh ahn'
    },
    KO: {
      native: '물건을 들기 전에 작업용 장갑과 보안경을 착용하세요.',
      phonetic: 'mul-geon-eul deul-gi jeon-e ja-geop-yong jang-gap-gwa bo-an-gyeong-eul cha-gyong-ha-se-yo'
    },
    JA: {
      native: '持ち上げる前に作業用手袋と保護メガネを着用してください。',
      phonetic: 'mo-chi-a-ge-ru ma-e ni sa-gyoo-yoo te-bu-ku-ro to ho-go me-ga-ne o cha-ku-yoo shi-te ku-da-sai'
    },
    ZH: {
      native: '在搬运之前，请戴上工作手套和护目镜。',
      phonetic: 'zài bān-yùn zhī-qián qǐng dài shàng gōng-zuò shǒu-tào hé hù-mù-jìng'
    },
    AR: {
      native: 'ارتدِ قفازات العمل ونظارات السلامة قبل الرفع.',
      phonetic: 'ir-ta-di quf-faa-ZAAT al-A-mal wa nad-daa-RAAT as-sa-LAA-mah QAB-la ar-RAF'
    },
    RU: {
      native: 'Наденьте рабочие перчатки и защитные очки перед подъёмом груза.',
      phonetic: 'na-DYEN-tye ra-BO-chee-ye pyer-CHAT-kee ee za-SHCHEET-ny-ye ach-KEE PYE-ryed pad-YO-mam'
    },
    NL: {
      native: 'Trek uw werkhandschoenen en veiligheidsbril aan voordat u tilt.',
      phonetic: 'trek uuw VERK-hahnt-skhoo-nen en VEY-likh-heyts-bril aan VOR-daht uu tilt'
    },
    HE: {
      native: 'לבשו כפפות עבודה ומשקפי מגן לפני ההרמה.',
      phonetic: 'liv-SHOO kfa-FOT a-vo-DAHoo-mish-ke-FEY ma-GEN lif-NEY ha-ha-ra-MAH'
    },
    UK: {
      native: 'Одягніть робочі рукавички та захисні окуляри перед підняттям.',
      phonetic: 'o-dyah-NIT ro-BO-chi ru-ka-VYCH-ky ta za-khys-NI o-ku-LYA-ry PE-red pid-nyat-TYAM'
    },
    IT: {
      native: 'Indossi i guanti da lavoro e gli occhiali di sicurezza prima di sollevare.',
      phonetic: 'een-DOHS-see ee GWAHN-tee dah lah-VOH-roh eh lyee ohk-KYAH-lee dee see-koo-REHT-sah'
    },
    PT: {
      native: 'Coloque as luvas de trabalho e os óculos de segurança antes de levantar.',
      phonetic: 'koh-LOH-kee ahs LOO-vahs jee trah-BAH-lyoo ee oos OH-koo-loos jee seh-goo-RAHN-sah'
    },
    HI: {
      native: 'सामान उठाने से पहले काम के दस्ताने और सुरक्षा चश्मा पहन लें।',
      phonetic: 'saa-MAAN u-THAA-ne se PAH-le kaam ke das-TAA-ne aur su-rak-SHAA CHASH-maa pa-han len'
    }
  },
  'ul2-2': {
    FR: {
      native: 'Prenez le bus sur deux pâtés de maisons vers le nord et descendez à la bibliothèque.',
      phonetic: 'pruh-NEH luh boos soor duh pah-TEH duh meh-ZOHN vehr luh nor eh deh-sahn-DEH ah lah bee-blee-oh-TEHK'
    },
    DE: {
      native: 'Nehmen Sie den Bus zwei Blocks nach Norden und steigen Sie an der Bibliothek aus.',
      phonetic: 'NAY-men zee dayn boos tsvey bloks nahkh NOR-den oont SHTEY-gen zee ahn der bi-bli-oh-TAYK ows'
    },
    KO: {
      native: '버스를 타고 북쪽으로 두 블록 가서 도서관에서 내리세요.',
      phonetic: 'beo-seu-reul ta-go buk-jjo-geu-ro du beul-lok ga-seo do-seo-gwan-e-seo nae-ri-se-yo'
    },
    JA: {
      native: 'バスで北へ2ブロック進み、図書館で降りてください。',
      phonetic: 'ba-su de ki-ta e ni bu-rok-ku su-su-mi to-sho-kan de o-ri-te ku-da-sai'
    },
    ZH: {
      native: '乘公交车向北走两个街区，在图书馆下车。',
      phonetic: 'chéng gōng-jiāo-chē xiàng běi zǒu liǎng gè jiē-qū zài tú-shū-guǎn xià-chē'
    },
    AR: {
      native: 'استقل الحافلة لمربعين سكنيين شمالاً وانزل عند المكتبة.',
      phonetic: 'is-ta-QIL al-HAA-fi-lah shay-MAA-lan wan-ZIL IN-da al-MAK-ta-bah'
    },
    RU: {
      native: 'Проедьте на автобусе два квартала на север и выйдите у библиотеки.',
      phonetic: 'pra-YED-tye na af-TO-boo-sye dva kvar-TA-la na SYE-vyer ee VYY-dee-tye oo beeb-lee-a-TYE-kee'
    },
    NL: {
      native: 'Neem de bus twee blokken naar het noorden en stap uit bij de bibliotheek.',
      phonetic: 'naym duh bus tvay BLOK-ken naar het NOR-den en stahp oyt bey duh bee-blee-oh-TAYK'
    },
    HE: {
      native: 'קחו את האוטובוס שני רחובות צפונה ורדו ליד הספרייה.',
      phonetic: 'kchoo et ha-O-to-boos shney re-cho-VOT tsa-FOO-na ve-re-DOO le-YAD ha-sif-ree-YAH'
    },
    UK: {
      native: 'Проїдьте автобусом два квартали на північ і вийдіть біля бібліотеки.',
      phonetic: 'pro-YID-te av-TO-bu-som dva kvar-TA-ly na PIV-nich i VYY-dit BI-lya bib-li-o-TE-ky'
    },
    IT: {
      native: 'Prenda l’autobus per due isolati verso nord e scenda alla biblioteca.',
      phonetic: 'PREHN-dah low-toh-boos pehr DOO-eh ee-zoh-LAH-tee VEHR-soh nord eh SHEHN-dah AHL-lah bee-blee-oh-TEH-kah'
    },
    PT: {
      native: 'Pegue o ônibus por dois quarteirões para o norte e desça na biblioteca.',
      phonetic: 'PEH-gee oo OH-nee-boos por doys kwar-tay-ROYNS PAH-rah oo NOR-chee ee DEH-sah nah bee-blee-oh-TEH-kah'
    },
    HI: {
      native: 'बस से दो ब्लॉक उत्तर की ओर जाएँ और पुस्तकालय पर उतरें।',
      phonetic: 'bas se do blauk UT-tar kee or JAA-yen aur pus-ta-KAA-lay par UT-ren'
    }
  },
  'ul2-3': {
    FR: {
      native: 'Êtes-vous inscrit sur les listes électorales à votre adresse actuelle ?',
      phonetic: 'eht-VOO ahn-SKREE soor leh leest eh-lehk-toh-RAHL ah VOH-truh ah-DREHS ahk-TWEHL'
    },
    DE: {
      native: 'Sind Sie unter Ihrer aktuellen Adresse im Wählerverzeichnis eingetragen?',
      phonetic: 'zint zee OON-ter EE-rer ahk-too-EL-en ah-DRES-uh im VEH-ler-fer-tseykh-nis EYN-guh-trah-gen'
    },
    KO: {
      native: '현재 거주하시는 주소지로 유권자 등록이 되어 있으신가요?',
      phonetic: 'hyeon-jae geo-ju-ha-si-neun ju-so-ji-ro yu-gwon-ja deung-nok-i doe-eo i-sseu-sin-ga-yo'
    },
    JA: {
      native: '現在の住所で有権者登録はお済みですか？',
      phonetic: 'gen-zai no juu-sho de yuu-ken-sha too-ro-ku wa o-su-mi de-su ka'
    },
    ZH: {
      native: '您已在目前的住址登记成为选民了吗？',
      phonetic: 'nín yǐ zài mù-qián de zhù-zhǐ dēng-jì chéng-wéi xuǎn-mín le ma'
    },
    AR: {
      native: 'هل أنت مسجل للتصويت في عنوانك الحالي؟',
      phonetic: 'hal AN-ta mu-SAJ-jal lit-tas-WEET fee un-WAA-ni-ka al-HAA-lee'
    },
    RU: {
      native: 'Вы зарегистрированы для голосования по вашему текущему адресу?',
      phonetic: 'vy za-rye-gees-TREE-ra-va-ny dlya ga-la-sa-VA-nee-ya pa VA-she-moo tye-KOO-shche-moo AD-rye-soo'
    },
    NL: {
      native: 'Staat u op uw huidige adres geregistreerd om te stemmen?',
      phonetic: 'staat uu op uuw HOY-di-khuh ah-DRES khuh-ruh-khis-TRAYRT om tuh STEM-men'
    },
    HE: {
      native: 'האם אתה רשום להצביע בכתובת המגורים הנוכחית שלך?',
      phonetic: 'ha-EEM a-TAH ra-SHOOM le-hats-BEE-a bi-khto-VET ha-me-goo-REEM ha-no-che-CHEET shel-CHA'
    },
    UK: {
      native: 'Чи зареєстровані ви для голосування за вашою поточною адресою?',
      phonetic: 'chy za-re-ye-STRO-va-ni vy dlya ho-lo-su-VAN-nya za VA-sho-yu po-TOCH-no-yu ad-RE-so-yu'
    },
    IT: {
      native: 'È iscritto nelle liste elettorali per votare al Suo indirizzo attuale?',
      phonetic: 'eh ees-KREET-toh NEHL-leh LEES-teh eh-leht-toh-RAH-lee pehr voh-TAH-reh ahl SOO-oh een-dee-REET-soh aht-TWAH-leh'
    },
    PT: {
      native: 'Você está registrado para votar no seu endereço residencial atual?',
      phonetic: 'voh-SEH ehs-TAH heh-zhees-TRAH-doo PAH-rah voh-TAHR noo seh-oo eyn-deh-REH-soo ah-TWAHW'
    },
    HI: {
      native: 'क्या आप अपने वर्तमान पते पर मतदान करने के लिए पंजीकृत हैं?',
      phonetic: 'kyaa aap AP-ne var-ta-MAAN pa-TE par mat-DAAN KAR-ne ke li-ye pan-JEE-krit hain'
    }
  },
  'ul2-4': {
    FR: {
      native: 'J’ai une réservation à mon nom ; à quelle heure le petit-déjeuner est-il servi ?',
      phonetic: 'zheh oon reh-zehr-vah-SYOHN ah mohn NOHN ah kehl UR luh puh-TEE deh-zhuh-NEH eh-teel sehr-VEE'
    },
    DE: {
      native: 'Ich habe eine Reservierung auf meinen Namen; wann wird das Frühstück serviert?',
      phonetic: 'ikh HAH-buh EY-nuh re-zer-VEE-roong owf MEY-nen NAH-men vahn virt dahs FRUE-shtuek zer-VEERT'
    },
    KO: {
      native: '제 이름으로 예약이 되어 있습니다. 아침 식사는 몇 시에 제공되나요?',
      phonetic: 'je i-reum-eu-ro ye-yak-i doe-eo it-seum-ni-da a-chim sik-sa-neun myeot si-e je-gong-doe-na-yo'
    },
    JA: {
      native: '私の名前で予約しています。朝食は何時からですか？',
      phonetic: 'wa-ta-shi no na-ma-e de yo-ya-ku shi-te i-ma-su choo-sho-ku wa nan-ji ka-ra de-su ka'
    },
    ZH: {
      native: '我有以我名字预订的房间；请问早餐几点供应？',
      phonetic: 'wǒ yǒu yǐ wǒ míng-zì yù-dìng de fáng-jiān qǐng-wèn zǎo-cān jǐ diǎn gōng-yìng'
    },
    AR: {
      native: 'لدي حجز باسمي؛ في أي ساعة يُقدَّم الإفطار؟',
      phonetic: 'la-DAY-ya hajz bis-mee fee ay SAA-ah yu-QAD-dam al-if-TAAR'
    },
    RU: {
      native: 'У меня бронь на моё имя; во сколько подают завтрак?',
      phonetic: 'oo mye-NYA bron na ma-YO EE-mya va SKOL-ka pa-da-YOOT ZAF-trak'
    },
    NL: {
      native: 'Ik heb een reservering op mijn naam; hoe laat wordt het ontbijt geserveerd?',
      phonetic: 'ik hep uhn ray-ser-VAY-ring op meyn naam hoo laat vort het ont-BEYT khuh-ser-VAYRT'
    },
    HE: {
      native: 'יש לי הזמנה על שמי; באיזו שעה מוגשת ארוחת הבוקר?',
      phonetic: 'yesh lee haz-ma-NAH al shmee be-EY-zo sha-AH moo-GE-shet a-roo-CHAT ha-BO-ker'
    },
    UK: {
      native: 'У мене бронювання на моє ім’я; о котрій годині подають сніданок?',
      phonetic: 'oo ME-ne bro-nyu-VAN-nya na mo-YE im-YA o KOT-riy ho-DY-ni po-da-YUT sni-DA-nok'
    },
    IT: {
      native: 'Ho una prenotazione a mio nome; a che ora viene servita la colazione?',
      phonetic: 'oh OO-nah preh-noh-taht-SYOH-neh ah MEE-oh NOH-meh ah keh OH-rah VYEH-neh sehr-VEE-tah lah koh-laht-SYOH-neh'
    },
    PT: {
      native: 'Tenho uma reserva em meu nome; a que horas é servido o café da manhã?',
      phonetic: 'TAY-nyoo OO-mah heh-ZEHR-vah aym meh-oo NOH-mee ah kee OH-rahs eh sehr-VEE-doo oo kah-FEH dah mah-NYAHNG'
    },
    HI: {
      native: 'मेरे नाम से एक बुकिंग है; नाश्ता कितने बजे परोसा जाता है?',
      phonetic: 'ME-re naam se ek BU-king hai NAASH-taa KIT-ne ba-je pa-RO-saa JAA-taa hai'
    }
  },
  'ul2-5': {
    FR: {
      native: 'Pourriez-vous nous apporter le menu du jour et deux verres d’eau, s’il vous plaît ?',
      phonetic: 'poo-ryeh-VOO noo zah-por-TEH luh muh-NOO doo zhoor eh duh vehr DOH seel voo PLEH'
    },
    DE: {
      native: 'Könnten Sie uns bitte das Tagesmenü und zwei Gläser Wasser bringen?',
      phonetic: 'KOEN-ten zee oons BIH-tuh dahs TAH-ges-muh-nue oont tsvey GLEH-zer VAH-ser BRING-en'
    },
    KO: {
      native: '오늘의 메뉴와 물 두 잔을 갖다주시겠어요?',
      phonetic: 'o-neul-ui me-nyu-wa mul du jan-eul gat-da-ju-si-ge-sseo-yo'
    },
    JA: {
      native: '本日のメニューとお水を2杯持ってきていただけますか？',
      phonetic: 'hon-ji-tsu no me-nyuu to o-mi-zu o ni-hai mot-te ki-te i-ta-da-ke-ma-su ka'
    },
    ZH: {
      native: '请给我们拿一下今日菜单和两杯水，好吗？',
      phonetic: 'qǐng gěi wǒ-men ná yī-xià jīn-rì cài-dān hé liǎng bēi shuǐ hǎo ma'
    },
    AR: {
      native: 'هل يمكنك إحضار قائمة اليوم وكوبين من الماء من فضلك؟',
      phonetic: 'hal yum-ki-nu-ka ih-DAAR QAA-i-mat al-yawm wa koo-BAYN min al-MAA min FAD-lik'
    },
    RU: {
      native: 'Принесите нам, пожалуйста, меню дня и два стакана воды.',
      phonetic: 'pree-nye-SEE-tye nam pa-ZHAH-loo-sta mye-NYU dnya ee dva sta-KA-na va-DY'
    },
    NL: {
      native: 'Kunt u ons het dagmenu en twee glazen water brengen, alstublieft?',
      phonetic: 'kunt uu ons het DAHKH-muh-nuu en tvay KHLAA-zen VAA-ter BRENG-en ahl-stuu-BLEEFT'
    },
    HE: {
      native: 'תוכל להביא לנו את תפריט היום ושתי כוסות מים, בבקשה?',
      phonetic: 'too-CHAL le-ha-VEE LA-noo et taf-REET ha-YOMoo-shtey ko-SOT MA-yim be-va-ka-SHAH'
    },
    UK: {
      native: 'Принесіть нам, будь ласка, меню дня та дві склянки води.',
      phonetic: 'pry-ne-SIT nam bood LAS-ka me-NYU dnya ta dvi SKLYAN-ky vo-DY'
    },
    IT: {
      native: 'Potrebbe portarci il menù del giorno e due bicchieri d’acqua, per favore?',
      phonetic: 'poh-TREHB-beh por-TAHR-chee eel meh-NOO dehl JOR-noh eh DOO-eh beek-KYEH-ree DAHK-kwah'
    },
    PT: {
      native: 'Poderia nos trazer o prato do dia e dois copos de água, por favor?',
      phonetic: 'poh-deh-REE-ah noos trah-ZEHR oo PRAH-too doo JEE-ah ee doys KOH-poos jee AH-gwah'
    },
    HI: {
      native: 'कृपया हमें आज का मेनू और दो गिलास पानी लाकर दें।',
      phonetic: 'KRI-pa-yaa HA-men aaj kaa ME-noo aur do gi-LAAS PAA-nee LAA-kar den'
    }
  },
  'ul2-6': {
    FR: {
      native: 'Deux billets aller-retour en train à grande vitesse, s’il vous plaît. Quel quai ?',
      phonetic: 'duh bee-YEH ah-leh ruh-TOOR ahn trahn ah grahnd vee-TEHS seel voo PLEH kehl KEH'
    },
    DE: {
      native: 'Zwei Hin- und Rückfahrkarten für den Schnellzug, bitte. Welches Gleis?',
      phonetic: 'tsvey hin oont RUEK-fahr-kar-ten fuer dayn SHNEL-tsook BIH-tuh VEL-khes gleys'
    },
    KO: {
      native: '고속열차 왕복 승차권 두 장 주세요. 몇 번 승강장인가요?',
      phonetic: 'go-sok-yeol-cha wang-bok seung-cha-gwon du jang ju-se-yo myeot beon seung-gang-jang-in-ga-yo'
    },
    JA: {
      native: '高速鉄道の往復切符を2枚お願いします。何番ホームですか？',
      phonetic: 'koo-so-ku te-tsu-doo no oo-fu-ku kip-pu o ni-mai o-ne-gai shi-ma-su nan-ban hoo-mu de-su ka'
    },
    ZH: {
      native: '请给我两张高铁往返票。请问在哪个站台？',
      phonetic: 'qǐng gěi wǒ liǎng zhāng gāo-tiě wǎng-fǎn piào qǐng-wèn zài nǎ-ge zhàn-tái'
    },
    AR: {
      native: 'تذكرتا ذهاب وعودة بالقطار السريع من فضلك. أي رصيف؟',
      phonetic: 'tadh-ka-ra-TAA dha-HAAB wa AW-dah bil-qi-TAAR as-sa-REE min FAD-lik ay ra-SEEF'
    },
    RU: {
      native: 'Два билета туда и обратно на скоростной поезд, пожалуйста. Какая платформа?',
      phonetic: 'dva bee-LYE-ta too-DA ee ab-RAT-na na ska-rast-NOY PO-yezd pa-ZHAH-loo-sta ka-KA-ya plat-FOR-ma'
    },
    NL: {
      native: 'Twee retourtjes voor de hogesnelheidstrein, alstublieft. Welk spoor?',
      phonetic: 'tvay ruh-TOOR-tyes vor duh HOH-khuh-snel-heyts-treyn ahl-stuu-BLEEFT velk spor'
    },
    HE: {
      native: 'שני כרטיסי הלוך ושוב ברכבת המהירה, בבקשה. איזה רציף?',
      phonetic: 'shney kar-tee-SEY ha-LOCH va-SHOOV ba-ra-KE-vet ha-me-hee-RAH be-va-ka-SHAH EY-ze ra-TSEEF'
    },
    UK: {
      native: 'Два квитки туди й назад на швидкісний поїзд, будь ласка. Яка платформа?',
      phonetic: 'dva kvy-TKY tu-DY y na-ZAD na shvyd-kis-NYY PO-yizd bood LAS-ka ya-KA plat-FOR-ma'
    },
    IT: {
      native: 'Due biglietti di andata e ritorno sul treno ad alta velocità, per favore. Quale binario?',
      phonetic: 'DOO-eh bee-LYEHT-tee dee ahn-DAH-tah eh ree-TOR-noh sool TREH-noh ahd AHL-tah veh-loh-chee-TAH KWAH-leh bee-NAH-ryoh'
    },
    PT: {
      native: 'Duas passagens de ida e volta no trem de alta velocidade, por favor. Qual plataforma?',
      phonetic: 'DOO-ahs pah-SAH-zheyns jee EE-dah ee VOHW-tah noo traym jee AHW-tah veh-loh-see-DAH-jee'
    },
    HI: {
      native: 'हाई-स्पीड ट्रेन के लिए दो आने-जाने के टिकट दीजिए। कौन सा प्लेटफ़ॉर्म है?',
      phonetic: 'haa-ee speed tren ke li-ye do AA-ne JAA-ne ke TI-kat DEE-ji-ye kaun saa plet-faurm hai'
    }
  },
  'ul2-7': {
    FR: {
      native: 'Où se trouve le distributeur automatique le plus proche et y a-t-il des frais de change ?',
      phonetic: 'oo suh troov luh dees-tree-boo-TUR oh-toh-mah-TEEK luh ploo prohsh eh ee ah-teel deh freh duh SHAHNZH'
    },
    DE: {
      native: 'Wo ist der nächste Geldautomat und gibt es eine Wechselgebühr?',
      phonetic: 'voh ist der NEHKH-stuh GELT-ow-toh-maht oont gipt es EY-nuh VEK-sel-guh-buer'
    },
    KO: {
      native: '가장 가까운 은행 ATM이 어디에 있나요? 환전 수수료가 있나요?',
      phonetic: 'ga-jang ga-kka-un eun-haeng e-i-ti-em-i eo-di-e in-na-yo hwan-jeon su-su-ryo-ga in-na-yo'
    },
    JA: {
      native: '一番近い銀行のATMはどこですか？また、両替手数料はかかりますか？',
      phonetic: 'i-chi-ban chi-kai gin-koo no ei-tii-emu wa do-ko de-su ka ma-ta ryoo-ga-e te-suu-ryoo wa ka-ka-ri-ma-su ka'
    },
    ZH: {
      native: '最近的银行自动取款机在哪里？有货币兑换手续费吗？',
      phonetic: 'zuì-jìn de yín-háng zì-dòng qǔ-kuǎn-jī zài nǎ-lǐ yǒu huò-bì duì-huàn shǒu-xù-fèi ma'
    },
    AR: {
      native: 'أين أقرب صراف آلي، وهل توجد رسوم لتحويل العملة؟',
      phonetic: 'AY-na AQ-rab sar-RAAF AA-lee wa hal TOO-jad ru-SOOM li-tah-WEEL al-UM-lah'
    },
    RU: {
      native: 'Где ближайший банкомат и есть ли комиссия за обмен валюты?',
      phonetic: 'gdye blee-ZHAY-sheey ban-ka-MAT ee yest lee ka-MEES-see-ya za ab-MYEN va-LYU-ty'
    },
    NL: {
      native: 'Waar is de dichtstbijzijnde geldautomaat en zijn er wisselkosten?',
      phonetic: 'vaar is duh DIKHTST-bey-zeyn-duh KHELT-ow-toh-maat en zeyn er VIS-sel-kos-ten'
    },
    HE: {
      native: 'איפה הכספומט הקרוב ביותר והאם יש עמלת המרת מטבע?',
      phonetic: 'EY-fo ha-kas-po-MAT ha-ka-ROV be-yo-TER ve-ha-EEM yesh a-ma-LAT ha-ma-RAT mat-BE-a'
    },
    UK: {
      native: 'Де найближчий банкомат і чи є комісія за обмін валюти?',
      phonetic: 'de nay-BLYZH-chyy ban-ko-MAT i chy ye ko-MI-si-ya za OB-min va-LYU-ty'
    },
    IT: {
      native: 'Dov’è lo sportello bancomat più vicino e c’è una commissione di cambio?',
      phonetic: 'doh-VEH loh spor-TEHL-loh bahn-koh-MAHT pyoo vee-CHEE-noh eh cheh OO-nah kohm-mees-SYOH-neh'
    },
    PT: {
      native: 'Onde fica o caixa eletrônico mais próximo e há taxa de câmbio?',
      phonetic: 'OHN-jee FEE-kah oo KAY-shah eh-leh-TROH-nee-koo mays PROH-see-moo ee ah TAH-shah jee KAHM-byoo'
    },
    HI: {
      native: 'सबसे नज़दीकी बैंक एटीएम कहाँ है, और क्या मुद्रा विनिमय शुल्क लगता है?',
      phonetic: 'SAB-se naz-DEE-kee baink e-tee-em ka-HAAN hai aur kyaa MU-draa vi-ni-may shulk LAG-taa hai'
    }
  },
  'ul2-8': {
    FR: {
      native: 'Deux billets pour la visite guidée de l’après-midi avec un audioguide en anglais, s’il vous plaît.',
      phonetic: 'duh bee-YEH poor lah vee-ZEET gee-DEH duh lah-preh-mee-DEE ah-VEHK uhn oh-dyoh-GEED ahn ahn-GLEH'
    },
    DE: {
      native: 'Zwei Karten für die Nachmittagsführung mit einem englischen Audioguide, bitte.',
      phonetic: 'tsvey KAR-ten fuer dee NAHKH-mi-tahks-fue-roong mit EY-nem ENG-li-shen OW-dee-oh-geyd BIH-tuh'
    },
    KO: {
      native: '영어 오디오 가이드가 포함된 오후 가이드 투어 티켓 두 장 주세요.',
      phonetic: 'yeong-eo o-di-o ga-i-deu-ga po-ham-doen o-hu ga-i-deu tu-eo ti-ket du jang ju-se-yo'
    },
    JA: {
      native: '英語の音声ガイド付きで、午後のガイドツアーのチケットを2枚お願いします。',
      phonetic: 'ei-go no on-sei gai-do tsu-ki de go-go no gai-do tsu-aa no chi-ket-to o ni-mai o-ne-gai shi-ma-su'
    },
    ZH: {
      native: '请给我两张下午导览团的门票，并配英语语音导览器。',
      phonetic: 'qǐng gěi wǒ liǎng zhāng xià-wǔ dǎo-lǎn-tuán de mén-piào bìng pèi yīng-yǔ yǔ-yīn dǎo-lǎn-qì'
    },
    AR: {
      native: 'تذكرتان للجولة الإرشادية بعد الظهر مع دليل صوتي بالإنجليزية من فضلك.',
      phonetic: 'tadh-ka-ra-TAAN lil-JAW-lah al-ir-shaa-DEE-yah ma-a da-LEEL SAW-tee bil-in-jlee-ZEE-yah'
    },
    RU: {
      native: 'Два билета на дневную экскурсию с аудиогидом на английском языке, пожалуйста.',
      phonetic: 'dva bee-LYE-ta na dnyev-NOO-yu eks-KOOR-see-yu s OW-dee-o-gee-dam na an-GLEEY-skam'
    },
    NL: {
      native: 'Twee kaartjes voor de middagrondleiding met een Engelse audiogids, alstublieft.',
      phonetic: 'tvay KAART-yes vor duh MID-dahkh-ront-ley-ding met uhn ENG-el-suh OW-dee-oh-khits'
    },
    HE: {
      native: 'שני כרטיסים לסיור המודרך של אחר הצהריים עם מדריך שמע באנגלית, בבקשה.',
      phonetic: 'shney kar-tee-SEEM la-see-YOOR ha-mood-RACH shel a-CHAR ha-tso-ho-RA-yim im mad-REECH SHE-ma'
    },
    UK: {
      native: 'Два квитки на денну екскурсію з англомовним аудіогідом, будь ласка.',
      phonetic: 'dva kvy-TKY na DEN-nu eks-KUR-si-yu z an-hlo-MOV-nym a-u-di-o-HI-dom bood LAS-ka'
    },
    IT: {
      native: 'Due biglietti per la visita guidata del pomeriggio con audioguida in inglese, per favore.',
      phonetic: 'DOO-eh bee-LYEHT-tee pehr lah vee-ZEE-tah gwee-DAH-tah dehl poh-meh-REED-joh kohn ow-dyoh-GWEE-dah'
    },
    PT: {
      native: 'Dois ingressos para a visita guiada da tarde com audioguia em inglês, por favor.',
      phonetic: 'doys een-GREH-soos PAH-rah ah vee-ZEE-tah gee-AH-dah dah TAHR-jee kohm ow-jee-oh-GEE-ah'
    },
    HI: {
      native: 'कृपया अंग्रेज़ी ऑडियो गाइड के साथ दोपहर के गाइडेड टूर के लिए दो टिकट दें।',
      phonetic: 'KRI-pa-yaa an-gre-zee AU-di-yo gaa-id ke saath do-pa-HAR ke toor ke li-ye do TI-kat den'
    }
  },
  'ul2-9': {
    FR: {
      native: 'Je dois envoyer ce colis en recommandé et récupérer mon linge à dix-sept heures.',
      phonetic: 'zhuh dwah ahn-vwah-YEH suh koh-LEE ahn ruh-koh-mahn-DEH eh reh-koo-peh-REH mohn lahzh ah dee-seht UR'
    },
    DE: {
      native: 'Ich muss dieses Paket per Einschreiben schicken und um siebzehn Uhr meine Wäsche abholen.',
      phonetic: 'ikh moos DEE-zes pah-KAYT per EYN-shrey-ben SHIH-ken oont oom ZEEP-tsayn oor MEY-nuh VEH-shuh AHP-hoh-len'
    },
    KO: {
      native: '이 소포를 등기우편으로 보내고 5시에 세탁물을 찾아야 합니다.',
      phonetic: 'i so-po-reul deung-gi-u-pyeon-eu-ro bo-nae-go da-seot-si-e se-tak-mul-eul cha-ja-ya ham-ni-da'
    },
    JA: {
      native: 'この小包を書留で送り、5時に洗濯物を受け取る必要があります。',
      phonetic: 'ko-no ko-zutsu-mi o ka-ki-to-me de o-ku-ri go-ji ni sen-ta-ku-mo-no o u-ke-to-ru hi-tsu-yoo ga a-ri-ma-su'
    },
    ZH: {
      native: '我需要用挂号信寄这个包裹，并在五点取回我的衣服。',
      phonetic: 'wǒ xū-yào yòng guà-hào-xìn jì zhè-ge bāo-guǒ bìng zài wǔ diǎn qǔ huí wǒ de yī-fu'
    },
    AR: {
      native: 'أحتاج إلى إرسال هذا الطرد بالبريد المسجل واستلام ملابسي في الخامسة.',
      phonetic: 'ah-TAAJ i-la ir-SAAL ha-dha at-TARD bil-ba-REED al-mu-SAJ-jal was-ti-LAAM ma-LAA-bi-see'
    },
    RU: {
      native: 'Мне нужно отправить эту посылку заказной почтой и забрать бельё в пять часов.',
      phonetic: 'mnye NOOZH-na at-PRA-veet EH-too pa-SYL-koo za-kaz-NOY POCH-tay ee za-BRAT byel-YO v pyat'
    },
    NL: {
      native: 'Ik moet dit pakket aangetekend versturen en om vijf uur mijn wasgoed ophalen.',
      phonetic: 'ik moot dit pah-KET AAN-khuh-tay-kent ver-STUU-ren en om veyf uur meyn VAHS-khoot OP-haa-len'
    },
    HE: {
      native: 'אני צריך לשלוח את החבילה הזו בדואר רשום ולאסוף את הכביסה שלי בחמש.',
      phonetic: 'a-NEE tsa-REECH lish-LO-ach et ha-cha-vee-LAH ha-ZO be-DO-ar ra-SHOOM ve-le-e-SOF et ha-kvee-SAH'
    },
    UK: {
      native: 'Мені потрібно надіслати цю посилку рекомендованою поштою та забрати прання о п’ятій.',
      phonetic: 'me-NI po-TRIB-no na-di-SLA-ty tsyu po-SYL-ku re-ko-men-do-VA-no-yu POSH-to-yu'
    },
    IT: {
      native: 'Devo spedire questo pacco per raccomandata e ritirare il bucato alle diciassette.',
      phonetic: 'DEH-voh speh-DEE-reh KWEHS-toh PAHK-koh pehr rahk-koh-mahn-DAH-tah eh ree-tee-RAH-reh eel boo-KAH-toh'
    },
    PT: {
      native: 'Preciso enviar este pacote por correio registrado e buscar minha roupa às cinco.',
      phonetic: 'preh-SEE-zoo eyn-vyahr EHS-chee pah-KOH-chee por koh-HAY-oo heh-zhees-TRAH-doo'
    },
    HI: {
      native: 'मुझे यह पार्सल पंजीकृत डाक से भेजना है और शाम पाँच बजे अपने कपड़े लेने हैं।',
      phonetic: 'MOO-jhe yah PAAR-sal pan-JEE-krit daak se BHEJ-naa hai aur shaam paanch ba-je AP-ne KAP-re LE-ne hain'
    }
  },
  'ul2-10': {
    FR: {
      native: 'Merci beaucoup pour votre gentillesse et votre hospitalité ; nous espérons revenir bientôt.',
      phonetic: 'mehr-SEE boh-KOO poor VOH-truh zhahn-tee-YEHS eh VOH-truh ohs-pee-tah-lee-TEH noo zehs-peh-ROHN ruh-vuh-NEER byahn-TOH'
    },
    DE: {
      native: 'Vielen herzlichen Dank für Ihre Freundlichkeit und Gastfreundschaft; wir hoffen, bald wiederzukommen.',
      phonetic: 'FEE-len HERTS-li-khen dahnk fuer EE-ruh FROYNT-likh-keyt oont GAHST-froynt-shahft veer HOF-fen bahlt VEE-der-tsoo-koh-men'
    },
    KO: {
      native: '친절과 환대에 진심으로 감사드리며, 곧 다시 방문하기를 바랍니다.',
      phonetic: 'chin-jeol-gwa hwan-dae-e jin-sim-eu-ro gam-sa-deu-ri-myeo got da-si bang-mun-ha-gi-reul ba-ram-ni-da'
    },
    JA: {
      native: 'ご親切とおもてなしに心より感謝いたします。またすぐにお会いできることを願っています。',
      phonetic: 'go-shin-se-tsu to o-mo-te-na-shi ni ko-ko-ro yo-ri kan-sha i-ta-shi-ma-su ma-ta su-gu ni o-ai de-ki-ru ko-to o'
    },
    ZH: {
      native: '非常感谢您的友善与盛情款待；希望我们很快能再来。',
      phonetic: 'fēi-cháng gǎn-xiè nín de yǒu-shàn yǔ shèng-qíng kuǎn-dài xī-wàng wǒ-men hěn kuài néng zài lái'
    },
    AR: {
      native: 'شكراً جزيلاً على لطفكم وكرم ضيافتكم؛ نأمل أن نعود قريباً.',
      phonetic: 'SHUK-ran ja-ZEE-lan A-la lut-fi-kum wa KA-ram di-YAA-fa-ti-kum NA-mal an na-OOD qa-REE-ban'
    },
    RU: {
      native: 'Большое спасибо за вашу доброту и гостеприимство; надеемся скоро вернуться.',
      phonetic: 'bal-SHO-ye spa-SEE-ba za VA-shoo dab-ra-TOO ee gas-tye-pree-EEM-stva na-DYE-yem-sya SKO-ra vyer-NOOT-sya'
    },
    NL: {
      native: 'Hartelijk dank voor uw vriendelijkheid en gastvrijheid; we hopen snel terug te komen.',
      phonetic: 'HAHR-tuh-likh dahnk vor uuw VREEN-duh-likh-heyt en KHAHST-vrey-heyt vuh HOH-pen snel tuh-RUKH tuh KOH-men'
    },
    HE: {
      native: 'תודה רבה על אדיבותכם והכנסת האורחים שלכם; אנו מקווים לשוב בקרוב.',
      phonetic: 'to-DAH ra-BAH al a-dee-voot-CHEM ve-hach-na-SAT ha-or-CHEEM shel-a-CHEM A-noo me-ka-VEEM la-SHOOV be-ka-ROV'
    },
    UK: {
      native: 'Щиро дякуємо за вашу доброту та гостинність; сподіваємося скоро повернутися.',
      phonetic: 'SHCHY-ro DYA-ku-ye-mo za VA-shu dob-ro-TU ta hos-TYN-nist spo-di-VA-ye-mo-sya SKO-ro po-ver-NU-ty-sya'
    },
    IT: {
      native: 'Grazie di cuore per la Sua gentilezza e ospitalità; speriamo di tornare presto.',
      phonetic: 'GRAH-tsyeh dee KWOH-reh pehr lah SOO-ah jehn-tee-LEHT-sah eh ohs-pee-tah-lee-TAH speh-RYAH-moh dee tor-NAH-reh PREHS-toh'
    },
    PT: {
      native: 'Muito obrigado pela sua gentileza e hospitalidade; esperamos voltar em breve.',
      phonetic: 'MWEE-too oh-bree-GAH-doo PEH-lah SOO-ah zheyn-chee-LEH-zah ee ohs-pee-tah-lee-DAH-jee'
    },
    HI: {
      native: 'आपकी दयालुता और आतिथ्य सत्कार के लिए बहुत-बहुत धन्यवाद; हम जल्द ही फिर आने की आशा करते हैं।',
      phonetic: 'AAP-kee da-YAA-lu-taa aur aa-TI-thya sat-KAAR ke li-ye ba-hut ba-hut dhan-ya-VAAD'
    }
  },

  // ============================================================================
  // CEFR A1 (a1-1 to a1-10)
  // ============================================================================
  'a1-1': {
    FR: {
      native: 'Bonjour, je m’appelle Claire, je viens de Paris et je travaille comme professeure.',
      phonetic: 'bohn-ZHOOR zhuh mah-PEHL klehr zhuh vyahn duh pah-REE eh zhuh trah-VAHY kohm proh-feh-SUR'
    },
    DE: {
      native: 'Hallo, ich heiße Lukas, ich komme aus Berlin und arbeite als Lehrer.',
      phonetic: 'HAH-loh ikh HEY-suh LOO-kahs ikh KOH-muh ows ber-LEEN oont AR-bey-tuh ahls LAY-rer'
    },
    KO: {
      native: '안녕하세요, 제 이름은 민수이고 서울 출신이며 교사로 일하고 있습니다.',
      phonetic: 'an-nyeong-ha-se-yo je i-reum-eun min-su-i-go seo-ul chul-sin-i-myeo gyo-sa-ro il-ha-go it-seum-ni-da'
    },
    JA: {
      native: 'こんにちは、私の名前は健太です。東京出身で教師として働いています。',
      phonetic: 'kon-ni-chi-wa wa-ta-shi no na-ma-e wa ken-ta de-su too-kyoo shus-shin de kyoo-shi to-shi-te ha-ta-rai-te i-ma-su'
    },
    ZH: {
      native: '您好，我叫李明，来自北京，是一名教师。',
      phonetic: 'nín hǎo wǒ jiào lǐ míng lái-zì běi-jīng shì yī míng jiào-shī'
    },
    AR: {
      native: 'مرحباً، اسمي كريم، أنا من الرياض وأعمل مدرساً.',
      phonetic: 'MAR-ha-ban IS-mee ka-REEM a-na min ar-ri-YAAD wa A-mal mu-dar-RI-san'
    },
    RU: {
      native: 'Здравствуйте, меня зовут Анна, я из Москвы и работаю учителем.',
      phonetic: 'ZDRAST-vooy-tye mye-NYA za-VOOT AN-na ya eez mask-VY ee ra-BO-ta-yu oo-CHEE-tye-lyem'
    },
    NL: {
      native: 'Hallo, ik heet Pieter, ik kom uit Amsterdam en ik werk als docent.',
      phonetic: 'HAH-loh ik hayt PEE-ter ik kom oyt ahm-ster-DAHM en ik verk ahls doh-SENT'
    },
    HE: {
      native: 'שלום, שמי דוד, אני מירושלים ואני עובד כמורה.',
      phonetic: 'sha-LOM shmee da-VEED a-NEE mi-ye-roo-sha-LA-yim ve-a-NEE o-VED ke-mo-RE'
    },
    UK: {
      native: 'Вітаю, мене звати Олена, я з Києва і працюю вчителькою.',
      phonetic: 'vi-TA-yu me-NE ZVA-ty o-LE-na ya z KY-ye-va i pra-TSYU-yu vchy-TEL-ko-yu'
    },
    IT: {
      native: 'Ciao, mi chiamo Marco, vengo da Roma e lavoro come insegnante.',
      phonetic: 'CHOW mee KYAH-moh MAR-koh VEN-goh dah ROH-mah eh lah-VOH-roh KOH-meh een-seh-NYAN-teh'
    },
    PT: {
      native: 'Olá, meu nome é Lucas, sou de São Paulo e trabalho como professor.',
      phonetic: 'oh-LAH mew NOH-mee eh LOO-kahs sow jee sah-oh POW-loo ee trah-BAH-lyoo KOH-moo proh-feh-SOHR'
    },
    HI: {
      native: 'नमस्ते, मेरा नाम आरव है, मैं दिल्ली से हूँ और मैं शिक्षक के रूप में काम करता हूँ।',
      phonetic: 'na-mas-TE me-RAA naam AA-rav hai main DIL-lee se hoon aur main SHIK-shak ke roop mein kaam kar-TAA hoon'
    },
    ASL: {
      native: 'HELLO [IX:ME] NAME C-A-R-L-O-S FROM M-A-D-R-I-D WORK TEACHER',
      phonetic: '[Wave] + [Point-Self] + [H-Tap] + C-A-R-L-O-S + [Pull-Back] + M-A-D-R-I-D + [Wrists-Tap] + [Teach-Agent]'
    },
    BRL: {
      native: '⠓⠑⠇⠇⠕⠂⠀⠍⠽⠀⠝⠁⠍⠑⠀⠊⠎⠀⠉⠁⠗⠇⠕⠎⠂⠀⠊⠀⠁⠍⠀⠋⠗⠕⠍⠀⠍⠁⠙⠗⠊⠙⠀⠯⠀⠊⠀⠺⠕⠗⠅⠀⠁⠎⠀⠁⠀⠞⠑⠁⠡⠑⠗⠲',
      phonetic: 'hello, my name is carlos, i am from madrid and i work as a teacher (UEB Grade-2)'
    }
  },
  'a1-2': {
    FR: {
      native: 'Je voudrais un café au lait et l’addition, s’il vous plaît.',
      phonetic: 'zhuh voo-DREH uhn kah-FEH oh LEH eh lah-dee-SYOHN seel voo PLEH'
    },
    DE: {
      native: 'Ich hätte gern einen Milchkaffee und die Rechnung, bitte.',
      phonetic: 'ikh HEH-tuh gern EY-nen MILKH-kah-fay oont dee REKH-noong BIH-tuh'
    },
    KO: {
      native: '카페라떼 한 잔과 계산서 부탁드립니다.',
      phonetic: 'ka-pe-ra-tte han jan-gwa gye-san-seo bu-tak-deu-rim-ni-da'
    },
    JA: {
      native: 'カフェオレを1杯と、お会計をお願いします。',
      phonetic: 'ka-fe-o-re o ip-pai to o-kai-kei o o-ne-gai shi-ma-su'
    },
    ZH: {
      native: '请给我一杯牛奶咖啡，并请结账。',
      phonetic: 'qǐng gěi wǒ yī bēi niú-nǎi kā-fēi bìng qǐng jié-zhàng'
    },
    AR: {
      native: 'أود قهوة بالحليب والفاتورة من فضلك.',
      phonetic: 'a-WAD qah-wah bil-ha-LEEB wal-faa-TOO-rah min FAD-lik'
    },
    RU: {
      native: 'Я бы хотел кофе с молоком и счёт, пожалуйста.',
      phonetic: 'ya by kha-TYEL KO-fye s ma-la-KOM ee shchyot pa-ZHAH-loo-sta'
    },
    NL: {
      native: 'Ik wil graag een koffie verkeerd en de rekening, alstublieft.',
      phonetic: 'ik vil khraakh uhn KOF-fee ver-KAYRT en duh RAY-kuh-ning ahl-stuu-BLEEFT'
    },
    HE: {
      native: 'אשמח לקפה עם חלב ולחשבון, בבקשה.',
      phonetic: 'es-MACH le-ka-FE im cha-LAV ve-la-chesh-BON be-va-ka-SHAH'
    },
    UK: {
      native: 'Я хотів би каву з молоком і рахунок, будь ласка.',
      phonetic: 'ya kho-TIV by KA-vu z mo-lo-KOM i ra-KHU-nok bood LAS-ka'
    }
  },
  'a1-3': {
    FR: {
      native: 'Ma famille vit dans un appartement avec trois chambres et une cuisine lumineuse.',
      phonetic: 'mah fah-MEEY vee dahn zuhn ah-pahr-tuh-MAHN ah-VEHK trwah SHAHM-bruh eh oon kwee-ZEEN loo-mee-NUHZ'
    },
    DE: {
      native: 'Meine Familie wohnt in einer Wohnung mit drei Schlafzimmern und einer hellen Küche.',
      phonetic: 'MEY-nuh fah-MEE-li-uh vohnt in EY-ner VOH-noong mit drey SHLAHF-tsi-mern oont EY-ner HEL-en KUE-khuh'
    },
    KO: {
      native: '우리 가족은 침실 세 개와 밝은 주방이 있는 아파트에 살고 있습니다.',
      phonetic: 'u-ri ga-jog-eun chim-sil se gae-wa bal-geun ju-bang-i in-neun a-pa-teu-e sal-go it-seum-ni-da'
    },
    JA: {
      native: '私の家族は3つの寝室と明るいキッチンのあるアパートに住んでいます。',
      phonetic: 'wa-ta-shi no ka-zo-ku wa mit-tsu no shin-shi-tsu to a-ka-rui kit-chin no a-ru a-paa-to ni sun-de i-ma-su'
    },
    ZH: {
      native: '我们一家住在有三个卧室和一个明亮厨房的公寓里。',
      phonetic: 'wǒ-men yī-jiā zhù zài yǒu sān gè wò-shì hé yī gè míng-liàng chú-fáng de gōng-yù lǐ'
    },
    AR: {
      native: 'تعيش عائلتي في شقة بها ثلاث غرف نوم ومطبخ مشرق.',
      phonetic: 'ta-EESH AA-i-la-tee fee SHAQ-qah bi-haa tha-LAATH GHU-raf nawm wa MAT-bakh MUSH-riq'
    },
    RU: {
      native: 'Моя семья живёт в квартире с тремя спальнями и светлой кухней.',
      phonetic: 'ma-YA syem-YA zhee-VYOT v kvar-TEE-rye s trye-MYA SPAL-nya-mee ee SVYET-lay KOOKH-nyey'
    },
    NL: {
      native: 'Mijn familie woont in een appartement met drie slaapkamers en een lichte keuken.',
      phonetic: 'meyn fah-MEE-lee voont in uhn ah-pahr-tuh-MENT met dree SLAAP-kaa-mers en uhn LIKH-tuh KEU-ken'
    },
    HE: {
      native: 'המשפחה שלי גרה בדירה עם שלושה חדרי שינה ומטבח מואר.',
      phonetic: 'ha-mish-pa-CHAH she-LEE ga-RAH be-dee-RAH im shlo-SHAH chad-REY shey-NAH oo-mit-BACH moo-AR'
    },
    UK: {
      native: 'Моя родина живе у квартирі з трьома спальнями та світлою кухнею.',
      phonetic: 'mo-YA ro-DY-na zhy-VE u kvar-TY-ri z tryo-MA SPAL-nya-my ta SVIT-lo-yu KUKH-ne-yu'
    }
  },
  'a1-4': {
    FR: {
      native: 'Je me réveille à sept heures du matin et je commence le travail à neuf heures.',
      phonetic: 'zhuh muh reh-VEHY ah seht UR doo mah-TAHN eh zhuh koh-MAHNS luh trah-VAHY ah nuhf UR'
    },
    DE: {
      native: 'Ich wache morgens um sieben Uhr auf und beginne um neun Uhr mit der Arbeit.',
      phonetic: 'ikh VAH-khuh MOR-gens oom ZEE-ben oor owf oont buh-GIH-nuh oom noyn oor mit der AR-beyt'
    },
    KO: {
      native: '저는 아침 7시에 일어나서 9시에 일을 시작합니다.',
      phonetic: 'jeo-neun a-chim il-gop-si-e i-reo-na-seo a-hop-si-e il-eul si-jak-ham-ni-da'
    },
    JA: {
      native: '私は朝7時に起きて、9時に仕事を始めます。',
      phonetic: 'wa-ta-shi wa a-sa shi-chi-ji ni o-ki-te ku-ji ni shi-go-to o ha-ji-me-ma-su'
    },
    ZH: {
      native: '我早上七点起床，九点开始工作。',
      phonetic: 'wǒ zǎo-shang qī diǎn qǐ-chuáng jiǔ diǎn kāi-shǐ gōng-zuò'
    },
    AR: {
      native: 'أستيقظ في السابعة صباحاً وأبدأ العمل في التاسعة.',
      phonetic: 'as-TAY-qid fee as-SAA-bi-ah sa-BAA-han wa AB-da al-A-mal fee at-TAA-si-ah'
    },
    RU: {
      native: 'Я просыпаюсь в семь утра и начинаю работать в девять.',
      phonetic: 'ya pra-sy-PA-yoos v syem oot-RA ee na-chee-NA-yu ra-BO-tat v DYE-vyat'
    },
    NL: {
      native: 'Ik word om zeven uur ’s ochtends wakker en begin om negen uur met werken.',
      phonetic: 'ik vort om ZAY-ven uur VAHK-ker en buh-KHIN om NAY-khen uur met VER-ken'
    },
    HE: {
      native: 'אני מתעורר בשבע בבוקר ומתחיל לעבוד בתשע.',
      phonetic: 'a-NEE mit-o-RER be-SHE-va ba-BO-ker oo-mat-CHEEL la-a-VOD be-TE-sha'
    },
    UK: {
      native: 'Я прокидаюся о сьомій ранку і починаю працювати о дев’ятій.',
      phonetic: 'ya pro-ky-DA-yu-sya o SYO-miy RAN-ku i po-chy-NA-yu pra-tsyu-VA-ty o dev-YA-tiy'
    }
  },
  'a1-5': {
    FR: {
      native: 'Excusez-moi, où est la gare et combien coûte un billet ?',
      phonetic: 'ehks-koo-zeh-MWAH oo eh lah GAHR eh kohm-BYAHN koot uhn bee-YEH'
    },
    DE: {
      native: 'Entschuldigung, wo ist der Bahnhof und was kostet eine Fahrkarte?',
      phonetic: 'ent-SHOOL-di-goong voh ist der BAHN-hohf oont vahs KOS-tet EY-nuh FAHR-kar-tuh'
    },
    KO: {
      native: '실례합니다, 기차역이 어디에 있으며 표는 얼마인가요?',
      phonetic: 'sil-lye-ham-ni-da gi-cha-yeok-i eo-di-e i-sseu-myeo pyo-neun eol-ma-in-ga-yo'
    },
    JA: {
      native: 'すみません、駅はどこですか？また、切符はいくらですか？',
      phonetic: 'su-mi-ma-sen e-ki wa do-ko de-su ka ma-ta kip-pu wa i-ku-ra de-su ka'
    },
    ZH: {
      native: '打扰一下，请问火车站在哪里？一张票多少钱？',
      phonetic: 'dǎ-rǎo yī-xià qǐng-wèn huǒ-chē-zhàn zài nǎ-lǐ yī zhāng piào duō-shǎo qián'
    },
    AR: {
      native: 'عفواً، أين محطة القطار وكم سعر التذكرة؟',
      phonetic: 'AF-wan AY-na ma-HAT-tat al-qi-TAAR wa kam si-ru at-tadh-KA-rah'
    },
    RU: {
      native: 'Извините, где находится вокзал и сколько стоит билет?',
      phonetic: 'eez-vee-NEE-tye gdye na-KHO-deet-sya vak-ZAL ee SKOL-ka STO-eet bee-LYET'
    },
    NL: {
      native: 'Pardon, waar is het treinstation en hoeveel kost een kaartje?',
      phonetic: 'pahr-DON vaar is het TREYN-stah-shon en HOO-vayl kost uhn KAART-yuh'
    },
    HE: {
      native: 'סליחה, איפה תחנת הרכבת וכמה עולה כרטיס?',
      phonetic: 'slee-CHAH EY-fo ta-cha-NAT ha-ra-KE-vet ve-KA-ma o-LE kar-TEES'
    },
    UK: {
      native: 'Перепрошую, де знаходиться вокзал і скільки коштує квиток?',
      phonetic: 'pe-re-PRO-shu-yu de zna-KHO-dyt-sya vok-ZAL i SKIL-ky KOSH-tu-ye kvy-TOK'
    }
  },
  'a1-6': {
    FR: {
      native: 'Mon anniversaire est le quinze mai et le musée ouvre à dix heures.',
      phonetic: 'mohn ah-nee-vehr-SEHR eh luh kahnz MEH eh luh moo-ZEH oo-vruh ah dee ZUR'
    },
    DE: {
      native: 'Mein Geburtstag ist am fünfzehnten Mai, und das Museum öffnet um zehn Uhr.',
      phonetic: 'meyn guh-BOORTS-tahk ist ahm FUENF-tsayn-ten mey oont dahs moo-ZAY-oom OEF-net oom tsayn oor'
    },
    KO: {
      native: '제 생일은 5월 15일이고, 박물관은 10시에 문을 엽니다.',
      phonetic: 'je saeng-il-eun o-wol sip-o-il-i-go bang-mul-gwan-eun yeol-si-e mun-eul yeom-ni-da'
    },
    JA: {
      native: '私の誕生日は5月15日で、博物館は10時に開きます。',
      phonetic: 'wa-ta-shi no tan-joo-bi wa go-ga-tsu juu-go-ni-chi de ha-ku-bu-tsu-kan wa juu-ji ni a-ki-ma-su'
    },
    ZH: {
      native: '我的生日是五月十五日，博物馆十点开门。',
      phonetic: 'wǒ de shēng-rì shì wǔ-yuè shí-wǔ rì bó-wù-guǎn shí diǎn kāi-mén'
    },
    AR: {
      native: 'عيد ميلادي في الخامس عشر من مايو، ويفتح المتحف في الساعة العاشرة.',
      phonetic: 'EED mee-LAA-dee fee al-KHAA-mis A-shar min MAA-yoo wa YAF-tah al-MAT-haf'
    },
    RU: {
      native: 'Мой день рождения пятнадцатого мая, а музей открывается в десять часов.',
      phonetic: 'moy dyen razh-DYE-nee-ya pyat-NAD-tsa-ta-va MA-ya a moo-ZYEY at-kry-VA-yet-sya v DYE-syat'
    },
    NL: {
      native: 'Mijn verjaardag is op vijftien mei en het museum opent om tien uur.',
      phonetic: 'meyn ver-YAAR-dahkh is op VEYF-teen mey en het muu-ZAY-um OH-pent om teen uur'
    },
    HE: {
      native: 'יום ההולדת שלי הוא בחמישה-עשר במאי, והמוזיאון נפתח בעשר.',
      phonetic: 'yom ha-hoo-LE-det she-LEE hoo ba-cha-mee-SHAH a-SAR be-MAY ve-ha-moo-ze-ON nif-TACH be-E-ser'
    },
    UK: {
      native: 'Мій день народження п’ятнадцятого травня, а музей відчиняється о десятій.',
      phonetic: 'miy den na-RO-dzhen-nya pyat-NAD-tsya-to-ho TRAV-nya a mu-ZEY vid-chy-NYA-yet-sya o de-SYA-tiy'
    }
  },
  'a1-7': {
    FR: {
      native: 'Il fait froid et il pleut aujourd’hui, donc je porte un manteau chaud.',
      phonetic: 'eel feh frwah eh eel pluh oh-zhoor-DWEE dohnk zhuh port uhn mahn-TOH SHOH'
    },
    DE: {
      native: 'Heute ist es kalt und es regnet, deshalb trage ich einen warmen Mantel.',
      phonetic: 'HOY-tuh ist es kahlt oont es RAYG-net DES-hahlp TRAH-guh ikh EY-nen VAR-men MAHN-tel'
    },
    KO: {
      native: '오늘은 춥고 비가 와서 따뜻한 코트를 입고 있습니다.',
      phonetic: 'o-neul-eun chup-go bi-ga wa-seo tta-tteut-han ko-teu-reul ip-go it-seum-ni-da'
    },
    JA: {
      native: '今日は寒くて雨が降っているので、暖かいコートを着ています。',
      phonetic: 'kyoo wa sa-mu-ku-te a-me ga fut-te i-ru no de a-ta-ta-kai koo-to o ki-te i-ma-su'
    },
    ZH: {
      native: '今天又冷又下雨，所以我穿了一件暖和的外套。',
      phonetic: 'jīn-tiān yòu lěng yòu xià-yǔ suǒ-yǐ wǒ chuān le yī jiàn nuǎn-huo de wài-tào'
    },
    AR: {
      native: 'الجو بارد وممطر اليوم، لذلك أرتدي معطفاً دافئاً.',
      phonetic: 'al-JAW BAA-rid wa MUM-tir al-yawm li-DHAA-lik ar-ta-dee mi-TA-fan DAA-fi-an'
    },
    RU: {
      native: 'Сегодня холодно и идёт дождь, поэтому я надел тёплое пальто.',
      phonetic: 'sye-VOD-nya KHO-lad-na ee ee-DYOT dozht pa-EH-ta-moo ya na-DYEL TYOP-la-ye pal-TO'
    },
    NL: {
      native: 'Het is vandaag koud en het regent, dus ik draag een warme jas.',
      phonetic: 'het is vahn-DAAKH kowt en het RAY-khent dus ik draakh uhn VAHR-muh yahs'
    },
    HE: {
      native: 'היום קר ויורד גשם, לכן אני לובש מעיל חם.',
      phonetic: 'ha-YOM kar ve-yo-RED GE-shem la-CHEN a-NEE lo-VESH me-EEL cham'
    },
    UK: {
      native: 'Сьогодні холодно і йде дощ, тому я одягнув тепле пальто.',
      phonetic: 'syo-HOD-ni KHO-lod-no i yde doshch to-MU ya o-dyah-NUV TEP-le pal-TO'
    }
  },
  'a1-8': {
    FR: {
      native: 'Pendant mon temps libre, j’aime cuisiner des plats traditionnels et jouer de la guitare.',
      phonetic: 'pahn-DAHN mohn tahn LEE-bruh zhehm kwee-zee-NEH deh plah trah-dee-syoh-NEHL eh zhoo-EH duh lah gee-TAHR'
    },
    DE: {
      native: 'In meiner Freizeit koche ich gern traditionelle Gerichte und spiele Gitarre.',
      phonetic: 'in MEY-ner FREY-tseyt KOH-khuh ikh gern trah-di-tsyoh-NEL-uh guh-RIKH-tuh oont SHPEE-luh gi-TAH-ruh'
    },
    KO: {
      native: '여가 시간에는 전통 음식을 요리하고 기타 치는 것을 좋아합니다.',
      phonetic: 'yeo-ga si-gan-e-neun jeon-tong eum-sik-eul yo-ri-ha-go gi-ta chi-neun geo-seul jo-a-ham-ni-da'
    },
    JA: {
      native: '自由な時間には、伝統料理を作ったりギターを弾いたりするのが好きです。',
      phonetic: 'ji-yuu na ji-kan ni wa den-too ryoo-ri o tsu-kut-ta-ri gi-taa o hii-ta-ri su-ru no ga su-ki de-su'
    },
    ZH: {
      native: '在空闲时间，我喜欢做传统美食和弹吉他。',
      phonetic: 'zài kòng-xián shí-jiān wǒ xǐ-huān zuò chuán-tǒng měi-shí hé tán jí-tā'
    },
    AR: {
      native: 'في وقت فراغي أحب طهي الطعام التقليدي والعزف على الجيتار.',
      phonetic: 'fee waqt fa-RAA-ghee u-HIB tah-ee at-ta-AAM at-taq-LEE-dee wal-AZF a-la al-jee-TAAR'
    },
    RU: {
      native: 'В свободное время я люблю готовить традиционные блюда и играть на гитаре.',
      phonetic: 'v sva-BOD-na-ye VRYE-mya ya lyoob-LYU ga-TO-veet tra-dee-tsee-ON-ny-ye BLYU-da ee eeg-RAT na gee-TA-rye'
    },
    NL: {
      native: 'In mijn vrije tijd kook ik graag traditionele gerechten en speel ik gitaar.',
      phonetic: 'in meyn VREY-uh teyt kook ik khraakh trah-dee-sho-NAY-luh khuh-REKH-ten en spayl ik khee-TAAR'
    },
    HE: {
      native: 'בזמני הפנוי אני אוהב לבשל אוכל מסורתי ולנגן בגיטרה.',
      phonetic: 'bi-zma-NEE ha-pa-NOOY a-NEE o-HEV le-va-SHEL O-chel ma-sor-TEE oo-le-na-GEN be-gee-TA-rah'
    },
    UK: {
      native: 'У вільний час я люблю готувати традиційні страви та грати на гітарі.',
      phonetic: 'oo VIL-nyy chas ya lyub-LYU ho-tu-VA-ty tra-dy-TSIY-ni STRA-vy ta HRA-ty na hi-TA-ri'
    }
  },
  'a1-9': {
    FR: {
      native: 'Je suis un peu fatigué après le voyage et je voudrais un peu d’eau.',
      phonetic: 'zhuh swee uhn puh fah-tee-GEH ah-PREH luh vwah-YAHZH eh zhuh voo-DREH uhn puh DOH'
    },
    DE: {
      native: 'Ich bin nach der Reise etwas müde und hätte gern etwas Wasser.',
      phonetic: 'ikh bin nahkh der REY-zuh ET-vahs MUE-duh oont HEH-tuh gern ET-vahs VAH-ser'
    },
    KO: {
      native: '여행 후에 조금 피곤해서 물을 좀 마시고 싶습니다.',
      phonetic: 'yeo-haeng hu-e jo-geum pi-gon-hae-seo mul-eul jom ma-si-go sip-seum-ni-da'
    },
    JA: {
      native: '旅行の後で少し疲れているので、お水を少しいただきたいです。',
      phonetic: 'ryo-koo no a-to de su-ko-shi tsu-ka-re-te i-ru no de o-mi-zu o su-ko-shi i-ta-da-ki-tai de-su'
    },
    ZH: {
      native: '旅途之后我有点累，想喝一点水。',
      phonetic: 'lǚ-tú zhī-hòu wǒ yǒu-diǎn lèi xiǎng hē yī-diǎn shuǐ'
    },
    AR: {
      native: 'أنا متعب قليلاً بعد الرحلة وأود الحصول على بعض الماء.',
      phonetic: 'a-na MUT-ab qa-LEE-lan BA-da ar-RIH-lah wa a-WAD al-hu-SOOL a-la ba-d al-MAA'
    },
    RU: {
      native: 'Я немного устал после поездки и хотел бы немного воды.',
      phonetic: 'ya nyem-NO-ga oos-TAL POS-lye pa-YEZD-kee ee kha-TYEL by nyem-NO-ga va-DY'
    },
    NL: {
      native: 'Ik ben een beetje moe na de reis en zou graag wat water willen.',
      phonetic: 'ik ben uhn BAYT-yuh moo naa duh reys en zow khraakh vaht VAA-ter VIL-len'
    },
    HE: {
      native: 'אני קצת עייף אחרי הנסיעה ואשמח למעט מים.',
      phonetic: 'a-NEE ktsat a-YEF a-cha-REY ha-ne-see-AH ve-es-MACH le-me-AT MA-yim'
    },
    UK: {
      native: 'Я трохи втомився після поїздки і хотів би трохи води.',
      phonetic: 'ya TRO-khy vto-MYV-sya PIS-lya po-YIZD-ky i kho-TIV by TRO-khy vo-DY'
    }
  },
  'a1-10': {
    FR: {
      native: 'Où veux-tu aller cet après-midi et que devons-nous apporter ?',
      phonetic: 'oo vuh-too ah-LEH seht ah-preh-mee-DEE eh kuh duh-vohn-NOO zah-por-TEH'
    },
    DE: {
      native: 'Wohin möchtest du heute Nachmittag gehen und was müssen wir mitbringen?',
      phonetic: 'voh-HIN MOEKH-test doo HOY-tuh NAHKH-mi-tahk GAY-en oont vahs MUE-sen veer MIT-bring-en'
    },
    KO: {
      native: '오늘 오후에 어디로 가고 싶고, 우리가 무엇을 챙겨야 하나요?',
      phonetic: 'o-neul o-hu-e eo-di-ro ga-go sip-go u-ri-ga mu-eo-seul chaeng-gyeo-ya ha-na-yo'
    },
    JA: {
      native: '今日の午後はどこへ行きたいですか？また、何を持っていく必要がありますか？',
      phonetic: 'kyoo no go-go wa do-ko e i-ki-tai de-su ka ma-ta na-ni o mot-te i-ku hi-tsu-yoo ga a-ri-ma-su ka'
    },
    ZH: {
      native: '今天下午你想去哪里？我们需要带些什么？',
      phonetic: 'jīn-tiān xià-wǔ nǐ xiǎng qù nǎ-lǐ wǒ-men xū-yào dài xiē shén-me'
    },
    AR: {
      native: 'إلى أين تريد الذهاب بعد ظهر اليوم وماذا نحتاج أن نحضر؟',
      phonetic: 'i-la AY-na tu-REED adh-dha-HAAB BA-da duhr al-yawm wa MAA-dha nah-TAAJ an nuh-DIR'
    },
    RU: {
      native: 'Куда ты хочешь пойти сегодня днём и что нам нужно взять с собой?',
      phonetic: 'koo-DA ty KHO-chesh pay-TEE sye-VOD-nya dnyom ee shto nam NOOZH-na vzyat s sa-BOY'
    },
    NL: {
      native: 'Waar wil je vanmiddag naartoe gaan en wat moeten we meenemen?',
      phonetic: 'vaar vil yuh vahn-MID-dahkh naar-TOO khaan en vaht MOO-ten vuh MAY-nay-men'
    },
    HE: {
      native: 'לאן אתה רוצה ללכת אחר הצהריים ומה אנחנו צריכים להביא?',
      phonetic: 'le-AN a-TAH ro-TSE la-LE-chet a-CHAR ha-tso-ho-RA-yim oo-MA a-NACH-noo tsree-CHEEM le-ha-VEE'
    },
    UK: {
      native: 'Куди ти хочеш піти сьогодні вдень і що нам потрібно взяти з собою?',
      phonetic: 'ku-DY ty KHO-chesh pi-TY syo-HOD-ni vden i shcho nam po-TRIB-no VZYA-ty z so-BO-yu'
    }
  },
  ...ADVANCED_SUBLEVEL_MULTILINGUAL_CORPUS
};

/**
 * Resolves a unique, sub-level-specific target translation and phonetic string for any sub-level ID
 * (`ul1-1` through `c2-10`) across all GlobalPulse languages so no two sub-levels ever repeat
 * a generic band fallback.
 */
export function resolveUniqueSubLevelTranslation(
  subId: string,
  _enPhrase: string,
  langCode: string,
  _bandCefr: string
): SubLevelTranslationItem | null {
  const upperLang = (langCode || 'ES').toUpperCase();
  const direct =
    SUBLEVEL_MULTILINGUAL_CORPUS[subId]?.[upperLang] ||
    ADVANCED_SUBLEVEL_MULTILINGUAL_CORPUS[subId]?.[upperLang];
  if (direct) return direct;
  return null;
}

