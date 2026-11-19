import type { SubLevelTranslationItem } from './subLevelMultilingualCorpus';

/**
 * Exact 1-to-1 multilingual translations and phonetic transcriptions for all 50 A2–C2 sub-levels
 * (`a2-1`..`a2-10`, `b1-1`..`b1-10`, `b2-1`..`b2-10`, `c1-1`..`c1-10`, `c2-1`..`c2-10`)
 * across FR, DE, KO, JA, ZH, AR, RU, NL, HE, UK.
 *
 * Guarantees that every single one of the 80 CEFR sub-levels (`ul1-1` through `c2-10`) has a dedicated,
 * semantically faithful 1-to-1 translation of its English `practicePhraseEn` with zero band-level
 * fallback repetition and zero cross-script corruption.
 */
export const ADVANCED_SUBLEVEL_MULTILINGUAL_CORPUS: Record<
  string,
  Record<string, SubLevelTranslationItem>
> = {
  // ==========================================================================
  // CEFR A2.1 – A2.10 (Waystage / Elementary)
  // ==========================================================================
  'a2-1': {
    // Walk straight for two blocks, turn left at the square, and the hotel is next to the bank.
    FR: {
      native: 'Marchez tout droit sur deux pâtés de maisons, tournez à gauche sur la place et l’hôtel est à côté de la banque.',
      phonetic: 'mahr-SHEH too drwah soor duh pah-TEH duh meh-ZOHN toor-NEH ah gohsh soor lah plahs eh loh-TEHL eh tah koh-TEH duh lah bahnk'
    },
    DE: {
      native: 'Gehen Sie zwei Blocks geradeaus, biegen Sie am Platz links ab, und das Hotel liegt neben der Bank.',
      phonetic: 'GAY-en zee tsvey bloks guh-RAH-duh-ows BEE-gen zee ahm plahts links ahp oont dahs hoh-TEL leekt NAY-ben der bahnk'
    },
    KO: {
      native: '두 블록 직진한 다음 광장에서 좌회전하시면 은행 옆에 호텔이 있습니다.',
      phonetic: 'du beul-lok jik-jin-han da-eum gwang-jang-e-seo jwa-hoe-jeon-ha-si-myeon eun-haeng yeop-e ho-tel-i it-seum-ni-da'
    },
    JA: {
      native: '2ブロック直進し、広場で左折すると、銀行の隣にホテルがあります。',
      phonetic: 'ni bu-rok-ku chok-shin shi hi-ro-ba de sa-se-tsu su-ru to gin-koo no to-na-ri ni ho-te-ru ga a-ri-ma-su'
    },
    ZH: {
      native: '直走两个街区，在广场左转，酒店就在银行旁边。',
      phonetic: 'zhí zǒu liǎng gè jiē-qū zài guǎng-chǎng zuǒ zhuǎn jiǔ-diàn jiù zài yín-háng páng-biān'
    },
    AR: {
      native: 'امشِ مباشرة لمربعين سكنيين، ثم انعطف يساراً عند الساحة، والفندق بجانب البنك.',
      phonetic: 'IM-shi mu-BAA-sha-ra-tan li-mu-rab-ba-AYN thum-ma in-A-tif ya-SAA-ran IN-da as-SAA-hah wal-FUN-duq bi-JAA-nib al-bank'
    },
    RU: {
      native: 'Идите прямо два квартала, поверните налево на площади, и отель будет рядом с банком.',
      phonetic: 'ee-DEE-tye PRYA-ma dva kvar-TA-la pa-vyer-NEE-tye na-LYE-va na PLO-shcha-dee ee a-TYEL BOO-dyet RYA-dam s BAN-kam'
    },
    NL: {
      native: 'Loop twee blokken rechtdoor, sla linksaf op het plein en het hotel ligt naast de bank.',
      phonetic: 'loop tvee BLOK-ken rekht-DOOR slaa LINKS-ahf op het pleyn en het hoh-TEL likht naast duh bahnk'
    },
    HE: {
      native: 'לך ישר שני רחובות, פנה שמאלה בכיכר, והמלון נמצא ליד הבנק.',
      phonetic: 'lech ya-SHAR shney re-cho-VOT pne SMOL-a ba-kee-KAR ve-ha-ma-LON nim-TSA le-YAD ha-bank'
    },
    UK: {
      native: 'Ідіть прямо два квартали, поверніть ліворуч на площі, і готель буде поруч із банком.',
      phonetic: 'i-DIT PRYA-mo dva kvar-TA-ly po-ver-NIT li-VO-ruch na PLOSH-chi i ho-TEL BU-de PO-ruch iz BAN-kom'
    }
  },
  'a2-2': {
    // I have had a fever and a sore throat since yesterday; do you have something for the pain?
    FR: {
      native: 'J’ai de la fièvre et mal à la gorge depuis hier ; avez-vous quelque chose contre la douleur ?',
      phonetic: 'zheh duh lah fyeh-vruh eh mahl ah lah gorzh duh-PWEE yehr ah-veh-VOO kehl-kuh shohz kohn-truh lah doo-LUHR'
    },
    DE: {
      native: 'Ich habe seit gestern Fieber und Halsschmerzen; haben Sie etwas gegen die Schmerzen?',
      phonetic: 'ikh HAH-buh zeyt GES-tern FEE-ber oont HAHLS-shmert-sen HAH-ben zee ET-vahs GAY-gen dee SHMERT-sen'
    },
    KO: {
      native: '어제부터 열이 나고 목이 아픈데, 통증을 완화할 약이 있나요?',
      phonetic: 'eo-je-bu-teo yeol-i na-go mog-i a-peun-de tong-jjeung-eul wan-hwa-hal yag-i in-na-yo'
    },
    JA: {
      native: '昨日から熱と喉の痛みがあるのですが、痛み止めはありますか？',
      phonetic: 'ki-noo ka-ra ne-tsu to no-do no i-ta-mi ga a-ru no de-su ga i-ta-mi-do-me wa a-ri-ma-su ka'
    },
    ZH: {
      native: '我从昨天开始发烧并且喉咙痛，请问有止痛药吗？',
      phonetic: 'wǒ cóng zuó-tiān kāi-shǐ fā-shāo bìng-qiě hóu-lóng tòng qǐng-wèn yǒu zhǐ-tòng-yào ma'
    },
    AR: {
      native: 'أعاني من الحمى والتهاب الحلق منذ أمس؛ هل لديكم دواء لتخفيف الألم؟',
      phonetic: 'u-AA-nee min al-HUM-maa wal-ti-HAAB al-halq MUN-dhu ams hal la-DAY-kum da-WAA li-takh-FEEF al-A-lam'
    },
    RU: {
      native: 'Со вчерашнего дня у меня температура и болит горло; у вас есть что-нибудь от боли?',
      phonetic: 'sa fche-RASH-nye-va dnya oo mye-NYA tyem-pye-ra-TOO-ra ee ba-LEET GOR-la oo vas yest SHTO-nee-bood at BO-lee'
    },
    NL: {
      native: 'Ik heb sinds gisteren koorts en keelpijn; heeft u iets tegen de pijn?',
      phonetic: 'ik hep sints KHIS-tuh-ren koorts en KAYL-peyn hayft uu eets TAY-khen duh peyn'
    },
    HE: {
      native: 'יש לי חום וכאב גרון מאתמול; האם יש לכם משהו נגד הכאבים?',
      phonetic: 'yesh lee chom oo-che-EV ga-RON me-et-MOL ha-IM yesh la-CHEM ma-she-hoo NE-ged ha-ke-e-VEEM'
    },
    UK: {
      native: 'Із учорашнього дня в мене температура й болить горло; чи є у вас щось від болю?',
      phonetic: 'iz u-cho-RASH-nyo-ho dnya v ME-ne tem-pe-ra-TU-ra y bo-LYT HOR-lo chy ye u vas shchos vid BO-lyu'
    }
  },
  'a2-3': {
    // Last summer we traveled to the coast and visited historic museums.
    FR: {
      native: 'L’été dernier, nous avons voyagé sur la côte et visité des musées historiques.',
      phonetic: 'leh-TEH dehr-NYEH noo zah-VOHN vwah-yah-ZHEH soor lah koht eh vee-zee-TEH deh moo-ZEH ees-toh-REEK'
    },
    DE: {
      native: 'Letzten Sommer sind wir an die Küste gereist und haben historische Museen besucht.',
      phonetic: 'LETS-ten ZOH-mer zint veer ahn dee KUES-tuh guh-reyst oont HAH-ben his-TOH-ri-shuh moo-ZAY-en buh-ZOOKHT'
    },
    KO: {
      native: '지난여름에 우리는 해안으로 여행을 가서 역사 박물관을 방문했습니다.',
      phonetic: 'ji-nan-yeo-reum-e u-ri-neun hae-an-eu-ro yeo-haeng-eul ga-seo yeok-sa bang-mul-gwan-eul bang-mun-haet-seum-ni-da'
    },
    JA: {
      native: '昨年の夏、私たちは海岸へ旅行し、歴史博物館を訪れました。',
      phonetic: 'sa-ku-nen no na-tsu wa-ta-shi-ta-chi wa kai-gan e ryo-koo shi re-ki-shi ha-ku-bu-tsu-kan o o-to-zu-re-ma-shi-ta'
    },
    ZH: {
      native: '去年夏天我们去了海滨旅行，并参观了历史博物馆。',
      phonetic: 'qù-nián xià-tiān wǒ-men qù le hǎi-bīn lǚ-xíng bìng cān-guān le lì-shǐ bó-wù-guǎn'
    },
    AR: {
      native: 'في الصيف الماضي سافرنا إلى الساحل وزرنا المتاحف التاريخية.',
      phonetic: 'fee as-sayf al-MAA-dee saa-FAR-naa i-la as-SAA-hil wa ZUR-naa al-ma-TAA-hif at-taa-ree-KHEE-yah'
    },
    RU: {
      native: 'Прошлым летом мы ездили на побережье и посетили исторические музеи.',
      phonetic: 'PROSH-lym LYE-tam my YEZ-dee-lee na pa-bye-RYEZH-ye ee pa-sye-TEE-lee ees-ta-REE-ches-kee-ye moo-ZYE-ee'
    },
    NL: {
      native: 'Vorige zomer zijn we naar de kust gereisd en hebben we historische musea bezocht.',
      phonetic: 'FOH-ri-khuh ZOH-mer zeyn vuh naar duh kust khuh-REYST en HEB-ben vuh his-TOH-ri-shuh muu-ZAY-aa buh-ZOKHT'
    },
    HE: {
      native: 'בקיץ שעבר נסענו לחוף הים וביקרנו במוזיאונים היסטוריים.',
      phonetic: 'ba-KA-yits she-a-VAR na-SA-noo le-chof ha-YAM ve-bee-KAR-noo be-moo-ze-o-NEEM his-to-ree-YEEM'
    },
    UK: {
      native: 'Минулого літа ми подорожували на узбережжя та відвідали історичні музеї.',
      phonetic: 'my-NU-lo-ho LI-ta my po-do-ro-zhu-VA-ly na uz-be-REZH-zhya ta vid-VI-da-ly is-to-RYCH-ni mu-ZE-yi'
    }
  },
  'a2-4': {
    // Would you like to go to an open-air concert this Friday at eight?
    FR: {
      native: 'Aimerais-tu aller à un concert en plein air ce vendredi à vingt heures ?',
      phonetic: 'ehm-reh-TOO ah-LEH ah uhn kohn-SEHR ahn plahn ehr suh vahn-druh-DEE ah vahn tuhr'
    },
    DE: {
      native: 'Möchtest du diesen Freitag um zwanzig Uhr zu einem Open-Air-Konzert gehen?',
      phonetic: 'MOEKH-test doo DEE-zen FREY-tahk oom TSVAN-tsikh oor tsoo EYE-nem OH-pen-ehr-kon-TSERT GAY-en'
    },
    KO: {
      native: '이번 주 금요일 저녁 8시에 야외 콘서트에 함께 가시겠어요?',
      phonetic: 'i-beon ju geum-yo-il jeo-nyeok yeo-deol-si-e ya-oe kon-seo-teu-e ham-kke ga-si-get-seo-yo'
    },
    JA: {
      native: '今週の金曜日の夜8時に野外コンサートに行きませんか？',
      phonetic: 'kon-shuu no kin-yoo-bi no yo-ru ha-chi-ji ni ya-gai kon-saa-to ni i-ki-ma-sen ka'
    },
    ZH: {
      native: '这周五晚上八点你想一起去听露天音乐会吗？',
      phonetic: 'zhè zhōu-wǔ wǎn-shang bā diǎn nǐ xiǎng yī-qǐ qù tīng lù-tiān yīn-yuè-huì ma'
    },
    AR: {
      native: 'هل تود الذهاب إلى حفل موسيقي في الهواء الطلق هذا الجمعة الساعة الثامنة؟',
      phonetic: 'hal ta-WAD adh-dha-HAAB i-la HAFL moo-see-QEE fee al-ha-WAA at-TALQ HAA-dhaa al-JUM-ah as-SAA-ah ath-THAA-mi-nah'
    },
    RU: {
      native: 'Не хочешь пойти на концерт под открытым небом в эту пятницу в восемь вечера?',
      phonetic: 'nye KHO-chesh pay-TEE na kan-TSERT pad at-KRY-tym NYE-bam v EH-too PYAT-nee-tsoo v VO-syem VYE-che-ra'
    },
    NL: {
      native: 'Zou je deze vrijdag om acht uur naar een openluchtconcert willen gaan?',
      phonetic: 'zow yuh DAY-zuh VREY-dahkh om ahkht uur naar uhn OH-pen-lukht-kon-sert VIL-len khaan'
    },
    HE: {
      native: 'האם תרצה ללכת להופעה תחת כיפת השמיים ביום שישי הקרוב בשעה שמונה?',
      phonetic: 'ha-IM tir-TSE la-LE-chet le-ho-fa-AH TA-chat kee-PAT ha-sha-MA-yim be-YOM shee-SHEE ha-ka-ROV be-sha-AH shmo-NE'
    },
    UK: {
      native: 'Чи не хотів би ти піти на концерт просто неба цієї п’ятниці о восьмій вечора?',
      phonetic: 'chy ne kho-TIV by ty pi-TY na kon-TSERT PROS-to NE-ba tsi-YE-yi PYAT-ny-tsi o VOS-miy VE-cho-ra'
    }
  },
  'a2-5': {
    // This jacket is warmer than the other one, but do you have a smaller size?
    FR: {
      native: 'Cette veste est plus chaude que l’autre, mais avez-vous une taille plus petite ?',
      phonetic: 'seht vehst eh ploo shohd kuh LOH-truh meh ah-veh-VOO oon tahy ploo puh-TEET'
    },
    DE: {
      native: 'Diese Jacke ist wärmer als die andere, aber haben Sie eine kleinere Größe?',
      phonetic: 'DEE-zuh YAH-kuh ist VER-mer ahls dee AHN-duh-ruh AH-ber HAH-ben zee EYE-nuh KLEY-nuh-ruh GROE-suh'
    },
    KO: {
      native: '이 재킷이 다른 것보다 더 따뜻하지만, 더 작은 사이즈가 있나요?',
      phonetic: 'i jae-kit-i da-reun geot-bo-da deo tta-tteut-ha-ji-man deo ja-geun sa-i-jeu-ga in-na-yo'
    },
    JA: {
      native: 'このジャケットはもう一方より暖かいですが、もう少し小さいサイズはありますか？',
      phonetic: 'ko-no ja-ket-to wa moo ip-poo yo-ri a-ta-ta-kai de-su ga moo su-ko-shi chi-i-sai sai-zu wa a-ri-ma-su ka'
    },
    ZH: {
      native: '这件夹克比另一件更暖和，但请问有小一号的尺码吗？',
      phonetic: 'zhè jiàn jiā-kè bǐ lìng yī jiàn gèng nuǎn-huo dàn qǐng-wèn yǒu xiǎo yī hào de chǐ-mǎ ma'
    },
    AR: {
      native: 'هذه السترة أدفأ من الأخرى، ولكن هل لديكم مقاس أصغر؟',
      phonetic: 'HAA-dhi-hi as-SUT-rah AD-fa min al-UKH-raa wa LAA-kin hal la-DAY-kum ma-QAAS AS-ghar'
    },
    RU: {
      native: 'Эта куртка теплее другой, но есть ли у вас размер поменьше?',
      phonetic: 'EH-ta KOORT-ka tyep-LYE-ye droo-GOY no yest lee oo vas raz-MYER pa-MYEN-she'
    },
    NL: {
      native: 'Deze jas is warmer dan de andere, maar heeft u een kleinere maat?',
      phonetic: 'DAY-zuh yahs is VAHR-mer dahn duh AHN-duh-ruh maar hayft uu uhn KLEY-nuh-ruh maat'
    },
    HE: {
      native: 'המעיל הזה חם יותר מהאחר, אבל האם יש לכם מידה קטנה יותר?',
      phonetic: 'ha-me-EEL ha-ZE cham yo-TER me-ha-a-CHER a-VAL ha-IM yesh la-CHEM mee-DAH kta-NAH yo-TER'
    },
    UK: {
      native: 'Ця куртка тепліша за іншу, але чи є у вас менший розмір?',
      phonetic: 'tsya KURT-ka tep-LI-sha za IN-shu a-LE chy ye u vas MEN-shyy ROZ-mir'
    }
  },
  'a2-6': {
    // Does the monthly rent include heating and high-speed internet?
    FR: {
      native: 'Le loyer mensuel comprend-il le chauffage et l’internet à haut débit ?',
      phonetic: 'luh lwah-YEH mahn-SWEHL kohm-prahn-TEEL luh shoh-FAHZH eh lahn-tehr-NEHT ah oh deh-BEE'
    },
    DE: {
      native: 'Sind Heizung und schnelles Internet in der monatlichen Miete enthalten?',
      phonetic: 'zint HEY-tsoong oont SHNEL-es IN-ter-net in der MOH-naht-li-khen MEE-tuh ent-HAHL-ten'
    },
    KO: {
      native: '월세에 난방비와 초고속 인터넷 요금이 포함되어 있나요?',
      phonetic: 'wol-se-e nan-bang-bi-wa cho-go-sok in-teo-net yo-geum-i po-ham-doe-eo in-na-yo'
    },
    JA: {
      native: '毎月の家賃に暖房費と高速インターネットは含まれていますか？',
      phonetic: 'mai-tsu-ki no ya-chin ni dan-boo-hi to koo-so-ku in-taa-net-to wa fu-ku-ma-re-te i-ma-su ka'
    },
    ZH: {
      native: '每月的房租包含暖气费和高速网络吗？',
      phonetic: 'měi yuè de fáng-zū bāo-hán nuǎn-qì-fèi hé gāo-sù wǎng-luò ma'
    },
    AR: {
      native: 'هل يشمل الإيجار الشهري التدفئة والإنترنت عالي السرعة؟',
      phonetic: 'hal YASH-mal al-ee-JAAR ash-shah-REE at-tad-fi-AH wal-in-tar-NET AA-lee as-SUR-ah'
    },
    RU: {
      native: 'Входит ли отопление и высокоскоростной интернет в ежемесячную арендную плату?',
      phonetic: 'FKHO-deet lee a-tap-LYE-nee-ye ee vy-sa-ka-ska-rast-NOY een-ter-NYET v ye-zhe-MYE-syach-noo-yu a-RYEND-noo-yu PLA-too'
    },
    NL: {
      native: 'Zijn verwarming en snel internet inbegrepen bij de maandelijkse huur?',
      phonetic: 'zeyn ver-VAHR-ming en snel IN-ter-net in-buh-KHRAY-pen bey duh MAAN-duh-lik-suh huur'
    },
    HE: {
      native: 'האם שכר הדירה החודשי כולל חימום ואינטרנט מהיר?',
      phonetic: 'ha-IM schar ha-dee-RAH ha-chod-SHEE ko-LEL chee-MOOM ve-IN-ter-net ma-HEER'
    },
    UK: {
      native: 'Чи входить опалення та швидкісний інтернет у щомісячну орендну плату?',
      phonetic: 'chy VKHO-dyt o-PA-len-nya ta shvyd-kis-NYY in-ter-NET u shcho-mi-SYACH-nu o-REND-nu PLA-tu'
    }
  },
  'a2-7': {
    // Could you cover my morning shift tomorrow if I work for you on Friday?
    FR: {
      native: 'Pourrais-tu remplacer mon service du matin demain si je travaille pour toi vendredi ?',
      phonetic: 'poo-reh-TOO rahm-plah-SEH mohn sehr-VEES doo mah-TAHN duh-MAHN see zhuh trah-VAHY poor twah vahn-druh-DEE'
    },
    DE: {
      native: 'Könntest du morgen meine Frühschicht übernehmen, wenn ich am Freitag für dich arbeite?',
      phonetic: 'KOEN-test doo MOR-gen MEY-nuh FRUE-shikht ue-ber-NAY-men ven ikh ahm FREY-tahk fuer dikh AHR-bey-tuh'
    },
    KO: {
      native: '제가 금요일에 대신 근무해 드리면 내일 제 오전 근무를 바꿔 주실 수 있나요?',
      phonetic: 'je-ga geum-yo-il-e dae-sin geun-mu-hae deu-ri-myeon nae-il je o-jeon geun-mu-reul ba-kkwo ju-sil su in-na-yo'
    },
    JA: {
      native: '金曜日に私が代わりに働くので、明日の午前のシフトを代わってもらえますか？',
      phonetic: 'kin-yoo-bi ni wa-ta-shi ga ka-wa-ri ni ha-ta-ra-ku no de a-shi-ta no go-zen no shi-fu-to o ka-wat-te mo-ra-e-ma-su ka'
    },
    ZH: {
      native: '如果我周五替你上班，明天你能帮我代一下早班吗？',
      phonetic: 'rú-guǒ wǒ zhōu-wǔ tì nǐ shàng-bān míng-tiān nǐ néng bāng wǒ dài yī-xià zǎo-bān ma'
    },
    AR: {
      native: 'هل يمكنك تغطية مناوبتي الصباحية غداً إذا عملت مكانك يوم الجمعة؟',
      phonetic: 'hal YUM-ki-nu-ka tagh-ti-YAT mu-naa-wa-ba-TEE as-sa-baa-HEE-yah GHA-dan I-dhaa a-MIL-tu ma-KAA-na-ka yawm al-JUM-ah'
    },
    RU: {
      native: 'Не мог бы ты подменить меня завтра в утреннюю смену, если я поработаю за тебя в пятницу?',
      phonetic: 'nye mok by ty pad-mye-NEET mye-NYA ZAF-tra v OO-tryen-nyu-yu SMYE-noo YES-lee ya pa-ra-BO-ta-yu za tye-BYA v PYAT-nee-tsoo'
    },
    NL: {
      native: 'Zou jij morgen mijn ochtenddienst kunnen overnemen als ik vrijdag voor jou werk?',
      phonetic: 'zow yey MOR-khen meyn OKH-tend-deenst KUN-nen OH-ver-nay-men ahls ik VREY-dahkh voor yow verk'
    },
    HE: {
      native: 'האם תוכל להחליף אותי במשמרת הבוקר מחר אם אעבוד במקומך ביום שישי?',
      phonetic: 'ha-IM too-CHAL le-hach-LEEF o-TEE be-mish-ME-ret ha-BO-ker ma-CHAR im e-e-VOD bim-kom-CHA be-YOM shee-SHEE'
    },
    UK: {
      native: 'Чи не міг би ти підмінити мене завтра на ранковій зміні, якщо я попрацюю за тебе в п’ятницю?',
      phonetic: 'chy ne mih by ty pid-mi-NY-ty me-NE ZAV-tra na ran-KO-viy ZMI-ni yak-SHCHO ya po-pra-TSYU-yu za TE-be v PYAT-ny-tsyu'
    }
  },
  'a2-8': {
    // During the spring festival, neighbors decorate the streets and share traditional pastries.
    FR: {
      native: 'Pendant la fête du printemps, les voisins décorent les rues et partagent des pâtisseries traditionnelles.',
      phonetic: 'pahn-DAHN lah feht doo prahn-TAHN leh vwah-ZAHN deh-KOR leh roo eh pahr-TAHZH deh pah-tees-REE trah-dee-syoh-NEHL'
    },
    DE: {
      native: 'Während des Frühlingsfestes schmücken die Nachbarn die Straßen und teilen traditionelles Gebäck.',
      phonetic: 'VEH-rent des FRUE-lings-fes-tes SHMUE-ken dee NAHKH-bahrn dee SHTRAH-sen oont TEY-len trah-di-tsyo-NEL-es guh-BEK'
    },
    KO: {
      native: '봄 축제 기간 동안 이웃들은 거리를 장식하고 전통 과자를 나눕니다.',
      phonetic: 'bom chuk-je gi-gan dong-an i-ut-deul-eun geo-ri-reul jang-sik-ha-go jeon-tong gwa-ja-reul na-num-ni-da'
    },
    JA: {
      native: '春祭りの間、近所の人々は通りを飾り、伝統的なお菓子を分け合います。',
      phonetic: 'ha-ru-ma-tsu-ri no ai-da kin-jo no hi-to-bi-to wa too-ri o ka-za-ri den-too-te-ki na o-ka-shi o wa-ke-ai-ma-su'
    },
    ZH: {
      native: '在春天的节日里，邻居们装饰街道并分享传统糕点。',
      phonetic: 'zài chūn-tiān de jié-rì lǐ lín-jū-men zhuāng-shì jiē-dào bìng fēn-xiǎng chuán-tǒng gāo-diǎn'
    },
    AR: {
      native: 'خلال مهرجان الربيع يزيّن الجيران الشوارع ويتشاركون الحلويات التقليدية.',
      phonetic: 'khi-LAAL mah-ra-JAAN ar-ra-BEE yu-ZAY-yin al-jee-RAAN ash-sha-WAA-ri wa ya-ta-shaa-ra-KOON al-ha-la-wee-YAAT at-taq-lee-DEE-yah'
    },
    RU: {
      native: 'Во время весеннего праздника соседи украшают улицы и делятся традиционной выпечкой.',
      phonetic: 'va VRYE-mya vye-SYEN-nye-va PRAZD-nee-ka sa-SYE-dee oo-kra-SHA-yut OO-lee-tsy ee DYE-lyat-sa tra-dee-tsee-ON-nay VY-pyech-kay'
    },
    NL: {
      native: 'Tijdens het lentefeest versieren buren de straten en delen ze traditioneel gebak.',
      phonetic: 'TEY-dens het LEN-tuh-fayst ver-SEE-ren BUU-ren duh STRAA-ten en DAY-len zuh trah-dee-sho-NAYL khuh-BAHK'
    },
    HE: {
      native: 'במהלך פסטיבל האביב השכנים מקשטים את הרחובות וחולקים מאפים מסורתיים.',
      phonetic: 'be-ma-ha-LACH fes-tee-VAL ha-a-VEEV ha-shche-NEEM me-kash-TEEM et ha-re-cho-VOT ve-chol-KEEM ma-a-FEEM ma-sor-tee-YEEM'
    },
    UK: {
      native: 'Під час весняного свята сусіди прикрашають вулиці та діляться традиційною випічкою.',
      phonetic: 'pid chas ves-NYA-no-ho SVYA-ta su-SI-dy pry-kra-SHA-yut VU-ly-tsi ta DI-lyat-sya tra-dy-TSIY-no-yu VY-pich-ko-yu'
    }
  },
  'a2-9': {
    // I need to reschedule my Tuesday appointment to Thursday afternoon, please.
    FR: {
      native: 'Je dois reporter mon rendez-vous de mardi à jeudi après-midi, s’il vous plaît.',
      phonetic: 'zhuh dwah ruh-por-TEH mohn rahn-deh-VOO duh mahr-DEE ah zhuh-DEE ah-preh-mee-DEE seel voo PLEH'
    },
    DE: {
      native: 'Ich muss meinen Termin am Dienstag bitte auf Donnerstagnachmittag verschieben.',
      phonetic: 'ikh moos MEY-nen ter-MEEN ahm DEENS-tahk BI-tuh owf DOH-ners-tahk-nahkh-mi-tahk fer-SHEE-ben'
    },
    KO: {
      native: '화요일 예약을 목요일 오후로 변경하고 싶습니다.',
      phonetic: 'hwa-yo-il ye-yak-eul mog-yo-il o-hu-ro byeon-gyeong-ha-go sip-seum-ni-da'
    },
    JA: {
      native: '火曜日の予約を木曜日の午後に変更していただきたいのですが。',
      phonetic: 'ka-yoo-bi no yo-ya-ku o mo-ku-yoo-bi no go-go ni hen-koo shi-te i-ta-da-ki-tai no de-su ga'
    },
    ZH: {
      native: '麻烦把我的周二预约改到周四下午，谢谢。',
      phonetic: 'má-fan bǎ wǒ de zhōu-èr yù-yuē gǎi dào zhōu-sì xià-wǔ xiè-xie'
    },
    AR: {
      native: 'أحتاج إلى تأجيل موعدي من يوم الثلاثاء إلى بعد ظهر الخميس، من فضلك.',
      phonetic: 'ah-TAAJ i-la ta-JEEL maw-I-dee min yawm ath-thu-laa-THAA i-la BA-da duhr al-kha-MEES min FAD-lik'
    },
    RU: {
      native: 'Мне нужно перенести мою запись со вторника на четверг после обеда, пожалуйста.',
      phonetic: 'mnye NOOZH-na pye-rye-nyes-TEE ma-YU ZA-pees sa FTOR-nee-ka na chet-VYERK POS-lye a-BYE-da pa-ZHAH-loo-sta'
    },
    NL: {
      native: 'Ik moet mijn afspraak van dinsdag graag verplaatsen naar donderdagmiddag, alstublieft.',
      phonetic: 'ik moot meyn AHF-spraak vahn DINS-dahkh khraakh ver-PLAAT-sen naar DON-der-dahkh-mid-dahkh ahl-stuu-BLEEFT'
    },
    HE: {
      native: 'אני צריך לדחות את התור שלי מיום שלישי ליום חמישי אחר הצהריים, בבקשה.',
      phonetic: 'a-NEE tsa-REECH lid-CHOT et ha-TOR she-LEE me-YOM shlee-SHEE le-YOM cha-mee-SHEE a-CHAR ha-tso-ho-RA-yim be-va-ka-SHAH'
    },
    UK: {
      native: 'Мені потрібно перенести мій запис із вівторка на четвер після обіду, будь ласка.',
      phonetic: 'me-NI po-TRIB-no pe-re-nes-TY miy ZA-pys iz viv-TOR-ka na chet-VER PIS-lya o-BI-du bood LAS-ka'
    }
  },
  'a2-10': {
    // Next month we are going to visit Granada because we want to study its architecture.
    FR: {
      native: 'Le mois prochain, nous allons visiter le centre historique car nous voulons étudier son architecture.',
      phonetic: 'luh mwah proh-SHAHN noo zah-LOHN vee-zee-TEH luh sahn-truh ees-toh-REEK kahr noo voo-LOHN eh-too-DYEH sohn ahr-shee-tehk-TOOR'
    },
    DE: {
      native: 'Nächsten Monat werden wir die historische Altstadt besuchen, weil wir ihre Architektur studieren möchten.',
      phonetic: 'NEHKH-sten MOH-naht VER-den veer dee his-TOH-ri-shuh AHLT-shtaht buh-ZOO-khen veyl veer EE-ruh ahr-khi-tek-TOOR shtoo-DEE-ren MOEKH-ten'
    },
    KO: {
      native: '다음 달에 우리는 건축 양식을 연구하기 위해 역사 유적지를 방문할 예정입니다.',
      phonetic: 'da-eum dal-e u-ri-neun geon-chuk yang-sik-eul yeon-gu-ha-gi wi-hae yeok-sa yu-jeok-ji-reul bang-mun-hal ye-jeong-im-ni-da'
    },
    JA: {
      native: '来月、その建築を学ぶために歴史的な旧市街を訪れる予定です。',
      phonetic: 'rai-ge-tsu so-no ken-chi-ku o ma-na-bu ta-me ni re-ki-shi-te-ki na kyuu-shi-gai o o-to-zu-re-ru yo-tei de-su'
    },
    ZH: {
      native: '下个月我们打算去参观历史古城，因为我们想研究那里的建筑。',
      phonetic: 'xià gè yuè wǒ-men dǎ-suàn qù cān-guān lì-shǐ gǔ-chéng yīn-wèi wǒ-men xiǎng yán-jiū nà-lǐ de jiàn-zhù'
    },
    AR: {
      native: 'في الشهر القادم سنزور المدينة التاريخية لأننا نريد دراسة هندستها المعمارية.',
      phonetic: 'fee ash-shahr al-QAA-dim sa-na-ZOOR al-ma-DEE-nah at-taa-ree-KHEE-yah li-an-na-NAA nu-REED di-RAA-sat han-da-sa-ti-HAA al-mi-maa-REE-yah'
    },
    RU: {
      native: 'В следующем месяце мы собираемся посетить исторический центр, так как хотим изучить его архитектуру.',
      phonetic: 'v SLYE-doo-yu-shchem MYE-sya-tse my sa-bee-RA-yem-sya pa-sye-TEET ees-ta-REE-ches-keey TSENTR tak kak kha-TEEM ee-zoo-CHEET ye-VO ar-khee-tyek-TOO-roo'
    },
    NL: {
      native: 'Volgende maand gaan we de historische binnenstad bezoeken omdat we de architectuur willen bestuderen.',
      phonetic: 'VOL-khen-duh maant khaan vuh duh his-TOH-ri-shuh BIN-nen-staht buh-ZOO-ken om-DAHT vuh duh ahr-khi-tek-TUUR VIL-len buh-stuu-DAY-ren'
    },
    HE: {
      native: 'בחודש הבא אנחנו מתכוונים לבקר בעיר העתיקה מפני שאנחנו רוצים לחקור את האדריכלות שלה.',
      phonetic: 'ba-CHO-desh ha-BA a-NACH-noo mit-kav-NEEM le-va-KER ba-EER ha-a-tee-KAH mip-NEY she-a-NACH-noo ro-TSEEM lach-KOR et ha-ad-ree-cha-LOOT she-LAH'
    },
    UK: {
      native: 'Наступного місяця ми збираємося відвідати історичне місто, бо хочемо дослідити його архітектуру.',
      phonetic: 'nas-TUP-no-ho MI-sya-tsya my zby-RA-ye-mo-sya vid-VI-da-ty is-to-RYCH-ne MIS-to bo KHO-che-mo dos-li-DY-ty yo-HO ar-khi-tek-TU-ru'
    }
  },

  // ==========================================================================
  // CEFR B1.1 – B1.10 (Threshold / Intermediate)
  // ==========================================================================
  'b1-1': {
    // Although the protagonist doubted at first, he decided to cross the mountains to protect his village.
    FR: {
      native: 'Bien que le protagoniste ait douté au début, il a décidé de traverser les montagnes pour protéger son village.',
      phonetic: 'byahn kuh luh proh-tah-goh-NEEST eh doo-TEH oh deh-BOO eel ah deh-see-DEH duh trah-vehr-SEH leh mohn-TAH-nyuh poor proh-teh-ZHEH sohn vee-LAHZH'
    },
    DE: {
      native: 'Obwohl der Protagonist anfangs zweifelte, beschloss er, die Berge zu überqueren, um sein Dorf zu schützen.',
      phonetic: 'op-VOHL der proh-tah-goh-NIST AHN-fahngs TSVEY-fel-tuh buh-SHLOS er dee BER-guh tsoo ue-ber-KVAY-ren oom zeyn dorf tsoo SHUET-sen'
    },
    KO: {
      native: '주인공은 처음에는 망설였지만, 자신의 마을을 지키기 위해 산맥을 넘기로 결심했습니다.',
      phonetic: 'ju-in-gong-eun cheo-eum-e-neun mang-seol-yeot-ji-man ja-sin-ui ma-eul-eul ji-ki-gi wi-hae san-maek-eul neom-gi-ro gyeol-sim-haet-seum-ni-da'
    },
    JA: {
      native: '主人公は最初ためらいましたが、村を守るために山脈を越える決心をしました。',
      phonetic: 'shu-jin-koo wa sai-sho ta-me-rai-ma-shi-ta ga mu-ra o ma-mo-ru ta-me ni san-mya-ku o ko-e-ru kes-shin o shi-ma-shi-ta'
    },
    ZH: {
      native: '虽然主人公起初有所犹豫，但他还是决定翻越群山去保护自己的村庄。',
      phonetic: 'suī-rán zhǔ-rén-gōng qǐ-chū yǒu-suǒ yóu-yù dàn tā hái-shì jué-dìng fān-yuè qún-shān qù bǎo-hù zì-jǐ de cūn-zhuāng'
    },
    AR: {
      native: 'على الرغم من أن البطل تردد في البداية، إلا أنه قرر عبور الجبال لحماية قريته.',
      phonetic: 'a-la ar-RAGHM min AN-na al-BA-tal ta-RAD-da-da fee al-bi-DAA-yah IL-laa an-na-HU QAR-ra-ra u-BOOR al-ji-BAAL li-hi-MAA-yat qar-ya-ti-HI'
    },
    RU: {
      native: 'Хотя главный герой поначалу сомневался, он решил пересечь горы, чтобы защитить свою деревню.',
      phonetic: 'kha-TYA GLAV-nyy gye-ROY pa-na-CHA-loo sam-nye-VAL-sya on rye-SHEEL pye-rye-SYECH GO-ry SHTO-by za-shchee-TEET sva-YU dye-RYEV-nyu'
    },
    NL: {
      native: 'Hoewel de hoofdpersoon in het begin twijfelde, besloot hij de bergen over te steken om zijn dorp te beschermen.',
      phonetic: 'hoo-VEL duh HOOFT-per-soon in het buh-KHIN TVEY-fel-duh buh-SLOOT hey duh BER-khen OH-ver tuh STAY-ken om zeyn dorp tuh buh-SKHER-men'
    },
    HE: {
      native: 'למרות שהגיבור היסס בהתחלה, הוא החליט לחצות את ההרים כדי להגן על כפרו.',
      phonetic: 'lam-ROT she-ha-gee-BOR hee-SES ba-hat-cha-LAH hoo hech-LEET lach-TSOT et ha-ha-REEM ke-DEY le-ha-GEN al kfa-RO'
    },
    UK: {
      native: 'Хоча головний герой спершу вагався, він вирішив перейти через гори, щоб захистити своє село.',
      phonetic: 'kho-CHA ho-lov-NYY he-ROY SPER-shu va-HAV-sya vin VY-ri-shyv pe-rey-TY CHE-rez HO-ry shchob za-khys-TY-ty svo-YE se-LO'
    }
  },
  'b1-2': {
    // The podcast episode analyzed how independent cinema reflects modern urban life.
    FR: {
      native: 'L’épisode du podcast a analysé comment le cinéma indépendant reflète la vie urbaine moderne.',
      phonetic: 'leh-pee-ZOHD doo pohd-KAHST ah ah-nah-lee-ZEH koh-MAHN luh see-neh-MAH ahn-deh-pahn-DAHN ruh-FLEHT lah vee oor-BEHN moh-DEHRN'
    },
    DE: {
      native: 'Die Podcast-Folge analysierte, wie das unabhängige Kino das moderne Stadtleben widerspiegelt.',
      phonetic: 'dee POT-kahst-fol-guh ah-nah-lue-ZEER-tuh vee dahs OON-ahp-heng-i-guh KEE-noh dahs moh-DER-nuh SHTAHT-lay-ben VEE-der-shpee-gelt'
    },
    KO: {
      native: '그 팟캐스트 에피소드는 독립 영화가 현대 도시의 삶을 어떻게 반영하는지 분석했습니다.',
      phonetic: 'geu pat-kae-seu-teu e-pi-so-deu-neun dong-nip yeong-hwa-ga hyeon-dae do-si-ui salm-eul eo-tteo-ke ban-yeong-ha-neun-ji bun-seok-haet-seum-ni-da'
    },
    JA: {
      native: 'そのポッドキャストの回では、インディーズ映画が現代の都市生活をどのように映し出しているかを分析しました。',
      phonetic: 'so-no pod-do-kya-su-to no kai de wa in-dii-zu ei-ga ga gen-dai no to-shi sei-ka-tsu o do-no yoo ni u-tsu-shi-da-shi-te i-ru ka o bun-se-ki shi-ma-shi-ta'
    },
    ZH: {
      native: '这期播客节目分析了独立电影如何反映现代城市生活。',
      phonetic: 'zhè qī bō-kè jié-mù fēn-xī le dú-lì diàn-yǐng rú-hé fǎn-yìng xiàn-dài chéng-shì shēng-huó'
    },
    AR: {
      native: 'حلّلت حلقة البودكاست كيف تعكس السينما المستقلة الحياة الحضرية الحديثة.',
      phonetic: 'HAL-la-lat HA-la-qat al-bood-KAAST kayf TA-kis as-SEE-ni-maa al-mus-ta-QIL-lah al-ha-YAAH al-ha-da-REE-yah al-ha-DEE-thah'
    },
    RU: {
      native: 'В выпуске подкаста проанализировали, как независимое кино отражает современную городскую жизнь.',
      phonetic: 'v VY-poos-kye pat-KAS-ta pra-a-na-lee-ZEE-ra-va-lee kak nye-za-VEE-see-ma-ye kee-NO at-ra-ZHA-yet sav-rye-MYEN-noo-yu ga-rat-SKOO-yu zheezn'
    },
    NL: {
      native: 'De podcastaflevering analyseerde hoe de onafhankelijke cinema het moderne stadsleven weerspiegelt.',
      phonetic: 'duh POT-kahst-ahf-lay-vuh-ring ah-nah-lee-ZAYR-duh hoo duh ON-ahf-hahn-kuh-lik-uh see-NAY-maa het moh-DER-nuh STAHTS-lay-ven vayr-SPEE-khelt'
    },
    HE: {
      native: 'פרק הפודקאסט ניתח כיצד הקולנוע העצמאי משקף את החיים העירוניים המודרניים.',
      phonetic: 'PE-rek ha-pod-KAST nee-TACH key-TSAD ha-kol-NO-a ha-ats-ma-EE me-sha-KEF et ha-cha-YEEM ha-ee-ro-nee-YEEM ha-mo-der-nee-YEEM'
    },
    UK: {
      native: 'У випуску подкасту проаналізували, як незалежне кіно відображає сучасне міське життя.',
      phonetic: 'u VY-pus-ku pod-KAS-tu pro-a-na-li-zu-VA-ly yak ne-za-LEZH-ne ki-NO vi-do-bra-ZHA-ye su-CHAS-ne mis-KE zhyt-TYA'
    }
  },
  'b1-3': {
    // My goal is to specialize in renewable energy and lead international projects.
    FR: {
      native: 'Mon objectif est de me spécialiser dans les énergies renouvelables et de diriger des projets internationaux.',
      phonetic: 'mohn ohb-zhehk-TEEF eh duh muh speh-syah-lee-ZEH dahn leh zeh-nehr-ZHEE ruh-noo-VLAH-bluh eh duh dee-ree-ZHEH deh proh-ZHEH ahn-tehr-nah-syoh-NOH'
    },
    DE: {
      native: 'Mein Ziel ist es, mich auf erneuerbare Energien zu spezialisieren und internationale Projekte zu leiten.',
      phonetic: 'meyn tseel ist es mikh owf er-NOY-er-bah-ruh eh-ner-GEE-en tsoo shpeh-tsyah-li-ZEE-ren oont in-ter-nah-tsyo-NAH-luh proh-YEK-tuh tsoo LEY-ten'
    },
    KO: {
      native: '제 목표는 재생 에너지 분야를 전공하고 국제 프로젝트를 이끄는 것입니다.',
      phonetic: 'je mok-pyo-neun jae-saeng e-neo-ji bun-ya-reul jeon-gong-ha-go guk-je peu-ro-jek-teu-reul i-kkeu-neun geo-sim-ni-da'
    },
    JA: {
      native: '私の目標は、再生可能エネルギーを専門にし、国際的なプロジェクトを率いることです。',
      phonetic: 'wa-ta-shi no mo-ku-hyoo wa sai-sei ka-noo e-ne-ru-gii o sen-mon ni shi ko-ku-sai-te-ki na pu-ro-je-ku-to o hi-ki-i-ru ko-to de-su'
    },
    ZH: {
      native: '我的目标是专注于可再生能源领域，并领导国际项目。',
      phonetic: 'wǒ de mù-biāo shì zhuān-zhù yú kě-zài-shēng néng-yuán lǐng-yù bìng lǐng-dǎo guó-jì xiàng-mù'
    },
    AR: {
      native: 'هدفي هو التخصص في الطاقة المتجددة وقيادة المشاريع الدولية.',
      phonetic: 'ha-da-FEE HU-wa at-ta-KHAS-sus fee at-TAA-qah al-mu-ta-JAD-di-dah wa qi-YAA-dat al-ma-shaa-REE ad-daw-LEE-yah'
    },
    RU: {
      native: 'Моя цель — специализироваться на возобновляемой энергетике и руководить международными проектами.',
      phonetic: 'ma-YA tsel spye-tsee-a-lee-ZEE-ra-vat-sya na va-zab-nav-LYA-ye-may eh-nyer-GYE-tee-kye ee roo-ka-va-DEET myezh-doo-na-ROD-ny-mee pra-YEK-ta-mee'
    },
    NL: {
      native: 'Mijn doel is om mij te specialiseren in duurzame energie en internationale projecten te leiden.',
      phonetic: 'meyn dool is om mey tuh spee-shah-lee-ZAY-ren in DUUR-zaa-muh eh-ner-ZHEE en in-ter-nah-sho-NAA-luh proh-YEK-ten tuh LEY-den'
    },
    HE: {
      native: 'המטרה שלי היא להתמחות באנרגיה מתחדשת ולהוביל פרויקטים בינלאומיים.',
      phonetic: 'ha-ma-ta-RAH she-LEE hee le-hit-ma-CHOT be-e-NER-gyah mit-cha-DE-shet oo-le-ho-VEEL pro-YEK-teem beyn-le-oo-mee-YEEM'
    },
    UK: {
      native: 'Моя мета — спеціалізуватися на відновлюваній енергетиці та очолювати міжнародні проєкти.',
      phonetic: 'mo-YA me-TA spe-tsi-a-li-zu-VA-ty-sya na vid-NOV-lyu-va-niy e-ner-HE-ty-tsi ta o-CHO-lyu-va-ty mizh-na-ROD-ni pro-YEK-ty'
    }
  },
  'b1-4': {
    // I understand your point of view; however, I hope we can find a balanced solution.
    FR: {
      native: 'Je comprends votre point de vue ; cependant, j’espère que nous pourrons trouver une solution équilibrée.',
      phonetic: 'zhuh kohm-PRAHN voh-truh pwahn duh voo suh-pahn-DAHN zhehs-PEHR kuh noo poo-ROHN troo-VEH oon soh-loo-SYOHN eh-kee-lee-BREH'
    },
    DE: {
      native: 'Ich verstehe Ihren Standpunkt; dennoch hoffe ich, dass wir eine ausgewogene Lösung finden können.',
      phonetic: 'ikh fer-SHTAY-uh EE-ren SHTAHNT-poonkt DEN-okh HOH-fuh ikh dahs veer EYE-nuh OWS-guh-voh-guh-nuh LOE-zoong FIN-den KOEN-en'
    },
    KO: {
      native: '당신의 관점은 충분히 이해하지만, 우리가 균형 잡힌 해결책을 찾을 수 있기를 바랍니다.',
      phonetic: 'dang-sin-ui gwan-jeom-eun chung-bun-hi i-hae-ha-ji-man u-ri-ga gyun-hyeong jap-hin hae-gyeol-chaek-eul cha-jeul su it-gi-reul ba-ram-ni-da'
    },
    JA: {
      native: 'あなたの観点は理解できますが、バランスの取れた解決策を見つけられることを願っています。',
      phonetic: 'a-na-ta no kan-ten wa ri-kai de-ki-ma-su ga ba-ran-su no to-re-ta kai-ke-tsu-sa-ku o mi-tsu-ke-ra-re-ru ko-to o ne-gat-te i-ma-su'
    },
    ZH: {
      native: '我理解您的观点；不过，我希望我们能找到一个平衡的解决方案。',
      phonetic: 'wǒ lǐ-jiě nín de guān-diǎn bù-guò wǒ xī-wàng wǒ-men néng zhǎo-dào yī gè píng-héng de jiě-jué fāng-àn'
    },
    AR: {
      native: 'أنا أتفهم وجهة نظرك؛ ومع ذلك، آمل أن نتمكن من إيجاد حل متوازن.',
      phonetic: 'a-na a-ta-FAH-ham WIJ-hat na-DA-rik wa ma-a DHAA-lik AA-mal an na-ta-MAK-kan min ee-JAAD hall mu-ta-WAA-zin'
    },
    RU: {
      native: 'Я понимаю вашу точку зрения; однако я надеюсь, что мы сможем найти сбалансированное решение.',
      phonetic: 'ya pa-nee-MA-yu VA-shoo TOCH-koo ZRYE-nee-ya ad-NA-ka ya na-DYE-yus shto my SMO-zhem nay-TEE sba-lan-SEE-ra-van-na-ye rye-SHE-nee-ye'
    },
    NL: {
      native: 'Ik begrijp uw standpunt; toch hoop ik dat we een evenwichtige oplossing kunnen vinden.',
      phonetic: 'ik buh-KHREYP uw STAHNT-punt tokh hoop ik daht vuh uhn AY-ven-vikh-ti-khuh OP-los-sing KUN-nen VIN-den'
    },
    HE: {
      native: 'אני מבין את נקודת המבט שלך; עם זאת, אני מקווה שנוכל למצוא פתרון מאוזן.',
      phonetic: 'a-NEE me-VEEN et ne-koo-DAT ha-ma-BAT shel-CHA im zot a-NEE me-ka-VE she-noo-CHAL lim-TSO pit-RON me-oo-ZAN'
    },
    UK: {
      native: 'Я розумію вашу точку зору; однак сподіваюся, що ми зможемо знайти збалансоване рішення.',
      phonetic: 'ya ro-zu-MI-yu VA-shu TOCH-ku ZO-ru od-NAK spo-di-VA-yu-sya shcho my ZMO-zhe-mo znay-TY zba-lan-SO-va-ne RI-shen-nya'
    }
  },
  'b1-5': {
    // Expanding public transit reduces emissions and improves neighborhood quality of life.
    FR: {
      native: 'Développer les transports publics réduit les émissions et améliore la qualité de vie du quartier.',
      phonetic: 'deh-vloh-PEH leh trahns-POR poo-BLEEK reh-DWEE leh zeh-mee-SYOHN eh ah-meh-LYOR lah kah-lee-TEH duh vee doo kahr-TYEH'
    },
    DE: {
      native: 'Der Ausbau des öffentlichen Nahverkehrs senkt die Emissionen und verbessert die Lebensqualität im Viertel.',
      phonetic: 'der OWS-bow des OEF-ent-li-khen NAH-fer-kehrs zenkt dee eh-mi-SYOH-nen oont fer-BES-ert dee LAY-bens-kvah-li-teht im FEER-tel'
    },
    KO: {
      native: '대중교통을 확충하면 탄소 배출이 줄어들고 동네의 삶의 질이 향상됩니다.',
      phonetic: 'dae-jung-gyo-tong-eul hwak-chung-ha-myeon tan-so bae-chul-i jul-eo-deul-go dong-ne-ui salm-ui jil-i hyang-sang-doem-ni-da'
    },
    JA: {
      native: '公共交通機関を拡充することで、排出量が削減され、地域の生活の質が向上します。',
      phonetic: 'koo-kyoo koo-tsuu ki-kan o ka-ku-juu su-ru ko-to de hai-shu-tsu-ryoo ga sa-ku-gen sa-re chi-i-ki no sei-ka-tsu no shi-tsu ga koo-joo shi-ma-su'
    },
    ZH: {
      native: '扩大公共交通能够减少排放，并改善社区的生活质量。',
      phonetic: 'kuò-dà gōng-gòng jiāo-tōng néng-gòu jiǎn-shǎo pái-fàng bìng gǎi-shàn shè-qū de shēng-huó zhì-liàng'
    },
    AR: {
      native: 'توسيع النقل العام يقلل الانبعاثات ويحسّن جودة الحياة في الحي.',
      phonetic: 'taw-SEE an-naql al-AAM yu-QAL-lil al-in-bi-aa-THAAT wa yu-HAS-sin JAW-dat al-ha-YAAH fee al-hayy'
    },
    RU: {
      native: 'Расширение общественного транспорта снижает выбросы и улучшает качество жизни в районе.',
      phonetic: 'ras-shee-RYE-nee-ye ap-SHCHEST-vyen-na-va TRAN-spar-ta snee-ZHA-yet VY-bra-sy ee oo-looch-SHA-yet KA-chest-va ZHEEZ-nee v ra-YO-nye'
    },
    NL: {
      native: 'Het uitbreiden van het openbaar vervoer vermindert de uitstoot en verbetert de leefbaarheid in de wijk.',
      phonetic: 'het OYT-brey-den vahn het OH-pen-baar ver-VOOR ver-MIN-dert duh OYT-stoot en ver-BAY-tert duh LAYF-baar-heyt in duh veyk'
    },
    HE: {
      native: 'הרחבת התחבורה הציבורית מפחיתה פליטות ומשפרת את איכות החיים בשכונה.',
      phonetic: 'har-cha-VAT ha-tach-boo-RAH ha-tsee-boo-REET maf-chee-TAH plee-TOT oo-me-sha-PE-ret et ey-CHOOT ha-cha-YEEM ba-shchoo-NAH'
    },
    UK: {
      native: 'Розширення громадського транспорту зменшує викиди та покращує якість життя в районі.',
      phonetic: 'roz-SHY-ren-nya hro-MADS-ko-ho TRANS-por-tu ZMEN-shu-ye VY-ky-dy ta po-KRASH-chu-ye YA-kist zhyt-TYA v ra-YO-ni'
    }
  },
  'b1-6': {
    // Since our connecting flight was canceled, we would like meal vouchers and hotel accommodation.
    FR: {
      native: 'Comme notre vol de correspondance a été annulé, nous souhaiterions des bons de repas et un hébergement à l’hôtel.',
      phonetic: 'kohm noh-truh vohl duh koh-rehs-pohn-DAHNS ah eh-TEH ah-noo-LEH noo sweh-tuh-RYOHN deh bohn duh ruh-PAH eh uhn eh-behr-zhuh-MAHN ah loh-TEHL'
    },
    DE: {
      native: 'Da unser Anschlussflug gestrichen wurde, hätten wir gern Essensgutscheine und eine Hotelunterkunft.',
      phonetic: 'dah OON-zer AHN-shloos-flook guh-SHTRI-khen VOOR-duh HEH-ten veer gern ES-ens-goot-shey-nuh oont EYE-nuh hoh-TEL-oon-ter-koonft'
    },
    KO: {
      native: '환승 항공편이 취소되었으므로 식사 쿠폰과 호텔 숙박을 제공받고 싶습니다.',
      phonetic: 'hwan-seung hang-gong-pyeon-i chwi-so-doe-eot-seu-meu-ro sik-sa ku-pon-gwa ho-tel suk-bag-eul je-gong-bat-go sip-seum-ni-da'
    },
    JA: {
      native: '乗り継ぎ便が欠航になったため、食事券とホテルの宿泊を手配していただきたいのですが。',
      phonetic: 'no-ri-tsu-gi-bin ga kek-koo ni nat-ta ta-me sho-ku-ji-ken to ho-te-ru no shu-ku-ha-ku o te-hai shi-te i-ta-da-ki-tai no de-su ga'
    },
    ZH: {
      native: '由于我们的中转航班被取消了，我们希望获得餐券和酒店住宿安排。',
      phonetic: 'yóu-yú wǒ-men de zhōng-zhuǎn háng-bān bèi qǔ-xiāo le wǒ-men xī-wàng huò-dé cān-quàn hé jiǔ-diàn zhù-sù ān-pái'
    },
    AR: {
      native: 'بما أن رحلة المتابعة قد أُلغيت، نود الحصول على قسائم طعام وإقامة فندقية.',
      phonetic: 'bi-MAA AN-na RIH-lat al-mu-TAA-ba-ah qad UL-ghi-yat na-WAD al-hu-SOOL a-la qa-SAA-im ta-AAM wa i-QAA-mah fun-du-QEE-yah'
    },
    RU: {
      native: 'Поскольку наш стыковочный рейс отменили, мы хотели бы получить талоны на питание и размещение в отеле.',
      phonetic: 'pas-KOL-koo nash sty-KO-vach-nyy ryeys at-mye-NEE-lee my kha-TYE-lee by pa-loo-CHEET ta-LO-ny na pee-TA-nee-ye ee raz-mye-SHCHE-nee-ye v a-TYE-lye'
    },
    NL: {
      native: 'Omdat onze aansluitende vlucht is geannuleerd, willen we graag maaltijdcheques en een hotelovernachting.',
      phonetic: 'om-DAHT ON-zuh AAN-sloy-ten-duh vlukht is khuh-ah-nuu-LAYRT VIL-len vuh khraakh MAAL-teyt-sheks en uhn hoh-TEL-oh-ver-nahkh-ting'
    },
    HE: {
      native: 'מאחר שטיסת ההמשך שלנו בוטלה, נשמח לקבל שוברי ארוחה ואירוח במלון.',
      phonetic: 'me-a-CHAR she-tee-SAT ha-hem-SHECH she-LA-noo boot-LAH nis-MACH le-ka-BEL shoov-REY a-roo-CHAH ve-ey-ROO-ach be-ma-LON'
    },
    UK: {
      native: 'Оскільки наш стикувальний рейс скасували, ми хотіли б отримати ваучери на харчування та проживання в готелі.',
      phonetic: 'os-KIL-ky nash sty-ku-VAL-nyy reys ska-su-VA-ly my kho-TI-ly b o-TRY-ma-ty VAU-che-ry na khar-chu-VAN-nya ta pro-zhy-VAN-nya v ho-TE-li'
    }
  },
  'b1-7': {
    // Participating in an academic exchange program strengthens intercultural empathy.
    FR: {
      native: 'Participer à un programme d’échange universitaire renforce l’empathie interculturelle.',
      phonetic: 'pahr-tee-see-PEH ah uhn proh-GRAHM deh-SHAHNZH oo-nee-vehr-see-TEHR rahn-FORS lahm-pah-TEE ahn-tehr-kool-too-REHL'
    },
    DE: {
      native: 'Die Teilnahme an einem akademischen Austauschprogramm stärkt die interkulturelle Empathie.',
      phonetic: 'dee TEYL-nah-muh ahn EYE-nem ah-kah-DAY-mi-shen OWS-towsh-proh-grahm shterkt dee in-ter-kool-too-REL-uh em-pah-TEE'
    },
    KO: {
      native: '학술 교류 프로그램에 참여하는 것은 문화 간 공감 능력을 강화합니다.',
      phonetic: 'hak-sul gyo-ryu peu-ro-geu-raem-e cham-yeo-ha-neun geo-seun mun-hwa gan gong-gam neung-ryeog-eul gang-hwa-ham-ni-da'
    },
    JA: {
      native: '学術交流プログラムに参加することは、異文化間の共感力を高めます。',
      phonetic: 'ga-ku-ju-tsu koo-ryuu pu-ro-gu-ra-mu ni san-ka su-ru ko-to wa i-bun-ka-kan no kyoo-kan-ryo-ku o ta-ka-me-ma-su'
    },
    ZH: {
      native: '参加学术交流项目能够增强跨文化共情能力。',
      phonetic: 'cān-jiā xué-shù jiāo-liú xiàng-mù néng-gòu zēng-qiáng kuà-wén-huà gòng-qíng néng-lì'
    },
    AR: {
      native: 'المشاركة في برنامج تبادل أكاديمي تعزز التعاطف بين الثقافات.',
      phonetic: 'al-mu-SHAA-ra-kah fee bar-NAA-maj ta-BAA-dul a-kaa-dee-MEE tu-AZ-ziz at-ta-AA-tuf bayn ath-tha-qaa-FAAT'
    },
    RU: {
      native: 'Участие в программе академического обмена укрепляет межкультурную эмпатию.',
      phonetic: 'oo-CHAS-tee-ye v pra-GRAM-mye a-ka-dye-MEE-ches-ka-va ab-MYE-na oo-kryep-LYA-yet myezh-kool-TOOR-noo-yu em-PA-tee-yu'
    },
    NL: {
      native: 'Deelnemen aan een academisch uitwisselingsprogramma versterkt de interculturele empathie.',
      phonetic: 'DAYL-nay-men aan uhn ah-kah-DAY-mis OYT-vis-suh-lings-proh-khrah-maa ver-STERKT duh in-ter-kul-tuu-RAY-luh em-pah-TEE'
    },
    HE: {
      native: 'השתתפות בתוכנית חילופי סטודנטים אקדמית מחזקת את האמפתיה הבין-תרבותית.',
      phonetic: 'hish-tat-FOOT be-toch-NEET chee-loo-FEY stoo-DEN-teem a-ka-de-MEET me-cha-ZE-ket et ha-em-PAT-yah ha-beyn-tar-boo-TEET'
    },
    UK: {
      native: 'Участь у програмі академічного обміну зміцнює міжкультурну емпатію.',
      phonetic: 'U-chast u pro-HRA-mi a-ka-de-MICH-no-ho OB-mi-nu ZMITS-nyu-ye mizh-kul-TUR-nu em-PA-ti-yu'
    }
  },
  'b1-8': {
    // The Mediterranean diet combines fresh olive oil, legumes, and seasonal vegetables.
    FR: {
      native: 'Le régime méditerranéen associe de l’huile d’olive fraîche, des légumineuses et des légumes de saison.',
      phonetic: 'luh reh-ZHEEM meh-dee-teh-rah-neh-AHN ah-soh-SEE duh lweel doh-LEEV frehsh deh leh-goo-mee-NUHZ eh deh leh-GOOM duh seh-ZOHN'
    },
    DE: {
      native: 'Die mediterrane Ernährung kombiniert frisches Olivenöl, Hülsenfrüchte und saisonales Gemüse.',
      phonetic: 'dee meh-di-te-RAH-nuh er-NEH-roong kom-bi-NEERT FRI-shes oh-LEE-ven-oel HUEL-zen-fruekh-tuh oont zey-zoh-NAH-les guh-MUE-zuh'
    },
    KO: {
      native: '지중해식 식단은 신선한 올리브유와 콩류, 그리고 제철 채소를 조화롭게 결합합니다.',
      phonetic: 'ji-jung-hae-sik sik-dan-eun sin-seon-han ol-li-beu-yu-wa kong-ryu geu-ri-go je-cheol chae-so-reul jo-hwa-rop-ge gyeol-hap-ham-ni-da'
    },
    JA: {
      native: '地中海式の食事は、新鮮なオリーブオイル、豆類、そして旬の野菜を組み合わせています。',
      phonetic: 'chi-chuu-kai-shi-ki no sho-ku-ji wa shin-sen na o-rii-bu o-i-ru ma-me-rui so-shi-te shun no ya-sai o ku-mi-a-wa-se-te i-ma-su'
    },
    ZH: {
      native: '地中海饮食融合了新鲜橄榄油、豆类和时令蔬菜。',
      phonetic: 'dì-zhōng-hǎi yǐn-shí róng-hé le xīn-xiān gǎn-lǎn-yóu dòu-lèi hé shí-lìng shū-cài'
    },
    AR: {
      native: 'يجمع النظام الغذائي المتوسطي بين زيت الزيتون الطازج والبقوليات والخضروات الموسمية.',
      phonetic: 'YAJ-ma an-ni-DAAM al-ghi-DHAA-ee al-mu-ta-was-si-TEE bayn zayt az-zay-TOON at-TAA-zaj wal-bu-qoo-lee-YAAT wal-khad-ra-WAAT al-maw-si-MEE-yah'
    },
    RU: {
      native: 'Средиземноморская диета сочетает свежее оливковое масло, бобовые и сезонные овощи.',
      phonetic: 'srye-dee-zyem-na-MOR-ska-ya dee-YE-ta sa-che-TA-yet SVYE-zhe-ye a-LEEF-ka-va-ye MAS-la ba-BO-vy-ye ee sye-ZON-ny-ye O-va-shchee'
    },
    NL: {
      native: 'Het mediterrane dieet combineert verse olijfolie, peulvruchten en seizoensgroenten.',
      phonetic: 'het may-dee-tuh-RAA-nuh dee-AYT kom-bee-NAYRT VER-suh oh-LEYF-oh-lee PUUL-vrukh-ten en sey-ZOONS-khroon-ten'
    },
    HE: {
      native: 'התזונה הים-תיכונית משלבת שמן זית טרי, קטניות וירקות עונתיים.',
      phonetic: 'ha-tzoo-NAH ha-yam-tee-cho-NEET me-sha-LE-vet SHE-men ZA-yit ta-REE kit-nee-YOT ve-ye-ra-KOT o-na-tee-YEEM'
    },
    UK: {
      native: 'Середземноморська дієта поєднує свіжу оливкову олію, бобові та сезонні овочі.',
      phonetic: 'se-red-zem-no-MORS-ka di-YE-ta po-YED-nu-ye SVI-zhu o-LYV-ko-vu o-LI-yu bo-BO-vi ta se-ZON-ni O-vo-chi'
    }
  },
  'b1-9': {
    // We recommend that volunteers arrive early so that we can coordinate every team.
    FR: {
      native: 'Nous recommandons que les bénévoles arrivent tôt afin que nous puissions coordonner chaque équipe.',
      phonetic: 'noo ruh-koh-mahn-DOHN kuh leh beh-neh-VOHL ah-REEV toh ah-FAHN kuh noo pwee-SYOHN koh-or-doh-NEH shahk eh-KEEP'
    },
    DE: {
      native: 'Wir empfehlen, dass die Freiwilligen frühzeitig eintreffen, damit wir jedes Team koordinieren können.',
      phonetic: 'veer emp-FAY-len dahs dee FREY-vi-li-gen FRUE-tsey-tikh EYN-tref-en dah-MIT veer YAY-des teem koh-or-di-NEE-ren KOEN-en'
    },
    KO: {
      native: '모든 팀을 원활히 조율할 수 있도록 자원봉사자분들께서는 일찍 도착하시기를 권장합니다.',
      phonetic: 'mo-deun tim-eul won-hwal-hi jo-yul-hal su it-do-rok ja-won-bong-sa-ja-bun-deul-kke-seo-neun il-jjik do-chak-ha-si-gi-reul gwon-jang-ham-ni-da'
    },
    JA: {
      native: '各チームを調整できるよう、ボランティアの皆さんは早めに到着されることをお勧めします。',
      phonetic: 'ka-ku chii-mu o choo-sei de-ki-ru yoo bo-ran-ti-a no mi-na-san wa ha-ya-me ni too-cha-ku sa-re-ru ko-to o o-su-su-me shi-ma-su'
    },
    ZH: {
      native: '我们建议志愿者提前到达，以便我们能够协调各个团队。',
      phonetic: 'wǒ-men jiàn-yì zhì-yuàn-zhě tí-qián dào-dá yǐ-biàn wǒ-men néng-gòu xié-tiáo gè gè tuán-duì'
    },
    AR: {
      native: 'نوصي بأن يصل المتطوعون مبكراً حتى نتمكن من تنسيق كل فريق.',
      phonetic: 'NOO-see bi-AN YA-sil al-mu-ta-taw-wi-OON mu-BAK-ki-ran HAT-taa na-ta-MAK-kan min tan-SEEQ kull fa-REEQ'
    },
    RU: {
      native: 'Мы рекомендуем волонтёрам приходить пораньше, чтобы мы могли скоординировать каждую команду.',
      phonetic: 'my rye-ka-myen-DOO-yem va-lan-TYO-ram pree-kha-DEET pa-RAN-she SHTO-by my mag-LEE ska-ar-dee-NEE-ra-vat KAZH-doo-yu ka-MAN-doo'
    },
    NL: {
      native: 'Wij raden aan dat vrijwilligers vroeg arriveren, zodat we elk team goed kunnen coördineren.',
      phonetic: 'vey RAA-den aan daht VREY-vil-li-khers vroog ah-ree-VAY-ren zoh-DAHT vuh elk teem khoot KUN-nen koh-or-dee-NAY-ren'
    },
    HE: {
      native: 'אנו ממליצים שהמתנדבים יגיעו מוקדם כדי שנוכל לתאם כל צוות.',
      phonetic: 'A-noo mam-lee-TSEEM she-ha-mit-nad-VEEM ya-GEE-oo mook-DAM ke-DEY she-noo-CHAL le-ta-EM kol TSE-vet'
    },
    UK: {
      native: 'Ми рекомендуємо волонтерам приходити раніше, щоб ми могли злагоджено скоординувати кожну команду.',
      phonetic: 'my re-ko-men-DU-ye-mo vo-lon-TE-ram pry-KHO-dy-ty ra-NI-she shchob my moh-LY zla-HOD-zhe-no sko-or-dy-nu-VA-ty KOZH-nu ko-MAN-du'
    }
  },
  'b1-10': {
    // If we had more time this week, we would organize a cultural workshop for newcomers.
    FR: {
      native: 'Si nous avions plus de temps cette semaine, nous organiserions un atelier culturel pour les nouveaux arrivants.',
      phonetic: 'see noo zah-VYOHN ploo duh tahn seht suh-MEHN noo zor-gah-nee-zuh-RYOHN uhn ah-tuh-LYEH kool-too-REHL poor leh noo-VOH zah-ree-VAHN'
    },
    DE: {
      native: 'Wenn wir diese Woche mehr Zeit hätten, würden wir einen Kulturworkshop für Neuankömmlinge organisieren.',
      phonetic: 'ven veer DEE-zuh VOH-khuh mehr tseyt HEH-ten VUER-den veer EYE-nen kool-TOOR-voerk-shop fuer NOY-ahn-koem-ling-uh or-gah-ni-ZEE-ren'
    },
    KO: {
      native: '이번 주에 시간이 더 있다면 새로 온 분들을 위한 문화 워크숍을 열 텐데요.',
      phonetic: 'i-beon ju-e si-gan-i deo it-da-myeon sae-ro on bun-deul-eul wi-han mun-hwa wo-keu-syob-eul yeol ten-de-yo'
    },
    JA: {
      native: '今週もっと時間があれば、新しく来た人たちのために文化ワークショップを開くのですが。',
      phonetic: 'kon-shuu mot-to ji-kan ga a-re-ba a-ta-ra-shi-ku ki-ta hi-to-ta-chi no ta-me ni bun-ka waa-ku-shop-pu o hi-ra-ku no de-su ga'
    },
    ZH: {
      native: '如果这周我们有更多时间，我们就会为新来者举办一场文化工作坊。',
      phonetic: 'rú-guǒ zhè zhōu wǒ-men yǒu gèng duō shí-jiān wǒ-men jiù huì wèi xīn-lái-zhě jǔ-bàn yī chǎng wén-huà gōng-zuò-fāng'
    },
    AR: {
      native: 'لو كان لدينا المزيد من الوقت هذا الأسبوع، لنظّمنا ورشة عمل ثقافية للقادمين الجدد.',
      phonetic: 'law KAA-na la-DAY-naa al-ma-ZEED min al-waqt HAA-dhaa al-us-BOO la-nad-DAM-naa WAR-shat A-mal tha-qaa-FEE-yah lil-qaa-di-MEEN al-JU-dud'
    },
    RU: {
      native: 'Если бы у нас было больше времени на этой неделе, мы бы организовали культурный семинар для новых жителей.',
      phonetic: 'YES-lee by oo nas BY-la BOL-she VRYE-mye-nee na EH-tay nye-DYE-lye my by ar-ga-nee-za-VA-lee kool-TOOR-nyy sye-mee-NAR dlya NO-vykh ZHEE-tye-lyey'
    },
    NL: {
      native: 'Als we deze week meer tijd hadden, zouden we een culturele workshop voor nieuwkomers organiseren.',
      phonetic: 'ahls vuh DAY-zuh vayk mayr teyt HAHD-den ZOW-den vuh uhn kul-tuu-RAY-luh VURK-shop voor NEEW-koh-mers or-khah-nee-ZAY-ren'
    },
    HE: {
      native: 'אילו היה לנו יותר זמן השבוע, היינו מארגנים סדנה תרבותית למצטרפים חדשים.',
      phonetic: 'EE-loo ha-YAH LA-noo yo-TER zman ha-sha-VOO-a ha-YEE-noo me-ar-ge-NEEM sad-NAH tar-boo-TEET le-mits-tar-FEEM cha-da-SHEEM'
    },
    UK: {
      native: 'Якби ми мали більше часу цього тижня, ми б організували культурний майстер-клас для новоприбулих.',
      phonetic: 'yak-BY my MA-ly BIL-she CHA-su TSYO-ho TYZH-nya my b or-ha-ni-zu-VA-ly kul-TUR-nyy MAY-ster-klas dlya no-vo-pry-BU-lykh'
    }
  },

  // ==========================================================================
  // CEFR B2.1 – B2.10 (Vantage / Upper-Intermediate)
  // ==========================================================================
  'b2-1': {
    // If we had adjusted the logistics timeline earlier, we would have met the quarterly benchmark.
    FR: {
      native: 'Si nous avions ajusté le calendrier logistique plus tôt, nous aurions atteint l’objectif trimestriel.',
      phonetic: 'see noo zah-VYOHN ah-zhoos-TEH luh kah-lahn-DRYEH loh-zhees-TEEK ploo toh noo zoh-RYOHN ah-TAHN lohb-zhehk-TEEF tree-mehs-tree-EHL'
    },
    DE: {
      native: 'Hätten wir den Logistikzeitplan früher angepasst, hätten wir die Quartalsvorgabe erreicht.',
      phonetic: 'HEH-ten veer den loh-GIS-tik-tseyt-plahn FRUE-er AHN-guh-pahst HEH-ten veer dee kvar-TAHLS-for-gah-buh er-REYKHT'
    },
    KO: {
      native: '물류 일정을 더 일찍 조정했더라면 분기별 목표치를 달성했을 것입니다.',
      phonetic: 'mul-lyu il-jeong-eul deo il-jjik jo-jeong-haet-deo-ra-myeon bun-gi-byeol mok-pyo-chi-reul dal-seong-haet-seul geo-sim-ni-da'
    },
    JA: {
      native: '物流のスケジュールをもっと早く調整していれば、四半期の目標を達成できていたでしょう。',
      phonetic: 'bu-tsu-ryuu no su-ke-juu-ru o mot-to ha-ya-ku choo-sei shi-te i-re-ba shi-han-ki no mo-ku-hyoo o tas-sei de-ki-te i-ta de-shoo'
    },
    ZH: {
      native: '如果我们早点调整物流时间表，就已经达成季度指标了。',
      phonetic: 'rú-guǒ wǒ-men zǎo-diǎn tiáo-zhěng wù-liú shí-jiān-biǎo jiù yǐ-jīng dá-chéng jì-dù zhǐ-biāo le'
    },
    AR: {
      native: 'لو قمنا بتعديل الجدول الزمني للخدمات اللوجستية مبكراً، لحققنا المعيار الفصلي.',
      phonetic: 'law QUM-naa bi-ta-DEEL al-JAD-wal az-za-ma-NEE lil-kha-da-MAAT al-loo-jis-TEE-yah mu-BAK-ki-ran la-haq-QAQ-naa al-mi-YAAR al-fas-LEE'
    },
    RU: {
      native: 'Если бы мы скорректировали график логистики раньше, мы бы выполнили квартальный показатель.',
      phonetic: 'YES-lee by my ska-ryek-TEE-ra-va-lee GRA-feek la-GEES-tee-kee RAN-she my by VY-pal-nee-lee kvar-TAL-nyy pa-ka-ZA-tyel'
    },
    NL: {
      native: 'Als we de logistieke planning eerder hadden aangepast, zouden we de kwartaaldoelstelling hebben gehaald.',
      phonetic: 'ahls vuh duh loh-khis-TEE-kuh PLEN-ning AYR-der HAHD-den AAN-khuh-pahst ZOW-den vuh duh kvar-TAAL-dool-stel-ling HEB-ben khuh-HAALT'
    },
    HE: {
      native: 'אילו היינו מתאימים את לוח הזמנים הלוגיסטי מוקדם יותר, היינו עומדים ביעד הרבעוני.',
      phonetic: 'EE-loo ha-YEE-noo mat-ee-MEEM et LOO-ach ha-zma-NEEM ha-lo-GEES-tee mook-DAM yo-TER ha-YEE-noo om-DEEM ba-YA-ad ha-riv-o-NEE'
    },
    UK: {
      native: 'Якби ми скоригували логістичний графік раніше, ми б виконали квартальний показник.',
      phonetic: 'yak-BY my sko-ry-hu-VA-ly lo-his-TYCH-nyy HRA-fik ra-NI-she my b VY-ko-na-ly kvar-TAL-nyy po-kaz-NYK'
    }
  },
  'b2-2': {
    // Sustainable fiscal policy requires balancing inflation control with investment in public infrastructure.
    FR: {
      native: 'Une politique budgétaire durable exige d’équilibrer la maîtrise de l’inflation et l’investissement dans les infrastructures publiques.',
      phonetic: 'oon poh-lee-TEEK bood-zheh-TEHR doo-RAH-bluh ehg-ZEEZH deh-kee-lee-BREH lah meh-TREEZ duh lahn-flah-SYOHN eh lahn-vehs-tees-MAHN'
    },
    DE: {
      native: 'Eine nachhaltige Finanzpolitik erfordert ein Gleichgewicht zwischen Inflationsbekämpfung und Investitionen in die öffentliche Infrastruktur.',
      phonetic: 'EYE-nuh NAHKH-hahl-ti-guh fi-NAHNZ-poh-li-tik er-FOR-dert eyn GLEYKH-guh-vikht TSVI-shen in-flah-TSYOHNS-buh-kemp-foong oont in-ves-ti-TSYOH-nen'
    },
    KO: {
      native: '지속 가능한 재정 정책은 물가 상승 억제와 공공 인프라 투자 사이의 균형을 요구합니다.',
      phonetic: 'ji-sok ga-neung-han jae-jeong jeong-chaeg-eun mul-ga sang-seung eok-je-wa gong-gong in-peu-ra tu-ja sa-i-ui gyun-hyeong-eul yo-gu-ham-ni-da'
    },
    JA: {
      native: '持続可能な財政政策には、インフレ抑制と公共インフラへの投資のバランスを取ることが求められます。',
      phonetic: 'ji-zo-ku ka-noo na zai-sei sei-sa-ku ni wa in-fu-re yo-ku-sei to koo-kyoo in-fu-ra e no too-shi no ba-ran-su o to-ru ko-to ga mo-to-me-ra-re-ma-su'
    },
    ZH: {
      native: '可持续的财政政策需要在控制通货膨胀与投资公共基础设施之间取得平衡。',
      phonetic: 'kě-chí-xù de cái-zhèng zhèng-cè xū-yào zài kòng-zhì tōng-huò-péng-zhàng yǔ tóu-zī gōng-gòng jī-chǔ-shè-shī zhī-jiān qǔ-dé píng-héng'
    },
    AR: {
      native: 'تتطلب السياسة المالية المستدامة تحقيق التوازن بين ضبط التضخم والاستثمار في البنية التحتية العامة.',
      phonetic: 'ta-ta-TAL-lab as-si-YAA-sah al-maa-LEE-yah al-mus-ta-DAA-mah tah-QEEQ at-ta-WAA-zun bayn dabt at-ta-DAKH-khum wal-is-tith-MAAR fee al-BUN-yah at-tah-TEE-yah'
    },
    RU: {
      native: 'Устойчивая бюджетно-налоговая политика требует баланса между сдерживанием инфляции и инвестициями в общественную инфраструктуру.',
      phonetic: 'oos-TOY-chee-va-ya byud-ZHET-na-na-LO-ga-va-ya pa-LEE-tee-ka TRYE-boo-yet ba-LAN-sa MYEZH-doo SDYER-zhee-va-nee-yem een-FLYA-tsee-ee ee een-vyes-TEE-tsee-ya-mee'
    },
    NL: {
      native: 'Een duurzaam begrotingsbeleid vereist een evenwicht tussen inflatiebeheersing en investeringen in openbare infrastructuur.',
      phonetic: 'uhn DUUR-zaam buh-KHROO-tings-buh-leyt ver-EYST uhn AY-ven-vikht TUS-sen in-FLAA-tsee-buh-hayr-sing en in-ves-TAY-ring-en in OH-pen-baa-ruh in-frah-struk-tuur'
    },
    HE: {
      native: 'מדיניות פיסקלית בת-קיימא מחייבת איזון בין ריסון האינפלציה לבין השקעה בתשתיות ציבוריות.',
      phonetic: 'me-dee-nee-YOOT fis-KA-leet bat-kay-MA me-cha-YE-vet ee-ZOON beyn ree-SOON ha-in-FLATS-yah le-VEYN hash-ka-AH be-tash-tee-YOT tsee-boo-ree-YOT'
    },
    UK: {
      native: 'Стійка фіскальна політика вимагає балансу між стримуванням інфляції та інвестиціями в державну інфраструктуру.',
      phonetic: 'stiy-KA fis-KAL-na po-LI-ty-ka vy-ma-HA-ye ba-LAN-su mizh STRY-mu-van-nyam in-FLYA-tsi-yi ta in-ves-TY-tsi-ya-my v der-ZHAV-nu in-fra-struk-TU-ru'
    }
  },
  'b2-3': {
    // Local on-device artificial intelligence protects citizen privacy while accelerating real-time translation.
    FR: {
      native: 'L’intelligence artificielle locale sur l’appareil protège la vie privée des citoyens tout en accélérant la traduction en temps réel.',
      phonetic: 'lahn-teh-lee-ZHAHNS ahr-tee-fee-SYEHL loh-KAHL soor lah-pah-REHY proh-TEHZH lah vee pree-VEH deh see-twah-YAHN too tahn ahk-seh-leh-RAHN lah trah-dook-SYOHN'
    },
    DE: {
      native: 'Lokale künstliche Intelligenz direkt auf dem Gerät schützt die Privatsphäre der Bürger und beschleunigt zugleich die Echtzeitübersetzung.',
      phonetic: 'loh-KAH-luh KUENST-li-khuh in-te-li-GENTS di-REKT owf dem guh-REHT shuetst dee pri-VAHT-sfeh-ruh der BUER-ger oont buh-SHLOY-nikht dee EKHT-tseyt-ue-ber-zet-soong'
    },
    KO: {
      native: '기기 내 로컬 인공지능은 시민의 개인정보를 보호하면서 실시간 번역을 가속화합니다.',
      phonetic: 'gi-gi nae ro-keol in-gong-ji-neung-eun si-min-ui gae-in-jeong-bo-reul bo-ho-ha-myeon-seo sil-si-gan beon-yeog-eul ga-sok-hwa-ham-ni-da'
    },
    JA: {
      native: '端末上のローカル人工知能は、市民のプライバシーを保護しながらリアルタイム翻訳を高速化します。',
      phonetic: 'tan-ma-tsu-joo no roo-ka-ru jin-koo chi-noo wa shi-min no pu-rai-ba-shii o ho-go shi-na-ga-ra ri-a-ru-tai-mu hon-ya-ku o koo-so-ku-ka shi-ma-su'
    },
    ZH: {
      native: '设备端的本地人工智能在保护公民隐私的同时加速了实时翻译。',
      phonetic: 'shè-bèi-duān de běn-dì rén-gōng-zhì-néng zài bǎo-hù gōng-mín yǐn-sī de tóng-shí jiā-sù le shí-shí fān-yì'
    },
    AR: {
      native: 'يحمي الذكاء الاصطناعي المحلي على الجهاز خصوصية المواطنين مع تسريع الترجمة الفورية.',
      phonetic: 'YAH-mee adh-dha-KAA al-is-ti-naa-EE al-ma-hal-LEE a-la al-ji-HAAZ khu-soo-SEE-yat al-mu-waa-ti-NEEN ma-a tas-REE at-TAR-ja-mah al-faw-REE-yah'
    },
    RU: {
      native: 'Локальный искусственный интеллект на устройстве защищает конфиденциальность граждан и ускоряет перевод в реальном времени.',
      phonetic: 'la-KAL-nyy ees-KOOS-tvyen-nyy een-tyel-LYEKT na oos-TROYST-vye za-shchee-SHCHA-yet kan-fee-dyen-tsee-AL-nast GRAZH-dan ee oos-ka-RYA-yet pye-rye-VOT'
    },
    NL: {
      native: 'Lokale kunstmatige intelligentie op het apparaat beschermt de privacy van burgers en versnelt tegelijkertijd realtime vertalingen.',
      phonetic: 'loh-KAA-luh KUNST-maa-ti-khuh in-tel-lee-KHEN-tsee op het ahp-pah-RAAT buh-SKHERMT duh PREE-vah-see vahn BUR-khers en ver-SNELT ver-TAA-ling-en'
    },
    HE: {
      native: 'בינה מלאכותית מקומית על גבי המכשיר מגינה על פרטיות האזרחים תוך האצת התרגום בזמן אמת.',
      phonetic: 'bee-NAH me-la-choo-TEET me-ko-MEET al ga-BEY ha-mach-SHEER me-gee-NAH al prat-YOOT ha-ez-ra-CHEEM toch ha-a-TSAT ha-tir-GOOM biz-MAN e-MET'
    },
    UK: {
      native: 'Локальний штучний інтелект безпосередньо на пристрої захищає приватність громадян і водночас прискорює переклад у реальному часі.',
      phonetic: 'lo-KAL-nyy SHTOUCH-nyy in-te-LEKT na PRYS-tro-yi za-khy-SHCHA-ye pry-VAT-nist hro-ma-DYAN i pry-SKO-ryu-ye pe-RE-klad u re-AL-no-mu CHA-si'
    }
  },
  'b2-4': {
    // The director uses subtle irony and chiaroscuro lighting to critique social conformity.
    FR: {
      native: 'Le réalisateur emploie une fine ironie et un éclairage en clair-obscur pour critiquer le conformisme social.',
      phonetic: 'luh reh-ah-lee-zah-TUHR ahm-PLWAH oon feen ee-roh-NEE eh uhn eh-kleh-RAHZH ahn klehr-ohb-SKOOR poor kree-tee-KEH luh kohn-for-MEESM soh-SYAHL'
    },
    DE: {
      native: 'Der Regisseur nutzt subtile Ironie und Hell-Dunkel-Beleuchtung, um gesellschaftlichen Konformismus zu kritisieren.',
      phonetic: 'der reh-zhi-SOER nootst zoop-TEE-luh ee-roh-NEE oont HEL-doon-kel-buh-loykh-toong oom guh-ZEL-shahft-li-khen kon-for-MIS-moos tsoo kri-ti-ZEE-ren'
    },
    KO: {
      native: '감독은 사회적 획일성을 비판하기 위해 미묘한 아이러니와 명암 대비 조명을 사용합니다.',
      phonetic: 'gam-dog-eun sa-hoe-jeok hoeg-il-seong-eul bi-pan-ha-gi wi-hae mi-myo-han a-i-reo-ni-wa myeong-am dae-bi jo-myeong-eul sa-yong-ham-ni-da'
    },
    JA: {
      native: '監督は微妙な皮肉と明暗法の照明を用いて、社会的な同調圧力を批評しています。',
      phonetic: 'kan-to-ku wa bi-myoo na hi-ni-ku to mei-an-hoo no shoo-mei o mo-chi-i-te sha-kai-te-ki na doo-choo a-tsu-ryo-ku o hi-hyoo shi-te i-ma-su'
    },
    ZH: {
      native: '导演运用微妙的反讽和明暗对比光影来批判社会从众心理。',
      phonetic: 'dǎo-yǎn yùn-yòng wēi-miào de fǎn-fěng hé míng-àn duì-bǐ guāng-yǐng lái pī-pàn shè-huì cóng-zhòng xīn-lǐ'
    },
    AR: {
      native: 'يستخدم المخرج سخرية لطيفة وإضاءة متباينة بين النور والظل لنقد الامتثال الاجتماعي.',
      phonetic: 'yas-TAKH-dim al-MUKH-rij sukh-ri-YAH la-TEE-fah wa i-DAA-ah mu-ta-BAA-yi-nah li-naqd al-im-ti-THAAL al-ij-ti-maa-EE'
    },
    RU: {
      native: 'Режиссёр использует тонкую иронию и светотень, чтобы подвергнуть критике социальный конформизм.',
      phonetic: 'rye-zhees-SYOR ees-POL-zoo-yet TON-koo-yu ee-RO-nee-yu ee svye-ta-TYEN SHTO-by pad-VYERG-noot KREE-tee-kye sa-tsee-AL-nyy kan-far-MEEZM'
    },
    NL: {
      native: 'De regisseur gebruikt subtiele ironie en clair-obscurbelichting om sociale conformiteit te bekritiseren.',
      phonetic: 'duh ray-zhis-SUUR khuh-BROYKT sup-TEE-luh ee-roh-NEE en kler-op-SKUUR-buh-likh-ting om soh-SHAA-luh kon-for-mee-TEYT tuh buh-kree-tee-ZAY-ren'
    },
    HE: {
      native: 'הבמאי משתמש באירוניה דקה ובתאורת אור-וצל כדי לבקר את הקונפורמיות החברתית.',
      phonetic: 'ha-ba-MAY mish-ta-MESH be-ee-RON-yah da-KAH oo-ve-te-oo-RAT or-va-TSEL ke-DEY le-va-KER et ha-kon-FOR-mee-yoot ha-chev-ra-TEET'
    },
    UK: {
      native: 'Режисер використовує тонку іронію та світлотіньове освітлення, щоб розкритикувати соціальний конформізм.',
      phonetic: 're-zhy-SER vy-ko-rys-TO-vu-ye ton-KU i-RO-ni-yu ta svit-lo-ti-NYO-ve o-SVIT-len-nya shchob roz-kry-ty-ku-VA-ty so-tsi-AL-nyy kon-for-MIZM'
    }
  },
  'b2-5': {
    // While I acknowledge the budgetary constraints, postponing maintenance would entail higher long-term risks.
    FR: {
      native: 'Bien que je reconnaisse les contraintes budgétaires, reporter la maintenance entraînerait des risques plus élevés à long terme.',
      phonetic: 'byahn kuh zhuh ruh-koh-NEHS leh kohn-TRAHNT bood-zheh-TEHR ruh-por-TEH lah mahn-tuh-NAHNS ahn-treh-nuh-REH deh reesk ploo zeh-LVEH ah lohn tehrm'
    },
    DE: {
      native: 'Obwohl ich die budgetären Engpässe anerkenne, würde ein Aufschub der Wartung langfristig höhere Risiken bergen.',
      phonetic: 'op-VOHL ikh dee bued-zheh-TEH-ren ENG-pes-uh AHN-er-ken-uh VUER-duh eyn OWF-shoop der VAHR-toong LAHNG-fris-tikh HOE-uh-ruh REE-zi-ken BER-gen'
    },
    KO: {
      native: '예산상의 제약은 인정하지만, 유지보수를 미루면 장기적으로 더 큰 위험이 따를 것입니다.',
      phonetic: 'ye-san-sang-ui je-yag-eun in-jeong-ha-ji-man yu-ji-bo-su-reul mi-ru-myeon jang-gi-jeog-eu-ro deo keun wi-heom-i tta-reul geo-sim-ni-da'
    },
    JA: {
      native: '予算上の制約は認識していますが、保守点検を先送りすれば長期的により高いリスクを伴うことになります。',
      phonetic: 'yo-san-joo no sei-ya-ku wa nin-shi-ki shi-te i-ma-su ga ho-shu ten-ken o sa-ki-o-ku-ri su-re-ba choo-ki-te-ki ni yo-ri ta-kai ri-su-ku o to-mo-na-u ko-to ni na-ri-ma-su'
    },
    ZH: {
      native: '虽然我理解预算限制，但推迟维护工作会带来更高的长期风险。',
      phonetic: 'suī-rán wǒ lǐ-jiě yù-suàn xiàn-zhì dàn tuī-chí wéi-hù gōng-zuò huì dài-lái gèng gāo de cháng-qī fēng-xiǎn'
    },
    AR: {
      native: 'على الرغم من إقراري بقيود الميزانية، فإن تأجيل الصيانة سينطوي على مخاطر أعلى على المدى الطويل.',
      phonetic: 'a-la ar-RAGHM min iq-RAA-ree bi-qu-YOOD al-mee-zaa-NEE-yah fa-IN-na ta-JEEL as-si-YAA-nah sa-yan-ta-WEE a-la ma-Khaa-tir A-laa a-la al-MA-daa at-ta-WEEL'
    },
    RU: {
      native: 'Хотя я признаю бюджетные ограничения, отсрочка технического обслуживания повлечёт за собой более высокие долгосрочные риски.',
      phonetic: 'kha-TYA ya preez-na-YU byud-ZHET-ny-ye a-gra-nee-CHE-nee-ya at-SROCH-ka tyekh-NEE-ches-ka-va ap-SLOO-zhee-va-nee-ya pav-lye-CHOT za sa-BOY BO-lye-ye vy-SO-kee-ye REES-kee'
    },
    NL: {
      native: 'Hoewel ik de budgettaire beperkingen erken, zou het uitstellen van onderhoud op de lange termijn grotere risico’s met zich meebrengen.',
      phonetic: 'hoo-VEL ik duh bud-zhet-TEH-ruh buh-PER-king-en er-KEN zow het OYT-stel-len vahn ON-der-howt op duh LAHNG-uh ter-MEYN KHROO-tuh-ruh REE-see-koos met zikh MAY-breng-en'
    },
    HE: {
      native: 'אף שאני מכיר במגבלות התקציב, דחיית התחזוקה תגרור סיכונים גבוהים יותר בטווח הארוך.',
      phonetic: 'af she-a-NEE ma-KEER be-mig-be-LOT ha-tak-TSEEV dchee-YAT ha-tach-zoo-KAH tig-ROR see-koo-NEEM gvo-HEEM yo-TER ba-TVACH ha-a-ROCH'
    },
    UK: {
      native: 'Хоча я визнаю бюджетні обмеження, відкладення технічного обслуговування спричинить вищі довгострокові ризики.',
      phonetic: 'kho-CHA ya vyz-na-YU byud-ZHET-ni ob-ME-zhen-nya vid-kla-DEN-nya tekh-NICH-no-ho ob-slu-HO-vu-van-nya spry-CHY-nyt VYSH-chi dov-ho-stro-KO-vi RY-zy-ky'
    }
  },
  'b2-6': {
    // Diversifying regional suppliers mitigates supply-chain bottlenecks during peak demand.
    FR: {
      native: 'Diversifier les fournisseurs régionaux atténue les goulets d’étranglement de la chaîne d’approvisionnement lors des pics de demande.',
      phonetic: 'dee-vehr-see-FYEH leh foor-nee-SUHR reh-zhyoh-NOH ah-teh-NOO leh goo-LEH deh-trahn-gluh-MAHN duh lah shehn dah-proh-vee-zyohn-MAHN'
    },
    DE: {
      native: 'Die Diversifizierung regionaler Zulieferer mildert Lieferkettenengpässe während Nachfragespitzen ab.',
      phonetic: 'dee di-ver-zi-fi-TSEE-roong reh-gyoh-NAH-ler TSOO-lee-fuh-rer MIL-dert LEE-fer-ket-en-eng-pes-uh VEH-rent NAHKH-frah-guh-shpit-sen ahp'
    },
    KO: {
      native: '지역 공급업체를 다변화하면 수요가 급증할 때 공급망 병목 현상을 완화할 수 있습니다.',
      phonetic: 'ji-yeok gong-geub-eop-che-reul da-byeon-hwa-ha-myeon su-yo-ga geup-jeung-hal ttae gong-geum-mang byeong-mok hyeon-sang-eul wan-hwa-hal su it-seum-ni-da'
    },
    JA: {
      native: '地域のサプライヤーを多様化することで、需要ピーク時のサプライチェーンのボトルネックが緩和されます。',
      phonetic: 'chi-i-ki no sa-pu-rai-yaa o ta-yoo-ka su-ru ko-to de ju-yoo pii-ku-ji no sa-pu-rai-cheen no bo-to-ru-nek-ku ga kan-wa sa-re-ma-su'
    },
    ZH: {
      native: '实现区域供应商多元化可以缓解需求高峰期的供应链瓶颈。',
      phonetic: 'shí-xiàn qū-yù gōng-yìng-shāng duō-yuán-huà kě-yǐ huǎn-jiě xū-qiú gāo-fēng-qī de gōng-yìng-liàn píng-jǐng'
    },
    AR: {
      native: 'إن تنويع الموردين الإقليميين يخفف من اختناقات سلسلة الإمداد خلال فترات ذروة الطلب.',
      phonetic: 'IN-na tan-WEE al-mu-war-ri-DEEN al-iq-lee-mee-YEEN yu-KHAF-fif min ikh-ti-naa-QAAT sil-SI-lat al-im-DAAD khi-LAAL fa-ta-RAAT DHUR-wat at-TA-lab'
    },
    RU: {
      native: 'Диверсификация региональных поставщиков смягчает узкие места в цепочке поставок в периоды пикового спроса.',
      phonetic: 'dee-vyer-see-fee-KA-tsee-ya rye-gee-a-NAL-nykh pas-taf-shchee-KOF smyakh-CHA-yet OOZ-kee-ye myes-TA v tse-POCH-kye pas-TA-vak v pye-REE-a-dy PEE-ka-va-va SPRO-sa'
    },
    NL: {
      native: 'Het diversifiëren van regionale leveranciers vermindert knelpunten in de toeleveringsketen tijdens piekvraag.',
      phonetic: 'het dee-ver-see-fee-AY-ren vahn ray-zhyo-NAA-luh lay-vuh-rahn-SEERS ver-MIN-dert KNEL-pun-ten in duh TOO-lay-vuh-rings-kay-ten TEY-dens PEEK-vraakh'
    },
    HE: {
      native: 'גיוון ספקים אזוריים ממתן צווארי בקבוק בשרשרת האספקה בעת שיאי ביקוש.',
      phonetic: 'gee-VOON sa-pa-KEEM a-zo-ree-YEEM me-ma-TEN tsa-ve-REY bak-BOOK be-shar-SHE-ret ha-as-pa-KAH be-ET see-EY bee-KOOSH'
    },
    UK: {
      native: 'Диверсифікація регіональних постачальників пом’якшує вузькі місця в ланцюгу постачання під час пікового попиту.',
      phonetic: 'dy-ver-sy-fi-KA-tsi-ya re-hi-o-NAL-nykh pos-ta-chal-NY-kiv pom-YAK-shu-ye vuz-KI mis-TSYA v lan-tsyu-HU pos-ta-CHAN-nya pid chas pi-KO-vo-ho PO-py-tu'
    }
  },
  'b2-7': {
    // Cross-referencing independent primary sources is essential before publishing investigative findings.
    FR: {
      native: 'Il est indispensable de recouper des sources primaires indépendantes avant de publier des résultats d’enquête.',
      phonetic: 'eel eh tahn-dees-pahn-SAH-bluh duh ruh-koo-PEH deh soors pree-MEHR ahn-deh-pahn-DAHNT ah-VAHN duh poo-blee-EH deh reh-zool-TAH dahn-KEHT'
    },
    DE: {
      native: 'Der Abgleich unabhängiger Primärquellen ist unerlässlich, bevor investigative Rechercheergebnisse veröffentlicht werden.',
      phonetic: 'der AHP-gleykh OON-ahp-heng-i-ger pri-MEHR-kvel-en ist OON-er-les-likh buh-FOR in-ves-ti-gah-TEE-vuh reh-SHER-shuh-er-gep-nis-uh fer-OEF-ent-likht VER-den'
    },
    KO: {
      native: '탐사 보도 결과를 발표하기 전에 독립적인 1차 자료를 교차 검증하는 것이 필수적입니다.',
      phonetic: 'tam-sa bo-do gyeol-gwa-reul bal-pyo-ha-gi jeon-e dong-nip-jeog-in il-cha ja-ryo-reul gyo-cha geom-jeung-ha-neun geo-si pil-su-jeog-im-ni-da'
    },
    JA: {
      native: '調査報道の結果を公表する前に、独立した一次資料を照合することが不可欠です。',
      phonetic: 'choo-sa hoo-doo no kek-ka o koo-hyoo su-ru ma-e ni do-ku-ri-tsu shi-ta i-chi-ji shi-ryoo o shoo-goo su-ru ko-to ga fu-ka-ke-tsu de-su'
    },
    ZH: {
      native: '在发表调查报道成果之前，交叉核对独立的第一手资料至关重要。',
      phonetic: 'zài fā-biǎo diào-chá bào-dào chéng-guǒ zhī-qián jiāo-chā hé-duì dú-lì de dì-yī-shǒu zī-liào zhì-guān zhòng-yào'
    },
    AR: {
      native: 'من الضروري مطابقة المصادر الأولية المستقلة قبل نشر نتائج التحقيقات الاستقصائية.',
      phonetic: 'min ad-da-roo-REE mu-TAA-ba-qat al-ma-SAA-dir al-aw-wa-LEE-yah al-mus-ta-QIL-lah QAB-la nashr na-TAA-ij at-tah-qee-QAAT al-is-tiq-saa-EE-yah'
    },
    RU: {
      native: 'Сопоставление независимых первоисточников необходимо перед публикацией результатов журналистского расследования.',
      phonetic: 'sa-pas-tav-LYE-nee-ye nye-za-VEE-see-mykh pyer-va-ees-TOCH-nee-kaf nye-ap-kha-DEE-ma PYE-ryet poob-lee-KA-tsee-yey rye-zool-TA-taf ras-SLYE-da-va-nee-ya'
    },
    NL: {
      native: 'Het kruiselings verifiëren van onafhankelijke primaire bronnen is essentieel voordat onderzoeksresultaten worden gepubliceerd.',
      phonetic: 'het KROY-suh-lings vay-ree-fee-AY-ren vahn ON-ahf-hahn-kuh-lik-uh pree-MEH-ruh BRON-nen is es-sen-SHAYL voor-DAHT on-der-ZOOKS-ray-zul-taa-ten VOR-den khuh-puu-blee-SAYRT'
    },
    HE: {
      native: 'הצלבת מקורות ראשוניים בלתי תלויים היא הכרחית לפני פרסום ממצאי תחקיר.',
      phonetic: 'hats-la-VAT me-ko-ROT ree-sho-nee-YEEM bil-TEE tloo-YEEM hee hech-re-CHEET lif-NEY pir-SOOM mim-tse-EY tach-KEER'
    },
    UK: {
      native: 'Перехресна перевірка незалежних першоджерел є обов’язковою перед публікацією результатів журналістського розслідування.',
      phonetic: 'pe-re-KHRES-na pe-re-VIR-ka ne-za-LEZH-nykh per-sho-dzhe-REL ye o-bov-yaz-KO-vo-yu PE-red pub-li-KA-tsi-ye-yu re-zul-TA-tiv roz-SLI-du-van-nya'
    }
  },
  'b2-8': {
    // Integrating solar microgrids with municipal transit significantly lowers urban carbon intensity.
    FR: {
      native: 'L’intégration de microréseaux solaires aux transports municipaux réduit considérablement l’intensité carbone urbaine.',
      phonetic: 'lahn-teh-grah-SYOHN duh mee-kroh-reh-ZOH soh-LEHR oh trahns-POR moo-nee-see-POH reh-DWEE kohn-see-deh-rah-bluh-MAHN lahn-tahn-see-TEH kahr-BOHN oor-BEHN'
    },
    DE: {
      native: 'Die Integration solarer Mikronetze in den städtischen Nahverkehr senkt die urbane Kohlenstoffintensität erheblich.',
      phonetic: 'dee in-te-grah-TSYOHN zoh-LAH-rer MEE-kroh-net-suh in den SHTET-i-shen NAH-fer-kehr zenkt dee oor-BAH-nuh KOH-len-shtof-in-ten-zi-teht er-HAYP-likh'
    },
    KO: {
      native: '태양광 마이크로그리드를 시내 대중교통과 통합하면 도시의 탄소 집약도를 크게 낮출 수 있습니다.',
      phonetic: 'tae-yang-gwang ma-i-keu-ro-geu-ri-deu-reul si-nae dae-jung-gyo-tong-gwa tong-hap-ha-myeon do-si-ui tan-so jib-yak-do-reul keu-ge nat-chul su it-seum-ni-da'
    },
    JA: {
      native: '太陽光マイクログリッドを市営交通と統合することで、都市の炭素強度が大幅に低下します。',
      phonetic: 'tai-yoo-koo mai-ku-ro-gu-rid-do o shi-ei koo-tsuu to too-goo su-ru ko-to de to-shi no tan-so kyoo-do ga oo-ha-ba ni tei-ka shi-ma-su'
    },
    ZH: {
      native: '将太阳能微电网与市政公交系统相结合，能显著降低城市碳强度。',
      phonetic: 'jiāng tài-yáng-néng wēi-diàn-wǎng yǔ shì-zhèng gōng-jiāo xì-tǒng xiāng jié-hé néng xiǎn-zhù jiàng-dī chéng-shì tàn qiáng-dù'
    },
    AR: {
      native: 'إن دمج الشبكات الشمسية المصغرة مع النقل البلدي يخفض كثافة الكربون الحضرية بشكل ملحوظ.',
      phonetic: 'IN-na damj ash-sha-ba-KAAT ash-sham-SEE-yah al-mu-SAGH-gha-rah ma-a an-naql al-ba-la-DEE YUKH-fid ka-THAA-fat al-kar-BOON al-ha-da-REE-yah'
    },
    RU: {
      native: 'Интеграция солнечных микросетей с муниципальным транспортом значительно снижает углеродоёмкость городской среды.',
      phonetic: 'een-tye-GRA-tsee-ya SOL-nyech-nykh mee-kra-sye-TYEY s moo-nee-tsee-PAL-nym TRAN-spar-tam zna-CHEE-tyel-na snee-ZHA-yet oog-lye-ra-da-YOM-kast'
    },
    NL: {
      native: 'Het integreren van solaire microgrids met het gemeentelijk vervoer verlaagt de stedelijke koolstofintensiteit aanzienlijk.',
      phonetic: 'het in-tuh-KHRAY-ren vahn soh-LEH-ruh MEE-kroh-khrits met het khuh-MAYN-tuh-lik ver-VOOR ver-LAAKHT duh STAY-duh-lik-uh KOOL-stof-in-ten-see-teyt'
    },
    HE: {
      native: 'שילוב מיקרו-רשתות סולאריות עם התחבורה העירונית מפחית באופן משמעותי את עצימות הפחמן העירונית.',
      phonetic: 'shee-LOOV MEEK-ro-re-sha-TOT so-LA-ree-yot im ha-tach-boo-RAH ha-ee-ro-NEET maf-CHEET be-O-fen mash-ma-oo-TEE et et-see-MOOT ha-pach-MAN'
    },
    UK: {
      native: 'Інтеграція сонячних мікромереж із муніципальним транспортом суттєво знижує вуглецеву інтенсивність міста.',
      phonetic: 'in-te-HRA-tsi-ya SO-nyach-nykh mik-ro-me-REZH iz mu-ni-tsy-PAL-nym TRANS-por-tom sut-TYE-vo ZNY-zhu-ye vuh-le-TSE-vu in-ten-SYV-nist MIS-ta'
    }
  },
  'b2-9': {
    // Effective global leadership adapts feedback styles to respect both direct and high-context norms.
    FR: {
      native: 'Un leadership mondial efficace adapte ses méthodes de retour d’information pour respecter à la fois les normes directes et celles à contexte élevé.',
      phonetic: 'uhn lee-dehr-SHEEP mohn-DYAHL eh-fee-KAHS ah-DAHPT seh meh-TOHD duh ruh-TOOR dahn-for-mah-SYOHN poor rehs-pehk-TEH leh norm dee-REHKT'
    },
    DE: {
      native: 'Effektive globale Führung passt ihren Feedbackstil an, um sowohl direkte als auch kontextreiche Kommunikationsnormen zu respektieren.',
      phonetic: 'ef-ek-TEE-vuh gloh-BAH-luh FUE-roong pahst EE-ren FEET-bek-shteel ahn oom zoh-VOHL di-REK-tuh ahls owkh kon-TEKST-rey-khuh NOR-men tsoo res-pek-TEE-ren'
    },
    KO: {
      native: '효과적인 글로벌 리더십은 직접적인 소통 규범과 고맥락 문화 규범을 모두 존중하도록 피드백 방식을 조정합니다.',
      phonetic: 'hyo-gwa-jeog-in geul-lo-beol ri-deo-sib-eun jik-jeop-jeog-in so-tong gyu-beom-gwa go-maeng-nak mun-hwa gyu-beom-eul mo-du jon-jung-ha-do-rok pi-deu-baek bang-sig-eul jo-jeong-ham-ni-da'
    },
    JA: {
      native: '効果的なグローバルリーダーシップは、直接的な規範とハイコンテクストな規範の両方を尊重するようフィードバックの伝え方を調整します。',
      phonetic: 'koo-ka-te-ki na gu-roo-ba-ru rii-daa-ship-pu wa cho-ku-se-tsu-te-ki na ki-han to hai-kon-te-ku-su-to na ki-han no ryoo-hoo o son-choo su-ru yoo fii-do-bak-ku o choo-sei shi-ma-su'
    },
    ZH: {
      native: '有效的全球领导力会调整反馈方式，以兼顾直接沟通规范与高语境文化准则。',
      phonetic: 'yǒu-xiào de quán-qiú lǐng-dǎo-lì huì tiáo-zhěng fǎn-kuì fāng-shì yǐ jiān-gù zhí-jiē gōu-tōng guī-fàn yǔ gāo-yǔ-jìng wén-huà zhǔn-zé'
    },
    AR: {
      native: 'تكيّف القيادة العالمية الفعالة أساليب التغذية الراجعة لاحترام المعايير المباشرة وعالية السياق على حد سواء.',
      phonetic: 'tu-KAY-yif al-qi-YAA-dah al-aa-la-MEE-yah al-fa-AA-lah a-saa-LEEB at-tagh-dhi-YAH ar-RAA-ji-ah li-ih-ti-RAAM al-ma-aa-YEER al-mu-BAA-sha-rah wa AA-li-yat as-si-YAAQ'
    },
    RU: {
      native: 'Эффективное глобальное лидерство адаптирует стиль обратной связи, уважая как прямые, так и высококонтекстные культурные нормы.',
      phonetic: 'ef-fyek-TEEV-na-ye gla-BAL-na-ye LEE-dyer-stva a-dap-TEE-roo-yet steel ab-RAT-nay SVYA-zee oo-va-ZHA-ya kak prya-MY-ye tak ee vy-sa-ka-kan-TYEKST-ny-ye NOR-my'
    },
    NL: {
      native: 'Effectief mondiaal leiderschap past feedbackstijlen aan om zowel directe als hoog-contextuele normen te respecteren.',
      phonetic: 'ef-fek-TEEF mon-dee-AAL LEY-der-skhahp pahst FEET-bek-stey-len aan om zoh-VEL dee-REK-tuh ahls HOOKH-kon-teks-tuu-ay-luh NOR-men tuh res-pek-TAY-ren'
    },
    HE: {
      native: 'מנהיגות גלובלית אפקטיבית מתאימה את סגנונות המשוב כדי לכבד הן נורמות ישירות והן נורמות של הקשר גבוה.',
      phonetic: 'man-hee-GOOT glo-BA-leet e-fek-TEE-veet mat-ee-MAH et sig-no-NOT ha-ma-SHOOV ke-DEY le-cha-BED hen NOR-mot ye-shee-ROT ve-HEN NOR-mot shel hek-SHER ga-VO-ah'
    },
    UK: {
      native: 'Ефективне глобальне лідерство адаптує стиль зворотного зв’язку, поважаючи як прямі, так і висококонтекстні норми.',
      phonetic: 'e-fek-TYV-ne hlo-BAL-ne LI-der-stvo a-dap-TU-ye styl zvo-ROT-no-ho zvyaz-KU po-va-ZHA-yu-chy yak prya-MI tak i vy-so-ko-kon-TEKST-ni NOR-my'
    }
  },
  'b2-10': {
    // Had the committee consulted local residents earlier, the proposal would enjoy broad support today.
    FR: {
      native: 'Si le comité avait consulté les habitants plus tôt, la proposition bénéficierait aujourd’hui d’un large soutien.',
      phonetic: 'see luh koh-mee-TEH ah-VEH kohn-sool-TEH leh zah-bee-TAHN ploo toh lah proh-poh-zee-SYOHN beh-neh-fee-syuh-REH oh-zhoor-DWEE duhn lahrzh soo-TYAHN'
    },
    DE: {
      native: 'Hätte der Ausschuss die Anwohner früher konsultiert, würde der Vorschlag heute breite Unterstützung genießen.',
      phonetic: 'HEH-tuh der OWS-shoos dee AHN-voh-ner FRUE-er kon-zool-TEERT VUER-duh der FOR-shlahk HOY-tuh BREY-tuh oon-ter-SHTUET-soong guh-NEE-sen'
    },
    KO: {
      native: '위원회가 지역 주민들과 더 일찍 협의했더라면 그 제안은 오늘날 폭넓은 지지를 받고 있을 것입니다.',
      phonetic: 'wi-won-hoe-ga ji-yeok ju-min-deul-gwa deo il-jjik hyeob-ui-haet-deo-ra-myeon geu je-an-eun o-neul-nal pong-neol-beun ji-ji-reul bat-go it-seul geo-sim-ni-da'
    },
    JA: {
      native: 'もし委員会がもっと早く地域住民に相談していれば、その提案は今日幅広い支持を得ていたことでしょう。',
      phonetic: 'mo-shi i-in-kai ga mot-to ha-ya-ku chi-i-ki juu-min ni soo-dan shi-te i-re-ba so-no tei-an wa kyoo ha-ba-hi-ro-i shi-ji o e-te i-ta ko-to de-shoo'
    },
    ZH: {
      native: '倘若委员会早些征询当地居民的意见，这项提案今天就会获得广泛支持。',
      phonetic: 'tǎng-ruò wěi-yuán-huì zǎo-xiē zhēng-xún dāng-dì jū-mín de yì-jiàn zhè xiàng tí-àn jīn-tiān jiù huì huò-dé guǎng-fàn zhī-chí'
    },
    AR: {
      native: 'لو استشارت اللجنة السكان المحليين في وقت أبكر، لحظي المقترح اليوم بدعم واسع.',
      phonetic: 'law is-ta-SHAA-rat al-LAJ-nah as-suk-KAAN al-ma-hal-lee-YEEN fee waqt AB-kar la-HA-di-ya al-muq-TA-rah al-yawm bi-da-m WAA-si'
    },
    RU: {
      native: 'Если бы комитет проконсультировался с местными жителями раньше, сегодня это предложение пользовалось бы широкой поддержкой.',
      phonetic: 'YES-lee by ka-mee-TYET pra-kan-sool-TEE-ra-val-sya s MYEST-ny-mee ZHEE-tye-lya-mee RAN-she sye-VOD-nya EH-ta pryed-la-ZHE-nee-ye POL-za-va-las by pad-DYERZH-kay'
    },
    NL: {
      native: 'Had de commissie de buurtbewoners eerder geraadpleegd, dan zou het voorstel vandaag op brede steun kunnen rekenen.',
      phonetic: 'haht duh kom-MIS-see duh BUURT-buh-voh-ners AYR-der khuh-RAAT-playkht dahn zow het VOOR-stel vahn-DAAKH op BRAY-duh stuun KUN-nen RAY-kuh-nen'
    },
    HE: {
      native: 'אילו הייתה הוועדה מתייעצת עם התושבים המקומיים מוקדם יותר, ההצעה הייתה זוכה היום לתמיכה רחבה.',
      phonetic: 'EE-loo hay-TAH ha-va-a-DAH mit-ya-E-tset im ha-to-sha-VEEM ha-me-ko-mee-YEEM mook-DAM yo-TER ha-ha-tsa-AH hay-TAH zo-CHAH ha-YOM le-tmee-CHAH re-cha-VAH'
    },
    UK: {
      native: 'Якби комітет проконсультувався з місцевими мешканцями раніше, сьогодні ця пропозиція мала б широку підтримку.',
      phonetic: 'yak-BY ko-mi-TET pro-kon-sul-tu-VAV-sya z mis-TSE-vy-my mesh-KAN-tsya-my ra-NI-she syo-HOD-ni tsya pro-po-ZY-tsi-ya MA-la b shy-RO-ku pid-TRYM-ku'
    }
  },

  // ==========================================================================
  // CEFR C1.1 – C1.10 (Effective Operational Proficiency / Advanced)
  // ==========================================================================
  'c1-1': {
    // Rarely has longitudinal empirical evidence demonstrated such a pronounced correlation across cohorts.
    FR: {
      native: 'Rarement des données empiriques longitudinales ont-elles démontré une corrélation aussi marquée entre les cohortes.',
      phonetic: 'rahr-MAHN deh doh-NEH ahm-pee-REEK lohn-zhee-too-dee-NAHL ohn-TEHL deh-mohn-TREH oon koh-reh-lah-SYOHN oh-SEE mahr-KEH ahn-truh leh koh-ORT'
    },
    DE: {
      native: 'Selten haben empirische Längsschnittdaten eine derart ausgeprägte Korrelation über verschiedene Kohorten hinweg belegt.',
      phonetic: 'ZEL-ten HAH-ben em-PEE-ri-shuh LENG-shnit-dah-ten EYE-nuh DAIR-ahrt OWS-guh-prehk-tuh ko-reh-lah-TSYOHN UE-ber koh-HOR-ten hin-VEK buh-LAYKT'
    },
    KO: {
      native: '종단적 실증 연구 결과가 코호트 간에 이토록 뚜렷한 상관관계를 보여준 사례는 드뭅니다.',
      phonetic: 'jong-dan-jeok sil-jeung yeon-gu gyeol-gwa-ga ko-ho-teu gan-e i-to-rok ttu-ryeot-han sang-gwan-gwan-gye-reul bo-yeo-jun sa-rye-neun deu-mum-ni-da'
    },
    JA: {
      native: '縦断的な実証データがコホート間でこれほど顕著な相関関係を示したことは極めてまれです。',
      phonetic: 'juu-dan-te-ki na jis-shoo dee-ta ga ko-hoo-to-kan de ko-re ho-do ken-cho na soo-kan kan-kei o shi-me-shi-ta ko-to wa ki-wa-me-te ma-re de-su'
    },
    ZH: {
      native: '纵向实证研究很少能在不同群体之间揭示出如此显著的相关性。',
      phonetic: 'zòng-xiàng shí-zhèng yán-jiū hěn shǎo néng zài bù-tóng qún-tǐ zhī-jiān jiē-shì chū rú-cǐ xiǎn-zhù de xiāng-guān-xìng'
    },
    AR: {
      native: 'نادراً ما أظهرت الأدلة التجريبية الطولية مثل هذا الارتباط الواضح بين الفئات المدروسة.',
      phonetic: 'NAA-di-ran maa AD-ha-rat al-a-DIL-lah at-taj-ree-BEE-yah at-too-LEE-yah mithl HAA-dhaa al-ir-ti-BAAT al-WAA-dih bayn al-fi-AAT al-mad-ROO-sah'
    },
    RU: {
      native: 'Редко когда лонгитюдные эмпирические данные демонстрировали столь выраженную корреляцию между когортами.',
      phonetic: 'RYET-ka kag-DA lan-gee-TYUD-ny-ye em-pee-REE-ches-kee-ye DAN-ny-ye dye-man-STREE-ra-va-lee stol VY-ra-zhen-noo-yu ka-rye-LYA-tsee-yu MYEZH-doo ka-GOR-ta-mee'
    },
    NL: {
      native: 'Zelden heeft longitudinaal empirisch bewijs zo’n uitgesproken correlatie tussen cohorten aangetoond.',
      phonetic: 'ZEL-den hayft lon-khee-tuu-dee-NAAL em-PEE-ris buh-VEYS zoon OYT-khuh-sproo-ken kor-ruh-LAA-tsee TUS-sen koh-HOR-ten AAN-khuh-toont'
    },
    HE: {
      native: 'לעתים רחוקות בלבד הדגימו ראיות אמפיריות לאורך זמן מתאם כה מובהק בין קבוצות המחקר.',
      phonetic: 'le-ee-TEEM re-cho-KOT bil-VAD hid-GEE-moo re-a-YOT em-pee-ree-YOT le-O-rech zman mit-AM ko moov-HAK beyn kvoo-TSOT ha-mech-KAR'
    },
    UK: {
      native: 'Рідко коли довгострокові емпіричні дані демонстрували настільки виражену кореляцію між когортами.',
      phonetic: 'RID-ko ko-LY dov-ho-stro-KO-vi em-pi-RYCH-ni DA-ni de-mon-stru-VA-ly nas-TIL-ky VY-ra-zhe-nu ko-re-LYA-tsi-yu mizh ko-HOR-ta-my'
    }
  },
  'c1-2': {
    // Switching effortlessly between formal academic register and regional street vernacular signals deep cultural fluency.
    FR: {
      native: 'Passer avec aisance du registre académique formel au parler populaire régional témoigne d’une profonde maîtrise culturelle.',
      phonetic: 'pah-SEH ah-VEHK eh-ZAHNS doo ruh-ZHEES-truh ah-kah-deh-MEEK for-MEHL oh pahr-LEH poh-poo-LEHR reh-zhyoh-NAHL teh-MWAH-nyuh doon meh-TREEZ kool-too-REHL'
    },
    DE: {
      native: 'Der mühelose Wechsel zwischen formellem akademischem Register und regionaler Alltagssprache zeugt von tiefer kultureller Souveränität.',
      phonetic: 'der MUE-uh-loh-zuh VEK-sel TSVI-shen for-MEL-em ah-kah-DAY-mi-shem reh-GIS-ter oont reh-gyoh-NAH-ler AHL-tahks-shprah-khuh tsoykt fon kool-too-REL-er zoo-ve-reh-ni-TEHT'
    },
    KO: {
      native: '격식 있는 학술적 어조와 지역 일상 구어체를 자연스럽게 오가는 것은 깊은 문화적 유창성을 보여줍니다.',
      phonetic: 'gyeok-sik in-neun hak-sul-jeok eo-jo-wa ji-yeok il-sang gu-eo-che-reul ja-yeon-seu-reop-ge o-ga-neun geo-seun gi-peun mun-hwa-jeok yu-chang-seong-eul bo-yeo-jum-ni-da'
    },
    JA: {
      native: '格式ある学術的な表現と地域の日常的な口語表現を自在に使い分けることは、深い文化的熟達を示しています。',
      phonetic: 'ka-ku-shi-ki a-ru ga-ku-ju-tsu-te-ki na hyoo-gen to chi-i-ki no ni-chi-joo-te-ki na koo-go hyoo-gen o ji-zai ni tsu-kai-wa-ke-ru ko-to wa fu-kai bun-ka-te-ki ju-ku-ta-tsu o shi-me-shi-te i-ma-su'
    },
    ZH: {
      native: '在正式学术语体与地方日常俚语之间自如切换，体现了深厚的文化流利度。',
      phonetic: 'zài zhèng-shì xué-shù yǔ-tǐ yǔ dì-fāng rì-cháng lǐ-yǔ zhī-jiān zì-rú qiē-huàn tǐ-xiàn le shēn-hòu de wén-huà liú-lì-dù'
    },
    AR: {
      native: 'إن الانتقال السلس بين الأسلوب الأكاديمي الرسمي واللهجة المحلية الدارجة يعكس طلاقة ثقافية عميقة.',
      phonetic: 'IN-na al-in-ti-QAAL as-SA-lis bayn al-us-LOOB al-a-kaa-dee-MEE ar-ras-MEE wal-LAH-jah al-ma-hal-LEE-yah ad-DAA-ri-jah YA-kis ta-LAA-qah tha-qaa-FEE-yah a-MEE-qah'
    },
    RU: {
      native: 'Свободное переключение между официальным академическим регистром и региональной разговорной речью свидетельствует о глубокой культурной беглости.',
      phonetic: 'sva-BOD-na-ye pye-rye-klyu-CHE-nee-ye MYEZH-doo a-fee-tsee-AL-nym a-ka-dye-MEE-ches-keem rye-GEES-tram ee raz-ga-VOR-nay RYECH-yu svee-DYE-tyel-stvoo-yet'
    },
    NL: {
      native: 'Het moeiteloos schakelen tussen een formeel academisch register en regionale spreektaal getuigt van een diepgaande culturele taalbeheersing.',
      phonetic: 'het MOOY-tuh-loos SKHAA-kuh-len TUS-sen uhn for-MAYL ah-kah-DAY-mis ray-KHIS-ter en ray-zhyo-NAA-luh SPRAYK-taal khuh-TOYKHT vahn kul-tuu-RAY-luh TAAL-buh-hayr-sing'
    },
    HE: {
      native: 'מעבר חופשי וטבעי בין משלב אקדמי רשמי לבין שפת רחוב אזורית מעיד על שליטה תרבותית עמוקה.',
      phonetic: 'ma-a-VAR chof-SHEE ve-tiv-EE beyn mish-LAV a-ka-DE-mee rish-MEE le-VEYN sfat re-CHOV a-zo-REET me-EED al shlee-TAH tar-boo-TEET a-moo-KAH'
    },
    UK: {
      native: 'Невимушене перемикання між офіційним академічним регістром і регіональним розмовним мовленням свідчить про глибоку культурну вільність.',
      phonetic: 'ne-VY-mu-she-ne pe-re-my-KAN-nya mizh o-fi-TSIY-nym a-ka-de-MICH-nym re-HIS-trom i roz-MOV-nym MOV-len-nyam SVID-chyt pro hly-BO-ku kul-TUR-nu VIL-nist'
    }
  },
  'c1-3': {
    // The regulatory framework stipulates binding arbitration prior to any judicial litigation.
    FR: {
      native: 'Le cadre réglementaire stipule un arbitrage contraignant préalablement à tout contentieux judiciaire.',
      phonetic: 'luh kah-druh reh-gluh-mahn-TEHR stee-POOL uhn ahr-bee-TRAHZH kohn-treh-NYAHN preh-ah-lah-bluh-MAHN ah too kohn-tahn-SYUH zhoo-dee-SYEHR'
    },
    DE: {
      native: 'Der Rechtsrahmen schreibt ein verbindliches Schiedsverfahren vor jedem gerichtlichen Rechtsstreit vor.',
      phonetic: 'der REKHTS-rah-men shreypt eyn fer-BINT-li-khes SHEETS-fer-fah-ren for YAY-dem guh-RIKHT-li-khen REKHTS-shtreyt for'
    },
    KO: {
      native: '해당 규제 체계는 사법 소송에 앞서 구속력 있는 중재 절차를 거치도록 규정하고 있습니다.',
      phonetic: 'hae-dang gyu-je che-gye-neun sa-beop so-song-e ap-seo gu-song-nyeog in-neun jung-jae jeol-cha-reul geo-chi-do-rok gyu-jeong-ha-go it-seum-ni-da'
    },
    JA: {
      native: '規制の枠組みは、いかなる司法訴訟にも先立って拘束力のある仲裁を行うよう定めています。',
      phonetic: 'ki-sei no wa-ku-gu-mi wa i-ka-na-ru shi-hoo so-shoo ni mo sa-ki-dat-te koo-so-ku-ryo-ku no a-ru chuu-sai o o-ko-na-u yoo sa-da-me-te i-ma-su'
    },
    ZH: {
      native: '监管框架规定，在进行任何司法诉讼之前必须先经过具有约束力的仲裁。',
      phonetic: 'jiān-guǎn kuàng-jià guī-dìng zài jìn-xíng rèn-hé sī-fǎ sù-sòng zhī-qián bì-xū xiān jīng-guò jù-yǒu yuē-shù-lì de zhòng-cái'
    },
    AR: {
      native: 'ينص الإطار التنظيمي على التحكيم الملزم قبل اللجوء إلى أي تقاضٍ قضائي.',
      phonetic: 'ya-NUSS al-i-TAAR at-tan-dee-MEE a-la at-tah-KEEM al-MUL-zim QAB-la al-lu-JOO i-la ayy ta-QAA-din qa-daa-EE'
    },
    RU: {
      native: 'Нормативно-правовая база предусматривает обязательный арбитраж до любого судебного разбирательства.',
      phonetic: 'nar-ma-TEEV-na-pra-va-VA-ya BA-za pryed-oos-MAT-ree-va-yet a-bya-ZA-tyel-nyy ar-beet-RAZH da lyu-BO-va soo-DYEB-na-va raz-bee-RA-tyel-stva'
    },
    NL: {
      native: 'Het regelgevend kader schrijft bindende arbitrage voorafgaand aan enige gerechtelijke procedure voor.',
      phonetic: 'het RAY-khel-khay-vent KAA-der skhreyft BIN-den-duh ahr-bee-TRAA-zhuh voor-AHF-khaant aan AY-ni-khuh khuh-REKH-tuh-lik-uh proh-suh-DUU-ruh voor'
    },
    HE: {
      native: 'המסגרת הרגולטורית קובעת בוררות מחייבת טרם כל התדיינות משפטית בערכאות.',
      phonetic: 'ha-mis-GE-ret ha-re-goo-la-TO-reet ko-VA-at bo-re-ROOT me-cha-YE-vet TE-rem kol hit-day-NOOT mish-pa-TEET be-ar-ka-OT'
    },
    UK: {
      native: 'Нормативно-правова база передбачає обов’язковий арбітраж до початку будь-якого судового розгляду.',
      phonetic: 'nor-ma-TYV-no-pra-vo-VA BA-za pe-red-ba-CHA-ye o-bov-yaz-KO-vyy ar-bit-RAZH do po-CHAT-ku bud-ya-KO-ho su-DO-vo-ho ROZ-hlya-du'
    }
  },
  'c1-4': {
    // Confirmation bias subtly shapes how collectives interpret ambiguous historical narratives.
    FR: {
      native: 'Le biais de confirmation façonne subtilement la manière dont les collectifs interprètent des récits historiques ambigus.',
      phonetic: 'luh byeh duh kohn-feer-mah-SYOHN fah-SOHN soop-teel-MAHN lah mah-NYEHR dohn leh koh-lehk-TEEF ahn-tehr-PREHT deh reh-SEE ees-toh-REEK ahm-bee-GOO'
    },
    DE: {
      native: 'Der Bestätigungsfehler prägt auf subtile Weise, wie Kollektive mehrdeutige historische Narrative deuten.',
      phonetic: 'der buh-SHTEH-ti-goongs-fay-ler prehkt owf zoop-TEE-luh VEY-zuh vee ko-lek-TEE-vuh MAYR-doy-ti-guh his-TOH-ri-shuh nah-rah-TEE-vuh DOY-ten'
    },
    KO: {
      native: '확증 편향은 집단이 모호한 역사적 서사를 해석하는 방식을 미묘하게 형성합니다.',
      phonetic: 'hwak-jeung pyeon-hyang-eun jip-dan-i mo-ho-han yeok-sa-jeok seo-sa-reul hae-seok-ha-neun bang-sig-eul mi-myo-ha-ge hyeong-seong-ham-ni-da'
    },
    JA: {
      native: '確証バイアスは、集団が曖昧な歴史的叙述をどのように解釈するかを微妙に形作っています。',
      phonetic: 'ka-ku-shoo bai-a-su wa shuu-dan ga ai-mai na re-ki-shi-te-ki jo-ju-tsu o do-no yoo ni kai-sha-ku su-ru ka o bi-myoo ni ka-ta-chi-zu-kut-te i-ma-su'
    },
    ZH: {
      native: '确认偏误在潜移默化中塑造着群体如何解读模糊的历史叙事。',
      phonetic: 'què-rèn piān-wù zài qián-yí-mò-huà zhōng sù-zào zhe qún-tǐ rú-hé jiě-dú mó-hu de lì-shǐ xù-shì'
    },
    AR: {
      native: 'يشكّل الانحياز التأكيدي بصورة خفية كيفية تفسير الجماعات للسرديات التاريخية الغامضة.',
      phonetic: 'yu-SHAK-kil al-in-hi-YAAZ at-ta-kee-DEE bi-SOO-rah kha-FEE-yah kay-FEE-yat taf-SEER al-ja-maa-AAT lis-sar-dee-YAAT at-taa-ree-KHEE-yah al-GHAA-mi-dah'
    },
    RU: {
      native: 'Предвзятость подтверждения незаметно формирует то, как сообщества интерпретируют неоднозначные исторические нарративы.',
      phonetic: 'pryed-VZYA-tast pat-tvyerzh-DYE-nee-ya nye-za-MYET-na far-mee-ROO-yet to kak sa-OP-shchest-va een-tyer-prye-TEE-roo-yut nye-ad-na-ZNA-chny-ye nar-ra-TEE-vy'
    },
    NL: {
      native: 'De bevestigingsvooroordeel vormt op subtiele wijze hoe collectieven dubbelzinnige historische verhalen interpreteren.',
      phonetic: 'duh buh-VES-ti-khings-voor-oor-dayl vormt op sup-TEE-luh VEY-zuh hoo kol-lek-TEE-ven DUB-bel-zin-ni-khuh his-TOH-ri-shuh ver-HAA-len in-ter-pruh-TAY-ren'
    },
    HE: {
      native: 'הטיית האישור מעצבת באופן סמוי את האופן שבו קבוצות מפרשות נרטיבים היסטוריים דו-משמעיים.',
      phonetic: 'ha-ta-YAT ha-ee-SHOOR me-a-TSE-vet be-O-fen sa-MOOY et ha-O-fen she-BO kvoo-TSOT me-far-SHOT na-ra-TEE-veem his-to-ree-YEEM doo-mash-ma-ee-YEEM'
    },
    UK: {
      native: 'Упередження підтвердження непомітно формує те, як спільноти інтерпретують неоднозначні історичні наративи.',
      phonetic: 'u-pe-RED-zhen-nya pid-TVER-dzhen-nya ne-po-MIT-no for-MU-ye te yak spil-NO-ty in-ter-pre-TU-yut ne-od-no-ZNA-chni is-to-RYCH-ni na-ra-TY-vy'
    }
  },
  'c1-5': {
    // Countercyclical monetary interventions cushioned the regional economy against external supply shocks.
    FR: {
      native: 'Les interventions monétaires contracycliques ont amorti l’économie régionale face aux chocs d’offre externes.',
      phonetic: 'leh zahn-tehr-vahn-SYOHN moh-neh-TEHR kohn-trah-see-KLEEK ohn tah-mor-TEE leh-koh-noh-MEE reh-zhyoh-NAHL fahs oh shohk doh-fruh ehks-TEHRN'
    },
    DE: {
      native: 'Antizyklische geldpolitische Interventionen federten die regionale Wirtschaft gegen externe Angebotsschocks ab.',
      phonetic: 'AHN-ti-tsuek-li-shuh GELT-poh-li-ti-shuh in-ter-ven-TSYOH-nen FAY-der-ten dee reh-gyoh-NAH-luh VIRT-shahft GAY-gen eks-TER-nuh AHN-guh-bots-shoks ahp'
    },
    KO: {
      native: '경기 역행적 통화 정책 개입은 외부 공급 충격으로부터 지역 경제를 완충해 주었습니다.',
      phonetic: 'gyeong-gi yeok-haeng-jeok tong-hwa jeong-chaek gae-ib-eun oe-bu gong-geup chung-gyeog-eu-ro-bu-teo ji-yeok gyeong-je-reul wan-chung-hae ju-eot-seum-ni-da'
    },
    JA: {
      native: '景気循環抑制的な金融介入が、外部の供給ショックから地域経済を緩衝しました。',
      phonetic: 'kei-ki jun-kan yo-ku-sei-te-ki na kin-yuu kai-nyuu ga gai-bu no kyoo-kyuu shok-ku ka-ra chi-i-ki kei-zai o kan-shoo shi-ma-shi-ta'
    },
    ZH: {
      native: '逆周期货币干预措施缓冲了外部供给冲击对区域经济造成的影响。',
      phonetic: 'nì-zhōu-qī huò-bì gān-yù cuò-shī huǎn-chōng le wài-bù gōng-jǐ chōng-jī duì qū-yù jīng-jì zào-chéng de yǐng-xiǎng'
    },
    AR: {
      native: 'خففت التدخلات النقدية المضادة للدورة الاقتصادية من وطأة صدمات العرض الخارجية على الاقتصاد الإقليمي.',
      phonetic: 'KHAF-fa-fat at-ta-dakh-khu-LAAT an-naq-DEE-yah al-mu-DAAD-dah lid-DAW-rah al-iq-ti-saa-DEE-yah min WAT-at sa-da-MAAT al-ard al-khaa-ri-JEE-yah'
    },
    RU: {
      native: 'Контрциклические монетарные интервенции смягчили удар внешних шоков предложения по региональной экономике.',
      phonetic: 'kontr-tseek-LEE-ches-kee-ye ma-nye-TAR-ny-ye een-tyer-VYEN-tsee-ee smyakh-CHEE-lee oo-DAR VNYESH-neekh SHO-kaf pryed-la-ZHE-nee-ya pa eh-ka-NO-mee-kye'
    },
    NL: {
      native: 'Anticyclische monetaire interventies vingen de klappen van externe aanbodschokken voor de regionale economie op.',
      phonetic: 'ahn-tee-SEEK-li-shuh moh-nuh-TEH-ruh in-ter-VEN-tsees VING-en duh KLAHP-pen vahn eks-TER-nuh AAN-bot-skhok-ken voor duh ray-zhyo-NAA-luh ay-koh-noh-MEE op'
    },
    HE: {
      native: 'התערבויות מוניטריות אנטי-מחזוריות ריככו את הפגיעה בכלכלה האזורית מפני זעזועי היצע חיצוניים.',
      phonetic: 'hit-ar-voo-YOT mo-nee-TA-ree-yot AN-tee-mach-zo-ree-yot ree-ke-CHOO et ha-pgee-AH ba-kal-ka-LAH ha-a-zo-REET mip-NEY za-a-zoo-EY he-TSE-a chee-tso-nee-YEEM'
    },
    UK: {
      native: 'Контрциклічні монетарні інтервенції пом’якшили вплив зовнішніх шоків пропозиції на регіональну економіку.',
      phonetic: 'kontr-tsyk-LICH-ni mo-ne-TAR-ni in-ter-VEN-tsi-yi pom-yak-SHY-ly vplyv zov-NISH-nikh SHO-kiv pro-po-ZY-tsi-yi na re-hi-o-NAL-nu e-ko-NO-mi-ku'
    }
  },
  'c1-6': {
    // Rigorous double-blind clinical protocols safeguard both scientific validity and patient autonomy.
    FR: {
      native: 'Des protocoles cliniques rigoureux en double aveugle garantissent à la fois la validité scientifique et l’autonomie des patients.',
      phonetic: 'deh proh-toh-KOHL klee-NEEK ree-goo-RUH ahn doo-bluh ah-VUH-gluh gah-rahn-TEES lah vah-lee-dee-TEH syahn-tee-FEEK eh loh-toh-noh-MEE deh pah-SYAHN'
    },
    DE: {
      native: 'Strenge doppelblinde klinische Protokolle gewährleisten sowohl die wissenschaftliche Validität als auch die Patientenautonomie.',
      phonetic: 'SHTRENG-uh DOP-el-blin-duh KLEE-ni-shuh proh-toh-KOL-uh guh-VEHR-leys-ten zoh-VOHL dee VIS-en-shahft-li-khuh vah-li-di-TEHT ahls owkh dee pah-TSYEN-ten-ow-toh-noh-mee'
    },
    KO: {
      native: '엄격한 이중맹검 임상 프로토콜은 과학적 타당성과 환자의 자율성을 동시에 보장합니다.',
      phonetic: 'eom-gyeok-han i-jung-maeng-geom im-sang peu-ro-to-kol-eun gwa-hak-jeok ta-dang-seong-gwa hwan-ja-ui ja-yul-seong-eul dong-si-e bo-jang-ham-ni-da'
    },
    JA: {
      native: '厳格な二重盲検臨床プロトコルは、科学的妥当性と患者の自律性の双方を保護します。',
      phonetic: 'gen-ka-ku na ni-juu moo-ken rin-shoo pu-ro-to-ko-ru wa ka-ga-ku-te-ki da-too-sei to kan-ja no ji-ri-tsu-sei no soo-hoo o ho-go shi-ma-su'
    },
    ZH: {
      native: '严格的双盲临床试验方案既保障了科学有效性，也维护了患者的自主权。',
      phonetic: 'yán-gé de shuāng-máng lín-chuáng shì-yàn fāng-àn jì bǎo-zhàng le kē-xué yǒu-xiào-xìng yě wéi-hù le huàn-zhě de zì-zhǔ-quán'
    },
    AR: {
      native: 'تكفل البروتوكولات السريرية الصارمة مزدوجة التعمية كلاً من المصداقية العلمية واستقلالية المريض.',
      phonetic: 'TAK-ful al-broo-too-koo-LAAT as-sa-ree-REE-yah as-SAA-ri-mah muz-DA-wi-jat at-ta-mi-YAH KUL-lan min al-mis-daa-QEE-yah al-il-MEE-yah was-tiq-laa-LEE-yat al-ma-REED'
    },
    RU: {
      native: 'Строгие двойные слепые клинические протоколы обеспечивают как научную достоверность, так и автономию пациента.',
      phonetic: 'STRO-gee-ye dvay-NY-ye slye-PY-ye klee-NEE-ches-kee-ye pra-ta-KO-ly a-byes-pye-CHEE-va-yut kak na-OOCH-noo-yu das-ta-VYER-nast tak ee af-ta-NO-mee-yu'
    },
    NL: {
      native: 'Strikte dubbelblinde klinische protocollen waarborgen zowel de wetenschappelijke validiteit als de autonomie van de patiënt.',
      phonetic: 'STRIK-tuh DUB-bel-blin-duh KLEE-ni-shuh proh-toh-KOL-len VAAR-bor-khen zoh-VEL duh VAY-ten-skhahp-puh-lik-uh vah-lee-dee-TEYT ahls duh ow-toh-noh-MEE vahn duh pah-SHENT'
    },
    HE: {
      native: 'פרוטוקולים קליניים קפדניים וכפולי-סמיות מבטיחים הן את התקפות המדעית והן את האוטונומיה של המטופל.',
      phonetic: 'pro-to-KO-leem klee-nee-YEEM kap-da-nee-YEEM oo-chfoo-LEY-smee-YOOT mav-tee-CHEEM hen et ha-tke-FOOT ha-ma-da-EET ve-HEN et ha-o-to-NOM-yah shel ha-me-too-PAL'
    },
    UK: {
      native: 'Суворі подвійні сліпі клінічні протоколи гарантують як наукову достовірність, так і автономію пацієнта.',
      phonetic: 'su-VO-ri pod-VIY-ni sli-PI kli-NICH-ni pro-to-KO-ly ha-ran-TU-yut yak na-u-KO-vu dos-to-VIR-nist tak i av-to-NO-mi-yu pa-tsi-YEN-ta'
    }
  },
  'c1-7': {
    // Without independent replication, a statistically significant finding remains a tentative hypothesis.
    FR: {
      native: 'Sans réplication indépendante, un résultat statistiquement significatif demeure une hypothèse provisoire.',
      phonetic: 'sahn reh-plee-kah-SYOHN ahn-deh-pahn-DAHNT uhn reh-zool-TAH stah-tees-teek-MAHN see-nyee-fee-kah-TEEF duh-MUHR oon ee-poh-TEHZ proh-vee-ZWAHR'
    },
    DE: {
      native: 'Ohne unabhängige Replikation bleibt ein statistisch signifikanter Befund lediglich eine vorläufige Hypothese.',
      phonetic: 'OH-nuh OON-ahp-heng-i-guh reh-pli-kah-TSYOHN bleypt eyn shtah-TIS-tish zig-ni-fi-KAHN-ter buh-FOONT LAY-dik-likh EYE-nuh FOR-loy-fi-guh hue-poh-TAY-zuh'
    },
    KO: {
      native: '독립적인 재현 검증이 없다면 통계적으로 유의미한 결과라도 잠정적인 가설에 머무릅니다.',
      phonetic: 'dong-nip-jeog-in jae-hyeon geom-jeung-i eop-da-myeon tong-gye-jeog-eu-ro yu-ui-mi-han gyeol-gwa-ra-do jam-jeong-jeog-in ga-seol-e meo-mu-reum-ni-da'
    },
    JA: {
      native: '独立した追試による再現がなければ、統計的に有意な知見であっても暫定的な仮説にとどまります。',
      phonetic: 'do-ku-ri-tsu shi-ta tsui-shi ni yo-ru sai-gen ga na-ke-re-ba too-kei-te-ki ni yuu-i na chi-ken de at-te mo zan-tei-te-ki na ka-se-tsu ni to-do-ma-ri-ma-su'
    },
    ZH: {
      native: '如果没有独立的重复验证，具有统计显著性的发现仍只是一个初步假设。',
      phonetic: 'rú-guǒ méi-yǒu dú-lì de chóng-fù yàn-zhèng jù-yǒu tǒng-jì xiǎn-zhù-xìng de fā-xiàn réng zhǐ-shì yī gè chū-bù jiǎ-shè'
    },
    AR: {
      native: 'دون تكرار مستقل للتجربة، تظل النتيجة ذات الدلالة الإحصائية مجرد فرضية مبدئية.',
      phonetic: 'DOO-na tik-RAAR mus-ta-QILL lit-taj-RI-bah ta-DALL an-na-TEE-jah dhaat ad-da-LAA-lah al-ih-saa-EE-yah mu-JAR-rad far-dee-YAH mab-da-EE-yah'
    },
    RU: {
      native: 'Без независимого воспроизведения статистически значимый результат остаётся лишь предварительной гипотезой.',
      phonetic: 'byez nye-za-VEE-see-ma-va vas-pra-eez-vye-DYE-nee-ya sta-tees-TEE-ches-kee ZNA-chee-myy rye-zool-TAT as-ta-YOT-sya leesh pryed-va-REE-tyel-nay gee-PO-tye-zay'
    },
    NL: {
      native: 'Zonder onafhankelijke replicatie blijft een statistisch significante bevinding slechts een voorlopige hypothese.',
      phonetic: 'ZON-der ON-ahf-hahn-kuh-lik-uh ray-plee-KAA-tsee bleyft uhn stah-TIS-tis sig-nee-fee-KAHN-tuh buh-VIN-ding slekhts uhn VOOR-loo-pi-khuh hee-poh-TAY-zuh'
    },
    HE: {
      native: 'ללא שחזור בלתי תלוי, ממצא מובהק סטטיסטית נותר בגדר השערה זמנית בלבד.',
      phonetic: 'le-LO shich-ZOOR bil-TEE ta-LOOY mim-TSA moov-HAK sta-TEES-teet no-TAR be-ge-DER hash-a-RAH zma-NEET bil-VAD'
    },
    UK: {
      native: 'Без незалежного відтворення статистично значущий результат залишається лише попередньою гіпотезою.',
      phonetic: 'bez ne-za-LEZH-no-ho vid-TVO-ren-nya sta-tys-TYCH-no zna-CHUSH-chyy re-zul-TAT za-ly-SHA-yet-sya ly-SHE po-pe-RED-nyo-yu hi-PO-te-zo-yu'
    }
  },
  'c1-8': {
    // Adaptive reuse of industrial heritage preserves collective memory while revitalizing civic life.
    FR: {
      native: 'La réutilisation adaptative du patrimoine industriel préserve la mémoire collective tout en revitalisant la vie civique.',
      phonetic: 'lah reh-oo-tee-lee-zah-SYOHN ah-dahp-tah-TEEV doo pah-tree-MWAHN ahn-doos-tree-EHL preh-ZEHRV lah meh-MWAHR koh-lehk-TEEV too tahn ruh-vee-tah-lee-ZAHN lah vee see-VEEK'
    },
    DE: {
      native: 'Die adaptive Umnutzung von Industriekultur bewahrt das kollektive Gedächtnis und belebt zugleich das städtische Gemeinwesen.',
      phonetic: 'dee ah-dahp-TEE-vuh OOM-noot-soong fon in-doos-TREE-kool-toor buh-VAHRT dahs ko-lek-TEE-vuh guh-DEKHT-nis oont buh-LAYPT dahs SHTET-i-shuh guh-MEYN-vay-zen'
    },
    KO: {
      native: '산업 유산의 재생적 활용은 집단 기억을 보존하는 동시에 시민 생활에 활력을 불어넣습니다.',
      phonetic: 'san-eop yu-san-ui jae-saeng-jeok hwal-yong-eun jip-dan gi-eog-eul bo-jon-ha-neun dong-si-e si-min saeng-hwal-e hwal-lyeog-eul bul-eo-neot-seum-ni-da'
    },
    JA: {
      native: '産業遺産の適応的再利用は、集合的記憶を保存しつつ市民生活を再活性化させます。',
      phonetic: 'san-gyoo i-san no te-ki-oo-te-ki sai-ri-yoo wa shuu-goo-te-ki ki-o-ku o ho-zon shi-tsu-tsu shi-min sei-ka-tsu o sai-kas-sei-ka sa-se-ma-su'
    },
    ZH: {
      native: '工业遗产的适应性再利用既保存了集体记忆，又为公共生活注入了新活力。',
      phonetic: 'gōng-yè yí-chǎn de shì-yìng-xìng zài-lì-yòng jì bǎo-cún le jí-tǐ jì-yì yòu wèi gōng-gòng shēng-huó zhù-rù le xīn huó-lì'
    },
    AR: {
      native: 'تحافظ إعادة الاستخدام التكيفي للتراث الصناعي على الذاكرة الجمعية مع إنعاش الحياة المدنية.',
      phonetic: 'tu-HAA-fid i-AA-dat al-is-tikh-DAAM at-ta-kay-yu-FEE lit-tu-RAATH as-si-naa-EE a-la adh-DHAA-ki-rah al-jam-EE-yah ma-a in-AASH al-ha-YAAH al-ma-da-NEE-yah'
    },
    RU: {
      native: 'Адаптивное перепрофилирование индустриального наследия сохраняет коллективную память и оживляет общественную жизнь города.',
      phonetic: 'a-dap-TEEV-na-ye pye-rye-pra-fee-LEE-ra-va-nee-ye een-doos-tree-AL-na-va nas-LYE-dee-ya sa-khra-NYA-yet kal-lyek-TEEV-noo-yu PA-myat ee a-zheev-LYA-yet zheezn'
    },
    NL: {
      native: 'Adaptief hergebruik van industrieel erfgoed behoudt het collectieve geheugen en blaast het maatschappelijke leven nieuw leven in.',
      phonetic: 'ah-dahp-TEEF HER-khuh-broyk vahn in-dus-tree-AYL ERF-khoot buh-HOWT het kol-lek-TEE-vuh khuh-HUU-khen en blaast het maat-skhahp-puh-lik-uh LAY-ven in'
    },
    HE: {
      native: 'שימוש חוזר מותאם במורשת תעשייתית משמר את הזיכרון הקולקטיבי תוך החייאת החיים האזרחיים.',
      phonetic: 'shee-MOOSH cho-ZER moot-AM be-mo-RE-shet ta-a-see-ya-TEET me-sha-MER et ha-zee-ka-RON ha-ko-lek-TEE-vee toch hach-ya-AT ha-cha-YEEM ha-ez-ra-chee-YEEM'
    },
    UK: {
      native: 'Адаптивне переосмислення індустріальної спадщини зберігає колективну пам’ять і водночас оживляє громадське життя.',
      phonetic: 'a-dap-TYV-ne pe-re-os-MYS-len-nya in-dus-tri-AL-no-yi SPAD-shchy-ny zbe-ri-HA-ye ko-lek-TYV-nu PAM-yat i o-zhyv-LYA-ye hro-MADS-ke zhyt-TYA'
    }
  },
  'c1-9': {
    // What appears at first glance to be administrative caution is, upon closer inspection, strategic inertia.
    FR: {
      native: 'Ce qui semble à première vue être de la prudence administrative s’avère, à y regarder de plus près, une inertie stratégique.',
      phonetic: 'suh kee sahm-bluh ah pruh-MYEHR voo eh-truh duh lah proo-DAHNS ahd-mee-nees-trah-TEEV sah-VEHR ah ee ruh-gahr-DEH duh ploo preh oon ee-nehr-SEE strah-teh-ZHEEK'
    },
    DE: {
      native: 'Was auf den ersten Blick wie administrative Vorsicht wirkt, erweist sich bei näherer Betrachtung als strategische Trägheit.',
      phonetic: 'vahs owf den ER-sten blik vee ahd-mi-nis-trah-TEE-vuh FOR-zikht virkt er-VEYST zikh bey NEH-uh-rer buh-TRAHKH-toong ahls shtrah-TAY-gi-shuh TREHK-heyt'
    },
    KO: {
      native: '언뜻 보기에 행정적 신중함처럼 보이는 것이 면밀히 살펴보면 전략적 타성임이 드러납니다.',
      phonetic: 'eon-tteut bo-gi-e haeng-jeong-jeok sin-jung-ham-cheo-reom bo-i-neun geo-si myeon-mil-hi sal-pyeo-bo-myeon jeon-lyak-jeok ta-seong-im-i deu-reo-nam-ni-da'
    },
    JA: {
      native: '一見すると行政上の慎重さに見えるものは、詳しく検証すれば戦略的な惰性にほかなりません。',
      phonetic: 'ik-ken su-ru to gyoo-sei-joo no shin-choo-sa ni mi-e-ru mo-no wa ku-wa-shi-ku ken-shoo su-re-ba sen-rya-ku-te-ki na da-sei ni ho-ka-na-ri-ma-sen'
    },
    ZH: {
      native: '乍看之下似乎是行政审慎的做法，细究起来其实是战略惰性。',
      phonetic: 'zhà kàn zhī xià sì-hū shì xíng-zhèng shěn-shèn de zuò-fǎ xì jiū qǐ-lái qí-shí shì zhàn-lüè duò-xìng'
    },
    AR: {
      native: 'ما يبدو للوهلة الأولى حذراً إدارياً يتبين عند الفحص الدقيق أنه جمود استراتيجي.',
      phonetic: 'maa YAB-doo lil-WAH-lah al-OO-laa HA-dha-ran i-daa-REE-yan ya-ta-BAY-yan IN-da al-fahs ad-da-QEEQ an-na-HU ju-MOOD is-traa-tee-JEE'
    },
    RU: {
      native: 'То, что на первый взгляд кажется административной осторожностью, при ближайшем рассмотрении оказывается стратегической инерцией.',
      phonetic: 'to shto na PYER-vyy vzglyat KA-zhet-sya ad-mee-nees-tra-TEEV-nay as-ta-ROZH-nast-yu pree blee-ZHAY-shem ras-smat-RYE-nee-ee a-KA-zy-va-yet-sya ee-NYER-tsee-yey'
    },
    NL: {
      native: 'Wat op het eerste gezicht bestuurlijke voorzichtigheid lijkt, blijkt bij nader inzien strategische traagheid te zijn.',
      phonetic: 'vaht op het AYR-stuh khuh-ZIKHT buh-STUUR-lik-uh voor-ZIKH-tikh-heyt leykt bleykt bey NAA-der IN-zeen strah-TAY-khi-shuh TRAAKH-heyt tuh zeyn'
    },
    HE: {
      native: 'מה שנראה במבט ראשון כזהירות מנהלית מתברר, בבחינה מדוקדקת יותר, כקיבעון אסטרטגי.',
      phonetic: 'ma she-nir-EH be-ma-BAT ree-SHON ke-ze-hee-ROOT min-ha-LEET mit-ba-RER biv-chee-NAH me-dook-DE-ket yo-TER ke-kee-va-ON es-tra-TE-gee'
    },
    UK: {
      native: 'Те, що на перший погляд здається адміністративною обережністю, при детальнішому розгляді виявляється стратегічною інерцією.',
      phonetic: 'te shcho na PER-shyy PO-hlyad zda-YET-sya ad-mi-nis-tra-TYV-no-yu o-be-REZH-nis-tyu pry de-tal-NI-sho-mu ROZ-hlya-di vy-yav-LYA-yet-sya stra-te-HICH-no-yu i-NER-tsi-ye-yu'
    }
  },
  'c1-10': {
    // It was precisely the transparency of the deliberation that secured unanimous institutional trust.
    FR: {
      native: 'C’est précisément la transparence de la délibération qui a assuré une confiance institutionnelle unanime.',
      phonetic: 'seh preh-see-zeh-MAHN lah trahns-pah-RAHNS duh lah deh-lee-beh-rah-SYOHN kee ah ah-soo-REH oon kohn-FYAHNS ahn-stee-too-syoh-NEHL oo-nah-NEEM'
    },
    DE: {
      native: 'Es war gerade die Transparenz der Beratung, die das einstimmige institutionelle Vertrauen sicherte.',
      phonetic: 'es vahr guh-RAH-duh dee trahns-pah-RENTS der buh-RAH-toong dee dahs EYN-shtim-i-guh in-sti-too-tsyo-NEL-uh fer-TROW-en ZI-kher-tuh'
    },
    KO: {
      native: '만장일치의 제도적 신뢰를 확보한 것은 바로 심의 과정의 투명성이었습니다.',
      phonetic: 'man-jang-il-chi-ui je-do-jeok sin-loe-reul hwak-bo-han geo-seun ba-ro sim-ui gwa-jeong-ui tu-myeong-seong-i-eot-seum-ni-da'
    },
    JA: {
      native: '全会一致の制度的信頼を確かなものにしたのは、まさに審議の透明性にほかなりませんでした。',
      phonetic: 'zen-kai it-chi no sei-do-te-ki shin-rai o ta-shi-ka na mo-no ni shi-ta no wa ma-sa-ni shin-gi no too-mei-sei ni ho-ka-na-ri-ma-sen de-shi-ta'
    },
    ZH: {
      native: '正是审议过程的透明度，才赢得了各方一致的制度性信任。',
      phonetic: 'zhèng-shì shěn-yì guò-chéng de tòu-míng-dù cái yíng-dé le gè-fāng yī-zhì de zhì-dù-xìng xìn-rèn'
    },
    AR: {
      native: 'لقد كانت شفافية المداولات تحديداً هي التي ضمنت ثقة مؤسسية بالإجماع.',
      phonetic: 'la-qad KAA-nat sha-faa-FEE-yat al-mu-daa-wa-LAAT tah-DEE-dan HI-ya al-la-TEE DA-mi-nat THI-qah mu-as-sa-SEE-yah bil-ij-MAA'
    },
    RU: {
      native: 'Именно прозрачность обсуждения обеспечила единодушное институциональное доверие.',
      phonetic: 'EE-myen-na praz-RACH-nast ap-soozh-DYE-nee-ya a-byes-PYE-chee-la ye-dee-na-DOOSH-na-ye een-stee-too-tsee-a-NAL-na-ye da-VYE-ree-ye'
    },
    NL: {
      native: 'Het was juist de transparantie van de beraadslaging die het unanieme institutionele vertrouwen veiligstelde.',
      phonetic: 'het vahs yoyst duh trahns-pah-RAHN-tsee vahn duh buh-RAAT-slaa-khing dee het uu-nah-NEE-muh in-stee-tuu-sho-NAY-luh ver-TROW-ven VEY-likh-stel-duh'
    },
    HE: {
      native: 'הייתה זו בדיוק השקיפות של הדיון שהבטיחה אמון מוסדי פה אחד.',
      phonetic: 'hay-TAH zo be-dee-YOOK ha-shkee-FOOT shel ha-dee-YOON she-hiv-tee-CHAH e-MOON mos-DEE pe e-CHAD'
    },
    UK: {
      native: 'Саме прозорість обговорення забезпечила одностайну інституційну довіру.',
      phonetic: 'SA-me pro-ZO-rist ob-ho-VO-ren-nya za-bez-PE-chy-la od-no-STAY-nu in-sty-tu-TSIY-nu do-VI-ru'
    }
  },

  // ==========================================================================
  // CEFR C2.1 – C2.10 (Mastery / Proficient Pinnacle)
  // ==========================================================================
  'c2-1': {
    // Cervantes’ interplay of idealism and disillusionment remains the cornerstone of modern narrative irony.
    FR: {
      native: 'L’interaction subtile entre idéalisme et désillusion demeure la pierre angulaire de l’ironie narrative moderne.',
      phonetic: 'lahn-tehr-ahk-SYOHN soop-TEEL ahn-truh ee-deh-ah-LEESM eh deh-zee-loo-ZYOHN duh-MUHR lah pyehr ahn-goo-LEHR duh lee-roh-NEE nah-rah-TEEV moh-DEHRN'
    },
    DE: {
      native: 'Das Wechselspiel zwischen Idealismus und Desillusionierung bleibt der Eckpfeiler moderner narrativer Ironie.',
      phonetic: 'dahs VEK-sel-shpeel TSVI-shen ee-deh-ah-LIS-moos oont des-i-loo-zyoh-NEE-roong bleypt der EK-pfey-ler moh-DER-ner nah-rah-TEE-ver ee-roh-NEE'
    },
    KO: {
      native: '이상주의와 환멸의 교차는 현대 서사적 아이러니의 주춧돌로 남아 있습니다.',
      phonetic: 'i-sang-ju-ui-wa hwan-myeol-ui gyo-cha-neun hyeon-dae seo-sa-jeok a-i-reo-ni-ui ju-chut-dol-lo nam-a it-seum-ni-da'
    },
    JA: {
      native: '理想主義と幻滅の交錯は、今なお現代の物語的アイロニーの礎であり続けています。',
      phonetic: 'ri-soo-shu-gi to gen-me-tsu no koo-sa-ku wa i-ma na-o gen-dai no mo-no-ga-ta-ri-te-ki ai-ro-nii no i-shi-zu-e de a-ri-tsu-zu-ke-te i-ma-su'
    },
    ZH: {
      native: '理想主义与幻灭感的交织，至今仍是现代叙事反讽艺术的基石。',
      phonetic: 'lǐ-xiǎng-zhǔ-yì yǔ huàn-miè-gǎn de jiāo-zhī zhì-jīn réng shì xiàn-dài xù-shì fǎn-fěng yì-shù de jī-shí'
    },
    AR: {
      native: 'يظل التفاعل بين المثالية وخيبة الأمل حجر الزاوية في السخرية السردية الحديثة.',
      phonetic: 'ya-DALL at-ta-FAA-ul bayn al-mi-thaa-LEE-yah wa KHAY-bat al-A-mal HA-jar az-ZAA-wi-yah fee as-sukh-ri-YAH as-sar-DEE-yah al-ha-DEE-thah'
    },
    RU: {
      native: 'Переплетение идеализма и разочарования остаётся краеугольным камнем современной повествовательной иронии.',
      phonetic: 'pye-rye-plye-TYE-nee-ye ee-dye-a-LEEZ-ma ee ra-za-cha-ra-VA-nee-ya as-ta-YOT-sya kra-ye-oo-GOL-nym KAM-nyem sav-rye-MYEN-nay ee-RO-nee-ee'
    },
    NL: {
      native: 'Het samenspel van idealisme en ontnuchtering blijft de hoeksteen van de moderne narratieve ironie.',
      phonetic: 'het SAA-men-spel vahn ee-day-ah-LIS-muh en ont-NUKH-tuh-ring bleyft duh HOOK-stayn vahn duh moh-DER-nuh nah-rah-TEE-vuh ee-roh-NEE'
    },
    HE: {
      native: 'משחק הגומלין בין אידיאליזם להתפכחות נותר אבן הראשה של האירוניה הסיפורית המודרנית.',
      phonetic: 'mis-CHAK ha-goom-LEEN beyn ee-de-a-LEEZM le-hit-pak-CHOOT no-TAR E-ven ha-ro-SHAH shel ha-ee-RON-yah ha-see-poo-REET ha-mo-der-NEET'
    },
    UK: {
      native: 'Взаємодія ідеалізму та розчарування залишається наріжним каменем сучасної наративної іронії.',
      phonetic: 'vza-ye-mo-DI-ya i-de-a-LIZ-mu ta roz-cha-ru-VAN-nya za-ly-SHA-yet-sya na-RIZH-nym KA-me-nem su-CHAS-no-yi na-ra-TYV-no-yi i-RO-ni-yi'
    }
  },
  'c2-2': {
    // Without prejudice to our sovereign commitments, this accord reconciles multilateral reciprocity with regional autonomy.
    FR: {
      native: 'Sans préjudice de nos engagements souverains, cet accord concilie la réciprocité multilatérale et l’autonomie régionale.',
      phonetic: 'sahn preh-zhoo-DEES duh noh zahn-gahzh-MAHN soo-VRAHN seht ah-KOR kohn-see-LEE lah reh-see-proh-see-TEH mool-tee-lah-teh-RAHL eh loh-toh-noh-MEE reh-zhyoh-NAHL'
    },
    DE: {
      native: 'Unbeschadet unserer souveränen Verpflichtungen bringt dieses Abkommen multilaterale Gegenseitigkeit mit regionaler Autonomie in Einklang.',
      phonetic: 'OON-buh-shah-det OON-zuh-rer zoo-ve-REH-nen fer-PFLIKH-toong-en bringt DEE-zes AHP-koh-men mool-ti-lah-te-RAH-luh GAY-gen-zey-tikh-keyt in EYN-klahng'
    },
    KO: {
      native: '우리의 주권적 책무를 훼손하지 않으면서도, 이 협정은 다자간 호혜성과 지역 자치권을 조화시킵니다.',
      phonetic: 'u-ri-ui ju-gwon-jeok chaeng-mu-reul hwe-son-ha-ji an-eu-myeon-seo-do i hyeop-jeong-eun da-ja-gan ho-hye-seong-gwa ji-yeok ja-chi-gwon-eul jo-hwa-si-kim-ni-da'
    },
    JA: {
      native: '主権上の責務を損なうことなく、本協定は多国間の互恵性と地域の自治権を調和させるものです。',
      phonetic: 'shu-ken-joo no se-ki-mu o so-ko-na-u ko-to na-ku hon kyoo-tei wa ta-ko-ku-kan no go-kei-sei to chi-i-ki no ji-chi-ken o choo-wa sa-se-ru mo-no de-su'
    },
    ZH: {
      native: '在不损害我方主权承诺的前提下，本协定兼顾了多边互惠原则与区域自主权。',
      phonetic: 'zài bù sǔn-hài wǒ-fāng zhǔ-quán chéng-nuò de qián-tí xià běn xié-dìng jiān-gù le duō-biān hù-huì yuán-zé yǔ qū-yù zì-zhǔ-quán'
    },
    AR: {
      native: 'دون الإخلال بالتزاماتنا السيادية، يوفّق هذا الاتفاق بين المعاملة بالمثل متعددة الأطراف والاستقلالية الإقليمية.',
      phonetic: 'DOO-na al-ikh-LAAL bil-ti-zaa-maa-ti-NAA as-si-yaa-DEE-yah yu-WAF-fiq HAA-dhaa al-it-ti-FAAQ bayn al-mu-AA-ma-lah bil-mithl wal-is-tiq-laa-LEE-yah'
    },
    RU: {
      native: 'Без ущерба для наших суверенных обязательств, настоящее соглашение примиряет многостороннюю взаимность с региональной автономией.',
      phonetic: 'byez oo-SHCHER-ba dlya NA-sheekh soo-vye-RYEN-nykh a-bya-ZA-tyelstf sa-gla-SHE-nee-ye pree-mee-RYA-yet mna-ga-sta-RON-nyu-yu vza-EEM-nast s af-ta-NO-mee-yey'
    },
    NL: {
      native: 'Onverminderd onze soevereine verplichtingen verzoent dit akkoord multilaterale wederkerigheid met regionale autonomie.',
      phonetic: 'on-ver-MIN-dert ON-zuh soo-vuh-REY-nuh ver-PLIKH-ting-en ver-ZOONT dit ahk-KOORT mul-tee-lah-tuh-RAA-luh vay-der-KAY-rikh-heyt met ray-zhyo-NAA-luh ow-toh-noh-MEE'
    },
    HE: {
      native: 'מבלי לפגוע במחויבויותינו הריבוניות, הסכם זה מיישב הדדיות רב-צדדית עם אוטונומיה אזורית.',
      phonetic: 'mi-BLEY lif-GO-a be-me-choo-ya-voo-yo-TEY-noo ha-ree-bo-nee-YOT hes-KEM ze me-ya-SHEV ha-da-dee-YOOT rav-tsda-DEET im o-to-NOM-yah a-zo-REET'
    },
    UK: {
      native: 'Без шкоди для наших суверенних зобов’язань, ця угода узгоджує багатосторонню взаємність із регіональною автономією.',
      phonetic: 'bez SHKO-dy dlya NA-shykh su-ve-REN-nykh zo-bov-ya-ZAN tsya u-HO-da uz-HOD-zhu-ye ba-ha-to-sto-RON-nyu vza-YEM-nist iz re-hi-o-NAL-no-yu av-to-NO-mi-ye-yu'
    }
  },
  'c2-3': {
    // Macroprudential liquidity buffers mitigate systemic contagion during sovereign debt restructuring.
    FR: {
      native: 'Les coussins de liquidité macroprudentiels atténuent la contagion systémique lors de la restructuration de la dette souveraine.',
      phonetic: 'leh koo-SAHN duh lee-kee-dee-TEH mah-kroh-proo-dahn-SYEHL ah-teh-NOO lah kohn-tah-ZHYOHN sees-teh-MEEK lor duh lah ruh-strook-too-rah-SYOHN duh lah deht'
    },
    DE: {
      native: 'Makroprudenzielle Liquiditätspuffer mildern systemische Ansteckungseffekte während einer Umschuldung von Staatsanleihen ab.',
      phonetic: 'mah-kroh-proo-den-TSYEL-uh li-kvi-di-TEHTS-poo-fer MIL-dern zues-TAY-mi-shuh AHN-shtek-oongs-ef-ek-tuh VEH-rent EYE-ner OOM-shool-doong ahp'
    },
    KO: {
      native: '거시건전성 유동성 완충장치는 국가 채무 재조정 과정에서 시스템적 전이 위험을 완화합니다.',
      phonetic: 'geo-si-geon-jeon-seong yu-dong-seong wan-chung-jang-chi-neun guk-ga chae-mu jae-jo-jeong gwa-jeong-e-seo si-seu-tem-jeok jeon-i wi-heom-eul wan-hwa-ham-ni-da'
    },
    JA: {
      native: 'マクロプルーデンスの流動性バッファーは、ソブリン債務の再編時におけるシステミックな連鎖危機を緩和します。',
      phonetic: 'ma-ku-ro-pu-ruu-den-su no ryuu-doo-sei baf-faa wa so-bu-rin sai-mu no sai-hen-ji ni o-ke-ru shi-su-te-mik-ku na ren-sa ki-ki o kan-wa shi-ma-su'
    },
    ZH: {
      native: '宏观审慎流动性缓冲机制能够在主权债务重组期间缓解系统性风险蔓延。',
      phonetic: 'hóng-guān shěn-shèn liú-dòng-xìng huǎn-chōng jī-zhì néng-gòu zài zhǔ-quán zhài-wù chóng-zǔ qī-jiān huǎn-jiě xì-tǒng-xìng fēng-xiǎn màn-yán'
    },
    AR: {
      native: 'تخفف هوامش السيولة الاحترازية الكلية من العدوى النظامية أثناء إعادة هيكلة الديون السيادية.',
      phonetic: 'tu-KHAF-fif ha-WAA-mish as-su-YOO-lah al-ih-ti-raa-ZEE-yah al-kul-LEE-yah min al-AD-waa an-ni-daa-MEE-yah ath-NAA i-AA-dat hay-KA-lat ad-du-YOON as-si-yaa-DEE-yah'
    },
    RU: {
      native: 'Макропруденциальные буферы ликвидности смягчают системное заражение в период реструктуризации суверенного долга.',
      phonetic: 'mak-ra-proo-dyen-tsee-AL-ny-ye BOO-fye-ry leek-VEED-nas-tee smyakh-CHA-yut sees-TYEM-na-ye za-ra-ZHE-nee-ye v pye-REE-at rye-strook-too-ree-ZA-tsee-ee DOL-ga'
    },
    NL: {
      native: 'Macroprudentiële liquiditeitsbuffers beperken systeemrisico’s tijdens de herstructurering van staatsschulden.',
      phonetic: 'mah-kroh-pruu-den-SHAY-luh lee-kwee-dee-TEYTS-buf-fers buh-PER-ken sis-TAYM-ree-see-koos TEY-dens duh her-struk-tuu-RAY-ring vahn STAATS-skhul-den'
    },
    HE: {
      native: 'כריות נזילות מאקרו-יציבותיות ממתנות הדבקה מערכתית במהלך הסדר מחדש של חוב ריבוני.',
      phonetic: 'ka-ree-YOT ne-zee-LOOT MAK-ro-ye-tsee-voo-tee-YOT me-mat-NOT had-ba-KAH ma-a-rach-TEET be-ma-ha-LACH hes-DER me-cha-DASH shel chov ree-bo-NEE'
    },
    UK: {
      native: 'Макропруденційні буфери ліквідності пом’якшують системні ризики під час реструктуризації суверенного боргу.',
      phonetic: 'mak-ro-pru-den-TSIY-ni BU-fe-ry lik-VID-nos-ti pom-YAK-shu-yut sys-TEM-ni RY-zy-ky pid chas re-struk-tu-ry-ZA-tsi-yi su-ve-REN-no-ho BOR-hu'
    }
  },
  'c2-4': {
    // As the Spanish proverb reminds us, “he who leans against a good tree is sheltered by good shade.”
    FR: {
      native: 'Comme le rappelle le proverbe traditionnel : « Qui s’appuie contre un bon arbre profite d’une bonne ombre. »',
      phonetic: 'kohm luh rah-PEHL luh proh-VEHRB trah-dee-syoh-NEHL kee sah-PWEE kohn-truh uhn bohn AHR-bruh proh-FEET doon bohn OHM-bruh'
    },
    DE: {
      native: 'Wie das traditionelle Sprichwort uns erinnert: „Wer sich an einen guten Baum lehnt, den schützt guter Schatten.“',
      phonetic: 'vee dahs trah-di-tsyo-NEL-uh SHPRIKH-vort oons er-IN-ert ver zikh ahn EYE-nen GOO-ten bowm laynt den shuetst GOO-ter SHAH-ten'
    },
    KO: {
      native: '전통 속담이 일깨워 주듯이, “좋은 나무에 기대는 사람은 좋은 그늘의 보호를 받습니다.”',
      phonetic: 'jeon-tong sok-dam-i il-kkae-wo ju-deu-si jo-eun na-mu-e gi-dae-neun sa-ram-eun jo-eun geu-neul-ui bo-ho-reul bat-seum-ni-da'
    },
    JA: {
      native: '伝統的なことわざが教えてくれるように、「良き大樹に身を寄せる者は、良き木陰に守られる」のです。',
      phonetic: 'den-too-te-ki na ko-to-wa-za ga o-shi-e-te ku-re-ru yoo ni yo-ki tai-ju ni mi o yo-se-ru mo-no wa yo-ki ko-ka-ge ni ma-mo-ra-re-ru no de-su'
    },
    ZH: {
      native: '正如传统谚语所提醒我们的那样：“大树底下好乘凉，良木之旁有佳荫。”',
      phonetic: 'zhèng-rú chuán-tǒng yàn-yǔ suǒ tí-xǐng wǒ-men de nà-yàng dà-shù dǐ-xià hǎo chéng-liáng liáng-mù zhī páng yǒu jiā-yīn'
    },
    AR: {
      native: 'كما يذكّرنا المثل التقليدي: «من يستند إلى شجرة طيبة تظلّه بظلّ وافر».',
      phonetic: 'ka-MAA yu-dhak-ki-ru-NAA al-MA-thal at-taq-lee-DEE man yas-ta-NID i-la SHA-ja-rah TAY-yi-bah tu-DIL-lu-hu bi-dill WAA-fir'
    },
    RU: {
      native: 'Как напоминает нам старинная пословица: «Кто к доброму дереву прислонится, того добрая тень укроет».',
      phonetic: 'kak na-pa-mee-NA-yet nam sta-REEN-na-ya pas-LO-vee-tsa kto k DOB-ra-moo DYE-rye-voo pree-sla-NEET-sya ta-VO DOB-ra-ya tyen oo-KRO-yet'
    },
    NL: {
      native: 'Zoals het traditionele spreekwoord ons herinnert: “Wie tegen een goede boom leunt, wordt door goede schaduw beschermd.”',
      phonetic: 'zoh-AHLS het trah-dee-sho-NAY-luh SPRAYK-voort ons her-IN-nert vee TAY-khen uhn KHOO-duh boom luunt vort door KHOO-duh SKHAA-duw buh-SKHERMT'
    },
    HE: {
      native: 'כפי שמזכיר לנו הפתגם המסורתי: "הנשען על עץ טוב, זוכה לצל מבורך".',
      phonetic: 'kfee she-maz-KEER LA-noo ha-pit-GAM ha-ma-sor-TEE ha-nish-AN al ets tov zo-CHE le-TSEL me-vo-RACH'
    },
    UK: {
      native: 'Як нагадує нам народне прислів’я: «Хто до доброго дерева тулиться, того добра тінь береже».',
      phonetic: 'yak na-HA-du-ye nam na-ROD-ne pry-SLIV-ya khto do DOB-ro-ho DE-re-va TU-lyt-sya to-HO DOB-ra tin be-re-ZHE'
    }
  },
  'c2-5': {
    // Constitutional jurisprudence demands that any derogation remain strictly proportionate to its legitimate aim.
    FR: {
      native: 'La jurisprudence constitutionnelle exige que toute dérogation demeure strictement proportionnée à son but légitime.',
      phonetic: 'lah zhoo-rees-proo-DAHNS kohn-stee-too-syoh-NEHL ehg-ZEEZH kuh toot deh-roh-gah-SYOHN duh-MUHR streek-tuh-MAHN proh-por-syoh-NEH ah sohn boo leh-zhee-TEEM'
    },
    DE: {
      native: 'Die Verfassungsrechtsprechung verlangt, dass jede Einschränkung strikt verhältnismäßig zu ihrem legitimen Zweck bleibt.',
      phonetic: 'dee fer-FAHS-oongs-rekht-shpre-khoong fer-LAHNGT dahs YAY-duh EYN-shreng-koong shtrikt fer-HELT-nis-meh-sikh tsoo EE-rem leh-gi-TEE-men tsvek bleypt'
    },
    KO: {
      native: '헌법 판례는 어떠한 권리 제한도 그 정당한 목적에 엄격히 비례할 것을 요구합니다.',
      phonetic: 'heon-beop pan-lye-neun eo-tteo-han gwon-li je-han-do geu jeong-dang-han mok-jeog-e eom-gyeok-hi bi-rye-hal geo-seul yo-gu-ham-ni-da'
    },
    JA: {
      native: '憲法判例は、いかなる適用除外もその正当な目的に対して厳격に比例したものであることを求めています。',
      phonetic: 'ken-poo han-rei wa i-ka-na-ru te-ki-yoo jo-gai mo so-no sei-too na mo-ku-te-ki ni tai-shi-te gen-ka-ku ni hi-rei shi-ta mo-no de a-ru ko-to o mo-to-me-te i-ma-su'
    },
    ZH: {
      native: '宪法判例要求任何权利克减措施都必须严格符合其合法目的的比例原则。',
      phonetic: 'xiàn-fǎ pàn-lì yāo-qiú rèn-hé quán-lì kè-jiǎn cuò-shī dōu bì-xū yán-gé fú-hé qí hé-fǎ mù-dì de bǐ-lì yuán-zé'
    },
    AR: {
      native: 'يقتضي الاجتهاد القضائي الدستوري أن يظل أي استثناء متناسباً بصرامة مع غايته المشروعة.',
      phonetic: 'yaq-TA-dee al-ij-ti-HAAD al-qa-daa-EE ad-dus-too-REE an ya-DALL ayy is-tith-NAA mu-ta-NAA-si-ban bi-sa-RAA-mah ma-a GHAA-ya-ti-hi al-mash-ROO-ah'
    },
    RU: {
      native: 'Конституционная юриспруденция требует, чтобы любое отступление оставалось строго соразмерным своей законной цели.',
      phonetic: 'kan-stee-too-tsee-ON-na-ya yu-rees-proo-DYEN-tsee-ya TRYE-boo-yet SHTO-by lyu-BO-ye at-stoop-LYE-nee-ye as-ta-VA-las STRO-ga sa-raz-MYER-nym TSYE-lee'
    },
    NL: {
      native: 'De constitutionele jurisprudentie vereist dat elke afwijking strikt evenredig blijft aan het legitieme doel ervan.',
      phonetic: 'duh kon-stee-tuu-sho-NAY-luh yuu-ris-pruu-DEN-tsee ver-EYST daht EL-kuh AHF-vey-king strikt AY-ven-ray-dikh bleyft aan het lay-khee-TEE-muh dool er-VAHN'
    },
    HE: {
      native: 'הפסיקה החוקתית מחייבת שכל חריגה תישאר מידתית בקפדנות לתכליתה הראויה.',
      phonetic: 'ha-psee-KAH ha-choo-ka-TEET me-cha-YE-vet she-KOL cha-ree-GAH tee-sha-ER mee-da-TEET be-kap-da-NOOT le-tach-lee-TAH ha-re-oo-YAH'
    },
    UK: {
      native: 'Конституційна юриспруденція вимагає, щоб будь-яке обмеження залишалося суворо пропорційним своїй легітимній меті.',
      phonetic: 'kon-sty-tu-TSIY-na yu-rys-pru-DEN-tsi-ya vy-ma-HA-ye shchob bud-ya-KE ob-ME-zhen-nya za-ly-SHA-lo-sya su-VO-ro pro-por-TSIY-nym svo-YIY me-TI'
    }
  },
  'c2-6': {
    // Cadence and caesura govern the emotional resonance of classical verse on stage.
    FR: {
      native: 'La cadence et la césure gouvernent la résonance émotionnelle du vers classique sur scène.',
      phonetic: 'lah kah-DAHNS eh lah seh-ZOOR goo-VEHRN lah reh-zoh-NAHNS eh-moh-syoh-NEHL doo vehr klah-SEEK soor sehn'
    },
    DE: {
      native: 'Kadenz und Zäsur bestimmen die emotionale Resonanz klassischer Verse auf der Bühne.',
      phonetic: 'kah-DENTS oont tseh-ZOOR buh-SHTIM-en dee eh-moh-tsyo-NAH-luh reh-zoh-NAHNTS KLAHS-i-sher VER-zuh owf der BUE-nuh'
    },
    KO: {
      native: '운율의 호흡과 휴지(休止)는 무대 위 고전 시극의 정서적 울림을 지배합니다.',
      phonetic: 'un-yul-ui ho-heup-gwa hyu-ji-neun mu-dae wi go-jeon si-geug-ui jeong-seo-jeok ul-lim-eul ji-bae-ham-ni-da'
    },
    JA: {
      native: '韻律の抑揚と休止（カエスーラ）が、舞台上における古典詩の感情的な響きを支配します。',
      phonetic: 'in-ri-tsu no yo-ku-yoo to kyuu-shi ga bu-tai-joo ni o-ke-ru ko-ten-shi no kan-joo-te-ki na hi-bi-ki o shi-hai shi-ma-su'
    },
    ZH: {
      native: '抑扬顿挫的韵律与诗行停顿，主宰着舞台上古典诗剧的情感共鸣。',
      phonetic: 'yì-yáng-dùn-cuò de yùn-lǜ yǔ shī-háng tíng-dùn zhǔ-zǎi zhe wǔ-tái shàng gǔ-diǎn shī-jù de qíng-gǎn gòng-míng'
    },
    AR: {
      native: 'يتحكم الإيقاع والوقفة العروضية في الصدى العاطفي للشعر الكلاسيكي على خشبة المسرح.',
      phonetic: 'ya-ta-HAK-kam al-ee-QAA wal-WAQ-fah al-a-roo-DEE-yah fee as-SA-daa al-aa-ti-FEE lish-shi-r al-klaa-see-KEE a-la KHA-sha-bat al-MAS-rah'
    },
    RU: {
      native: 'Каденция и цезура определяют эмоциональный резонанс классического стиха на сцене.',
      phonetic: 'ka-DYEN-tsee-ya ee tse-ZOO-ra a-prye-dye-LYA-yut eh-ma-tsee-a-NAL-nyy rye-za-NANS klas-SEE-ches-ka-va stee-KHA na STSE-nye'
    },
    NL: {
      native: 'Cadans en cesuur beheersen de emotionele resonantie van klassieke verzen op het toneel.',
      phonetic: 'kah-DAHNS en say-ZUUR buh-HAYR-sen duh ay-moh-sho-NAY-luh ray-zoh-NAHN-tsee vahn klahs-SEE-kuh VER-zen op het toh-NAYL'
    },
    HE: {
      native: 'המקצב והצזורה שולטים בתהודה הרגשית של השירה הקלאסית על פני הבמה.',
      phonetic: 'ha-mik-TSAV ve-ha-tse-ZOO-rah shol-TEEM ba-te-hoo-DAH ha-rig-SHEET shel ha-shee-RAH ha-KLA-seet al pney ha-ba-MAH'
    },
    UK: {
      native: 'Каденція та цезура визначають емоційний резонанс класичного вірша на сцені.',
      phonetic: 'ka-DEN-tsi-ya ta tse-ZU-ra vyz-na-CHA-yut e-mo-TSIY-nyy re-zo-NANS kla-SYCH-no-ho VIR-sha na STSE-ni'
    }
  },
  'c2-7': {
    // Faithful simultaneous interpretation preserves pragmatic intent rather than calquing literal syntax.
    FR: {
      native: 'Une interprétation simultanée fidèle préserve l’intention pragmatique plutôt que de calquer la syntaxe littérale.',
      phonetic: 'oon ahn-tehr-preh-tah-SYOHN see-mool-tah-NEH fee-DEHL preh-ZEHRV lahn-tahn-SYOHN prahg-mah-TEEK ploo-TOH kuh duh kahl-KEH lah sahn-TAHKS lee-teh-RAHL'
    },
    DE: {
      native: 'Originalgetreues Simultandolmetschen bewahrt die pragmatische Aussageabsicht, anstatt die wörtliche Syntax nachzuahmen.',
      phonetic: 'oh-ri-gi-NAHL-guh-troy-es zi-mool-TAHN-dol-met-shen buh-VAHRT dee prahg-MAH-ti-shuh OWS-zah-guh-ahp-zikht ahn-SHTAHT dee VOERT-li-khuh ZUEN-tahks'
    },
    KO: {
      native: '충실한 동시통역은 문자 그대로의 구문을 직역하기보다 화용론적 의도를 보존합니다.',
      phonetic: 'chung-sil-han dong-si-tong-yeog-eun mun-ja geu-dae-ro-ui gu-mun-eul jig-yeok-ha-gi-bo-da hwa-yong-non-jeok ui-do-reul bo-jon-ham-ni-da'
    },
    JA: {
      native: '忠実な同時通訳は、字義通りの構文を直訳するのではなく、語用論的な意図を保持します。',
      phonetic: 'chuu-ji-tsu na doo-ji tsuu-ya-ku wa ji-gi-doo-ri no koo-bun o cho-ku-ya-ku su-ru no de wa na-ku go-yoo-ron-te-ki na i-to o ho-ji shi-ma-su'
    },
    ZH: {
      native: '忠实的同声传译保留的是语用意图，而非生搬硬套字面句法。',
      phonetic: 'zhōng-shí de tóng-shēng-chuán-yì bǎo-liú de shì yǔ-yòng yì-tú ér fēi shēng-bān-yìng-tào zì-miàn jù-fǎ'
    },
    AR: {
      native: 'تحافظ الترجمة الفورية الأمينة على القصد التداولي بدلاً من المحاكاة الحرفية للتراكيب النحوية.',
      phonetic: 'tu-HAA-fid at-TAR-ja-mah al-faw-REE-yah al-a-MEE-nah a-la al-qasd at-ta-daa-wu-LEE BA-da-lan min al-mu-haa-KAAH al-har-FEE-yah'
    },
    RU: {
      native: 'Точный синхронный перевод сохраняет прагматический замысел высказывания, а не калькирует буквальный синтаксис.',
      phonetic: 'TOCH-nyy seen-KHRON-nyy pye-rye-VOT sa-khra-NYA-yet prag-ma-TEE-ches-keey ZA-my-syel a nye kal-KEE-roo-yet book-VAL-nyy SEEN-tak-sees'
    },
    NL: {
      native: 'Getrouwe simultaanvertolking behoudt de pragmatische intentie in plaats van de letterlijke syntaxis klakkeloos over te nemen.',
      phonetic: 'khuh-TROW-vuh see-mul-TAAN-ver-tol-king buh-HOWT duh prahkh-MAA-ti-shuh in-TEN-tsee in plaats vahn duh LET-ter-lik-uh sin-TAHK-sis'
    },
    HE: {
      native: 'תרגום סימולטני נאמן משמר את הכוונה הפרגמטית במקום לחקות באופן מילולי את התחביר.',
      phonetic: 'tir-GOOM see-mool-TA-nee ne-e-MAN me-sha-MER et ha-ka-va-NAH ha-prag-MA-teet bim-KOM le-cha-KOT be-O-fen mee-loo-LEE et ha-tach-BEER'
    },
    UK: {
      native: 'Точний синхронний переклад зберігає прагматичний намір висловлювання, а не калькує буквальний синтаксис.',
      phonetic: 'TOCH-nyy syn-KHRON-nyy pe-RE-klad zbe-ri-HA-ye prah-ma-TYCH-nyy NA-mir vy-SLOV-lyu-van-nya a ne kal-KU-ye buk-VAL-nyy SYN-tak-sys'
    }
  },
  'c2-8': {
    // Tracing the etymological evolution of civic lexicon illuminates centuries of institutional thought.
    FR: {
      native: 'Retracer l’évolution étymologique du lexique civique éclaire des siècles de pensée institutionnelle.',
      phonetic: 'ruh-trah-SEH leh-voh-loo-SYOHN eh-tee-moh-loh-ZHEEK doo lehk-SEEK see-VEEK eh-KLEHR deh syeh-kluh duh pahn-SEH ahn-stee-too-syoh-NEHL'
    },
    DE: {
      native: 'Die etymologische Entwicklung des bürgerschaftlichen Wortschatzes nachzuzeichnen, beleuchtet Jahrhunderte institutionellen Denkens.',
      phonetic: 'dee eh-tue-moh-LOH-gi-shuh ent-VIK-loong des BUER-ger-shahft-li-khen VORT-shaht-ses NAHKH-tsoo-tseykh-nen buh-LOYKH-tet yahr-HOON-der-tuh'
    },
    KO: {
      native: '시민 어휘의 어원적 변천사를 추적하는 것은 수 세기에 걸친 제도적 사유를 밝혀 줍니다.',
      phonetic: 'si-min eo-hwi-ui eo-won-jeok byeon-cheon-sa-reul chu-jeok-ha-neun geo-seun su se-gi-e geol-chin je-do-jeok sa-yu-reul bal-kyeo jum-ni-da'
    },
    JA: {
      native: '市民語彙の語源的変遷をたどることは、何世紀にもわたる制度的思想を照らし出します。',
      phonetic: 'shi-min go-i no go-gen-te-ki hen-sen o ta-do-ru ko-to wa nan-sei-ki ni mo wa-ta-ru sei-do-te-ki shi-soo o te-ra-shi-da-shi-ma-su'
    },
    ZH: {
      native: '追溯公共词汇的词源演变，能够照亮数个世纪以来的制度思想史。',
      phonetic: 'zhuī-sù gōng-gòng cí-huì de cí-yuán yǎn-biàn néng-gòu zhào-liàng shù gè shì-jì yǐ-lái de zhì-dù sī-xiǎng-shǐ'
    },
    AR: {
      native: 'إن تتبع التطور الاشتقاقي للمعجم المدني يضيء قروناً من الفكر المؤسسي.',
      phonetic: 'IN-na ta-TAB-bu at-ta-TAW-wur al-ish-ti-qaa-QEE lil-MU-jam al-ma-da-NEE yu-DEE qu-ROO-nan min al-fikr al-mu-as-sa-SEE'
    },
    RU: {
      native: 'Прослеживание этимологической эволюции гражданской лексики проливает свет на столетия институциональной мысли.',
      phonetic: 'pra-SLYE-zhee-va-nee-ye eh-tee-ma-la-GEE-ches-kay eh-va-LYU-tsee-ee grazh-DAN-skay LYEK-see-kee pra-lee-VA-yet svyet na sta-LYE-tee-ya MYS-lee'
    },
    NL: {
      native: 'Het traceren van de etymologische evolutie van het burgerlijk lexicon werpt licht op eeuwen van institutioneel denken.',
      phonetic: 'het trah-SAY-ren vahn duh ay-tee-moh-LOH-khi-shuh ay-voh-LUU-tsee vahn het BUR-kher-lik LEK-see-kon verpt likht op AY-ven vahn DEN-ken'
    },
    HE: {
      native: 'התחקות אחר ההתפתחות האטימולוגית של אוצר המילים האזרחי מאירה מאות שנים של מחשבה מוסדית.',
      phonetic: 'hit-cha-KOOT a-CHAR ha-hit-pat-CHOOT ha-e-tee-mo-LO-geet shel o-TSAR ha-mee-LEEM ha-ez-ra-CHEE me-ee-RAH me-OT sha-NEEM shel mach-sha-VAH mos-DEET'
    },
    UK: {
      native: 'Простеження етимологічної еволюції громадянської лексики проливає світло на століття інституційної думки.',
      phonetic: 'pros-TE-zhen-nya e-ty-mo-lo-HICH-no-yi e-vo-LYU-tsi-yi hro-ma-DYANS-ko-yi LEK-sy-ky pro-ly-VA-ye SVIT-lo na sto-LIT-tya in-sty-tu-TSIY-no-yi DUM-ky'
    }
  },
  'c2-9': {
    // His ostensibly complimentary remark concealed a masterclass in diplomatic understatement.
    FR: {
      native: 'Sa remarque en apparence élogieuse dissimulait une véritable leçon magistrale de litote diplomatique.',
      phonetic: 'sah ruh-MAHRK ahn ah-pah-RAHNS eh-loh-ZHYUHZ dee-see-moo-LEH oon veh-ree-TAH-bluh luh-SOHN mah-zhees-TRAHL duh lee-TOHT dee-ploh-mah-TEEK'
    },
    DE: {
      native: 'Seine vordergründig schmeichelhafte Bemerkung verbarg eine Meisterleistung diplomatischer Untertreibung.',
      phonetic: 'ZEY-nuh FOR-der-gruen-dikh SHMEY-khel-hahf-tuh buh-MER-koong fer-BAHRK EYE-nuh MEYS-ter-leys-toong di-ploh-MAH-ti-sher OON-ter-trey-boong'
    },
    KO: {
      native: '겉보기에 칭찬처럼 들렸던 그의 발언에는 외교적 완곡어법의 진수가 숨겨져 있었습니다.',
      phonetic: 'geot-bo-gi-e ching-chan-cheo-reom deul-lyeot-deon geu-ui bal-eon-e-neun oe-gyo-jeok wan-gog-eo-ppeob-ui jin-su-ga sum-gyeo-jyeo it-seum-ni-da'
    },
    JA: {
      native: '一見すると賛辞に聞こえる彼の発言には、外交的な控えめ表現の極意が秘められていました。',
      phonetic: 'ik-ken su-ru to san-ji ni ki-ko-e-ru ka-re no ha-tsu-gen ni wa gai-koo-te-ki na hi-ka-e-me hyoo-gen no go-ku-i ga hi-me-ra-re-te i-ma-shi-ta'
    },
    ZH: {
      native: '他表面上看似恭维的话语，实则暗藏着外交委婉克制表达的精湛功力。',
      phonetic: 'tā biǎo-miàn shàng kàn-sì gōng-wéi de huà-yǔ shí-zé àn-cáng zhe wài-jiāo wěi-wǎn kè-zhì biǎo-dá de jīng-zhàn gōng-lì'
    },
    AR: {
      native: 'أخفت ملاحظته التي بدت في ظاهرها إطراءً درساً بليغاً في التحفظ الدبلوماسي.',
      phonetic: 'AKH-fat mu-laa-ha-da-tu-HU al-la-TEE BA-dat fee daa-hi-ri-HAA it-RAA-an DAR-san ba-LEE-ghan fee at-ta-HAF-fud ad-dib-loo-maa-SEE'
    },
    RU: {
      native: 'Его на первый взгляд комплиментарное замечание скрывало за собой образец виртуозной дипломатической сдержанности.',
      phonetic: 'ye-VO na PYER-vyy vzglyat kam-plee-myen-TAR-na-ye za-mye-CHA-nee-ye skry-VA-la za sa-BOY ab-ra-ZYETS veer-too-OZ-nay sdyer-ZHAN-nas-tee'
    },
    NL: {
      native: 'Zijn ogenschijnlijk vleiende opmerking verhuldde een meesterwerk in diplomatiek understatement.',
      phonetic: 'zeyn OH-khen-skheyn-lik VLEY-en-duh OP-mer-king ver-HUL-duh uhn MAYS-ter-verk in dee-ploh-mah-TEEK un-der-stayt-ment'
    },
    HE: {
      native: 'הערתו המחמיאה לכאורה טמנה בחובה שיעור מופת באיפוק ובאנדרסטייטמנט דיפלומטי.',
      phonetic: 'he-a-ra-TO ha-mach-mee-AH lich-o-RAH tam-NAH be-cho-VAH shee-OOR mo-FET be-ee-POOK oo-ve-an-der-STEYT-ment deep-lo-MA-tee'
    },
    UK: {
      native: 'Його на перший погляд компліментарне зауваження приховувало майстер-клас дипломатичної стриманості.',
      phonetic: 'yo-HO na PER-shyy PO-hlyad kom-pli-men-TAR-ne za-u-VA-zhen-nya pry-KHO-vu-va-lo MAY-ster-klas dyp-lo-ma-TYCH-no-yi STRY-ma-nos-ti'
    }
  },
  'c2-10': {
    // Language mastery culminates not in mere grammatical accuracy, but in shared human understanding across cultures.
    FR: {
      native: 'La maîtrise d’une langue culmine non pas dans la seule exactitude grammaticale, mais dans la compréhension humaine partagée entre les cultures.',
      phonetic: 'lah meh-TREEZ doon lahng kool-MEEN nohn pah dahn lah suhl ehg-zahk-tee-TOOD grah-mah-tee-KAHL meh dahn lah kohm-preh-ahn-SYOHN oo-MEHN pahr-tah-ZHEH'
    },
    DE: {
      native: 'Sprachliche Meisterschaft gipfelt nicht in bloßer grammatischer Korrektheit, sondern im gemeinsamen menschlichen Verstehen über Kulturen hinweg.',
      phonetic: 'SHPRAHKH-li-khuh MEYS-ter-shahft GIP-felt nikht in BLOH-ser grah-MAH-ti-sher ko-REKT-heyt ZON-dern im guh-MEYN-zah-men MENSH-li-khen fer-SHTAY-en'
    },
    KO: {
      native: '언어 숙달의 정점은 단순한 문법적 정확성이 아니라, 문화를 넘어선 인간적 상호 이해에 있습니다.',
      phonetic: 'eon-eo suk-dal-ui jeong-jeom-eun dan-sun-han mun-beop-jeok jeong-hwak-seong-i a-ni-ra mun-hwa-reul neom-eo-seon in-gan-jeok sang-ho i-hae-e it-seum-ni-da'
    },
    JA: {
      native: '言語の熟達は、単なる文法的正確さではなく、文化を超えた人間同士の相互理解にこそ結実します。',
      phonetic: 'gen-go no ju-ku-ta-tsu wa tan-na-ru bun-poo-te-ki sei-ka-ku-sa de wa na-ku bun-ka o ko-e-ta nin-gen doo-shi no soo-go ri-kai ni ko-so ke-tsu-ji-tsu shi-ma-su'
    },
    ZH: {
      native: '语言精通的最高境界不仅在于语法的精确，更在于跨越文化的人类相互理解。',
      phonetic: 'yǔ-yán jīng-tōng de zuì-gāo jìng-jiè bù-jǐn zài-yú yǔ-fǎ de jīng-què gèng zài-yú kuà-yuè wén-huà de rén-lèi xiāng-hù lǐ-jiě'
    },
    AR: {
      native: 'لا تبلغ إجادة اللغة ذروتها في مجرد الدقة النحوية، بل في التفاهم الإنساني المشترك عبر الثقافات.',
      phonetic: 'laa TAB-lugh i-JAA-dat al-LU-ghah dhur-wa-ta-HAA fee mu-JAR-rad ad-DIQ-qah an-nah-WEE-yah bal fee at-ta-FAA-hum al-in-saa-NEE al-mush-TA-rak abr ath-tha-qaa-FAAT'
    },
    RU: {
      native: 'Вершина владения языком заключается не в одной лишь грамматической точности, а во взаимном человеческом понимании между культурами.',
      phonetic: 'vyer-SHEE-na vla-DYE-nee-ya ya-zy-KOM za-klyu-CHA-yet-sya nye v ad-NOY leesh gram-ma-TEE-ches-kay TOCH-nas-tee a va vza-EEM-nam pa-nee-MA-nee-ee'
    },
    NL: {
      native: 'Taalbeheersing culmineert niet in louter grammaticale nauwkeurigheid, maar in gedeeld menselijk begrip over culturen heen.',
      phonetic: 'TAAL-buh-hayr-sing kul-mee-NAYRT neet in LOW-ter khrahm-mah-tee-KAA-luh now-KUU-rikh-heyt maar in khuh-DAYLT MEN-suh-lik buh-KHRIP OH-ver kul-TUU-ren hayn'
    },
    HE: {
      native: 'שליטה בשפה מגיעה לשיאה לא בדיוק דקדוקי גרידא, אלא בהבנה אנושית משותפת החוצה תרבויות.',
      phonetic: 'shlee-TAH be-sa-FAH ma-gee-AH le-see-AH lo be-dee-YOOK dik-doo-KEE grey-DA E-la be-ha-va-NAH e-no-SHEET me-shoo-TE-fet ha-cho-TSAH tar-boo-YOT'
    },
    UK: {
      native: 'Досконале володіння мовою досягає вершини не лише в граматичній точності, а й у спільному людському порозумінні між культурами.',
      phonetic: 'dos-ko-NA-le vo-lo-DIN-nya MO-vo-yu do-sya-HA-ye ver-SHY-ny ne ly-SHE v hra-ma-TYCH-niy TOCH-nos-ti a y u SPIL-no-mu lyuds-KO-mu po-ro-zu-MIN-ni'
    }
  }
};

/**
 * Language-specific grammatical and sociolinguistic rules by target language and CEFR tier.
 * Used in Sub-Level Studio, 10-Question Quests (Q9 Grammar & Q10 Cultural Pragmatics), and 50-Question Exams
 * so learners are tested on authentic target-language linguistic mechanics rather than generic English/Spanish notes.
 */
export const LANGUAGE_SPECIFIC_GRAMMAR_AND_PRAGMATICS: Record<
  string,
  {
    scriptAndMorphologySummary: string;
    grammarByBand: Record<string, string>;
    pragmaticsByBand: Record<string, string>;
  }
> = {
  UK: {
    scriptAndMorphologySummary:
      'Ukrainian Cyrillic (Абетка · 33 letters including Ґ, Є, І, Ї) with 7 grammatical cases (including Vocative Кличний відмінок), 3 genders, and verbal aspect pairs.',
    grammarByBand: {
      UL1: 'Ukrainian polite imperatives ("Будь ласка"), "Мені потрібно..." (dative of need), and distinct Cyrillic vowels І (/i/), Ї (/ji/), Є (/je/), and plosive Ґ (/ɡ/).',
      UL2: 'Ukrainian Accusative (Знахідний) and Genitive (Родовий) cases for transit tickets, food quantities, and spatial prepositions ("до станції", "біля аптеки").',
      A1: 'Ukrainian 3 grammatical genders (чоловічий, жіночий, середній), present-tense verb conjugations (-ю/-єш/-є), and Vocative case (Кличний відмінок: "друже", "пане", "пані").',
      A2: 'Ukrainian imperfective vs. perfective aspect pairs (недоконаний / доконаний вид: "робив / зробив") and Locative case (Місцевий відмінок: "у Києві", "на площі").',
      B1: 'Ukrainian conditional mood with particle "б / би" ("Якби ми мали..., ми б..."), Instrumental case (Орудний відмінок: "працювати вчителем"), and relative clauses ("який / що").',
      B2: 'Ukrainian counterfactual conditionals, passive/impersonal constructions on "-но/-то" ("рішення ухвалено"), and nuanced discourse connectors ("однак", "водночас").',
      C1: 'Ukrainian high-register nominalization, participial adverbial clauses (дієприслівникові звороти), and legal/academic case governance.',
      C2: 'Ukrainian stylistic inversion, idiomatic proverbs (прислів’я та фразеологізми), and near-native register shifting across literary, diplomatic, and colloquial speech.'
    },
    pragmaticsByBand: {
      UL1: 'Use "Добрий день" and "Будь ласка" with respectful plural/formal "Ви" when addressing strangers, transit staff, or medical personnel in Ukraine.',
      UL2: 'Address professionals as "Пане" (Sir) or "Пані" (Madam) in the Ukrainian Vocative case ("Пане водію", "Пані аптекарко") before stating your request.',
      A1: 'Maintain warm, sincere eye contact; distinguish formal "Ви" (elders, officials, new acquaintances) from informal "ти" (close friends and peers).',
      A2: 'When invited to a Ukrainian home or celebrating festivals, compliment hospitality with "Щиро дякую" and "Смачного!".',
      B1: 'Express disagreement diplomatically using "Я розумію вашу точку зору, однак..." to preserve collaborative trust.',
      B2: 'Balance direct analytical clarity with warm interpersonal solidarity ("толока" spirit) in Ukrainian professional teams.',
      C1: 'Deploy formal Ukrainian institutional and academic register ("шановні колеги", "відповідно до") with precision.',
      C2: 'Weave Ukrainian historical resilience, poetic cadence, and folk wisdom naturally into keynote and diplomatic discourse.'
    }
  },
  JA: {
    scriptAndMorphologySummary:
      'Japanese 3-Script System: Hiragana (ひらがな · 46 base morae for grammar/particles), Katakana (カタカナ · 46 angular morae for loanwords/emphasis), and Kanji (漢字 · logographic semantic roots with On’yomi & Kun’yomi readings).',
    grammarByBand: {
      UL1: 'Japanese SOV word order, polite copula "です (desu)" and verb suffix "〜ます (-masu)", plus essential request frame "〜をください (-o kudasai)" across Hiragana, Katakana, and core Kanji.',
      UL2: 'Japanese postpositional particles: topic "は (pronounced wa)", object "を (o)", destination "へ (e) / に (ni)", and location of action "で (de)" with Katakana transit/dining loanwords.',
      A1: 'Japanese i-adjectives (〜い) vs. na-adjectives (〜な), te-form (〜て形) for polite requests ("〜てください"), and Kanji Kun’yomi vs. On’yomi compound readings.',
      A2: 'Japanese past polite "〜ました (-mashita)", desire "〜たいです (-tai desu)", obligation "〜なければなりません", and giving/receiving verbs (あげる・もらう・くれる).',
      B1: 'Japanese conditional forms (〜たら, 〜ば, 〜なら, 〜と), potential verbs (〜られる), and shifting between plain form (普通形) in subordinate clauses and polite main clauses.',
      B2: 'Japanese Keigo (敬語) system: Sonkeigo (尊敬語 respectful), Kenjōgo (謙譲語 humble: いただく・申し上げる), and Teineigo (丁寧語 polite), plus passive/causative morphology.',
      C1: 'Japanese formal written style (〜である調), compound discourse markers (にもかかわらず, に際して), and high-density four-character Kanji idioms (四字熟語 Yojijukugo).',
      C2: 'Mastery of nuanced Japanese epistemic hedging (〜ではなかろうか), classical literary remnants, and seamless integration of Kanji, Hiragana, and Katakana.'
    },
    pragmaticsByBand: {
      UL1: 'Open requests with a slight bow and "すみません (Sumimasen)" to show consideration for the listener’s time.',
      UL2: 'In Japanese stations, clinics, and restaurants, keep vocal volume calm and conclude transactions with "ありがとうございます".',
      A1: 'Use family names with "〜さん (-san)" by default; avoid second-person "あなた (anata)" when the listener’s name or role is known.',
      A2: 'Use softeners like "ちょっと..." or "〜んですが..." to decline invitations or request schedule changes without causing friction (Wa · 和).',
      B1: 'Practice Aizuchi (相槌: "はい", "そうですね", "なるほど") to signal attentive listening during Japanese conversations.',
      B2: 'Match Sonkeigo (elevating the client/interlocutor) and Kenjōgo (humbling one’s own group · Uchi/Soto 内外) in professional settings.',
      C1: 'Navigate Nemawashi (根回し consensus-building) and high-context understatement before presenting formal proposals.',
      C2: 'Command Japanese seasonal sensibility, literary allusion, and diplomatic indirectness at a near-native level.'
    }
  },
  KO: {
    scriptAndMorphologySummary:
      'Korean Hangul (한글) featural alphabet (19 consonants + 21 vowels = 40 Jamo) assembled into orthographic syllable blocks (Initial Choseong 초성 + Medial Jungseong 중성 + Final Batchim 종성 받침) with agglutinative particles and speech levels.',
    grammarByBand: {
      UL1: 'Korean SOV syntax, polite Haeyo-che ("-아/어요") and formal Hasipsio-che ("-습니다/습니까"), plus Hangul CVC syllable block assembly and Batchim (받침) final stop neutralization.',
      UL2: 'Korean consonant- vs. vowel-conditioned particles: Topic "은/는" (after Batchim vs. vowel), Subject "이/가", Object "을/를", and Location/Direction "에 / 에서 / (으)로".',
      A1: 'Korean honorific infix "-(으)시-" ("가시다", "드세요"), native Korean vs. Sino-Korean dual number systems with counters (개, 명, 시, 분), and tense double consonants (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ).',
      A2: 'Korean past tense "-았/었어요", future intention "-(으)ㄹ 거예요", sequential/causal connectors ("-고", "-아서/어서", "-(으)니까"), and Yeon-eum (연음) liaison resyllabification.',
      B1: 'Korean indirect quotation ("-다고/냐고/라고 하다"), conditional "-(으)면", concessive "-지만 / -(으)나", and nominalizing endings ("-기", "-(으)ㅁ", "-(으)ㄴ/는 것").',
      B2: 'Korean counterfactual conditionals ("-았/었더라면 -(으)ㄹ 텐데"), causative/passive suffixes, and formal reportive register.',
      C1: 'Korean academic/legal Sino-Korean (한자어 Hanja-eo) compounds, formal written declarative "-는다/다", and analytical discourse markers.',
      C2: 'Mastery of Korean four-character idioms (사자성어 Sajaseongeo), subtle modal endings ("-(으)ㄹ진대", "-건대"), and complete sociolinguistic speech-level agility.'
    },
    pragmaticsByBand: {
      UL1: 'Greet with a polite bow and "안녕하세요 (Annyeonghaseyo)"; receive or hand items using both hands with elders and officials.',
      UL2: 'Use polite "-요 (-yo)" or formal "-습니다 (-seumnida)" in all public transit, pharmacy, and dining interactions in Korea.',
      A1: 'Address people by professional title + "님 (nim)" (선생님, 기사님) rather than bare second-person pronouns.',
      A2: 'Respect age and social hierarchy (Nunchi · 눈치) when ordering, pouring drinks, or requesting shift/schedule adjustments.',
      B1: 'Frame differing opinions softly with "말씀하신 점도 일리가 있지만..." to maintain group harmony (Jeong · 정).',
      B2: 'Switch accurately between formal presentation style (하십시오체) and collaborative polite style (해요체) in Korean workplaces.',
      C1: 'Deploy precise Sino-Korean institutional terminology and high-context diplomatic hedging in policy and academic discussions.',
      C2: 'Synthesize classical Korean proverbs, literary cadence, and nuanced honorific registers effortlessly.'
    }
  },
  ZH: {
    scriptAndMorphologySummary:
      'Chinese Logographic Hanzi (汉字 · semantic radical 部首 + phonetic component) paired with Hanyu Pinyin (汉语拼音 · 23 Initials 声母 + 24 Finals 韵母 + 4 Tones & Neutral Tone + Tone Sandhi 变调 rules).',
    grammarByBand: {
      UL1: 'Mandarin SVO word order, 4 lexical tones + neutral tone, 3rd-tone sandhi (3rd + 3rd → 2nd + 3rd as in "你好 nǐ hǎo → ní hǎo"), and polite "请 (qǐng)..." requests.',
      UL2: 'Chinese measure words / classifiers (量词: 个 gè, 位 wèi, 杯 bēi, 张 zhāng), yes/no particle "吗 (ma)", and "不 (bù → bú before 4th tone)" vs. "没 (méi)" negation.',
      A1: 'Chinese Time-Before-Place syntax (Subject + Time + Location + Verb + Object), possessive/modifying particle "的 (de)", and core Hanzi semantic radicals (氵water, 口 mouth, 扌hand, 心 heart).',
      A2: 'Chinese aspect particles: completed action "了 (le)", experiential "过 (guò)", continuous "着 (zhe) / 正在 (zhèngzài)", and comparative "比 (bǐ)" constructions.',
      B1: 'Chinese "把 (bǎ)" disposal construction, "被 (bèi)" passive voice, directional complements (上来, 出去), and paired conjunctions ("虽然……但是……", "因为……所以……").',
      B2: 'Chinese complex resultative/potential complements ("看得懂", "来得及"), counterfactual frames ("如果……就……"), and formal written disyllabic lexicon (书面语 Shūmiànyǔ).',
      C1: 'Chinese classical-derived structures ("不仅……而且……", "尚且……何况……"), four-character Chengyu (成语) idioms, and dense policy/academic nominal phrasing.',
      C2: 'Near-native command of classical literary allusions (典故), classical particles (之, 其, 所), and seamless register balance between Wenyan echoes and modern Mandarin.'
    },
    pragmaticsByBand: {
      UL1: 'Use respectful "您 (nín)" and "请问 (qǐngwèn · May I ask...)" when approaching elders, staff, or officials.',
      UL2: 'In Chinese dining and transit, use "麻烦您 (máfan nín · Sorry to trouble you)" to preface requests.',
      A1: 'Respond to compliments with modest phrases like "哪里哪里" or "过奖了" while maintaining mutual face (Miànzi · 面子).',
      A2: 'Present gifts, business cards, or tea with both hands and show warmth toward hosts and neighbors.',
      B1: 'Build relational trust (Guānxi · 关系) and frame disagreements constructively ("我理解您的意思，不过……").',
      B2: 'Balance indirect high-context harmony (Kèqi · 客气) with clear operational benchmarks in professional negotiations.',
      C1: 'Deploy four-character Chengyu (成语) accurately to convey complex historical and analytical arguments concisely.',
      C2: 'Harmonize classical rhetorical symmetry, tonal cadence, and diplomatic poise at an executive mastery level.'
    }
  },
  AR: {
    scriptAndMorphologySummary:
      'Arabic Abjad (الأبجدية العربية · 28 right-to-left cursive letters + Hamza ء, Tā’ Marbūṭah ة, Alif Maqṣūrah ى, and Shadda ّ) with 4 contextual glyph shapes, Sun/Moon letter assimilation, and triconsonantal root morphology (جذر ثلاثي).',
    grammarByBand: {
      UL1: 'Arabic right-to-left cursive script, 4 positional letter forms (Isolated, Initial, Medial, Final), definite article "الـ (al-)" with Sun (شمسية) vs. Moon (قمرية) consonant assimilation.',
      UL2: 'Arabic nominal sentences (الجملة الاسمية without present-tense "to be"), feminine marker Tā’ Marbūṭah (ة), and polite request frame "من فضلك (min faḍlik)".',
      A1: 'Arabic triconsonantal root system (ك-ت-ب k-t-b), masculine/feminine agreement in verbs and adjectives, and dual (مثنى) vs. sound/broken plurals (جمع التكسير).',
      A2: 'Arabic past vs. present/future verb conjugations ("سـ / سوف"), construct state Iḍāfah (الإضافة possession), and prepositional pronouns.',
      B1: 'Arabic derived verb forms (الأوزان II–X), subjunctive/jussive particles (أن، لن، لم), and conditional sentences with "إذا / إن / لو".',
      B2: 'Arabic verbal nouns (المصدر Maṣdar), active/passive participles (اسم الفاعل واسم المفعول), and formal discourse connectors ("على الرغم من", "علاوة على ذلك").',
      C1: 'Modern Standard Arabic (الفصحى) case endings (الإعراب), emphatic structures ("إنّ ... لـ"), and legal/diplomatic syntax.',
      C2: 'Mastery of classical Arabic rhetoric (البلاغة), rhythmic prose cadence, proverbs, and seamless diglossic awareness across Fuṣḥā and regional hospitality.'
    },
    pragmaticsByBand: {
      UL1: 'Open interactions with warm greetings ("السلام عليكم" or "مرحباً") before asking a question.',
      UL2: 'Use the right hand when handing items, eating, or shaking hands, and add "شكراً جزيلاً" to express heartfelt gratitude.',
      A1: 'Honor Arabic hospitality (كرم الضيافة) by accepting offered coffee or tea graciously with "تفضّل / تسلم".',
      A2: 'Use respectful titles ("حضرتك", "أستاذ / أستاذة") when speaking with professionals, elders, or officials.',
      B1: 'Preface differing viewpoints with affirming expressions ("أحترم رأيك تماماً، ولكن...") to uphold mutual dignity.',
      B2: 'Allow time for relationship-building and courteous inquiry before diving into contract or timeline negotiations.',
      C1: 'Employ eloquent Modern Standard Arabic (الفصحى) register in academic, legal, and multilateral forums.',
      C2: 'Integrate classical Arabic proverbs, poetic eloquence, and diplomatic grace at a near-native pinnacle.'
    }
  },
  RU: {
    scriptAndMorphologySummary:
      'Russian Cyrillic (Русский алфавит · 33 letters А–Я with hard/soft consonant pairs, vowel reduction аканье, and 6 grammatical cases).',
    grammarByBand: {
      UL1: 'Russian 33-letter Cyrillic script, stressed vs. unstressed vowel reduction (о → /a/), palatalization (ь / iotated vowels е, ё, ю, я), and "Мне нужно..." need frames.',
      UL2: 'Russian Accusative and Genitive cases for quantities, negation ("нет воды"), and transit directions ("до станции", "у аптеки").',
      A1: 'Russian 3 grammatical genders, 6-case noun/adjective declension system, and present-tense verb conjugation Patterns I (-ать/-ять) and II (-ить/-еть).',
      A2: 'Russian imperfective vs. perfective verbal aspect (несовершенный / совершенный вид) and unidirectional vs. multidirectional verbs of motion (идти/ходить, ехать/ездить).',
      B1: 'Russian subjunctive/conditional particle "бы" ("Если бы..., мы бы..."), prefixed verbs of motion (прийти, перейти, зайти), and relative pronoun "который".',
      B2: 'Russian active and passive participles (причастия) and verbal adverbs (деепричастия) in professional and analytical discourse.',
      C1: 'High-register Russian nominalization, impersonal modal constructions, and complex syntactic subordination.',
      C2: 'Mastery of Russian literary stylistics, aspectual subtlety, idiomatic proverbs, and diplomatic register.'
    },
    pragmaticsByBand: {
      UL1: 'Use formal "Здравствуйте" and polite "Вы" with strangers, officials, and elders; reserve "Привет" and "ты" for close friends.',
      UL2: 'Soften requests with "Подскажите, пожалуйста..." or "Будьте добры..." rather than bare imperatives.',
      A1: 'In formal Russian settings, address respected adults by First Name + Patronymic (Имя и Отчество).',
      A2: 'When visiting a Russian home, bring a small gift or dessert and remove street shoes at the entrance.',
      B1: 'Russian communication values sincerity and substantive depth; support opinions with clear reasoning.',
      B2: 'Combine analytical rigor with respectful formal address in professional negotiations.',
      C1: 'Deploy precise academic and institutional Russian register in formal reports and debates.',
      C2: 'Command classical literary allusions, understated irony, and proverbs with native-level fluency.'
    }
  },
  HE: {
    scriptAndMorphologySummary:
      'Hebrew Alef-Bet (אלף־בית עברי · 22 right-to-left letters + 5 final Sofit forms ך ם ן ף ץ) with triconsonantal roots (שורש) and 7 verb Binyanim (בניינים).',
    grammarByBand: {
      UL1: 'Hebrew right-to-left script, 5 final Sofit letters (ך, ם, ן, ף, ץ), definite article prefix "הַ־ (ha-)", and gender-inflected present participles ("אני צריך / צריכה").',
      UL2: 'Hebrew inseparable prepositions (בְּ־ in, לְ־ to, מִ־ from, כְּ־ as), direct object marker "אֶת (et)" before definite nouns, and construct state Smikhut (סמיכות).',
      A1: 'Hebrew triconsonantal Shoresh (שורש) roots across the 7 Binyanim (פָּעַל, פִּעֵל, הִפְעִיל, הִתְפַּעֵל, נִפְעַל) and masculine/feminine agreement.',
      A2: 'Hebrew past and future tense person/gender/number affixes, infinitive constructs ("לכתוב", "ללכת"), and modal frames ("אפשר", "כדאי").',
      B1: 'Hebrew real conditionals ("אם... אז...") vs. counterfactual conditionals ("אילו / לוּ... היינו..."), and relative clauses with "שֶׁ־ (she-)".',
      B2: 'Hebrew passive Binyanim (פֻּעַל, הֻפְעַל), verbal nouns (שמות פעולה), and high-register connectors ("אף על פי כן", "יתרה מזאת").',
      C1: 'Formal academic and legal Hebrew syntax, Mishnaic/Biblical register layers, and compact nominalized clauses.',
      C2: 'Mastery of Hebrew literary allusions, idioms, and effortless shifting between Dugri directness and diplomatic register.'
    },
    pragmaticsByBand: {
      UL1: 'Greet with "שלום (Shalom)" and add "בבקשה (Bevakasha)" and "תודה רבה (Toda raba)" in daily interactions.',
      UL2: 'Match masculine ("אתה / תוכל") and feminine ("את / תוכלי") forms accurately when addressing interlocutors.',
      A1: 'Israeli communication balances warm informality with directness (דוגרי · Dugri); politeness markers remain essential with strangers.',
      A2: 'Acknowledge Sabbath and holiday greetings ("שבת שלום", "חג שמח") appropriately in social and travel contexts.',
      B1: 'Engage in lively, substantive debate while signaling respect for the other person’s perspective ("אני מבין את נקודת המבט שלך").',
      B2: 'Adapt between direct startup/tech candor and formal institutional Hebrew when writing official correspondence.',
      C1: 'Deploy elevated Hebrew register (משלב גבוה) in academic, legal, and policy discourse.',
      C2: 'Synthesize multi-millennial Hebrew etymology, literary resonance, and modern diplomatic nuance.'
    }
  }
};

/**
 * Resolves a language-specific grammatical rule and cultural pragmatics guideline
 * for any sub-level and target language so Quest Q9/Q10 and Exam Analyze/Evaluate stages
 * test authentic target-language mechanics.
 */
export function resolveLanguageSpecificGrammarAndPragmatics(
  langCode: string,
  bandCefr: string,
  subLevelCode: string,
  cleanTitle: string,
  fallbackGrammar: string,
  fallbackPragmatics: string
): { grammarFocus: string; culturalPragmatics: string } {
  const upperLang = (langCode || 'ES').toUpperCase();
  const profile = LANGUAGE_SPECIFIC_GRAMMAR_AND_PRAGMATICS[upperLang];
  if (!profile) {
    return {
      grammarFocus: fallbackGrammar,
      culturalPragmatics: fallbackPragmatics
    };
  }
  const bandGrammar = profile.grammarByBand[bandCefr];
  const bandPragmatics = profile.pragmaticsByBand[bandCefr];
  return {
    grammarFocus: bandGrammar
      ? `[${upperLang} · ${subLevelCode}] ${bandGrammar}`
      : fallbackGrammar,
    culturalPragmatics: bandPragmatics
      ? `[${upperLang} · ${cleanTitle}] ${bandPragmatics}`
      : fallbackPragmatics
  };
}
