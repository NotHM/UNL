export interface MultilingualPhrasePair {
  native: string;
  phonetic: string;
  citizenReplyNative: string;
  citizenReplyPhonetic: string;
}

export interface VoterRegistrationStep {
  id: string;
  stepNumber: number;
  ulCode: string;
  title: string;
  formFieldLabel: string;
  volunteerPromptEn: string;
  citizenReplyEn: string;
  legalNoteEn: string;
  keyVocabularyEn: string[];
  byLang: Record<string, MultilingualPhrasePair>;
}

export interface VolunteerCommunicationScenario {
  id: string;
  moduleNumber: number;
  ulCode: string;
  category: 'Canvassing' | 'Food & Shelter' | 'Medical & Interpreter' | 'Safety & Shift Handoff';
  title: string;
  setting: string;
  volunteerScriptEn: string;
  communityMemberReplyEn: string;
  coordinationProtocolEn: string;
  keyTermsEn: string[];
  byLang: Record<string, MultilingualPhrasePair>;
}

export const VOTER_REGISTRATION_WORKFLOW_STEPS: VoterRegistrationStep[] = [
  {
    id: 'voter-step-1',
    stepNumber: 1,
    ulCode: 'UL 2.1',
    title: 'Step 1 · Non-Partisan Volunteer Greeting & Registration Check',
    formFieldLabel: 'Initial Voter Outreach & Current Registration Status',
    volunteerPromptEn:
      'Hello! I am a non-partisan community volunteer. Are you registered to vote at your current residential address?',
    citizenReplyEn:
      'Hello! I moved recently, so I need to register to vote at my new address.',
    legalNoteEn:
      'Always state that voter registration assistance is non-partisan, free, and open to all eligible citizens.',
    keyVocabularyEn: ['Non-partisan volunteer', 'Registered to vote', 'Current address', 'Community outreach'],
    byLang: {
      EN: {
        native: 'Hello! I am a non-partisan community volunteer. Are you registered to vote at your current residential address?',
        phonetic: 'heh-LOH! ahy am uh nahn-PAHR-tih-zuhn kah-MYOO-nih-tee vah-luhn-TEER. ahr yoo REJ-ih-sterd too VOHT at yohr KUR-uhnt ah-DRES?',
        citizenReplyNative: 'Hello! I moved recently, so I need to register to vote at my new address.',
        citizenReplyPhonetic: 'heh-LOH! ahy MOOVD REE-suhnt-lee, soh ahy NEED too REJ-ih-ster too VOHT at mahy NOO ah-DRES.'
      },
      ES: {
        native: '¡Hola! Soy voluntario comunitario no partidista. ¿Está usted registrado para votar en su dirección residencial actual?',
        phonetic: 'OH-lah! soy boh-loon-TAH-ryoh koh-moo-nee-TAH-ryoh noh pahr-tee-DEES-tah. ehs-TAH oos-TEHD rreh-hees-TRAH-doh PAH-rah boh-TAHR ehn soo dee-rehk-SYOHN ahk-TWAHL?',
        citizenReplyNative: '¡Hola! Me mudé recientemente, así que necesito registrarme para votar en mi nueva dirección.',
        citizenReplyPhonetic: 'OH-lah! meh moo-DEH rreh-syehn-teh-MEHN-teh ah-SEE keh neh-seh-SEE-toh rreh-hees-TRAHR-meh PAH-rah boh-TAHR'
      },
      FR: {
        native: 'Bonjour ! Je suis bénévole communautaire non partisan. Êtes-vous inscrit sur les listes électorales à votre adresse actuelle ?',
        phonetic: 'bohn-ZHOOR! zhuh swee beh-neh-VOHL koh-moo-noh-TEHR nohn pahr-tee-ZAHN. eht-VOO ahn-SKREE soor leh leest eh-lehk-toh-RAHL ah VOH-truh ah-DREHS ahk-TWEHL?',
        citizenReplyNative: 'Bonjour ! J’ai déménagé récemment, je dois donc m’inscrire pour voter à ma nouvelle adresse.',
        citizenReplyPhonetic: 'bohn-ZHOOR! zheh deh-meh-nah-ZHEH reh-sah-MAHN zhuh dwah dohnk mahn-SKREER poor voh-TEH'
      },
      DE: {
        native: 'Hallo! Ich bin ein überparteilicher ehrenamtlicher Helfer. Sind Sie unter Ihrer aktuellen Wohnadresse im Wählerverzeichnis eingetragen?',
        phonetic: 'HAH-loh! ikh bin eyn ue-ber-par-TEY-li-kher EH-ren-ahmt-li-kher HEL-fer. zint zee OON-ter EE-rer ahk-too-EL-en VOHN-ah-dres-uh EYN-guh-trah-gen?',
        citizenReplyNative: 'Hallo! Ich bin kürzlich umgezogen und muss mich unter meiner neuen Adresse zur Wahl registrieren.',
        citizenReplyPhonetic: 'HAH-loh! ikh bin KUERTS-likh OOM-guh-tsoh-gen oont moos mikh tsoor vahl re-gis-TREE-ren'
      },
      IT: {
        native: 'Buongiorno! Sono un volontario civico apartitico. È iscritto nelle liste elettorali al Suo indirizzo di residenza attuale?',
        phonetic: 'bwon-JOR-noh! SOH-noh oon voh-lohn-TAH-ryoh CHEE-vee-koh ah-pahr-TEE-tee-koh. eh ees-KREET-toh NEHL-leh LEES-teh eh-leht-toh-RAH-lee ahl SOO-oh een-dee-REET-soh aht-TWAH-leh?',
        citizenReplyNative: 'Buongiorno! Mi sono trasferito di recente, quindi devo registrarmi per votare al mio nuovo indirizzo.',
        citizenReplyPhonetic: 'bwon-JOR-noh! mee SOH-noh trahs-feh-REE-toh dee reh-CHEHN-teh KWEEN-dee DEH-voh reh-jees-TRAHR-mee pehr voh-TAH-reh'
      },
      PT: {
        native: 'Olá! Sou um voluntário comunitário apartidário. Você está registrado para votar no seu endereço residencial atual?',
        phonetic: 'oh-LAH! soh oong voh-loon-TAH-ryoo koh-moo-nee-TAH-ryoo ah-pahr-chee-DAH-ryoo. voh-SEH ehs-TAH heh-zhees-TRAH-doo PAH-rah voh-TAHR noo seh-oo eyn-deh-REH-soo ah-TWAHW?',
        citizenReplyNative: 'Olá! Eu me mudei recentemente, então preciso me registrar para votar no meu novo endereço.',
        citizenReplyPhonetic: 'oh-LAH! eh-oo mee moo-DAY heh-seyn-teh-MEYN-chee eyn-TOWN preh-SEE-zoo mee heh-zhees-TRAHR PAH-rah voh-TAHR'
      },
      JA: {
        native: 'こんにちは！私は超党派の地域ボランティアです。現在の住所で有権者登録はお済みですか？',
        phonetic: 'kon-ni-chi-wa! wa-ta-shi wa choo-too-ha no chi-i-ki bo-ran-ti-a de-su. gen-zai no juu-sho de yuu-ken-sha too-ro-ku wa o-su-mi de-su ka?',
        citizenReplyNative: 'こんにちは！最近引っ越したので、新しい住所で有権者登録をする必要があります。',
        citizenReplyPhonetic: 'kon-ni-chi-wa! sai-kin hik-ko-shi-ta no de a-ta-ra-shii juu-sho de yuu-ken-sha too-ro-ku o su-ru hi-tsu-yoo ga a-ri-ma-su'
      },
      KO: {
        native: '안녕하세요! 저는 비당파 지역사회 자원봉사자입니다. 현재 거주하시는 주소지로 유권자 등록이 되어 있으신가요?',
        phonetic: 'an-nyeong-ha-se-yo! jeo-neun bi-dang-pa ji-yeok-sa-hoe ja-won-bong-sa-ja-im-ni-da. hyeon-jae geo-ju-ha-si-neun ju-so-ji-ro yu-gwon-ja deung-nok-i doe-eo i-sseu-sin-ga-yo?',
        citizenReplyNative: '안녕하세요! 최근에 이사를 해서 새 주소지로 유권자 등록을 해야 합니다.',
        citizenReplyPhonetic: 'an-nyeong-ha-se-yo! choe-geun-e i-sa-reul hae-seo sae ju-so-ji-ro yu-gwon-ja deung-nok-eul hae-ya ham-ni-da'
      },
      ZH: {
        native: '您好！我是无党派社区志愿者。请问您已在目前的居住地址登记成为选民了吗？',
        phonetic: 'nín hǎo! wǒ shì wú-dǎng-pài shè-qū zhì-yuàn-zhě. qǐng-wèn nín yǐ zài mù-qián de jū-zhù dì-zhǐ dēng-jì chéng-wéi xuǎn-mín le ma?',
        citizenReplyNative: '您好！我最近刚搬家，所以需要在新地址办理选民登记。',
        citizenReplyPhonetic: 'nín hǎo! wǒ zuì-jìn gāng bān-jiā suǒ-yǐ xū-yào zài xīn dì-zhǐ bàn-lǐ xuǎn-mín dēng-jì'
      },
      AR: {
        native: 'مرحباً! أنا متطوع مجتمعي غير حزبي. هل أنت مسجل للتصويت في عنوان سكنك الحالي؟',
        phonetic: 'MAR-ha-ban! A-na mu-ta-TAW-wi muj-ta-ma-EE ghayr hiz-BEE. hal AN-ta mu-SAJ-jal lit-tas-WEET fee un-WAAN sa-KA-ni-ka al-HAA-lee?',
        citizenReplyNative: 'مرحباً! لقد انتقلت مؤخراً، لذا أحتاج إلى التسجيل للتصويت في عنواني الجديد.',
        citizenReplyPhonetic: 'MAR-ha-ban! la-qad in-ta-QAL-tu mu-AKH-kha-ran li-DHA ah-TAAJ i-la at-tas-JEEL lit-tas-WEET'
      },
      HI: {
        native: 'नमस्ते! मैं एक गैर-दलीय सामुदायिक स्वयंसेवक हूँ। क्या आप अपने वर्तमान आवासीय पते पर मतदान करने के लिए पंजीकृत हैं?',
        phonetic: 'na-mas-TEH! mayn ek gair-da-LEE-ya saa-mu-DAA-yik sva-yam-SE-vak hoon. kyaa aap AP-ne var-ta-MAAN pa-TE par mat-DAAN ke li-ye pan-JEE-krit hain?',
        citizenReplyNative: 'नमस्ते! मैं हाल ही में नए घर में आया हूँ, इसलिए मुझे अपने नए पते पर मतदाता पंजीकरण कराना है।',
        citizenReplyPhonetic: 'na-mas-TEH! mayn haal hee men na-ye ghar men AA-yaa hoon is-li-ye MOO-jhe na-ye pa-TE par pan-jee-KA-ran ka-RAA-naa hai'
      },
      RU: {
        native: 'Здравствуйте! Я беспартийный общественный волонтёр. Вы зарегистрированы для голосования по вашему текущему адресу проживания?',
        phonetic: 'ZDRA-stvooy-tye! ya byes-par-TEEY-nyy ab-SHCHEST-vyen-nyy va-lan-TYOR. vy za-rye-gees-TREE-ra-va-ny dlya ga-la-sa-VA-nee-ya pa VA-she-moo tye-KOO-shche-moo AD-rye-soo?',
        citizenReplyNative: 'Здравствуйте! Я недавно переехал, поэтому мне нужно зарегистрироваться для голосования по новому адресу.',
        citizenReplyPhonetic: 'ZDRA-stvooy-tye! ya nye-DAV-na pye-rye-YE-khal pa-EH-ta-moo mnye NOOZH-na za-rye-gees-TREE-ra-vat-sya'
      },
      UK: {
        native: 'Вітаю! Я позапартійний громадський волонтер. Чи зареєстровані ви для голосування за вашою поточною домашньою адресою?',
        phonetic: 'vi-TA-yu! ya po-za-par-TIY-nyy hro-MADS-kyy vo-lon-TER. chy za-re-ye-STRO-va-ni vy dlya ho-lo-su-VAN-nya za VA-sho-yu po-TOCH-no-yu ad-RE-so-yu?',
        citizenReplyNative: 'Вітаю! Я нещодавно переїхав, тому мені потрібно зареєструватися для голосування за новою адресою.',
        citizenReplyPhonetic: 'vi-TA-yu! ya nesh-cho-DAV-no pe-re-YI-khav to-MU me-NI po-TRIB-no za-re-ye-stru-VA-ty-sya'
      },
      NL: {
        native: 'Hallo! Ik ben een onpartijdige buurtvrijwilliger. Staat u op uw huidige woonadres geregistreerd om te stemmen?',
        phonetic: 'HAH-loh! ik ben uhn on-par-TEY-di-khuh BUURT-vrey-vil-li-kher. staat uu op uuw HOY-di-khuh VOON-ah-dres khuh-ruh-khis-TRAYRT om tuh STEM-men?',
        citizenReplyNative: 'Hallo! Ik ben onlangs verhuisd, dus ik moet me op mijn nieuwe adres registreren om te stemmen.',
        citizenReplyPhonetic: 'HAH-loh! ik ben ON-lahngs ver-HOYST dus ik moot muh op meyn NEE-wuh ah-DRES ray-khis-TRAY-ren'
      },
      HE: {
        native: 'שלום! אני מתנדב קהילתי א-מפלגתי. האם אתה רשום להצביע בכתובת המגורים הנוכחית שלך?',
        phonetic: 'sha-LOM! a-NEE mit-na-DEV ke-hee-la-TEE a-mif-lag-TEE. ha-EEM a-TAH ra-SHOOM le-hats-BEE-a bi-khto-VET ha-me-goo-REEM ha-no-che-CHEET shel-CHA?',
        citizenReplyNative: 'שלום! עברתי דירה לאחרונה, ולכן אני צריך להירשם להצביע בכתובת החדשה שלי.',
        citizenReplyPhonetic: 'sha-LOM! a-VAR-tee dee-RAH le-a-cha-ro-NAH ve-la-CHEN a-NEE tsa-REECH le-hee-ra-SHEM le-hats-BEE-a'
      }
    }
  },
  {
    id: 'voter-step-2',
    stepNumber: 2,
    ulCode: 'UL 2.2',
    title: 'Step 2 · Eligibility Verification (Citizenship & Age 18+ by Election Day)',
    formFieldLabel: 'Voter Eligibility Checkboxes (Citizenship & Age 18+)',
    volunteerPromptEn:
      'To register to vote, please confirm that you are a citizen and will be at least eighteen years old on or before Election Day.',
    citizenReplyEn:
      'Yes, I am a citizen and I am over eighteen years old. Which boxes should I check here?',
    legalNoteEn:
      'Both eligibility checkboxes (citizenship and age 18+ by Election Day) must be verified before completing the form.',
    keyVocabularyEn: ['Eligible citizen', 'Eighteen years old', 'Election Day', 'Check the box'],
    byLang: {
      EN: {
        native: 'To register to vote, please confirm that you are a citizen and will be at least eighteen years old on or before Election Day.',
        phonetic: 'too REJ-ih-ster too VOHT, pleez kuhn-FURM that yoo ahr uh SIH-tih-zuhn and wil bee at leest ay-TEEN yeerz OHLD ahn ohr bih-FOHR ih-LEK-shuhn DAY.',
        citizenReplyNative: 'Yes, I am a citizen and I am over eighteen years old. Which boxes should I check here?',
        citizenReplyPhonetic: 'yes, ahy am uh SIH-tih-zuhn and ahy am OH-ver ay-TEEN yeerz OHLD.'
      },
      ES: {
        native: 'Para registrarse para votar, confirme por favor que es ciudadano y que tendrá al menos dieciocho años el día de las elecciones o antes.',
        phonetic: 'PAH-rah rreh-hees-TRAHR-seh PAH-rah boh-TAHR kohn-FEER-meh pohr fah-BOHR keh ehs syoo-dah-DAH-noh ee keh tehn-DRAH ahl MEH-nohs dyeh-syoh-CHOH AH-nyohs',
        citizenReplyNative: 'Sí, soy ciudadano y tengo más de dieciocho años. ¿Qué casillas debo marcar aquí?',
        citizenReplyPhonetic: 'see soy syoo-dah-DAH-noh ee TEHN-goh mahs deh dyeh-syoh-CHOH AH-nyohs keh kah-SEE-yahs DEH-boh mahr-KAHR'
      },
      FR: {
        native: 'Pour vous inscrire sur les listes électorales, veuillez confirmer que vous êtes citoyen et que vous aurez au moins dix-huit ans le jour du scrutin.',
        phonetic: 'poor voo zahn-SKREER soor leh leest eh-lehk-toh-RAHL vuh-YEH kohn-feer-MEH kuh voo zeht see-twah-YAHN eh kuh voo zoh-REH oh mwahn deez-weet AHN',
        citizenReplyNative: 'Oui, je suis citoyen et j’ai plus de dix-huit ans. Quelles cases dois-je cocher ici ?',
        citizenReplyPhonetic: 'wee zhuh swee see-twah-YAHN eh zheh ploo duh deez-weet AHN kehl kahz dwahzh koh-SHEH ee-SEE'
      },
      DE: {
        native: 'Um sich als Wähler zu registrieren, bestätigen Sie bitte, dass Sie Staatsbürger sind und am Wahltag mindestens achtzehn Jahre alt sein werden.',
        phonetic: 'oom zikh ahls VEH-ler tsoo re-gis-TREE-ren buh-SHTEH-ti-gen zee BIH-tuh dahs zee SHTAATS-buer-ger zint oont ahm VAHL-tahk AHKHT-tsayn YAH-ruh ahlt zeyn',
        citizenReplyNative: 'Ja, ich bin Staatsbürger und über achtzehn Jahre alt. Welche Kästchen soll ich hier ankreuzen?',
        citizenReplyPhonetic: 'yah ikh bin SHTAATS-buer-ger oont UE-ber AHKHT-tsayn YAH-ruh ahlt VEL-khuh KEST-khen zol ikh AHN-kroy-tsen'
      },
      IT: {
        native: 'Per registrarsi al voto, confermi per favore di essere cittadino e di avere almeno diciotto anni entro il giorno delle elezioni.',
        phonetic: 'pehr reh-jees-TRAHR-see ahl VOH-toh kohn-FEHR-mee pehr fah-VOH-reh dee EHS-seh-reh cheet-tah-DEE-noh eh dee ah-VEH-reh ahl-MEH-noh dee-CHOHT-toh AHN-nee',
        citizenReplyNative: 'Sì, sono cittadino e ho più di diciotto anni. Quali caselle devo barrre qui?',
        citizenReplyPhonetic: 'see SOH-noh cheet-tah-DEE-noh eh oh pyoo dee dee-CHOHT-toh AHN-nee KWAH-lee kah-ZEHL-leh DEH-voh bahr-RAH-reh'
      },
      PT: {
        native: 'Para se registrar para votar, confirme por favor que você é cidadão e terá pelo menos dezoito anos até o dia da eleição.',
        phonetic: 'PAH-rah see heh-zhees-TRAHR PAH-rah voh-TAHR kohn-FEER-mee por fah-VOR kee voh-SEH eh see-dah-DOWN ee teh-RAH PEH-loo MEH-noos deh-ZOY-too AH-noos',
        citizenReplyNative: 'Sim, sou cidadão e tenho mais de dezoito anos. Quais caixas devo marcar aqui?',
        citizenReplyPhonetic: 'seeng soh see-dah-DOWN ee TAY-nyoo mays jee deh-ZOY-too AH-noos kways KAY-shahs DEH-voo mahr-KAHR'
      },
      JA: {
        native: '有権者登録をするには、市民であり、選挙日当日までに18歳以上であることを確認してください。',
        phonetic: 'yuu-ken-sha too-ro-ku o su-ru ni wa shi-min de a-ri sen-kyo-bi too-ji-tsu ma-de ni juu-has-sai i-joo de a-ru ko-to o ka-ku-nin shi-te ku-da-sai',
        citizenReplyNative: 'はい、私は市民で18歳以上です。どのチェックボックスに印をつければよいですか？',
        citizenReplyPhonetic: 'hai wa-ta-shi wa shi-min de juu-has-sai i-joo de-su do-no chek-ku bok-ku-su ni shi-ru-shi o tsu-ke-re-ba yoi de-su ka'
      },
      KO: {
        native: '유권자 등록을 위해 귀하가 시민권자이며 선거일 당일 기준 만 18세 이상임을 확인해 주세요.',
        phonetic: 'yu-gwon-ja deung-nok-eul wi-hae gwi-ha-ga si-min-gwon-ja-i-myeo seon-geo-il dang-il gi-jun man sip-pal-se i-sang-im-eul hwak-in-hae ju-se-yo',
        citizenReplyNative: '네, 저는 시민권자이고 만 18세 이상입니다. 여기 어느 칸에 표시하면 되나요?',
        citizenReplyPhonetic: 'ne jeo-neun si-min-gwon-ja-i-go man sip-pal-se i-sang-im-ni-da yeo-gi eo-neu kan-e pyo-si-ha-myeon doe-na-yo'
      },
      ZH: {
        native: '为了办理选民登记，请确认您是公民，并且在选举日当天或之前年满十八周岁。',
        phonetic: 'wèi-le bàn-lǐ xuǎn-mín dēng-jì qǐng què-rèn nín shì gōng-mín bìng-qiě zài xuǎn-jǔ-rì dāng-tiān huò zhī-qián nián mǎn shí-bā zhōu-suì',
        citizenReplyNative: '是的，我是公民，而且已经年满十八岁了。我应该勾选这里的哪几个方框？',
        citizenReplyPhonetic: 'shì de wǒ shì gōng-mín ér-qiě yǐ-jīng nián mǎn shí-bā suì le wǒ yīng-gāi gōu-xuǎn nǎ jǐ-ge fāng-kuàng'
      },
      AR: {
        native: 'للتسجيل للتصويت، يرجى تأكيد أنك مواطن وأن عمرك سيكون ثمانية عشر عاماً على الأقل في يوم الانتخابات أو قبله.',
        phonetic: 'lit-tas-JEEL lit-tas-WEET yur-JAA ta-KEED AN-na-ka mu-WAA-tin wa AN-na UM-ra-ka sa-ya-KOON tha-MAA-ni-ya-ta A-shar AA-man yawm al-in-ti-khaa-BAAT',
        citizenReplyNative: 'نعم، أنا مواطن وعمري فوق ثمانية عشر عاماً. أي مربعات يجب أن أضع علامة فيها هنا؟',
        citizenReplyPhonetic: 'na-AM A-na mu-WAA-tin wa UM-ree fawq tha-MAA-ni-ya-ta A-shar AA-man'
      },
      HI: {
        native: 'मतदाता के रूप में पंजीकरण करने के लिए कृपया पुष्टि करें कि आप नागरिक हैं और चुनाव के दिन तक आपकी आयु कम से कम अठारह वर्ष होगी।',
        phonetic: 'mat-DAA-taa ke roop men pan-jee-KA-ran ke li-ye KRI-pa-yaa PUSH-ti ka-ren ki aap NAA-ga-rik hain aur chu-NAAV ke din tak AAP-kee AA-yu a-THAA-rah varsh ho-gee',
        citizenReplyNative: 'हाँ जी, मैं नागरिक हूँ और मेरी उम्र अठारह वर्ष से अधिक है। मुझे यहाँ किन बॉक्सों पर निशान लगाना चाहिए?',
        citizenReplyPhonetic: 'haan jee mayn NAA-ga-rik hoon aur ME-ree umr a-THAA-rah varsh se a-DHIK hai'
      },
      RU: {
        native: 'Для регистрации избирателя подтвердите, пожалуйста, что вы являетесь гражданином и вам исполнится восемнадцать лет в день выборов или ранее.',
        phonetic: 'dlya rye-gees-TRA-tsee-ee eez-bee-RA-tye-lya pat-vyer-DEE-tye pa-ZHAH-loo-sta shto vy grazh-da-NEEN ee vam ees-POL-neet-sya va-syem-NAD-tsat lyet',
        citizenReplyNative: 'Да, я гражданин и мне больше восемнадцати лет. Какие поля мне нужно здесь отметить?',
        citizenReplyPhonetic: 'da ya grazh-da-NEEN ee mnye BOL-she va-syem-NAD-tsa-tee lyet ka-KEE-ye pa-LYA mnye NOOZH-na at-MYE-teet'
      },
      UK: {
        native: 'Для реєстрації виборця підтвердьте, будь ласка, що ви є громадянином і вам виповниться вісімнадцять років у день виборів або раніше.',
        phonetic: 'dlya re-ye-STRA-tsi-yi vy-BOR-tsya pid-TVERD-te bood LAS-ka shcho vy ye hro-ma-DYA-ny-nom i vam VY-pov-nyt-sya vi-sim-NAD-tsyat RO-kiv',
        citizenReplyNative: 'Так, я громадянин і мені більше вісімнадцяти років. Які клітинки мені потрібно тут позначити?',
        citizenReplyPhonetic: 'tak ya hro-ma-DYA-nyn i me-NI BIL-she vi-sim-NAD-tsya-ty RO-kiv ya-KI kli-TYN-ky po-TRIB-no poz-NA-chy-ty'
      },
      NL: {
        native: 'Om u als kiezer te registreren, bevestig alstublieft dat u staatsburger bent en op de verkiezingsdag ten minste achttien jaar oud bent.',
        phonetic: 'om uu ahls KEE-zer tuh ray-khis-TRAY-ren buh-VES-tikh ahl-stuu-BLEEFT daht uu STAATS-bur-kher bent en op duh ver-KEE-zings-dahkh AHKH-teen yaar owt bent',
        citizenReplyNative: 'Ja, ik ben staatsburger en ouder dan achttien jaar. Welke vakjes moet ik hier aankruisen?',
        citizenReplyPhonetic: 'yaa ik ben STAATS-bur-kher en OW-der dahn AHKH-teen yaar VEL-kuh VAHK-yes moot ik AAN-kroy-sen'
      },
      HE: {
        native: 'כדי להירשם להצביע, אנא אשר שאתה אזרח ושתהיה בן שמונה-עשרה לפחות ביום הבחירות או לפניו.',
        phonetic: 'ke-DEY le-hee-ra-SHEM le-hats-BEE-a A-na a-SHER she-a-TAH ez-RACH ve-she-tih-YEH ben shmo-ne-es-RE le-fa-CHOT be-YOM ha-bchee-ROT',
        citizenReplyNative: 'כן, אני אזרח ואני מעל גיל שמונה-עשרה. אילו משבצות עליי לסמן כאן?',
        citizenReplyPhonetic: 'ken a-NEE ez-RACH ve-a-NEE me-AL geel shmo-ne-es-RE EY-loo mish-be-TSOT a-LAY le-sa-MEN kan'
      }
    }
  },
  {
    id: 'voter-step-3',
    stepNumber: 3,
    ulCode: 'UL 2.3',
    title: 'Step 3 · Full Legal Name, Date of Birth & Residential Street Address',
    formFieldLabel: 'Legal Name, Birthdate & Physical Residence (No P.O. Boxes)',
    volunteerPromptEn:
      'Please print your full legal name, your date of birth, and your exact residential street address including apartment number.',
    citizenReplyEn:
      'Here are my first and last name, my date of birth, and my apartment number on Oak Street.',
    legalNoteEn:
      'A physical residential street address is required to assign the voter’s correct precinct and local ballot.',
    keyVocabularyEn: ['Full legal name', 'Date of birth', 'Residential street address', 'Apartment number'],
    byLang: {
      EN: {
        native: 'Please print your full legal name, your date of birth, and your exact residential street address including apartment number.',
        phonetic: 'pleez PRINT yohr FOOL LEE-guhl NAYM, yohr DAYT uhv BURTH, and yohr eg-ZAKT reh-zih-DEN-shuhl STREET ah-DRES.',
        citizenReplyNative: 'Here are my first and last name, my date of birth, and my apartment number on Oak Street.',
        citizenReplyPhonetic: 'heer ahr mahy FURST and LAST NAYM, mahy DAYT uhv BURTH, and mahy uh-PAHRT-muhnt NUHM-ber.'
      },
      ES: {
        native: 'Por favor, escriba en letra de molde su nombre legal completo, su fecha de nacimiento y su dirección residencial exacta con el número de apartamento.',
        phonetic: 'pohr fah-BOHR ehs-KREE-bah ehn LEH-trah deh MOHL-deh soo NOHM-breh leh-GAHL kohm-PLEH-toh soo FEH-chah deh nah-see-MYEHN-toh ee soo dee-rehk-SYOHN',
        citizenReplyNative: 'Aquí están mi nombre y apellido, mi fecha de nacimiento y mi número de apartamento.',
        citizenReplyPhonetic: 'ah-KEE ehs-TAHN mee NOHM-breh ee ah-peh-YEE-doh mee FEH-chah deh nah-see-MYEHN-toh'
      },
      FR: {
        native: 'Veuillez écrire en lettres majuscules votre nom légal complet, votre date de naissance et votre adresse résidentielle exacte avec le numéro d’appartement.',
        phonetic: 'vuh-YEH eh-KREER ahn LEH-truh mah-zhoo-SKOOL VOH-truh nohn leh-GAHL kohn-PLEH VOH-truh daht duh neh-SAHNS eh VOH-truh ah-DREHS',
        citizenReplyNative: 'Voici mon prénom et mon nom de famille, ma date de naissance et mon numéro d’appartement.',
        citizenReplyPhonetic: 'vwah-SEE mohn preh-NOHN eh mohn nohn duh fah-MEEY mah daht duh neh-SAHNS'
      },
      DE: {
        native: 'Bitte schreiben Sie in Druckbuchstaben Ihren vollständigen gesetzlichen Namen, Ihr Geburtsdatum und Ihre genaue Wohnadresse einschließlich Wohnungsnummer.',
        phonetic: 'BIH-tuh SHREY-ben zee in DROOK-bookh-shtah-ben EE-ren FOL-shten-di-gen NAH-men eer guh-BOORTS-dah-toom oont EE-ruh VOHN-ah-dres-uh',
        citizenReplyNative: 'Hier sind mein Vor- und Nachname, mein Geburtsdatum und meine Wohnungsnummer.',
        citizenReplyPhonetic: 'heer zint meyn FOR oont NAHKH-nah-muh meyn guh-BOORTS-dah-toom oont MEY-nuh VOH-noongs-noo-mer'
      },
      IT: {
        native: 'Per favore, scriva in stampatello il Suo nome e cognome legale completo, la data di nascita e l’indirizzo di residenza esatto con il numero di interno.',
        phonetic: 'pehr fah-VOH-reh SKREE-vah een stahm-pah-TEHL-loh eel SOO-oh NOH-meh eh koh-NYOH-meh lah DAH-tah dee NAH-shee-tah eh leen-dee-REET-soh',
        citizenReplyNative: 'Ecco il mio nome e cognome, la mia data di nascita e il numero del mio appartamento.',
        citizenReplyPhonetic: 'EHK-koh eel MEE-oh NOH-meh eh koh-NYOH-meh lah MEE-ah DAH-tah dee NAH-shee-tah'
      },
      PT: {
        native: 'Por favor, escreva em letra de forma seu nome legal completo, sua data de nascimento e seu endereço residencial exato com o número do apartamento.',
        phonetic: 'por fah-VOR ehs-KREH-vah aym LEH-trah jee FOR-mah seh-oo NOH-mee leh-GAHW kohm-PLEH-too SOO-ah DAH-tah jee nah-see-MEYN-too ee seh-oo eyn-deh-REH-soo',
        citizenReplyNative: 'Aqui estão meu nome e sobrenome, minha data de nascimento e o número do meu apartamento.',
        citizenReplyPhonetic: 'ah-KEE ehs-TOWN meh-oo NOH-mee ee soh-breh-NOH-mee MEE-nyah DAH-tah jee nah-see-MEYN-too'
      },
      JA: {
        native: '戸籍上の氏名、生年月日、そして部屋番号を含む正確な現住所を活字体でご記入ください。',
        phonetic: 'ko-se-ki-joo no shi-mei sei-nen-gap-pi so-shi-te he-ya ban-goo o fu-ku-mu sei-ka-ku na gen-juu-sho o ka-tsu-ji-tai de go-ki-nyuu ku-da-sai',
        citizenReplyNative: 'こちらが私の名前と苗字、生年月日、そしてアパートの部屋番号です。',
        citizenReplyPhonetic: 'ko-chi-ra ga wa-ta-shi no na-ma-e to myoo-ji sei-nen-gap-pi so-shi-te a-paa-to no he-ya ban-goo de-su'
      },
      KO: {
        native: '법적 성명 전체와 생년월일, 그리고 동·호수를 포함한 정확한 실제 거주지 도로명 주소를 정자체로 적어 주세요.',
        phonetic: 'beop-jeok seong-myeong jeon-che-wa saeng-nyeon-wol-il geu-ri-go dong ho-su-reul po-ham-han jeong-hwak-han ge-ju-ji ju-so-reul jeo-geo ju-se-yo',
        citizenReplyNative: '여기 제 이름과 성, 생년월일, 그리고 아파트 호수를 적었습니다.',
        citizenReplyPhonetic: 'yeo-gi je i-reum-gwa seong saeng-nyeon-wol-il geu-ri-go a-pa-teu ho-su-reul jeo-geot-seum-ni-da'
      },
      ZH: {
        native: '请用正楷填写您的法定全名、出生日期，以及包含公寓门牌号在内的准确居住街道地址。',
        phonetic: 'qǐng yòng zhèng-kǎi tián-xiě nín de fǎ-dìng quán-míng chū-shēng rì-qī yǐ-jí bāo-hán gōng-yù mén-pái-hào de zhǔn-què jū-zhù dì-zhǐ',
        citizenReplyNative: '这是我的姓氏和名字、出生日期，以及我的公寓房间号。',
        citizenReplyPhonetic: 'zhè shì wǒ de xìng-shì hé míng-zì chū-shēng rì-qī yǐ-jí wǒ de gōng-yù fáng-jiān hào'
      },
      AR: {
        native: 'يرجى كتابة اسمك القانوني الكامل وتاريخ ميلادك وعنوان سكنك الدقيق بما في ذلك رقم الشقة بخط واضح.',
        phonetic: 'yur-JAA ki-TAA-bat IS-mi-ka al-qaa-noo-NEE al-KAA-mil wa taa-REEKH mee-LAA-di-ka wa un-WAAN sa-KA-ni-ka ad-da-QEEQ ma-a RA-qam ash-SHIQ-qah',
        citizenReplyNative: 'ها هو اسمي الأول واسم العائلة، وتاريخ ميلادي، ورقم شقتي.',
        citizenReplyPhonetic: 'haa HU-wa IS-mee al-AW-wal was-m al-AA-i-lah wa taa-REEKH mee-LAA-dee wa RA-qam shiq-QA-tee'
      },
      HI: {
        native: 'कृपया अपना पूरा कानूनी नाम, अपनी जन्म तिथि, और अपार्टमेंट नंबर सहित अपना सटीक आवासीय पता साफ़ अक्षरों में लिखें।',
        phonetic: 'KRI-pa-yaa AP-naa POO-raa kaa-noo-NEE naam AP-nee janm TI-thi aur a-paart-ment nam-bar sa-hit AP-naa sa-TEEK pa-TAA saaf AK-sha-ron men LI-khen',
        citizenReplyNative: 'यहाँ मेरा नाम और उपनाम, मेरी जन्म तिथि और मेरे अपार्टमेंट का नंबर लिखा है।',
        citizenReplyPhonetic: 'ya-HAAN ME-raa naam aur up-naam ME-ree janm TI-thi aur a-paart-ment kaa nam-bar LI-khaa hai'
      },
      RU: {
        native: 'Пожалуйста, напишите печатными буквами ваше полное официальное имя, дату рождения и точный адрес проживания, включая номер квартиры.',
        phonetic: 'pa-ZHAH-loo-sta na-pee-SHEE-tye pye-CHAT-ny-mee BOOK-va-mee VA-she POL-na-ye EE-mya DA-too razh-DYE-nee-ya ee TOCH-nyy AD-ryes s NO-mye-ram kvar-TEE-ry',
        citizenReplyNative: 'Вот моё имя и фамилия, дата рождения и номер моей квартиры.',
        citizenReplyPhonetic: 'vot ma-YO EE-mya ee fa-MEE-lee-ya DA-ta razh-DYE-nee-ya ee NO-myer ma-YEY kvar-TEE-ry'
      },
      UK: {
        native: 'Будь ласка, напишіть друкованими літерами ваше повне офіційне ім’я, дату народження та точну адресу проживання включно з номером квартири.',
        phonetic: 'bood LAS-ka na-py-SHIT dru-ko-VA-ny-my li-TE-ra-my VA-she POV-ne im-YA DA-tu na-RO-dzhen-nya ta TOCH-nu ad-RE-su z NO-me-rom kvar-TY-ry',
        citizenReplyNative: 'Ось моє ім’я та прізвище, дата народження та номер моєї квартири.',
        citizenReplyPhonetic: 'os mo-YE im-YA ta PRIZ-vy-shche DA-ta na-RO-dzhen-nya ta NO-mer mo-YE-yi kvar-TY-ry'
      },
      NL: {
        native: 'Schrijf alstublieft in blokletters uw volledige wettelijke naam, uw geboortedatum en uw exacte woonadres inclusief huisnummer.',
        phonetic: 'skhreyf ahl-stuu-BLEEFT in BLOK-let-ters uuw vol-LAY-di-khuh NAAM uuw khuh-BOR-tuh-daa-tum en uuw VOON-ah-dres',
        citizenReplyNative: 'Hier zijn mijn voor- en achternaam, mijn geboortedatum en mijn appartementnummer.',
        citizenReplyPhonetic: 'heer zeyn meyn VOR en AHKH-ter-naam meyn khuh-BOR-tuh-daa-tum en meyn ah-par-tuh-MENT-nuh-mer'
      },
      HE: {
        native: 'אנא כתוב באותיות דפוס ברורות את שמך החוקי המלא, תאריך הלידה שלך, וכתובת המגורים המדויקת כולל מספר דירה.',
        phonetic: 'A-na ktov be-o-ti-YOT dfoos be-roo-ROT et shim-CHA ha-cho-KEE ha-ma-LE ta-a-REECH ha-ley-DAH shel-CHA ve-khto-VET ha-me-goo-REEM',
        citizenReplyNative: 'הנה השם הפרטי ושם המשפחה שלי, תאריך הלידה שלי ומספר הדירה שלי.',
        citizenReplyPhonetic: 'hi-NE ha-SHEM ha-pra-TEE ve-SHEM ha-mish-pa-CHAH she-LEE ta-a-REECH ha-ley-DAH oo-mis-PAR ha-dee-RAH'
      }
    }
  },
  {
    id: 'voter-step-4',
    stepNumber: 4,
    ulCode: 'UL 2.4',
    title: 'Step 4 · Identification Number (Driver’s License, State ID, or Last 4 of SSN)',
    formFieldLabel: 'Voter ID Verification Number (License/ID or SSN Last 4)',
    volunteerPromptEn:
      'Please provide your driver’s license or state ID number, or the last four digits of your Social Security number.',
    citizenReplyEn:
      'I have my state ID card right here, and I can also write the last four digits.',
    legalNoteEn:
      'If a voter does not have a driver’s license or SSN, they may check "None" and a unique voter ID will be assigned by the election office.',
    keyVocabularyEn: ['Driver’s license', 'State ID card', 'Last four digits', 'Unique voter ID'],
    byLang: {
      EN: {
        native: 'Please provide your driver’s license or state ID number, or the last four digits of your Social Security number.',
        phonetic: 'pleez proh-VAHYD yohr DRAHY-verz LAHY-suhns ohr STAYT ahy-DEE NUHM-ber, ohr thuh LAST FOHR DIH-jits uhv yohr SOH-shuhl sih-KYOOR-ih-tee NUHM-ber.',
        citizenReplyNative: 'I have my state ID card right here, and I can also write the last four digits.',
        citizenReplyPhonetic: 'ahy hav mahy STAYT ahy-DEE KAHRD rahyt HEER.'
      },
      ES: {
        native: 'Por favor, indique el número de su licencia de conducir o identificación estatal, o los últimos cuatro dígitos de su Seguro Social.',
        phonetic: 'pohr fah-BOHR een-DEE-keh ehl NOO-meh-roh deh soo lee-SEHN-syah deh kohn-doo-SEER oh lohs OOL-tee-mohs KWAH-troh DEE-hee-tohs',
        citizenReplyNative: 'Tengo mi tarjeta de identificación estatal aquí mismo y también puedo anotar los últimos cuatro dígitos.',
        citizenReplyPhonetic: 'TEHN-goh mee tahr-HEH-tah deh ee-dehn-tee-fee-kah-SYOHN ah-KEE MEES-moh'
      },
      FR: {
        native: 'Veuillez indiquer votre numéro de permis de conduire ou de carte d’identité, ou les quatre derniers chiffres de votre numéro de sécurité sociale.',
        phonetic: 'vuh-YEH ahn-dee-KEH VOH-truh noo-meh-ROH duh pehr-MEE duh kohn-DWEER oo leh KAH-truh dehr-NYEH SHEE-fruh',
        citizenReplyNative: 'J’ai ma carte d’identité juste ici et je peux aussi inscrire les quatre derniers chiffres.',
        citizenReplyPhonetic: 'zheh mah kahrt dee-dahn-tee-TEH zhoost ee-SEE eh zhuh puh oh-SEE ahn-SKREER leh KAH-truh SHEE-fruh'
      },
      DE: {
        native: 'Bitte geben Sie Ihre Führerschein- oder Personalausweisnummer oder die letzten vier Ziffern Ihrer Sozialversicherungsnummer an.',
        phonetic: 'BIH-tuh GAY-ben zee EE-ruh FUE-rer-sheyn OH-der per-zoh-NAHL-ows-veys-noo-mer OH-der dee LETS-ten feer TSIH-fern ahn',
        citizenReplyNative: 'Ich habe meinen Ausweis direkt hier und kann auch die letzten vier Ziffern eintragen.',
        citizenReplyPhonetic: 'ikh HAH-buh MEY-nen OWS-veys dee-REKT heer oont kahn owkh dee LETS-ten feer TSIH-fern EYN-trah-gen'
      },
      IT: {
        native: 'Per favore, indichi il numero della patente o della carta d’identità, oppure le ultime quattro cifre del codice previdenziale.',
        phonetic: 'pehr fah-VOH-reh een-DEE-kee eel NOO-meh-roh DEHL-lah pah-TEHN-teh oh DEHL-lah KAHR-tah dee-dehn-tee-TAH oh leh OOL-tee-meh KWAHT-troh CHEE-freh',
        citizenReplyNative: 'Ho la mia carta d’identità proprio qui e posso scrivere anche le ultime quattro cifre.',
        citizenReplyPhonetic: 'oh lah MEE-ah KAHR-tah dee-dehn-tee-TAH PROH-pryoh kwee eh POHS-soh SKREE-veh-reh'
      },
      PT: {
        native: 'Por favor, informe o número da sua carteira de motorista ou documento de identidade, ou os quatro últimos dígitos do seu registro social.',
        phonetic: 'por fah-VOR een-FOR-mee oo NOO-meh-roo dah SOO-ah kahr-TAY-rah jee moh-toh-REES-tah oh oos KWAH-troo OOL-chee-moos DEE-zhee-toos',
        citizenReplyNative: 'Tenho meu documento de identidade bem aqui e também posso anotar os quatro últimos dígitos.',
        citizenReplyPhonetic: 'TAY-nyoo meh-oo doh-koo-MEYN-too jee ee-deyn-chee-DAH-jee bayng ah-KEE'
      },
      JA: {
        native: '運転免許証または身分証明書の番号、あるいは社会保障番号の下4桁をご記入ください。',
        phonetic: 'un-ten men-kyo-shoo ma-ta-wa mi-bun shoo-mei-sho no ban-goo a-ru-i-wa sha-kai ho-shoo ban-goo no shi-mo yon-ke-ta o go-ki-nyuu ku-da-sai',
        citizenReplyNative: 'ここに身分証明書がありますので、下4桁の番号も記入できます。',
        citizenReplyPhonetic: 'ko-ko ni mi-bun shoo-mei-sho ga a-ri-ma-su no de shi-mo yon-ke-ta no ban-goo mo ki-nyuu de-ki-ma-su'
      },
      KO: {
        native: '운전면허증이나 신분증 번호, 또는 사회보장번호 뒷자리 네 숫자를 기재해 주세요.',
        phonetic: 'un-jeon-myeon-heo-jjeung-i-na sin-bun-jjeung beon-ho tto-neun sa-hoe-bo-jang-beon-ho dwit-ja-ri ne sut-ja-reul gi-jae-hae ju-se-yo',
        citizenReplyNative: '여기 신분증이 바로 있고, 마지막 네 자리 숫자도 적을 수 있습니다.',
        citizenReplyPhonetic: 'yeo-gi sin-bun-jjeung-i ba-ro it-go ma-ji-mak ne ja-ri sut-ja-do jeo-geul su it-seum-ni-da'
      },
      ZH: {
        native: '请提供您的驾驶执照或身份证件号码，或者您的社会安全号码的最后四位数字。',
        phonetic: 'qǐng tí-gōng nín de jià-shǐ zhí-zhào huò shēn-fèn zhèng-jiàn hào-mǎ huò-zhě shè-huì ān-quán hào-mǎ de zuì-hòu sì wèi shù-zì',
        citizenReplyNative: '我这里正好带着身份证件，也可以写下最后四位数字。',
        citizenReplyPhonetic: 'wǒ zhè-lǐ zhèng-hǎo dài-zhe shēn-fèn zhèng-jiàn yě kě-yǐ xiě xià zuì-hòu sì wèi shù-zì'
      },
      AR: {
        native: 'يرجى تقديم رقم رخصة القيادة أو بطاقة الهوية، أو آخر أربعة أرقام من رقم الضمان الاجتماعي.',
        phonetic: 'yur-JAA taq-DEEM RA-qam rukh-sat al-qi-YAA-dah aw bi-TAA-qat al-hu-WEE-yah aw AA-khir ar-ba-at ar-QAAM',
        citizenReplyNative: 'معي بطاقة الهوية الخاصة بي هنا، ويمكنني أيضاً كتابة آخر أربعة أرقام.',
        citizenReplyPhonetic: 'MA-ee bi-TAA-qat al-hu-WEE-yah hu-na wa yum-ki-nu-nee ki-TAA-bat AA-khir ar-ba-at ar-QAAM'
      },
      HI: {
        native: 'कृपया अपने ड्राइविंग लाइसेंस या राज्य पहचान पत्र का नंबर, अथवा अपने सामाजिक सुरक्षा नंबर के अंतिम चार अंक दर्ज करें।',
        phonetic: 'KRI-pa-yaa AP-ne draa-i-ving laa-i-sens yaa pa-chaan PA-tra kaa nam-bar a-tha-vaa AN-tim chaar ank darj ka-ren',
        citizenReplyNative: 'मेरे पास यहाँ मेरा पहचान पत्र है, और मैं अंतिम चार अंक भी लिख सकता हूँ।',
        citizenReplyPhonetic: 'ME-re paas ya-HAAN ME-raa pa-chaan PA-tra hai aur mayn AN-tim chaar ank bhee likh SAK-taa hoon'
      },
      RU: {
        native: 'Пожалуйста, укажите номер водительского удостоверения или удостоверения личности, либо последние четыре цифры номера социального страхования.',
        phonetic: 'pa-ZHAH-loo-sta oo-ka-ZHEE-tye NO-myer va-DEE-tyel-ska-va oo-das-ta-vye-RYE-nee-ya LEE-ba pas-LYED-nee-ye che-TY-rye TSEEF-ry',
        citizenReplyNative: 'У меня с собой удостоверение личности, и я также могу вписать последние четыре цифры.',
        citizenReplyPhonetic: 'oo mye-NYA s sa-BOY oo-das-ta-vye-RYE-nee-ye LEECH-nas-tee ee ya ma-GOO fpee-SAT che-TY-rye TSEEF-ry'
      },
      UK: {
        native: 'Будь ласка, вкажіть номер водійського посвідчення або посвідчення особи, чи останні чотири цифри номера соціального страхування.',
        phonetic: 'bood LAS-ka vka-ZHIT NO-mer vo-DIYS-ko-ho pos-VID-chen-nya a-BO os-TAN-ni cho-TY-ry TSYF-ry',
        citizenReplyNative: 'У мене з собою посвідчення особи, і я також можу записати останні чотири цифри.',
        citizenReplyPhonetic: 'oo ME-ne z so-BO-yu pos-VID-chen-nya o-SO-by i ya mo-ZHU za-py-SA-ty os-TAN-ni cho-TY-ry TSYF-ry'
      },
      NL: {
        native: 'Vul alstublieft uw rijbewijs- of identiteitskaartnummer in, of de laatste vier cijfers van uw burgerservicenummer.',
        phonetic: 'vul ahl-stuu-BLEEFT uuw REY-buh-veys of ee-den-tee-TEYTS-kaart-nuh-mer in of duh LAAT-stuh veer SEY-fers',
        citizenReplyNative: 'Ik heb mijn identiteitskaart hier bij me en ik kan ook de laatste vier cijfers opschrijven.',
        citizenReplyPhonetic: 'ik hep meyn ee-den-tee-TEYTS-kaart heer bey muh en ik kahn ohk duh LAAT-stuh veer SEY-fers OP-skhrey-ven'
      },
      HE: {
        native: 'אנא ציין את מספר רישיון הנהיגה או תעודת הזהות שלך, או את ארבע הספרות האחרונות של מספר הביטוח הלאומי.',
        phonetic: 'A-na tsa-YEN et mis-PAR rish-YON ha-ne-hee-GAH o te-oo-DAT ha-ze-HOOT shel-CHA o AR-ba ha-sfa-ROT ha-a-cha-ro-NOT',
        citizenReplyNative: 'יש לי את תעודת הזהות שלי ממש כאן, ואני יכול גם לרשום את ארבע הספרות האחרונות.',
        citizenReplyPhonetic: 'yesh lee et te-oo-DAT ha-ze-HOOT she-LEE ma-MASH kan ve-a-NEE ya-CHOL gam lir-SHOM et AR-ba ha-sfa-ROT'
      }
    }
  },
  {
    id: 'voter-step-5',
    stepNumber: 5,
    ulCode: 'UL 2.6',
    title: 'Step 5 · Vote-by-Mail Ballot & Multilingual Election Materials Request',
    formFieldLabel: 'Absentee / Vote-by-Mail & Preferred Language Ballot Option',
    volunteerPromptEn:
      'Would you like to request a mail-in ballot or receive official election guides and sample ballots in your preferred language?',
    citizenReplyEn:
      'Yes, please! I would like to receive a mail-in ballot and bilingual voter guides in my language.',
    legalNoteEn:
      'Under federal and municipal voting rights protections, voters may request translated sample ballots and language assistance.',
    keyVocabularyEn: ['Mail-in ballot', 'Absentee ballot', 'Sample ballot', 'Preferred language'],
    byLang: {
      EN: {
        native: 'Would you like to request a mail-in ballot or receive official election guides and sample ballots in your preferred language?',
        phonetic: 'wood yoo LAHYK too rih-KWEST uh MAYL-in BAL-uht ohr rih-SEEV uh-FIH-shuhl ih-LEK-shuhn GAHYDZ in yohr prih-FURD LANG-gwij?',
        citizenReplyNative: 'Yes, please! I would like to receive a mail-in ballot and bilingual voter guides in my language.',
        citizenReplyPhonetic: 'yes, pleez! ahy wood LAHYK too rih-SEEV uh MAYL-in BAL-uht in mahy LANG-gwij.'
      },
      ES: {
        native: '¿Le gustaría solicitar una boleta de voto por correo o recibir las guías electorales oficiales en su idioma preferido?',
        phonetic: 'leh goos-tah-REE-ah soh-lee-see-TAHR OO-nah boh-LEH-tah deh BOH-toh pohr koh-RREH-oh oh rreh-see-BEER lahs GEE-ahs eh-lehk-toh-RAH-lehs ehn soo ee-DYOH-mah?',
        citizenReplyNative: '¡Sí, por favor! Me gustaría recibir una boleta por correo y la guía electoral en mi idioma.',
        citizenReplyPhonetic: 'see pohr fah-BOHR meh goos-tah-REE-ah rreh-see-BEER OO-nah boh-LEH-tah pohr koh-RREH-oh'
      },
      FR: {
        native: 'Souhaitez-vous demander un bulletin de vote par correspondance ou recevoir les guides électoraux officiels dans votre langue préférée ?',
        phonetic: 'sweh-teh-VOO duh-mahn-DEH uhn bool-TAHN duh voht pahr koh-rehs-pohn-DAHNS oo ruh-suh-VWAHR leh geed eh-lehk-toh-ROH dahn VOH-truh LAHNG?',
        citizenReplyNative: 'Oui, s’il vous plaît ! J’aimerais recevoir un bulletin par correspondance et le guide dans ma langue.',
        citizenReplyPhonetic: 'wee seel voo PLEH zhehm-REH ruh-suh-VWAHR uhn bool-TAHN pahr koh-rehs-pohn-DAHNS'
      },
      DE: {
        native: 'Möchten Sie Briefwahlunterlagen beantragen oder offizielle Wahlleitfäden und Musterstimmzettel in Ihrer bevorzugten Sprache erhalten?',
        phonetic: 'MOEKH-ten zee BREEF-vahl-oon-ter-lah-gen buh-AHN-trah-gen OH-der of-fi-TSYEL-uh VAHL-leyt-feh-den in EE-rer SHPRAH-khuh er-HAHL-ten?',
        citizenReplyNative: 'Ja, bitte! Ich möchte gerne Briefwahlunterlagen und das Informationsheft in meiner Sprache erhalten.',
        citizenReplyPhonetic: 'yah BIH-tuh ikh MOEKH-tuh GER-nuh BREEF-vahl-oon-ter-lah-gen in MEY-ner SHPRAH-khuh er-HAHL-ten'
      },
      IT: {
        native: 'Desidera richiedere una scheda per il voto per corrispondenza o ricevere le guide elettorali ufficiali nella Sua lingua preferita?',
        phonetic: 'deh-ZEE-deh-rah ree-KYEH-deh-reh OO-nah SKEH-dah pehr eel VOH-toh pehr kohr-rees-pohn-DEHN-tsah oh ree-CHEH-veh-reh leh GWEE-deh NEHL-lah SOO-ah LEEN-gwah?',
        citizenReplyNative: 'Sì, per favore! Vorrei ricevere la scheda per corrispondenza e la guida elettorale nella mia lingua.',
        citizenReplyPhonetic: 'see pehr fah-VOH-reh vor-RAY ree-CHEH-veh-reh lah SKEH-dah eh lah GWEE-dah NEHL-lah MEE-ah LEEN-gwah'
      },
      PT: {
        native: 'Você gostaria de solicitar uma cédula de voto pelo correio ou receber os guias eleitorais oficiais no seu idioma preferido?',
        phonetic: 'voh-SEH gohs-tah-REE-ah jee soh-lee-see-TAHR OO-mah SEH-doo-lah jee VOH-too PEH-loo koh-HAY-oo oh heh-seh-BEHR oos GEE-ahs noo seh-oo ee-jyoh-MAH?',
        citizenReplyNative: 'Sim, por favor! Gostaria de receber a cédula pelo correio e o guia eleitoral no meu idioma.',
        citizenReplyPhonetic: 'seeng por fah-VOR gohs-tah-REE-ah jee heh-seh-BEHR ah SEH-doo-lah PEH-loo koh-HAY-oo'
      },
      JA: {
        native: '郵便投票用紙を申請したり、ご希望の言語で公式の選挙ガイドや見本投票用紙を受け取ったりされますか？',
        phonetic: 'yuu-bin too-hyoo yoo-shi o shin-sei shi-ta-ri go-ki-boo no gen-go de koo-shi-ki no sen-kyo gai-do o u-ke-to-ri sa-re-ma-su ka?',
        citizenReplyNative: 'はい、お願いします！郵便投票用紙と、私の言語で書かれた選挙ガイドを受け取りたいです。',
        citizenReplyPhonetic: 'hai o-ne-gai shi-ma-su yuu-bin too-hyoo yoo-shi to wa-ta-shi no gen-go no sen-kyo gai-do o u-ke-to-ri-tai de-su'
      },
      KO: {
        native: '우편 투표용지를 신청하시거나 선호하시는 언어로 된 공식 선거 안내서와 견본 투표용지를 받아보시겠습니까?',
        phonetic: 'u-pyeon tu-pyo-yong-ji-reul sin-cheong-ha-si-geo-na seon-ho-ha-si-neun eon-eo-ro doen gong-sik seon-geo an-nae-seo-reul ba-da-bo-si-get-seum-ni-kka?',
        citizenReplyNative: '네, 부탁드립니다! 우편 투표용지와 제 모국어로 된 선거 안내서를 받고 싶습니다.',
        citizenReplyPhonetic: 'ne bu-tak-deu-rim-ni-da u-pyeon tu-pyo-yong-ji-wa je mo-gu-geo-ro doen seon-geo an-nae-seo-reul bat-go sip-seum-ni-da'
      },
      ZH: {
        native: '您是否希望申请邮寄选票，或者用您偏好的语言接收官方选举指南和选票样本？',
        phonetic: 'nín shì-fǒu xī-wàng shēn-qǐng yóu-jì xuǎn-piào huò-zhě yòng nín piān-hào de yǔ-yán jiē-shōu guān-fāng xuǎn-jǔ zhǐ-nán?',
        citizenReplyNative: '好的，谢谢！我希望收到邮寄选票以及我母语版本的选民指南。',
        citizenReplyPhonetic: 'hǎo de xiè-xie wǒ xī-wàng shōu-dào yóu-jì xuǎn-piào yǐ-jí wǒ mǔ-yǔ bǎn-běn de xuǎn-mín zhǐ-nán'
      },
      AR: {
        native: 'هل ترغب في طلب بطاقة اقتراع عبر البريد أو استلام أدلة الانتخابات الرسمية ونماذج الاقتراع بلغتك المفضلة؟',
        phonetic: 'hal TAR-ghab fee TA-lab bi-TAA-qat iq-ti-RAA AB-ra al-ba-REED aw is-ti-LAAM a-DIL-lat al-in-ti-khaa-BAAT bi-lu-GHA-ti-ka al-mu-FAD-da-lah?',
        citizenReplyNative: 'نعم من فضلك! أود استلام بطاقة اقتراع بالبريد ودليل الناخبين بلغتي.',
        citizenReplyPhonetic: 'na-AM min FAD-lik a-WAD is-ti-LAAM bi-TAA-qat iq-ti-RAA bil-ba-REED wa da-LEEL an-naa-khi-BEEN bi-lu-GHA-tee'
      },
      HI: {
        native: 'क्या आप डाक मतपत्र का अनुरोध करना चाहेंगे या अपनी पसंदीदा भाषा में आधिकारिक चुनाव मार्गदर्शिका और नमूना मतपत्र प्राप्त करना चाहेंगे?',
        phonetic: 'kyaa aap daak mat-PA-tra kaa a-nu-RODH kar-naa CHAA-hen-ge yaa AP-nee pa-san-DEE-daa BHAA-shaa men chu-NAAV maar-ga-dar-shi-kaa praapt kar-naa CHAA-hen-ge?',
        citizenReplyNative: 'जी हाँ, कृपया! मैं डाक मतपत्र और अपनी भाषा में मतदाता मार्गदर्शिका प्राप्त करना चाहूँगा।',
        citizenReplyPhonetic: 'jee haan KRI-pa-yaa mayn daak mat-PA-tra aur AP-nee BHAA-shaa men maar-ga-dar-shi-kaa praapt kar-naa CHAA-hoon-gaa'
      },
      RU: {
        native: 'Хотите ли вы запросить бюллетень для голосования по почте или получать официальные памятки избирателя на вашем родном языке?',
        phonetic: 'kha-TEE-tye lee vy za-pra-SEET byul-lye-TYEN dlya ga-la-sa-VA-nee-ya pa POCH-tye EE-lee pa-loo-CHAT pa-myat-kee na VA-shem ya-zy-KYE?',
        citizenReplyNative: 'Да, пожалуйста! Я хотел бы получить бюллетень по почте и руководство избирателя на моём языке.',
        citizenReplyPhonetic: 'da pa-ZHAH-loo-sta ya kha-TYEL by pa-loo-CHEET byul-lye-TYEN pa POCH-tye na ma-YOM ya-zy-KYE'
      },
      UK: {
        native: 'Чи бажаєте ви замовити бюлетень для голосування поштою або отримувати офіційні довідники виборця вашою рідною мовою?',
        phonetic: 'chy ba-ZHA-ye-te vy za-MO-vy-ty byu-le-TEN dlya ho-lo-su-VAN-nya POSH-to-yu a-BO o-TRY-mu-va-ty do-vid-ny-ky VA-sho-yu MO-vo-yu?',
        citizenReplyNative: 'Так, будь ласка! Я хотів би отримати бюлетень поштою та довідник виборця моєю мовою.',
        citizenReplyPhonetic: 'tak bood LAS-ka ya kho-TIV by o-TRY-ma-ty byu-le-TEN POSH-to-yu ta do-vid-NYK mo-YE-yu MO-vo-yu'
      },
      NL: {
        native: 'Wilt u een stembiljet per post aanvragen of officiële verkiezingsgidsen en voorbeeldstembiljetten in uw voorkeurstaal ontvangen?',
        phonetic: 'vilt uu uhn STEM-bil-yet per post AAN-vraa-khen of of-fi-SYAY-luh ver-KEE-zings-khit-sen in uuw VOR-keurs-taal ont-VAHNG-en?',
        citizenReplyNative: 'Ja, graag! Ik ontvang graag een stembiljet per post en de kiezersgids in mijn eigen taal.',
        citizenReplyPhonetic: 'yaa khraakh ik ont-VAHNG khraakh uhn STEM-bil-yet per post en duh KEE-zers-khits in meyn TAAL'
      },
      HE: {
        native: 'האם תרצה לבקש פתק הצבעה בדואר או לקבל מדריכי בחירות רשמיים ופתקי הצבעה לדוגמה בשפה המועדפת עליך?',
        phonetic: 'ha-EEM tir-TSE le-va-KESH PE-tek hats-ba-AH ba-DO-ar o le-ka-BEL mad-ree-CHEY bchee-ROT rish-mee-YEEM ba-sa-FAH ha-moo-a-DE-fet a-LE-cha?',
        citizenReplyNative: 'כן, בבקשה! אשמח לקבל מעטפת הצבעה בדואר ומדריך לבוחר בשפה שלי.',
        citizenReplyPhonetic: 'ken be-va-ka-SHAH es-MACH le-ka-BEL ma-a-TE-fet hats-ba-AH ba-DO-ar oo-mad-REECH la-bo-CHER ba-sa-FAH she-LEE'
      }
    }
  },
  {
    id: 'voter-step-6',
    stepNumber: 6,
    ulCode: 'UL 2.8',
    title: 'Step 6 · Legal Signature Attestation, Receipt & Polling Place Confirmation',
    formFieldLabel: 'Voter Signature Box, Date & Official Registration Receipt',
    volunteerPromptEn:
      'Please review your form, sign and date the attestation box, and keep this official receipt with your registration deadline and polling location.',
    citizenReplyEn:
      'I have signed and dated the form. Thank you so much for helping me register to vote today!',
    legalNoteEn:
      'Always hand the voter their dated tear-off receipt and seal completed registration forms in the confidential submission folder.',
    keyVocabularyEn: ['Sign and date', 'Attestation box', 'Official receipt', 'Polling location'],
    byLang: {
      EN: {
        native: 'Please review your form, sign and date the attestation box, and keep this official receipt with your registration deadline and polling location.',
        phonetic: 'pleez rih-VYOO yohr FOHRM, SAHYN and DAYT thuh a-teh-STAY-shuhn BAHKS, and KEEP this uh-FIH-shuhl rih-SEET with yohr POH-ling loh-KAY-shuhn.',
        citizenReplyNative: 'I have signed and dated the form. Thank you so much for helping me register to vote today!',
        citizenReplyPhonetic: 'ahy hav SAHYND and DAY-tid thuh FOHRM. THANGK yoo soh MUHCH fohr HEL-ping mee REJ-ih-ster too VOHT!'
      },
      ES: {
        native: 'Por favor revise su formulario, firme y ponga la fecha en el recuadro de declaración, y conserve este recibo oficial con su centro de votación.',
        phonetic: 'pohr fah-BOHR rreh-BEE-seh soo fohr-moo-LAH-ryoh FEER-meh ee POHN-gah lah FEH-chah ee kohn-SEHR-beh EHS-teh rreh-SEE-boh oh-fee-SYAHL',
        citizenReplyNative: 'He firmado y fechado el formulario. ¡Muchas gracias por ayudarme a registrarme para votar hoy!',
        citizenReplyPhonetic: 'eh feer-MAH-doh ee feh-CHAH-doh ehl fohr-moo-LAH-ryoh MOO-chahs GRAH-syahs pohr ah-yoo-DAHR-meh'
      },
      FR: {
        native: 'Veuillez vérifier votre formulaire, signer et dater l’encadré d’attestation, et conserver ce reçu officiel indiquant votre bureau de vote.',
        phonetic: 'vuh-YEH veh-ree-FYEH VOH-truh for-moo-LEHR see-NYEH eh dah-TEH lahn-kah-DREH eh kohn-sehr-VEH suh ruh-SOO oh-fee-SYEHL',
        citizenReplyNative: 'J’ai signé et daté le formulaire. Merci beaucoup de m’avoir aidé à m’inscrire pour voter aujourd’hui !',
        citizenReplyPhonetic: 'zheh see-NYEH eh dah-TEH luh for-moo-LEHR mehr-SEE boh-KOO duh mah-VWAHR eh-DEH'
      },
      DE: {
        native: 'Bitte überprüfen Sie Ihr Formular, unterschreiben und datieren Sie das Bestätigungsfeld und behalten Sie diese Quittung mit Ihrem Wahllokal.',
        phonetic: 'BIH-tuh ue-ber-PRUE-fen zee eer for-moo-LAHR oon-ter-SHREY-ben oont dah-TEE-ren zee dahs FELT oont buh-HAHL-ten zee DEE-zuh KVIH-toong',
        citizenReplyNative: 'Ich habe das Formular unterschrieben und datiert. Vielen Dank für Ihre Hilfe bei der Wählerregistrierung heute!',
        citizenReplyPhonetic: 'ikh HAH-buh dahs for-moo-LAHR oon-ter-SHREE-ben FEE-len dahnk fuer EE-ruh HIL-fuh'
      },
      IT: {
        native: 'Per favore ricontrolli il modulo, firmi e metta la data nel riquadro di attestazione e conservi questa ricevuta ufficiale con il Suo seggio elettorale.',
        phonetic: 'pehr fah-VOH-reh ree-kohn-TROHL-lee eel MOH-doo-loh FEER-mee eh MEHT-tah lah DAH-tah eh kohn-SEHR-vee KWEHS-tah ree-cheh-VOO-tah',
        citizenReplyNative: 'Ho firmato e datato il modulo. Grazie mille per avermi aiutato a registrarmi per votare oggi!',
        citizenReplyPhonetic: 'oh feer-MAH-toh eh dah-TAH-toh eel MOH-doo-loh GRAH-tsyeh MEEL-leh pehr ah-VEHR-mee ah-yoo-TAH-toh'
      },
      PT: {
        native: 'Por favor, revise seu formulário, assine e coloque a data no campo de declaração e guarde este comprovante oficial com sua seção eleitoral.',
        phonetic: 'por fah-VOR heh-VEE-zee seh-oo for-moo-LAH-ryoo ah-SEE-nee ee koh-LOH-kee ah DAH-tah ee GWAHR-jee EHS-chee kohm-proh-VAHN-chee',
        citizenReplyNative: 'Assinei e coloquei a data no formulário. Muito obrigado por me ajudar a me registrar para votar hoje!',
        citizenReplyPhonetic: 'ah-see-NAY ee koh-loh-KAY ah DAH-tah noo for-moo-LAH-ryoo MWEE-too oh-bree-GAH-doo'
      },
      JA: {
        native: '用紙の内容をご確認のうえ、宣誓欄に署名と日付を記入し、投票所と登録期限が記載されたこの公式受領証を保管してください。',
        phonetic: 'yoo-shi no nai-yoo o go-ka-ku-nin no u-e sen-sei-ran ni sho-mei to hi-zu-ke o ki-nyuu shi ko-no koo-shi-ki ju-ryoo-shoo o ho-kan shi-te ku-da-sai',
        citizenReplyNative: '用紙に署名と日付を記入しました。本日、有権者登録を手伝っていただき本当にありがとうございます！',
        citizenReplyPhonetic: 'yoo-shi ni sho-mei to hi-zu-ke o ki-nyuu shi-ma-shi-ta hon-ji-tsu yuu-ken-sha too-ro-ku o te-tsu-dat-te i-ta-da-ki a-ri-ga-too go-zai-ma-su'
      },
      KO: {
        native: '신청서 내용을 확인하신 뒤 서명란에 서명과 날짜를 적으시고, 투표소 위치와 마감일이 적힌 이 공식 접수증을 보관해 주세요.',
        phonetic: 'sin-cheong-seo nae-yong-eul hwak-in-ha-sin dwi seo-myeong-nan-e seo-myeong-gwa nal-jja-reul jeo-geu-si-go i gong-sik jeop-su-jeung-eul bo-gwan-hae ju-se-yo',
        citizenReplyNative: '신청서에 서명과 날짜를 적었습니다. 오늘 유권자 등록을 도와주셔서 진심으로 감사합니다!',
        citizenReplyPhonetic: 'sin-cheong-seo-e seo-myeong-gwa nal-jja-reul jeo-geot-seum-ni-da o-neul yu-gwon-ja deung-nok-eul do-wa-ju-syeo-seo gam-sa-ham-ni-da'
      },
      ZH: {
        native: '请核对您的表格，在声明栏签名并写上日期，并妥善保管这张印有登记截止日和投票站地址的正式回执。',
        phonetic: 'qǐng hé-duì nín de biǎo-gé zài shēng-míng-lán qiān-míng bìng xiě shàng rì-qī bìng tuǒ-shàn bǎo-guǎn zhè zhāng zhèng-shì huí-zhí',
        citizenReplyNative: '我已经签好名字并写上日期了。非常感谢您今天协助我完成选民登记！',
        citizenReplyPhonetic: 'wǒ yǐ-jīng qiān hǎo míng-zì bìng xiě shàng rì-qī le fēi-cháng gǎn-xiè nín jīn-tiān xié-zhù wǒ wán-chéng xuǎn-mín dēng-jì'
      },
      AR: {
        native: 'يرجى مراجعة الاستمارة، والتوقيع وكتابة التاريخ في مربع الإقرار، والاحتفاظ بهذا الإيصال الرسمي الذي يوضح مركز الاقتراع الخاص بك.',
        phonetic: 'yur-JAA mu-RAA-ja-at al-is-ti-MAA-rah wat-taw-QEE wa ki-TAA-bat at-taa-REEKH wal-ih-ti-FAAD bi-HAA-dhaa al-ee-SAAL ar-ras-MEE',
        citizenReplyNative: 'لقد وقعت وكتبت التاريخ على الاستمارة. شكراً جزيلاً لمساعدتي في التسجيل للتصويت اليوم!',
        citizenReplyPhonetic: 'la-qad waq-QA-tu wa ka-TAB-tu at-taa-REEKH SHUK-ran ja-ZEE-lan li-mu-SAA-a-da-tee fee at-tas-JEEL'
      },
      HI: {
        native: 'कृपया अपने फ़ॉर्म की जाँच करें, घोषणा बॉक्स में हस्ताक्षर और तारीख़ लिखें, और अपने मतदान केंद्र के पते वाली यह आधिकारिक रसीद संभाल कर रखें।',
        phonetic: 'KRI-pa-yaa AP-ne faurm kee jaanch ka-ren has-TAAK-shar aur taa-REEKH LI-khen aur mat-DAAN ken-dra vaa-lee yah ra-SEED sam-BHAAL kar RA-khen',
        citizenReplyNative: 'मैंने फ़ॉर्म पर हस्ताक्षर और तारीख़ लिख दी है। आज मतदाता पंजीकरण में मेरी सहायता करने के लिए आपका बहुत-बहुत धन्यवाद!',
        citizenReplyPhonetic: 'MAY-ne faurm par has-TAAK-shar aur taa-REEKH likh dee hai aaj mat-DAA-taa pan-jee-KA-ran men sa-HAA-ya-taa ke li-ye dhan-ya-VAAD'
      },
      RU: {
        native: 'Пожалуйста, проверьте вашу анкету, поставьте подпись и дату в графе подтверждения и сохраните эту официальную квитанцию с адресом вашего избирательного участка.',
        phonetic: 'pa-ZHAH-loo-sta pra-VYER-tye VA-shoo an-KYE-too pa-STAF-tye POD-pees ee DA-too ee sa-khra-NEE-tye EH-too kvee-TAN-tsee-yu',
        citizenReplyNative: 'Я подписал анкету и поставил дату. Большое спасибо, что помогли мне зарегистрироваться для голосования сегодня!',
        citizenReplyPhonetic: 'ya pat-pee-SAL an-KYE-too ee pa-STA-veel DA-too bal-SHO-ye spa-SEE-ba za PO-mashch'
      },
      UK: {
        native: 'Будь ласка, перевірте вашу анкету, поставте підпис і дату в полі підтвердження та збережіть цю офіційну квитанцію з адресою вашої виборчої дільниці.',
        phonetic: 'bood LAS-ka pe-re-VIR-te VA-shu an-KE-tu po-STAV-te PID-pys i DA-tu ta zbe-re-ZHIT tsyu o-fi-TSIY-nu kvy-TAN-tsi-yu',
        citizenReplyNative: 'Я підписав анкету та поставив дату. Щиро дякую, що допомогли мені зареєструватися для голосування сьогодні!',
        citizenReplyPhonetic: 'ya pid-py-SAV an-KE-tu ta po-STA-vyv DA-tu SHCHY-ro DYA-ku-yu za do-po-MO-hu'
      },
      NL: {
        native: 'Controleer alstublieft uw formulier, zet uw handtekening en de datum in het verklaringsvak en bewaar dit officiële ontvangstbewijs met uw stembureau.',
        phonetic: 'kon-troh-LAYR ahl-stuu-BLEEFT uuw for-muu-LEER zet uuw HAHNT-tay-kuh-ning en duh DAA-tum en buh-VAAR dit ont-VAHNGST-buh-veys',
        citizenReplyNative: 'Ik heb het formulier ondertekend en gedateerd. Hartelijk dank voor uw hulp bij mijn kiezersregistratie vandaag!',
        citizenReplyPhonetic: 'ik hep het for-muu-LEER on-der-TAY-kent HAHR-tuh-likh dahnk vor uuw hulp vand-AAKH'
      },
      HE: {
        native: 'אנא בדוק את הטופס שלך, חתום ורשום תאריך בתיבת ההצהרה, ושמור על קבלה רשמית זו הכוללת את מיקום הקלפי שלך.',
        phonetic: 'A-na bdok et ha-TO-fes shel-CHA cha-TOMoo-rshom ta-a-REECH oo-shmor al ka-ba-LAH rish-MEET zo ha-ko-LE-let et mi-KOOM ha-kal-PEE',
        citizenReplyNative: 'חתמתי ורשמתי תאריך על הטופס. תודה רבה על העזרה ברישום להצבעה היום!',
        citizenReplyPhonetic: 'cha-TAM-tee ve-ra-SHAM-tee ta-a-REECH to-DAH ra-BAH al ha-ez-RAH ba-ree-SHOOM le-hats-BEE-a ha-YOM'
      }
    }
  }
];

export const VOLUNTEER_COMMUNICATION_MODULES: VolunteerCommunicationScenario[] = [
  {
    id: 'vol-mod-1',
    moduleNumber: 1,
    ulCode: 'UL 1.1',
    category: 'Canvassing',
    title: 'Module 1 · Community Canvassing, Clipboard Intake & Confidentiality',
    setting: 'Neighborhood Doorstep & Transit Plaza Outreach Table',
    volunteerScriptEn:
      'Hello! We are community volunteers offering free neighborhood resources and voter registration. Everything is confidential.',
    communityMemberReplyEn:
      'Thank you! Do you have information in my language about community services and how to register?',
    coordinationProtocolEn:
      'Greet with open posture, display your volunteer badge clearly, and offer translated flyers immediately.',
    keyTermsEn: ['Community volunteer', 'Confidential intake', 'Translated flyer', 'Neighborhood resources'],
    byLang: {
      EN: {
        native: 'Hello! We are community volunteers offering free neighborhood resources and voter registration. Everything is confidential.',
        phonetic: 'heh-LOH! wee ahr kah-MYOO-nih-tee vah-luhn-TEERZ AW-fer-ing FREE NAY-ber-hood REE-sohr-siz and VOHT-er reh-jih-STRAY-shuhn.',
        citizenReplyNative: 'Thank you! Do you have information in my language about community services and how to register?',
        citizenReplyPhonetic: 'THANGK yoo! doo yoo hav in-fer-MAY-shuhn in mahy LANG-gwij?'
      },
      ES: {
        native: '¡Hola! Somos voluntarios comunitarios que ofrecemos recursos vecinales gratuitos y registro de votantes. Todo es confidencial.',
        phonetic: 'OH-lah! SOH-mohs boh-loon-TAH-ryohs koh-moo-nee-TAH-ryohs keh oh-freh-SEH-mohs rreh-KOOR-sohs grah-TWEE-tohs ee rreh-HEES-troh deh boh-TAHN-tehs',
        citizenReplyNative: '¡Gracias! ¿Tienen información en mi idioma sobre los servicios comunitarios y cómo registrarse?',
        citizenReplyPhonetic: 'GRAH-syahs TYEH-nehn een-fohr-mah-SYOHN ehn mee ee-DYOH-mah SOH-breh lohs sehr-BEE-syohs'
      },
      FR: {
        native: 'Bonjour ! Nous sommes des bénévoles communautaires offrant des ressources gratuites et l’inscription électorale. Tout est confidentiel.',
        phonetic: 'bohn-ZHOOR! noo sohm deh beh-neh-VOHL koh-moo-noh-TEHR oh-FRAHN deh ruh-SOORS grah-TWEET eh lahn-skreep-SYOHN eh-lehk-toh-RAHL',
        citizenReplyNative: 'Merci ! Avez-vous des informations dans ma langue sur les services communautaires et l’inscription ?',
        citizenReplyPhonetic: 'mehr-SEE ah-veh-VOO deh zahn-for-mah-SYOHN dahn mah LAHNG'
      },
      DE: {
        native: 'Hallo! Wir sind ehrenamtliche Helfer der Gemeinde und bieten kostenlose Nachbarschaftshilfe und Wählerregistrierung an. Alles ist vertraulich.',
        phonetic: 'HAH-loh! veer zint EH-ren-ahmt-li-khuh HEL-fer oont BEE-ten KOHS-ten-loh-zuh NAHKH-bar-shahfts-hil-fuh oont VEH-ler-re-gis-tree-roong ahn',
        citizenReplyNative: 'Danke! Haben Sie Informationen in meiner Sprache über Gemeindangebote und die Registrierung?',
        citizenReplyPhonetic: 'DAHN-kuh HAH-ben zee in-for-mah-TSYOH-nen in MEY-ner SHPRAH-khuh'
      },
      IT: {
        native: 'Buongiorno! Siamo volontari della comunità e offriamo risorse gratuite di quartiere e registrazione elettorale. Tutto è riservato.',
        phonetic: 'bwon-JOR-noh! SYAH-moh voh-lohn-TAH-ree DEHL-lah koh-moo-nee-TAH eh ohf-FRYAH-moh ree-ZOR-seh grah-TWEE-teh eh reh-jees-traht-SYOH-neh',
        citizenReplyNative: 'Grazie! Avete informazioni nella mia lingua sui servizi di comunità e su come iscriversi?',
        citizenReplyPhonetic: 'GRAH-tsyeh ah-VEH-teh een-for-maht-SYOH-nee NEHL-lah MEE-ah LEEN-gwah'
      },
      PT: {
        native: 'Olá! Somos voluntários comunitários oferecendo recursos gratuitos no bairro e cadastro eleitoral. Tudo é confidencial.',
        phonetic: 'oh-LAH! SOH-moos voh-loon-TAH-ryoos koh-moo-nee-TAH-ryoos oh-feh-reh-SEYN-doo heh-KOOR-soos grah-TWEE-toos ee kah-DAHS-troo eh-lay-toh-RAHW',
        citizenReplyNative: 'Obrigado! Vocês têm informações no meu idioma sobre os serviços comunitários e como se cadastrar?',
        citizenReplyPhonetic: 'oh-bree-GAH-doo voh-SEYS tayng een-for-mah-SOYNS noo meh-oo ee-jyoh-MAH'
      },
      JA: {
        native: 'こんにちは！私たちは地域の無料支援と有権者登録をお手伝いしている地域ボランティアです。秘密は厳守されます。',
        phonetic: 'kon-ni-chi-wa! wa-ta-shi-ta-chi wa chi-i-ki no mu-ryoo shi-en to yuu-ken-sha too-ro-ku o o-te-tsu-dai shi-te i-ru bo-ran-ti-a de-su',
        citizenReplyNative: 'ありがとうございます！地域サービスや登録方法について、私の言語で書かれた案内はありますか？',
        citizenReplyPhonetic: 'a-ri-ga-too go-zai-ma-su chi-i-ki saa-bi-su ya too-ro-ku hoo-hoo ni tsui-te wa-ta-shi no gen-go no an-nai wa a-ri-ma-su ka'
      },
      KO: {
        native: '안녕하세요! 저희는 무료 지역사회 지원과 유권자 등록을 돕는 자원봉사자입니다. 모든 내용은 비밀이 보장됩니다.',
        phonetic: 'an-nyeong-ha-se-yo! jeo-hui-neun mu-ryo ji-yeok-sa-hoe ji-won-gwa yu-gwon-ja deung-nok-eul dom-neun ja-won-bong-sa-ja-im-ni-da',
        citizenReplyNative: '감사합니다! 지역사회 서비스와 등록 방법에 대해 제 모국어로 된 안내 자료가 있나요?',
        citizenReplyPhonetic: 'gam-sa-ham-ni-da ji-yeok-sa-hoe seo-bi-seu-wa deung-nok bang-beop-e dae-hae an-nae ja-ryo-ga in-na-yo'
      },
      ZH: {
        native: '您好！我们是社区志愿者，提供免费的邻里互助资源和选民登记服务。所有信息均严格保密。',
        phonetic: 'nín hǎo! wǒ-men shì shè-qū zhì-yuàn-zhě tí-gōng miǎn-fèi de lín-lǐ hù-zhù zī-yuán hé xuǎn-mín dēng-jì fú-wù',
        citizenReplyNative: '谢谢！请问你们有我母语版本的社区服务介绍和登记指南吗？',
        citizenReplyPhonetic: 'xiè-xie qǐng-wèn nǐ-men yǒu wǒ mǔ-yǔ bǎn-běn de shè-qū fú-wù jiè-shào ma'
      },
      AR: {
        native: 'مرحباً! نحن متطوعون مجتمعيون نقدم موارد مجانية للحي وخدمة تسجيل الناخبين. جميع المعلومات سرية تماماً.',
        phonetic: 'MAR-ha-ban! NAH-nu mu-ta-taw-wi-OON muj-ta-ma-iy-YOON nu-QAD-dim ma-WAA-rid maj-jaa-NEE-yah wa tas-JEEL an-naa-khi-BEEN',
        citizenReplyNative: 'شكراً لكم! هل لديكم معلومات بلغتي حول الخدمات المجتمعية وكيفية التسجيل؟',
        citizenReplyPhonetic: 'SHUK-ran la-kum hal la-DAY-kum ma-loo-MAAT bi-lu-GHA-tee haw-la al-kha-da-MAAT'
      },
      HI: {
        native: 'नमस्ते! हम सामुदायिक स्वयंसेवक हैं और निःशुल्क सामुदायिक सहायता तथा मतदाता पंजीकरण प्रदान कर रहे हैं। सब कुछ गोपनीय है।',
        phonetic: 'na-mas-TEH! ham saa-mu-DAA-yik sva-yam-SE-vak hain aur ni-SHULK sa-HAA-ya-taa ta-thaa mat-DAA-taa pan-jee-KA-ran pra-DAAN kar ra-he hain',
        citizenReplyNative: 'धन्यवाद! क्या आपके पास मेरी भाषा में सामुदायिक सेवाओं और पंजीकरण करने के तरीके की जानकारी है?',
        citizenReplyPhonetic: 'dhan-ya-VAAD kyaa AAP-ke paas ME-ree BHAA-shaa men saa-mu-DAA-yik se-VAA-on kee jaan-KAA-ree hai'
      },
      RU: {
        native: 'Здравствуйте! Мы общественные волонтёры, предлагаем бесплатную помощь жителям района и регистрацию избирателей. Всё конфиденциально.',
        phonetic: 'ZDRA-stvooy-tye! my ab-SHCHEST-vyen-ny-ye va-lan-TYO-ry pryed-la-GA-yem byes-PLAT-noo-yu PO-mashch ee rye-gees-TRA-tsee-yu',
        citizenReplyNative: 'Спасибо! Есть ли у вас информация на моём языке об общественных услугах и о том, как зарегистрироваться?',
        citizenReplyPhonetic: 'spa-SEE-ba yest lee oo vas een-far-MA-tsee-ya na ma-YOM ya-zy-KYE'
      },
      UK: {
        native: 'Вітаю! Ми громадські волонтери, пропонуємо безкоштовну допомогу мешканцям громади та реєстрацію виборців. Усе конфіденційно.',
        phonetic: 'vi-TA-yu! my hro-MADS-ki vo-lon-TE-ry pro-po-NU-ye-mo bez-kosh-TOV-nu do-po-MO-hu ta re-ye-STRA-tsi-yu vy-BOR-tsiv',
        citizenReplyNative: 'Дякую! Чи є у вас інформація моєю мовою про громадські послуги та як зареєструватися?',
        citizenReplyPhonetic: 'DYA-ku-yu chy ye oo vas in-for-MA-tsi-ya mo-YE-yu MO-vo-yu pro POS-lu-hy'
      },
      NL: {
        native: 'Hallo! Wij zijn buurtvrijwilligers en bieden gratis wijkvoorzieningen en kiezersregistratie aan. Alles is vertrouwelijk.',
        phonetic: 'HAH-loh! vey zeyn BUURT-vrey-vil-li-khers en BEE-den KHRAH-tis VEYK-vor-zee-ning-en en KEE-zers-ray-khis-traa-tsee aan',
        citizenReplyNative: 'Dank u wel! Heeft u informatie in mijn taal over gemeenschapsdiensten en hoe ik me kan registreren?',
        citizenReplyPhonetic: 'dahnk uu vel hayft uu in-for-MAA-tsee in meyn taal OH-ver khuh-MAYN-skhahps-deen-sten'
      },
      HE: {
        native: 'שלום! אנחנו מתנדבים קהילתיים המציעים משאבים שכונתיים בחינם ורישום בוחרים. הכל סודי לחלוטין.',
        phonetic: 'sha-LOM! a-NACH-noo mit-nad-VEEM ke-hee-la-tee-YEEM ha-ma-tsee-EEM mash-a-BEEM be-chi-NAM ve-ree-SHOOM bo-cha-REEM',
        citizenReplyNative: 'תודה! האם יש לכם מידע בשפה שלי על שירותים קהילתיים וכיצד להירשם?',
        citizenReplyPhonetic: 'to-DAH ha-EEM yesh la-CHEM mey-DA ba-sa-FAH she-LEE al she-roo-TEEM ke-hee-la-tee-YEEM'
      }
    }
  },
  {
    id: 'vol-mod-2',
    moduleNumber: 2,
    ulCode: 'UL 1.2',
    category: 'Food & Shelter',
    title: 'Module 2 · Food Pantry Distribution, Dietary Respect & Shelter Intake',
    setting: 'Community Food Pantry & Emergency Warming/Cooling Center',
    volunteerScriptEn:
      'Welcome! Please take one fresh grocery box per household and let us know if your family has any food allergies or dietary needs.',
    communityMemberReplyEn:
      'Thank you so much. We have four people in our family and we need vegetarian items without nuts.',
    coordinationProtocolEn:
      'Always verify household size and religious/medical dietary needs (vegetarian, halal, kosher, nut-free) with warmth and zero judgment.',
    keyTermsEn: ['Grocery box', 'Household size', 'Dietary restrictions', 'Warm shelter'],
    byLang: {
      EN: {
        native: 'Welcome! Please take one fresh grocery box per household and let us know if your family has any food allergies or dietary needs.',
        phonetic: 'WEL-kuhm! pleez TAYK wuhn FRESH GROH-sree BAHKS per HOWS-hohld and let uhs NOH if yohr FAM-lee haz EH-nee FOOD A-ler-jeez.',
        citizenReplyNative: 'Thank you so much. We have four people in our family and we need vegetarian items without nuts.',
        citizenReplyPhonetic: 'THANGK yoo soh MUHCH. wee hav FOHR PEE-puhl in owr FAM-lee.'
      },
      ES: {
        native: '¡Bienvenido! Por favor tome una caja de alimentos frescos por hogar y avísenos si su familia tiene alguna alergia o necesidad dietética.',
        phonetic: 'byehn-beh-NEE-doh! pohr fah-BOHR TOH-meh OO-nah KAH-hah deh ah-lee-MEHN-tohs pohr oh-GAHR ee ah-BEE-seh-nohs see TYEH-neh ah-LEHR-hyah',
        citizenReplyNative: 'Muchas gracias. Somos cuatro personas en nuestra familia y necesitamos alimentos vegetarianos sin nueces.',
        citizenReplyPhonetic: 'MOO-chahs GRAH-syahs SOH-mohs KWAH-troh pehr-SOH-nahs ehn NWEHS-trah fah-MEE-lyah'
      },
      FR: {
        native: 'Bienvenue ! Veuillez prendre un colis alimentaire par foyer et dites-nous si votre famille a des allergies ou des besoins alimentaires.',
        phonetic: 'byahn-vuh-NOO! vuh-YEH PRAHN-druh uhn koh-LEE ah-lee-mahn-TEHR pahr fwah-YEH eh deet-NOO see VOH-truh fah-MEEY ah deh zah-lehr-ZHEE',
        citizenReplyNative: 'Merci beaucoup. Nous sommes quatre dans notre famille et nous avons besoin de produits végétariens sans noix.',
        citizenReplyPhonetic: 'mehr-SEE boh-KOO noo sohm KAH-truh dahn NOH-truh fah-MEEY'
      },
      DE: {
        native: 'Willkommen! Bitte nehmen Sie ein Lebensmittelpaket pro Haushalt und sagen Sie uns Bescheid, falls Ihre Familie Lebensmittelallergien hat.',
        phonetic: 'vil-KOH-men! BIH-tuh NAY-men zee eyn LAY-bens-mih-tel-pah-kayt proh HOWS-hahlt oont ZAH-gen zee oons buh-SHEYT bey ah-ler-GEEN',
        citizenReplyNative: 'Vielen Dank. Wir sind vier Personen in unserer Familie und brauchen vegetarische Lebensmittel ohne Nüsse.',
        citizenReplyPhonetic: 'FEE-len dahnk veer zint feer per-ZOH-nen in OON-zuh-rer fah-MEE-lyuh'
      },
      IT: {
        native: 'Benvenuto! Prenda pure una scatola di generi alimentari per famiglia e ci informi se avete allergie o esigenze dietetiche.',
        phonetic: 'behn-veh-NOO-toh! PREHN-dah POO-reh OO-nah SKAH-toh-lah dee ah-lee-mehn-TAH-ree pehr fah-MEE-lyah eh chee een-FOR-mee seh ah-VEH-teh ahl-lehr-JEE-eh',
        citizenReplyNative: 'Grazie mille. Siamo quattro persone in famiglia e abbiamo bisogno di prodotti vegetariani senza frutta a guscio.',
        citizenReplyPhonetic: 'GRAH-tsyeh MEEL-leh SYAH-moh KWAHT-troh pehr-SOH-neh een fah-MEE-lyah'
      },
      PT: {
        native: 'Bem-vindo! Por favor, pegue uma cesta de alimentos frescos por família e nos avise se houver alguma alergia ou restrição alimentar.',
        phonetic: 'bayng-VEEN-doo! por fah-VOR PEH-gee OO-mah SEHS-tah jee ah-lee-MEYN-toos por fah-MEE-lyah ee noos ah-VEE-zee see oh-VEHR ah-lehr-ZHEE-ah',
        citizenReplyNative: 'Muito obrigado. Somos quatro pessoas na família e precisamos de alimentos vegetarianos sem castanhas.',
        citizenReplyPhonetic: 'MWEE-too oh-bree-GAH-doo SOH-moos KWAH-troo peh-SOH-ahs nah fah-MEE-lyah'
      },
      JA: {
        native: 'ようこそ！1世帯につき食料ボックスを1箱お取りください。食物アレルギーや食事制限がある場合はスタッフにお知らせください。',
        phonetic: 'yoo-ko-so! ichi-se-tai ni tsu-ki sho-ku-ryoo bok-ku-su o hi-to-ha-ko o-to-ri ku-da-sai sho-ku-mo-tsu a-re-ru-gii ga a-ru ba-ai wa o-shi-ra-se ku-da-sai',
        citizenReplyNative: 'ありがとうございます。家族は4人で、ナッツを含まないベジタリアン用の食品が必要です。',
        citizenReplyPhonetic: 'a-ri-ga-too go-zai-ma-su ka-zo-ku wa yo-nin de nat-tsu o fu-ku-ma-nai be-ji-ta-ri-an yoo no sho-ku-hin ga hi-tsu-yoo de-su'
      },
      KO: {
        native: '환영합니다! 가구당 신선한 식료품 상자를 하나씩 가져가시고, 가족 중 식품 알레르기나 식단 제한이 있으면 말씀해 주세요.',
        phonetic: 'hwan-yeong-ham-ni-da! ga-gu-dang sin-seon-han sik-ryo-pum sang-ja-reul ha-na-ssik ga-jyeo-ga-si-go al-le-reu-gi-ga i-sseu-myeon mal-sseum-hae ju-se-yo',
        citizenReplyNative: '정말 감사합니다. 저희 가족은 네 명이고 견과류가 없는 채식 식품을 원합니다.',
        citizenReplyPhonetic: 'jeong-mal gam-sa-ham-ni-da jeo-hui ga-jok-eun ne myeong-i-go chae-sik sik-pum-eul won-ham-ni-da'
      },
      ZH: {
        native: '欢迎！请每个家庭领取一箱新鲜食品，如果您的家人有任何食物过敏或特殊饮食需求，请告诉我们。',
        phonetic: 'huān-yíng! qǐng měi gè jiā-tíng lǐng-qǔ yī xiāng xīn-xiān shí-pǐn rú-guǒ yǒu shí-wù guò-mǐn qǐng gào-su wǒ-men',
        citizenReplyNative: '非常感谢。我们家里有四口人，需要不含坚果的素食食品。',
        citizenReplyPhonetic: 'fēi-cháng gǎn-xiè wǒ-men jiā-lǐ yǒu sì kǒu rén xū-yào bù hán jiān-guǒ de sù-shí'
      },
      AR: {
        native: 'أهلاً وسهلاً! يرجى أخذ صندوق طعام طازج واحد لكل أسرة وإبلاغنا إذا كان لدى عائلتك أي حساسية غذائية.',
        phonetic: 'AH-lan wa SAH-lan! yur-JAA akhdh sun-DOOQ ta-AAM WAA-hid li-KUL US-rah wa ib-LAA-ghi-naa an ay ha-saa-SEE-yah',
        citizenReplyNative: 'شكراً جزيلاً. نحن أربعة أشخاص في عائلتنا ونحتاج إلى أطعمة نباتية خالية من المكسرات.',
        citizenReplyPhonetic: 'SHUK-ran ja-ZEE-lan NAH-nu ar-ba-at ash-KHAAS fee aa-i-la-ti-naa'
      },
      HI: {
        native: 'स्वागत है! कृपया प्रति परिवार एक ताज़ा राशन बॉक्स लें और यदि आपके परिवार में किसी को भोजन से एलर्जी है तो हमें बताएँ।',
        phonetic: 'SVAA-gat hai! KRI-pa-yaa pra-ti pa-ri-VAAR ek TAA-zaa RAA-shan bauks len aur ya-di BHO-jan se e-lar-jee hai to HA-men ba-TAA-yen',
        citizenReplyNative: 'बहुत-बहुत धन्यवाद। हमारे परिवार में चार लोग हैं और हमें बिना मेवे वाला शाकाहारी भोजन चाहिए।',
        citizenReplyPhonetic: 'ba-hut ba-hut dhan-ya-VAAD ha-MAA-re pa-ri-VAAR men chaar log hain aur HA-men shaa-kaa-HAA-ree BHO-jan CHAA-hi-ye'
      },
      RU: {
        native: 'Добро пожаловать! Пожалуйста, возьмите одну коробку свежих продуктов на семью и сообщите нам, если у кого-то есть пищевая аллергия.',
        phonetic: 'dab-RO pa-ZHAH-la-vat! pa-ZHAH-loo-sta vaz-MEE-tye ad-NOO ka-ROP-koo pra-DOOK-taf na syem-YU ee sa-ap-SHCHEE-tye a pee-shche-VOY al-lyer-GEE-ee',
        citizenReplyNative: 'Большое спасибо. В нашей семье четыре человека, и нам нужны вегетарианские продукты без орехов.',
        citizenReplyPhonetic: 'bal-SHO-ye spa-SEE-ba v NA-shey syem-YE che-TY-rye che-la-VYE-ka'
      },
      UK: {
        native: 'Ласкаво просимо! Будь ласка, візьміть один продуктовий набір на родину та повідомте нам, якщо у вас є харчова алергія.',
        phonetic: 'las-KA-vo PRO-sy-mo! bood LAS-ka viz-MIT o-DYN pro-duk-TO-vyy na-BIR na ro-DY-nu ta po-vi-DOM-te pro a-ler-HI-yu',
        citizenReplyNative: 'Щиро дякую. У нашій родині четверо людей, і нам потрібні вегетаріанські продукти без горіхів.',
        citizenReplyPhonetic: 'SHCHY-ro DYA-ku-yu oo NA-shiy ro-DY-ni CHET-ve-ro lyu-DEY'
      },
      NL: {
        native: 'Welkom! Neem alstublieft één vers voedselpakket per huishouden en laat het ons weten als uw gezin voedselallergieën heeft.',
        phonetic: 'VEL-kom! naym ahl-stuu-BLEEFT ayn vers VOOT-sel-pah-ket per HOYS-how-den en laat het ons VAY-ten bey ah-ler-KHEE-en',
        citizenReplyNative: 'Hartelijk dank. We zijn met vier personen in ons gezin en hebben vegetarische producten zonder noten nodig.',
        citizenReplyPhonetic: 'HAHR-tuh-likh dahnk vuh zeyn met veer per-SOH-nen in ons khuh-ZIN'
      },
      HE: {
        native: 'ברוכים הבאים! אנא קחו ארגז מזון טרי אחד לכל משק בית ועדכנו אותנו אם למשפחתכם יש אלרגיות למזון.',
        phonetic: 'broo-CHEEM ha-ba-EEM! A-na kchoo ar-GAZ ma-ZON ta-REE e-CHAD le-CHOL me-SHEK BA-yit ve-ad-ke-NOO o-TA-noo al a-LER-gi-yot',
        citizenReplyNative: 'תודה רבה. אנחנו ארבעה נפשות במשפחה וזקוקים למוצרים צמחוניים ללא אגוזים.',
        citizenReplyPhonetic: 'to-DAH ra-BAH a-NACH-noo ar-ba-AH ne-fa-SHOT ba-mish-pa-CHAH'
      }
    }
  },
  {
    id: 'vol-mod-3',
    moduleNumber: 3,
    ulCode: 'UL 1.5',
    category: 'Medical & Interpreter',
    title: 'Module 3 · Clinic Triage, First-Aid & Certified Interpreter Request',
    setting: 'Community Health Fair & Mobile Medical Triage Tent',
    volunteerScriptEn:
      'Please sit down right here. I am calling a certified medical interpreter in your language right now so the doctor can assist you.',
    communityMemberReplyEn:
      'Thank you, I appreciate your patience. My child has a fever and I brought our medication list.',
    coordinationProtocolEn:
      'Never guess medical terminology—immediately connect the patient with a certified medical interpreter and note any drug allergies.',
    keyTermsEn: ['Certified interpreter', 'Medical triage', 'Medication list', 'Drug allergy'],
    byLang: {
      EN: {
        native: 'Please sit down right here. I am calling a certified medical interpreter in your language right now so the doctor can assist you.',
        phonetic: 'pleez SIT down rahyt HEER. ahy am KAW-ling uh SUR-tih-fahyd MEH-dih-kuhl in-TUR-prih-ter in yohr LANG-gwij rahyt NOW.',
        citizenReplyNative: 'Thank you, I appreciate your patience. My child has a fever and I brought our medication list.',
        citizenReplyPhonetic: 'THANGK yoo, ahy uh-PREE-shee-ayt yohr PAY-shuhns.'
      },
      ES: {
        native: 'Por favor tome asiento aquí mismo. Estoy llamando ahora mismo a un intérprete médico certificado en su idioma para que el doctor le atienda.',
        phonetic: 'pohr fah-BOHR TOH-meh ah-SYEHN-toh ah-KEE MEES-moh ehs-TOY yah-MAHN-doh ah oon een-TEHR-preh-teh MEH-dee-koh ehn soo ee-DYOH-mah',
        citizenReplyNative: 'Gracias, agradezco su paciencia. Mi hijo tiene fiebre y traje nuestra lista de medicamentos.',
        citizenReplyPhonetic: 'GRAH-syahs ah-grah-DEHS-koh soo pah-SYEHN-syah mee EE-hoh TYEH-neh FYEH-breh'
      },
      FR: {
        native: 'Veuillez vous asseoir juste ici. J’appelle immédiatement un interprète médical certifié dans votre langue pour que le médecin puisse vous aider.',
        phonetic: 'vuh-YEH voo zah-SWAHR zhoost ee-SEE zhah-PEHL ee-meh-dyaht-MAHN uhn ahn-tehr-PREHT meh-dee-KAHL dahn VOH-truh LAHNG',
        citizenReplyNative: 'Merci, j’apprécie votre patience. Mon enfant a de la fièvre et j’ai apporté la liste de nos médicaments.',
        citizenReplyPhonetic: 'mehr-SEE zhah-preh-SEE VOH-truh pah-SYAHNS mohn ahn-FAHN ah duh lah FYEH-vruh'
      },
      DE: {
        native: 'Bitte nehmen Sie gleich hier Platz. Ich rufe sofort einen zertifizierten medizinischen Dolmetscher für Ihre Sprache an, damit der Arzt Ihnen helfen kann.',
        phonetic: 'BIH-tuh NAY-men zee gleykh heer plahts ikh ROO-fuh zoh-FORT EY-nen me-di-TSEE-ni-shen DOL-met-sher fuer EE-ruh SHPRAH-khuh ahn',
        citizenReplyNative: 'Danke, ich schätze Ihre Geduld. Mein Kind hat Fieber und ich habe unsere Medikamentenliste mitgebracht.',
        citizenReplyPhonetic: 'DAHN-kuh ikh SHET-suh EE-ruh guh-DOOLT meyn kint haht FEE-ber'
      },
      IT: {
        native: 'Si accomodi pure qui. Sto chiamando subito un interprete medico certificato nella Sua lingua affinché il medico possa assisterLa.',
        phonetic: 'see ahk-KOH-moh-dee POO-reh kwee stoh kyah-MAHN-doh SOO-bee-toh oon een-TEHR-preh-teh MEH-dee-koh NEHL-lah SOO-ah LEEN-gwah',
        citizenReplyNative: 'Grazie, apprezzo la Sua pazienza. Mio figlio ha la febbre e ho portato l’elenco dei nostri farmaci.',
        citizenReplyPhonetic: 'GRAH-tsyeh ahp-PREHT-soh lah SOO-ah paht-SYEHN-tsah MEE-oh FEE-lyoh ah lah FEHB-breh'
      },
      PT: {
        native: 'Por favor, sente-se aqui. Estou chamando agora mesmo um intérprete médico certificado no seu idioma para que o médico possa atendê-lo.',
        phonetic: 'por fah-VOR SEYN-chee-see ah-KEE ehs-TOH shah-MAHN-doo ah-GOH-rah oong een-TEHR-preh-chee MEH-jee-koo noo seh-oo ee-jyoh-MAH',
        citizenReplyNative: 'Obrigado, agradeço sua paciência. Meu filho está com febre e trouxe nossa lista de medicamentos.',
        citizenReplyPhonetic: 'oh-bree-GAH-doo ah-grah-DEH-soo SOO-ah pah-syeyn-SYAH meh-oo FEE-lyoo ehs-TAH kohng FEH-bree'
      },
      JA: {
        native: 'どうぞこちらにお掛けください。医師が診察できるよう、ただいまご希望の言語の医療通訳者を呼んでいます。',
        phonetic: 'doo-zo ko-chi-ra ni o-ka-ke ku-da-sai i-shi ga shin-sa-tsu de-ki-ru yoo ta-da-i-ma i-ryoo tsuu-ya-ku-sha o yon-de i-ma-su',
        citizenReplyNative: 'ありがとうございます。子どもに熱があり、服用している薬のリストを持参しました。',
        citizenReplyPhonetic: 'a-ri-ga-too go-zai-ma-su ko-do-mo ni ne-tsu ga a-ri ku-su-ri no ri-su-to o ji-san shi-ma-shi-ta'
      },
      KO: {
        native: '이쪽에 앉아 계세요. 의사 선생님이 진료하실 수 있도록 지금 바로 모국어 전문 의료 통역사를 연결해 드리겠습니다.',
        phonetic: 'i-jjo-ge an-ja gye-se-yo ui-sa seon-saeng-nim-i jin-ryo-ha-sil su it-do-rok ji-geum ba-ro ui-ryo tong-yeok-sa-reul yeon-gyeol-hae deu-ri-get-seum-ni-da',
        citizenReplyNative: '감사합니다, 배려해 주셔서 고맙습니다. 아이에게 열이 나고 복용 중인 약 목록을 가져왔습니다.',
        citizenReplyPhonetic: 'gam-sa-ham-ni-da a-i-e-ge yeol-i na-go bok-yong jung-in yak mong-nok-eul ga-jyeo-wat-seum-ni-da'
      },
      ZH: {
        native: '请在这里坐下。我马上为您联系讲您母语的专业医疗口译员，以便医生为您提供诊疗。',
        phonetic: 'qǐng zài zhè-lǐ zuò-xià wǒ mǎ-shàng wèi nín lián-xì jiǎng nín mǔ-yǔ de zhuān-yè yī-liáo kǒu-yì-yuán',
        citizenReplyNative: '谢谢您的耐心帮助。我的孩子发烧了，我带来了我们正在服用的药物清单。',
        citizenReplyPhonetic: 'xiè-xie nín de nài-xīn bāng-zhù wǒ de hái-zi fā-shāo le wǒ dài-lái le yào-wù qīng-dān'
      },
      AR: {
        native: 'يرجى الجلوس هنا. أنا أتصل الآن بمترجم طبي معتمد يتحدث لغتك حتى يتمكن الطبيب من مساعدتك.',
        phonetic: 'yur-JAA al-ju-LOOS hu-na A-na at-TA-sil al-AAN bi-mu-TAR-jim TIB-bee mu-TA-mad ya-ta-HAD-dath lu-GHA-tak',
        citizenReplyNative: 'شكراً لك، أقدر صبرك. طفلي يعاني من الحمى وقد أحضرت قائمة الأدوية الخاصة بنا.',
        citizenReplyPhonetic: 'SHUK-ran lak u-QAD-dir SAB-rak TIF-lee yu-AA-nee min al-HUM-maa'
      },
      HI: {
        native: 'कृपया यहाँ बैठिए। मैं अभी आपकी भाषा के प्रमाणित चिकित्सा दुभाषिए को बुला रहा हूँ ताकि डॉक्टर आपकी सहायता कर सकें।',
        phonetic: 'KRI-pa-yaa ya-HAAN BAI-thi-ye mayn a-BHEE AAP-kee BHAA-shaa ke chi-KIT-saa du-BHAA-shi-ye ko bu-LAA ra-haa hoon',
        citizenReplyNative: 'धन्यवाद, आपके धैर्य के लिए आभार। मेरे बच्चे को बुखार है और मैं हमारी दवाइयों की सूची साथ लाया हूँ।',
        citizenReplyPhonetic: 'dhan-ya-VAAD ME-re BACH-che ko bu-KHAAR hai aur mayn da-VAA-i-yon kee SOO-chee saath LAA-yaa hoon'
      },
      RU: {
        native: 'Пожалуйста, присаживайтесь здесь. Я сейчас же вызову сертифицированного медицинского переводчика на ваш язык, чтобы врач мог вам помочь.',
        phonetic: 'pa-ZHAH-loo-sta pree-SA-zhee-vay-tyes zdyes ya sey-CHAS zhe vy-za-voo myed-pye-rye-VOD-chee-ka na vash ya-ZYK',
        citizenReplyNative: 'Спасибо за ваше терпение. У моего ребёнка жар, и я принёс список наших лекарств.',
        citizenReplyPhonetic: 'spa-SEE-ba za VA-she tyer-PYE-nee-ye oo ma-ye-VO rye-BYON-ka zhar'
      },
      UK: {
        native: 'Будь ласка, сідайте ось тут. Я зараз же викличу сертифікованого медичного перекладача вашою мовою, щоб лікар міг вам допомогти.',
        phonetic: 'bood LAS-ka si-DAY-te os toot ya ZA-raz zhe VY-kly-chu me-DYCH-no-ho pe-re-kla-da-CHA VA-sho-yu MO-vo-yu',
        citizenReplyNative: 'Дякую за ваше терпіння. У моєї дитини жар, і я приніс список наших ліків.',
        citizenReplyPhonetic: 'DYA-ku-yu za VA-she ter-PIN-nya oo mo-YE-yi dy-TY-ny zhar'
      },
      NL: {
        native: 'Neemt u hier alstublieft plaats. Ik bel nu direct een gecertificeerde medische tolk in uw taal zodat de arts u kan helpen.',
        phonetic: 'naymt uu heer ahl-stuu-BLEEFT plaats ik bel nuu dee-REKT uhn MAY-di-skhuh tolk in uuw taal',
        citizenReplyNative: 'Dank u wel voor uw geduld. Mijn kind heeft koorts en ik heb onze medicijnlijst meegenomen.',
        citizenReplyPhonetic: 'dahnk uu vel vor uuw khuh-DULT meyn kint hayft korts'
      },
      HE: {
        native: 'אנא שב כאן בבקשה. אני מתקשר כעת למתורגמן רפואי מוסמך בשפה שלך כדי שהרופא יוכל לסייע לך.',
        phonetic: 'A-na shev kan be-va-ka-SHAH a-NEE mit-ka-SHER ka-ET le-me-toor-ge-MAN re-foo-EE moos-MACH ba-sa-FAH shel-CHA',
        citizenReplyNative: 'תודה לך, אני מעריך את סבלנותך. לילד שלי יש חום והבאתי את רשימת התרופות שלנו.',
        citizenReplyPhonetic: 'to-DAH le-CHA a-NEE ma-a-REECH et sav-la-noot-CHA la-YE-led she-LEE yesh chom'
      }
    }
  },
  {
    id: 'vol-mod-4',
    moduleNumber: 4,
    ulCode: 'UL 2.10',
    category: 'Safety & Shift Handoff',
    title: 'Module 4 · Volunteer Shift Handoff, Form Sealing & Team Briefing',
    setting: 'Community Outreach Command Table & Shift Change',
    volunteerScriptEn:
      'Let’s count all completed voter registration forms, seal them inside the confidential envelope, and brief the incoming volunteer shift.',
    communityMemberReplyEn:
      'All twenty-four voter forms are signed, dated, and sealed. The next volunteer team is ready at the front table.',
    coordinationProtocolEn:
      'Verify form counts at every shift change, secure confidential voter data immediately, and share community feedback with the incoming team lead.',
    keyTermsEn: ['Shift handoff', 'Confidential envelope', 'Form count', 'Team briefing'],
    byLang: {
      EN: {
        native: 'Let’s count all completed voter registration forms, seal them inside the confidential envelope, and brief the incoming volunteer shift.',
        phonetic: 'lets KOWNT awl kuhm-PLEE-tid VOHT-er FOHRMZ, SEEL them in-SAHYD thuh kahn-fih-DEN-shuhl EN-vuh-lohp, and BREEF thuh SHIFT.',
        citizenReplyNative: 'All twenty-four voter forms are signed, dated, and sealed. The next volunteer team is ready at the front table.',
        citizenReplyPhonetic: 'awl TWEN-tee-fohr VOHT-er FOHRMZ ahr SAHYND, DAY-tid, and SEELD.'
      },
      ES: {
        native: 'Contemos todos los formularios de registro electoral completados, sellémoslos en el sobre confidencial e informemos al siguiente turno de voluntarios.',
        phonetic: 'kohn-TEH-mohs TOH-dohs lohs fohr-moo-LAH-ryohs kohm-pleh-TAH-dohs seh-YEH-mohs-lohs ehn ehl SOH-breh kohn-fee-dehn-SYAHL',
        citizenReplyNative: 'Los veinticuatro formularios están firmados, fechados y sellados. El siguiente equipo de voluntarios está listo.',
        citizenReplyPhonetic: 'lohs bayn-tee-KWAH-troh fohr-moo-LAH-ryohs ehs-TAHN feer-MAH-dohs ee seh-YAH-dohs'
      },
      FR: {
        native: 'Comptons tous les formulaires d’inscription remplis, scellons-les dans l’enveloppe confidentielle et informons la prochaine équipe de bénévoles.',
        phonetic: 'kohn-TOHN too leh for-moo-LEHR rahm-PLEE seh-LOHN-leh dahn lahn-vlohp kohn-fee-dahn-SYEHL eh ahn-for-MOHN lah proh-SHEHN eh-KEEP',
        citizenReplyNative: 'Les vingt-quatre formulaires sont signés, datés et scellés. La prochaine équipe de bénévoles est prête.',
        citizenReplyPhonetic: 'leh vahn-KAH-truh for-moo-LEHR sohn see-NYEH dah-TEH eh seh-LEH'
      },
      DE: {
        native: 'Zählen wir alle ausgefüllten Wahlregistrierungsformulare, verschließen wir sie im vertraulichen Umschlag und informieren wir die nächste Schicht.',
        phonetic: 'TSEH-len veer AH-luh OWS-guh-fuel-ten for-moo-LAH-ruh fer-SHLEE-sen veer zee im OOM-shlahk oont in-for-MEE-ren veer dee NEHKH-stuh shikht',
        citizenReplyNative: 'Alle vierundzwanzig Formulare sind unterschrieben, datiert und versiegelt. Das nächste Freiwilligenteam ist bereit.',
        citizenReplyPhonetic: 'AH-luh FEER-oont-tsvan-tsikh for-moo-LAH-ruh zint oon-ter-SHREE-ben oont fer-ZEE-gelt'
      },
      IT: {
        native: 'Contiamo tutti i moduli di registrazione elettorale compilati, chiudiamoli nella busta riservata e aggiorniamo il prossimo turno di volontari.',
        phonetic: 'kohn-TYAH-moh TOOT-tee ee MOH-doo-lee kohm-pee-LAH-tee kyoo-DYAH-moh-lee NEHL-lah BOOS-tah ree-zehr-VAH-tah',
        citizenReplyNative: 'Tutti i ventiquattro moduli sono firmati, datati e sigillati. La prossima squadra di volontari è pronta.',
        citizenReplyPhonetic: 'TOOT-tee ee vehn-tee-KWAHT-troh MOH-doo-lee SOH-noh feer-MAH-tee eh see-jeel-LAH-tee'
      },
      PT: {
        native: 'Vamos contar todos os formulários eleitorais preenchidos, lacrá-los no envelope confidencial e orientar o próximo turno de voluntários.',
        phonetic: 'VAH-moos kohn-TAHR TOH-doos oos for-moo-LAH-ryoos preh-eyn-SHEE-doos lah-KRAH-loos noo eyn-veh-LOH-pee kohn-fee-deyn-SYAHW',
        citizenReplyNative: 'Todos os vinte e quatro formulários estão assinados, datados e lacrados. A próxima equipe de voluntários está pronta.',
        citizenReplyPhonetic: 'TOH-doos oos VEEN-chee ee KWAH-troo for-moo-LAH-ryoos ehs-TOWN ah-see-NAH-doos'
      },
      JA: {
        native: '記入済みの有権者登録用紙をすべて数え、機密封筒に封をしてから、次のシフトのボランティアチームに引き継ぎましょう。',
        phonetic: 'ki-nyuu-zu-mi no yuu-ken-sha too-ro-ku yoo-shi o su-be-te ka-zo-e ki-mi-tsu fuu-too ni fuu o shi-te tsu-gi no shi-fu-to ni hi-ki-tsu-gi-ma-shoo',
        citizenReplyNative: '24枚の用紙すべてに署名と日付があり、封緘しました。次のボランティアチームも準備ができています。',
        citizenReplyPhonetic: 'ni-juu-yon-mai no yoo-shi su-be-te ni sho-mei to hi-zu-ke ga a-ri fuu-kan shi-ma-shi-ta'
      },
      KO: {
        native: '작성 완료된 유권자 등록 신청서를 모두 세어 기밀 봉투에 밀봉한 뒤, 다음 교대 자원봉사 팀에게 인수인계를 합시다.',
        phonetic: 'jak-seong wan-ryo-doen yu-gwon-ja deung-nok sin-cheong-seo-reul mo-du se-eo gi-mil bong-tu-e mil-bong-han dwi da-eum tim-e-ge in-su-in-gye-reul hap-si-da',
        citizenReplyNative: '스물네 장의 신청서 모두 서명과 날짜 확인 후 밀봉되었습니다. 다음 자원봉사 팀도 준비를 마쳤습니다.',
        citizenReplyPhonetic: 'seu-mul-ne jang-ui sin-cheong-seo mo-du seo-myeong-gwa nal-jja hwak-in hu mil-bong-doe-eot-seum-ni-da'
      },
      ZH: {
        native: '让我们清点所有填写好的选民登记表，将它们密封在保密信封内，并向下一班志愿者团队做好交接简报。',
        phonetic: 'ràng wǒ-men qīng-diǎn suǒ-yǒu tián-xiě hǎo de xuǎn-mín dēng-jì-biǎo jiāng tā-men mì-fēng zài bǎo-mì xìn-fēng nèi bìng zuò hǎo jiāo-jiē',
        citizenReplyNative: '全部二十四份选民登记表均已签名、注明日期并密封完毕。下一班志愿者团队已经准备就绪。',
        citizenReplyPhonetic: 'quán-bù èr-shí-sì fèn xuǎn-mín dēng-jì-biǎo jūn yǐ qiān-míng bìng mì-fēng wán-bì'
      },
      AR: {
        native: 'لنقم بعدّ جميع استمارات تسجيل الناخبين المكتملة، وإغلاقها داخل المظروف السري، وإطلاع نوبة المتطوعين القادمة.',
        phonetic: 'li-na-QUM bi-ADD ja-MEE is-ti-maa-RAAT tas-JEEL an-naa-khi-BEEN wa igh-LAA-qi-haa DAA-khil al-madh-ROOF as-sir-REE',
        citizenReplyNative: 'جميع الاستمارات الأربع والعشرين موقعة ومؤرخة ومختومة. فريق المتطوعين التالي جاهز الآن.',
        citizenReplyPhonetic: 'ja-MEE al-is-ti-maa-RAAT mu-waq-QA-ah wa makhtoo-MAH wa fa-REEQ al-mu-ta-taw-wi-EEN JAA-hiz'
      },
      HI: {
        native: 'आइए भरे हुए सभी मतदाता पंजीकरण फ़ॉर्म गिन लें, उन्हें गोपनीय लिफ़ाफ़े में सील करें और अगली शिफ़्ट के स्वयंसेवकों को जानकारी दें।',
        phonetic: 'AA-i-ye BHA-re hu-ye sa-BHEE mat-DAA-taa pan-jee-KA-ran faurm gin len un-hen gop-NEE-ya li-FAA-fe men seel ka-ren',
        citizenReplyNative: 'सभी चौबीस मतदाता फ़ॉर्म पर हस्ताक्षर और तारीख़ दर्ज हैं और वे सील कर दिए गए हैं। अगली स्वयंसेवक टीम तैयार है।',
        citizenReplyPhonetic: 'sa-BHEE CHAU-bees mat-DAA-taa faurm par has-TAAK-shar darj hain aur ve seel kar di-ye ga-ye hain'
      },
      RU: {
        native: 'Давайте пересчитаем все заполненные анкеты избирателей, запечатаем их в конфиденциальный конверт и проведём инструктаж для следующей смены волонтёров.',
        phonetic: 'da-VAY-tye pye-rye-shchee-TA-yem vsye za-POL-nyen-ny-ye an-KYE-ty za-pye-CHA-ta-yem eekh v kan-VYERT ee pra-vye-DYOM een-strook-TAZH',
        citizenReplyNative: 'Все двадцать четыре анкеты подписаны, датированы и запечатаны. Следующая команда волонтёров готова к работе.',
        citizenReplyPhonetic: 'vsye DVAD-tsat che-TY-rye an-KYE-ty pat-PEE-sa-ny ee za-pye-CHA-ta-ny'
      },
      UK: {
        native: 'Давайте перерахуємо всі заповнені анкети виборців, запечатаємо їх у конфіденційний конверт і проведемо інструктаж для наступної зміни волонтерів.',
        phonetic: 'da-VAY-te pe-re-ra-KHU-ye-mo vsi za-POV-ne-ni an-KE-ty za-pe-CHA-ta-ye-mo yikh oo kon-fi-den-TSIY-nyy kon-VERT',
        citizenReplyNative: 'Усі двадцять чотири анкети підписані, датовані та запечатані. Наступна команда волонтерів готова.',
        citizenReplyPhonetic: 'oo-SI DVAD-tsyat cho-TY-ry an-KE-ty pid-PY-sa-ni ta za-pe-CHA-ta-ni'
      },
      NL: {
        native: 'Laten we alle ingevulde registratieformulieren tellen, ze in de vertrouwelijke envelop verzegelen en de volgende vrijwilligersploeg informeren.',
        phonetic: 'LAA-ten vuh AH-luh IN-khuh-vul-duh for-muu-LEE-ren TEL-len zuh in duh ver-TROW-uh-li-khuh en-vuh-LOP ver-ZAY-khuh-len',
        citizenReplyNative: 'Alle vierentwintig formulieren zijn ondertekend, gedateerd en verzegeld. Het volgende vrijwilligersteam staat klaar.',
        citizenReplyPhonetic: 'AH-luh VEER-en-tvin-tikh for-muu-LEE-ren zeyn on-der-TAY-kent en ver-ZAY-khelt'
      },
      HE: {
        native: 'בואו נספור את כל טופסי רישום הבוחרים שמולאו, נחתום אותם במעטפה הסודית ונתדרך את משמרת המתנדבים הבאה.',
        phonetic: 'BO-oo nis-POR et kol tof-SEY ree-SHOOM ha-bo-cha-REEM she-mool-OO nach-TOM o-TAM ba-ma-a-ta-FAH ha-so-DEET',
        citizenReplyNative: 'כל עשרים וארבעה הטפסים חתומים, מתוארכים וחתומים במעטפה. צוות המתנדבים הבא מוכן.',
        citizenReplyPhonetic: 'kol es-REEM ve-ar-ba-AH ha-tfa-SEEM cha-too-MEEM oo-me-to-a-ra-CHEEM'
      }
    }
  }
];

export function resolveVoterStepForLanguage(
  step: VoterRegistrationStep,
  langCode: string
): MultilingualPhrasePair {
  const upper = (langCode || 'ES').toUpperCase();
  return step.byLang[upper] || step.byLang.ES || step.byLang.EN;
}

export function resolveVolunteerModuleForLanguage(
  mod: VolunteerCommunicationScenario,
  langCode: string
): MultilingualPhrasePair {
  const upper = (langCode || 'ES').toUpperCase();
  return mod.byLang[upper] || mod.byLang.ES || mod.byLang.EN;
}
