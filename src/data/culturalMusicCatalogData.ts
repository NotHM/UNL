import { GLOBAL_PULSE_COUNTRIES } from './globalPulseData';
import { generatePhoneticGuide } from './unlEngine';
import { translateWithFullAccuracy } from '../services/translationEngine';

export interface CulturalSongLyricLine {
  lineIndex: number;
  nativeText: string;
  phoneticText: string;
  ipaText: string;
  englishText: string;
  aslGloss: string;
  keySignWord: string;
  melodyHz: number[];
  durationSec: number;
}

export interface CulturalSongEntry {
  id: string;
  countryId: string;
  langCode: string;
  langName: string;
  flag: string;
  titleNative: string;
  titleEn: string;
  artistOrTradition: string;
  genre: string;
  cefr: 'UL1' | 'A1' | 'A2' | 'B1' | 'B2';
  tempoBpm: number;
  youtubeVideoId: string;
  openAudioStreamUrl?: string;
  culturalOriginNote: string;
  isCustom?: boolean;
  lyrics: CulturalSongLyricLine[];
}

export interface CulturalMusicPlaylist {
  id: string;
  name: string;
  description: string;
  songIds: string[];
  isCustom: boolean;
}

const CUSTOM_SONGS_STORAGE_KEY = 'gp_culture_custom_songs_v1';
const CUSTOM_PLAYLISTS_STORAGE_KEY = 'gp_culture_playlists_v1';

export const CURATED_CULTURAL_SONGS: CulturalSongEntry[] = [
  // 1. SPANISH (ES) — Cielito Lindo
  {
    id: 'song-es-cielito-lindo',
    countryId: 'es',
    langCode: 'ES',
    langName: 'Spanish',
    flag: '🇪🇸',
    titleNative: 'Cielito Lindo',
    titleEn: 'Lovely Sweetheart (Little Heaven)',
    artistOrTradition: 'Quirino Mendoza y Cortés · Hispanic Folk Classic (1882)',
    genre: 'Canción Tradicional / Mariachi Waltz',
    cefr: 'A1',
    tempoBpm: 108,
    youtubeVideoId: 'BMJq0f2gE6U',
    culturalOriginNote:
      'Composed in 1882, Cielito Lindo has become a pan-Hispanic anthem of optimism—teaching learners rolled/tapped R, crisp pure Spanish vowels, and the famous refrain “Canta y no llores” (Sing and do not cry).',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'De la Sierra Morena, cielito lindo, vienen bajando,',
        phoneticText: '/deh lah SYEH-rrah moh-REH-nah, syeh-LEE-toh LEEN-doh, BYEH-nehn bah-HAHN-doh/',
        ipaText: '[de la ˈsje.ra mo.ˈɾe.na sje.ˈli.to ˈlin.do ˈbje.nen ba.ˈxan.do]',
        englishText: 'From the Sierra Morena mountains, lovely sweetheart, they come descending,',
        aslGloss: '[MOUNTAIN] [SWEETHEART] [BEAUTIFUL] [COME-DOWN]',
        keySignWord: 'CIELO',
        melodyHz: [392.0, 392.0, 329.63, 349.23, 293.66, 392.0, 392.0, 329.63],
        durationSec: 4.8
      },
      {
        lineIndex: 1,
        nativeText: 'Un par de ojitos negros, cielito lindo, de contrabando.',
        phoneticText: '/oon PAHR deh oh-HEE-tohs NEH-grohs, syeh-LEE-toh LEEN-doh, deh kohn-trah-BAHN-doh/',
        ipaText: '[un paɾ de o.ˈxi.tos ˈne.ɣɾos sje.ˈli.to ˈlin.do de kon.tɾa.ˈβan.do]',
        englishText: 'A pair of little dark eyes, lovely sweetheart, sneaking playfully.',
        aslGloss: '[TWO] [EYES] [DARK] [SWEETHEART] [SECRET-PLAYFUL]',
        keySignWord: 'OJOS',
        melodyHz: [349.23, 293.66, 261.63, 293.66, 329.63, 349.23, 329.63, 261.63],
        durationSec: 4.8
      },
      {
        lineIndex: 2,
        nativeText: '¡Ay, ay, ay, ay! Canta y no llores,',
        phoneticText: '/AHY, AHY, AHY, AHY! KAHN-tah ee noh YOH-rehs/',
        ipaText: '[aj aj aj aj ˈkan.ta i no ˈʝo.ɾes]',
        englishText: 'Ay, ay, ay, ay! Sing and do not cry,',
        aslGloss: '[EXPRESS-JOY] [SING] [NOT] [CRY]',
        keySignWord: 'CANTA',
        melodyHz: [523.25, 493.88, 440.0, 392.0, 440.0, 392.0, 349.23, 329.63],
        durationSec: 4.5
      },
      {
        lineIndex: 3,
        nativeText: 'Porque cantando se alegran, cielito lindo, los corazones.',
        phoneticText: '/POHR-keh kahn-TAHN-doh seh ah-LEH-grahn, syeh-LEE-toh LEEN-doh, lohs koh-rah-SOH-nehs/',
        ipaText: '[ˈpoɾ.ke kan.ˈtan.do se a.ˈle.ɣɾan sje.ˈli.to ˈlin.do los ko.ɾa.ˈso.nes]',
        englishText: 'Because by singing, lovely sweetheart, hearts rejoice together.',
        aslGloss: '[BECAUSE] [SINGING] [HAPPY] [SWEETHEART] [HEARTS]',
        keySignWord: 'AMOR',
        melodyHz: [349.23, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 261.63],
        durationSec: 5.0
      }
    ]
  },

  // 2. SPANISH (ES) — De Colores
  {
    id: 'song-es-de-colores',
    countryId: 'es',
    langCode: 'ES',
    langName: 'Spanish',
    flag: '🇪🇸',
    titleNative: 'De Colores',
    titleEn: 'In Colors (Spring Folk Song)',
    artistOrTradition: 'Traditional Spanish & Latin American Folk',
    genre: 'Canción Infantil y Comunitaria',
    cefr: 'UL1',
    tempoBpm: 96,
    youtubeVideoId: 's2K7w_nPq9Y',
    culturalOriginNote:
      'Sung across Spain and the Americas during spring gatherings and civic solidarity marches, De Colores teaches color vocabulary, nature imagery, and clear syllable-timed Spanish rhythm.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'De colores, de colores se visten los campos en la primavera.',
        phoneticText: '/deh koh-LOH-rehs, deh koh-LOH-rehs seh BEES-tehn lohs KAHM-pohs ehn lah pree-mah-BEH-rah/',
        ipaText: '[de ko.ˈlo.ɾes se ˈβis.ten los ˈkam.pos en la pɾi.ma.ˈβe.ɾa]',
        englishText: 'In colors, in colors the fields dress themselves in the springtime.',
        aslGloss: '[COLORS] [FIELDS] [DRESS-UP] [SPRING]',
        keySignWord: 'COLOR',
        melodyHz: [261.63, 329.63, 392.0, 392.0, 440.0, 392.0, 349.23, 329.63],
        durationSec: 4.8
      },
      {
        lineIndex: 1,
        nativeText: 'De colores, de colores son los pajaritos que vienen de afuera.',
        phoneticText: '/deh koh-LOH-rehs, deh koh-LOH-rehs sohn lohs pah-hah-REE-tohs keh BYEH-nehn deh ah-FWEH-rah/',
        ipaText: '[de ko.ˈlo.ɾes son los pa.xa.ˈɾi.tos ke ˈβje.nen de a.ˈfwe.ɾa]',
        englishText: 'In colors, in colors are the little birds that fly in from afar.',
        aslGloss: '[COLORS] [LITTLE-BIRDS] [FLY-IN] [OUTSIDE]',
        keySignWord: 'AVES',
        melodyHz: [293.66, 349.23, 440.0, 440.0, 392.0, 349.23, 329.63, 293.66],
        durationSec: 4.8
      },
      {
        lineIndex: 2,
        nativeText: 'De colores, de colores es el arcoíris que vemos lucir.',
        phoneticText: '/deh koh-LOH-rehs, deh koh-LOH-rehs ehs ehl ahr-koh-EE-rees keh BEH-mohs loo-SEER/',
        ipaText: '[de ko.ˈlo.ɾes es el aɾ.ko.ˈi.ɾis ke ˈβe.mos lu.ˈsiɾ]',
        englishText: 'In colors, in colors is the rainbow we see shining bright.',
        aslGloss: '[COLORS] [RAINBOW] [WE-SEE] [SHINE]',
        keySignWord: 'LUZ',
        melodyHz: [261.63, 329.63, 392.0, 523.25, 493.88, 440.0, 392.0, 349.23],
        durationSec: 4.8
      },
      {
        lineIndex: 3,
        nativeText: 'Y por eso los grandes amores de muchos colores me gustan a mí.',
        phoneticText: '/ee pohr EH-soh lohs GRAHN-dehs ah-MOH-rehs deh MOO-chohs koh-LOH-rehs meh GOOS-tahn ah MEE/',
        ipaText: '[i poɾ ˈe.so los ˈɣɾan.des a.ˈmo.ɾes de ˈmu.tʃos ko.ˈlo.ɾes me ˈɣus.tan a mi]',
        englishText: 'And that is why great loves of many colors delight my heart.',
        aslGloss: '[THEREFORE] [GREAT-LOVE] [MANY-COLORS] [I-LIKE]',
        keySignWord: 'VIDA',
        melodyHz: [349.23, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63, 261.63],
        durationSec: 5.0
      }
    ]
  },

  // 3. JAPANESE (JA) — さくらさくら (Sakura Sakura)
  {
    id: 'song-ja-sakura-sakura',
    countryId: 'jp',
    langCode: 'JA',
    langName: 'Japanese',
    flag: '🇯🇵',
    titleNative: 'さくらさくら',
    titleEn: 'Sakura Sakura (Cherry Blossoms)',
    artistOrTradition: 'Traditional Edo-Period Koto Melody',
    genre: '日本古謡 · Traditional Japanese Min’yō',
    cefr: 'A1',
    tempoBpm: 76,
    youtubeVideoId: 'jqpFjsMtCb0',
    culturalOriginNote:
      'Built on the Japanese In-sen pentatonic scale, Sakura Sakura is ideal for mastering even mora timing (拍 haku) and spring nature vocabulary during Hanami season.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'さくら さくら 野山も里も',
        phoneticText: '/sa-ku-ra sa-ku-ra no-ya-ma mo sa-to mo/',
        ipaText: '[sa.kɯ.ɾa sa.kɯ.ɾa no.ja.ma mo sa.to mo]',
        englishText: 'Cherry blossoms, cherry blossoms, across hills and villages alike,',
        aslGloss: '[CHERRY-BLOSSOM] [MOUNTAINS] [VILLAGES] [ALL]',
        keySignWord: 'SAKURA',
        melodyHz: [440.0, 440.0, 493.88, 440.0, 440.0, 493.88, 440.0, 493.88],
        durationSec: 4.5
      },
      {
        lineIndex: 1,
        nativeText: '見わたす限り かすみか雲か',
        phoneticText: '/mi-wa-ta-su ka-gi-ri ka-su-mi ka ku-mo ka/',
        ipaText: '[mʲi.wa.ta.sɯ ka.ɡʲi.ɾʲi ka.sɯ.mʲi ka kɯ.mo ka]',
        englishText: 'As far as the eye can see—is it spring mist or floating clouds?',
        aslGloss: '[LOOK-FAR] [MIST] [OR] [CLOUDS?]',
        keySignWord: 'CLOUD',
        melodyHz: [523.25, 493.88, 440.0, 493.88, 440.0, 349.23, 329.63, 349.23],
        durationSec: 4.6
      },
      {
        lineIndex: 2,
        nativeText: '朝日ににおう 률을こめて',
        phoneticText: '/a-sa-hi ni ni-o-u sa-ku-ra no ha-na yo/',
        ipaText: '[a.sa.çi ɲi ɲi.o.ɯ sa.kɯ.ɾa no ha.na jo]',
        englishText: 'Glowing in the morning sun, oh fragrant cherry blossom petals,',
        aslGloss: '[MORNING-SUN] [GLOW] [BLOSSOM-FLOWER]',
        keySignWord: 'SUN',
        melodyHz: [440.0, 493.88, 523.25, 493.88, 440.0, 349.23, 329.63, 293.66],
        durationSec: 4.6
      },
      {
        lineIndex: 3,
        nativeText: 'いざや いざや 見にゆかん',
        phoneticText: '/i-za-ya i-za-ya mi ni yu-ka-n/',
        ipaText: '[i.za.ja i.za.ja mʲi ɲi jɯ.ka.ɴ]',
        englishText: 'Come now, come now, let us go together to behold them!',
        aslGloss: '[COME-NOW] [TOGETHER] [GO-SEE]',
        keySignWord: 'LOOK',
        melodyHz: [440.0, 440.0, 493.88, 440.0, 349.23, 329.63, 293.66, 293.66],
        durationSec: 4.4
      }
    ]
  },

  // 4. KOREAN (KO) — 아리랑 (Arirang)
  {
    id: 'song-ko-arirang',
    countryId: 'kr',
    langCode: 'KO',
    langName: 'Korean',
    flag: '🇰🇷',
    titleNative: '아리랑',
    titleEn: 'Arirang (UNESCO Folk Song of Korea)',
    artistOrTradition: 'Traditional Korean Minyo · UNESCO Intangible Heritage',
    genre: '민요 · Semachi Jangdan Folk Song',
    cefr: 'A1',
    tempoBpm: 84,
    youtubeVideoId: 'gkM_LXUCMeA',
    culturalOriginNote:
      'Inscribed by UNESCO as Intangible Cultural Heritage, Arirang’s gentle 3-beat rhythm teaches flowing Hangul liaison, liquid ㄹ (r/l), and heartfelt Korean poetic expression.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: '아리랑 아리랑 아라리요',
        phoneticText: '/a-ri-rang a-ri-rang a-ra-ri-yo/',
        ipaText: '[a.ɾi.ɾaŋ a.ɾi.ɾaŋ a.ɾa.ɾi.jo]',
        englishText: 'Arirang, Arirang, Arariyo—beloved mountain pass,',
        aslGloss: '[MOUNTAIN-PASS] [BELOVED] [SONG-REFRAIN]',
        keySignWord: 'SONG',
        melodyHz: [293.66, 329.63, 293.66, 392.0, 440.0, 392.0, 440.0, 493.88],
        durationSec: 4.5
      },
      {
        lineIndex: 1,
        nativeText: '아리랑 고개로 넘어간다',
        phoneticText: '/a-ri-rang go-gae-ro neo-meo-gan-da/',
        ipaText: '[a.ɾi.ɾaŋ ko.ɡɛ.ɾo nʌ.mʌ.ɡan.da]',
        englishText: 'Crossing over the Arirang mountain ridge,',
        aslGloss: '[MOUNTAIN-RIDGE] [CROSS-OVER] [WALK]',
        keySignWord: 'WALK',
        melodyHz: [587.33, 493.88, 440.0, 392.0, 440.0, 392.0, 329.63, 293.66],
        durationSec: 4.5
      },
      {
        lineIndex: 2,
        nativeText: '나를 버리고 가시는 님은',
        phoneticText: '/na-reul beo-ri-go ga-si-neun ni-meun/',
        ipaText: '[na.ɾɯl pʌ.ɾi.ɡo ka.ɕi.nɯn ɲi.mɯn]',
        englishText: 'My dear one who sets forth along the trail,',
        aslGloss: '[MY-DEAR] [DEPART] [JOURNEY]',
        keySignWord: 'FRIEND',
        melodyHz: [440.0, 493.88, 440.0, 392.0, 329.63, 293.66, 329.63, 392.0],
        durationSec: 4.6
      },
      {
        lineIndex: 3,
        nativeText: '십리도 못 가서 발병 난다',
        phoneticText: '/sim-ni-do mot ga-seo bal-byeong nan-da/',
        ipaText: '[ɕim.ni.do mot̚ k͈a.sʌ pal.bjʌŋ nan.da]',
        englishText: 'Will pause and remember me before ten miles have passed.',
        aslGloss: '[TEN-MILES] [BEFORE] [REMEMBER-HEART]',
        keySignWord: 'HEART',
        melodyHz: [392.0, 440.0, 392.0, 329.63, 293.66, 293.66, 293.66, 293.66],
        durationSec: 4.6
      }
    ]
  },

  // 5. MANDARIN CHINESE (ZH) — 茉莉花 (Mòlìhuā)
  {
    id: 'song-zh-mo-li-hua',
    countryId: 'cn',
    langCode: 'ZH',
    langName: 'Mandarin Chinese',
    flag: '🇨🇳',
    titleNative: '茉莉花',
    titleEn: 'Mòlìhuā (Jasmine Flower)',
    artistOrTradition: 'Jiangnan Folk Melody · Qing Dynasty Heritage',
    genre: '江南民歌 · Chinese Pentatonic Folk',
    cefr: 'A1',
    tempoBpm: 88,
    youtubeVideoId: 'ocU2h2H7d1w',
    culturalOriginNote:
      'Originating in Jiangsu province, Mòlìhuā gracefully aligns melodic contour with Mandarin Pinyin tones, helping learners hear 3rd-tone sandhi and floral imagery.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: '好一朵美丽的茉莉花',
        phoneticText: '/hǎo yī duǒ měi-lì de mò-lì-huā/',
        ipaText: '[xaʊ˨˩ i˥ twɔ˨˩ meɪ˨˩.li˥˩ dɤ mwo˥˩.li˥˩.xwa˥]',
        englishText: 'What a beautiful, blooming jasmine flower,',
        aslGloss: '[BEAUTIFUL] [BLOOM] [JASMINE-FLOWER]',
        keySignWord: 'FLOWER',
        melodyHz: [329.63, 329.63, 392.0, 440.0, 523.25, 523.25, 440.0, 392.0],
        durationSec: 4.5
      },
      {
        lineIndex: 1,
        nativeText: '芬芳美丽满枝桠',
        phoneticText: '/fēn-fāng měi-lì mǎn zhī-yā/',
        ipaText: '[fən˥.faŋ˥ meɪ˨˩.li˥˩ man˨˩ tʂʐ̩˥.ja˥]',
        englishText: 'Fragrant and lovely across every branch,',
        aslGloss: '[FRAGRANT] [BEAUTIFUL] [FULL-BRANCHES]',
        keySignWord: 'BLOOM',
        melodyHz: [392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66, 329.63],
        durationSec: 4.5
      },
      {
        lineIndex: 2,
        nativeText: '又香又白人人夸',
        phoneticText: '/yòu xiāng yòu bái rén-rén kuā/',
        ipaText: '[joʊ˥˩ ɕjaŋ˥ joʊ˥˩ paɪ˧˥ ʐən˧˥.ʐən˧˥ kʰwa˥]',
        englishText: 'So sweet and pure white that everyone praises it,',
        aslGloss: '[SWEET-SCENT] [PURE-WHITE] [EVERYONE-PRAISE]',
        keySignWord: 'PURE',
        melodyHz: [392.0, 392.0, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66],
        durationSec: 4.5
      },
      {
        lineIndex: 3,
        nativeText: '让我来将你摘下 送给别人家',
        phoneticText: '/ràng wǒ lái jiāng nǐ zhāi xià, sòng gěi bié-rén jiā/',
        ipaText: '[ʐaŋ˥˩ wɔ˨˩ laɪ˧˥ tɕjaŋ˥ ni˨˩ tʂaɪ˥ ɕja˥˩ sʊŋ˥˩ keɪ˨˩ pjɛ˧˥.ʐən˧˥ tɕja˥]',
        englishText: 'Let me gently gather a blossom to share with a friend’s home.',
        aslGloss: '[LET-ME] [GATHER-FLOWER] [GIFT] [FRIEND-HOME]',
        keySignWord: 'GIFT',
        melodyHz: [293.66, 329.63, 392.0, 329.63, 293.66, 261.63, 261.63, 261.63],
        durationSec: 4.8
      }
    ]
  },

  // 6. FRENCH (FR) — Au Clair de la Lune
  {
    id: 'song-fr-au-clair-de-la-lune',
    countryId: 'fr',
    langCode: 'FR',
    langName: 'French',
    flag: '🇫🇷',
    titleNative: 'Au Clair de la Lune',
    titleEn: 'By the Light of the Moon',
    artistOrTradition: '18th-Century French Chanson Populaire',
    genre: 'Chanson Traditionnelle Française',
    cefr: 'UL1',
    tempoBpm: 92,
    youtubeVideoId: 'L6k32j0P4iA',
    culturalOriginNote:
      'One of France’s most beloved traditional melodies—its calm, even phrasing makes French nasal vowels (mon, ami, prête) and liaison effortless to hear and sing.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Au clair de la lune, mon ami Pierrot,',
        phoneticText: '/oh KLEHR duh lah LU-nuh, mohn-na-MEE pyeh-ROH/',
        ipaText: '[o klɛʁ də la lyn mɔ̃.na.mi pjɛ.ʁo]',
        englishText: 'By the light of the moon, my friend Pierrot,',
        aslGloss: '[MOONLIGHT] [MY-FRIEND] [PIERROT]',
        keySignWord: 'LUNE',
        melodyHz: [261.63, 261.63, 261.63, 293.66, 329.63, 293.66, 261.63, 329.63],
        durationSec: 4.4
      },
      {
        lineIndex: 1,
        nativeText: 'Prête-moi ta plume pour écrire un mot.',
        phoneticText: '/PREHT mwah tah PLU-muh poor eh-KREER uhn MOH/',
        ipaText: '[pʁɛt mwa ta plym puʁ e.kʁiʁ œ̃ mo]',
        englishText: 'Lend me your quill pen to write a kind word.',
        aslGloss: '[LEND-ME] [PEN] [FOR] [WRITE-WORD]',
        keySignWord: 'MOT',
        melodyHz: [293.66, 293.66, 261.63, 261.63, 293.66, 293.66, 261.63, 261.63],
        durationSec: 4.4
      },
      {
        lineIndex: 2,
        nativeText: 'Ma chandelle est morte, je n’ai plus de feu,',
        phoneticText: '/mah shahn-DEHL eh MOR-tuh, zhuh neh plu duh FUH/',
        ipaText: '[ma ʃɑ̃.dɛl ɛ mɔʁt ʒə ne ply də fø]',
        englishText: 'My candle has gone out, I have no more firelight,',
        aslGloss: '[MY-CANDLE] [OUT] [NO-MORE] [FIRE]',
        keySignWord: 'FEU',
        melodyHz: [293.66, 293.66, 293.66, 293.66, 220.0, 220.0, 293.66, 261.63],
        durationSec: 4.5
      },
      {
        lineIndex: 3,
        nativeText: 'Ouvre-moi ta porte pour l’amour de Dieu.',
        phoneticText: '/OO-vruh mwah tah POR-tuh poor lah-MOOR duh DYUH/',
        ipaText: '[uv.ʁə mwa ta pɔʁt puʁ la.muʁ də djø]',
        englishText: 'Open your door to me in warmth and friendship.',
        aslGloss: '[OPEN-DOOR] [WARMTH] [FRIENDSHIP]',
        keySignWord: 'PORTE',
        melodyHz: [261.63, 261.63, 261.63, 293.66, 329.63, 293.66, 261.63, 261.63],
        durationSec: 4.5
      }
    ]
  },

  // 7. GERMAN (DE) — Die Gedanken sind frei
  {
    id: 'song-de-die-gedanken',
    countryId: 'de',
    langCode: 'DE',
    langName: 'German',
    flag: '🇩🇪',
    titleNative: 'Die Gedanken sind frei',
    titleEn: 'Thoughts Are Free',
    artistOrTradition: 'Traditional Volkslied (c. 1780)',
    genre: 'Deutsches Volkslied · Civic Freedom Song',
    cefr: 'A2',
    tempoBpm: 104,
    youtubeVideoId: 'gmw4nK4p0Zc',
    culturalOriginNote:
      'A celebrated German civic folk song championing freedom of thought and human dignity—ideal for practicing crisp German ich-laut, final devoicing, and V2 clause rhythm.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Die Gedanken sind frei, wer kann sie erraten?',
        phoneticText: '/dee guh-DAHN-ken zint FRAHY, vehr kahn zee ehr-RAH-ten/',
        ipaText: '[diː ɡə.ˈdaŋ.kən zɪnt fʁaɪ veːɐ̯ kan ziː ɛɐ̯.ˈʁaː.tən]',
        englishText: 'Thoughts are free—who could ever guess them?',
        aslGloss: '[THOUGHTS] [FREE] [WHO] [CAN-GUESS?]',
        keySignWord: 'FREI',
        melodyHz: [261.63, 261.63, 329.63, 392.0, 329.63, 261.63, 293.66, 293.66],
        durationSec: 4.5
      },
      {
        lineIndex: 1,
        nativeText: 'Sie fliehen vorbei wie nächtliche Schatten.',
        phoneticText: '/zee FLEE-hen for-BAHY vee NEKHT-li-khuh SHAH-ten/',
        ipaText: '[ziː ˈfliː.ən fɔɐ̯.ˈbaɪ viː ˈnɛçt.lɪ.çə ˈʃa.tən]',
        englishText: 'They soar swiftly past like gentle evening shadows.',
        aslGloss: '[THEY-FLY] [PAST] [LIKE] [NIGHT-BREEZE]',
        keySignWord: 'FLUG',
        melodyHz: [293.66, 293.66, 349.23, 440.0, 392.0, 329.63, 261.63, 261.63],
        durationSec: 4.5
      },
      {
        lineIndex: 2,
        nativeText: 'Kein Mensch kann sie wissen, kein Jäger erschießen,',
        phoneticText: '/kahyn MENSH kahn zee VI-sen, kahyn YAY-ger ehr-SHEE-sen/',
        ipaText: '[kaɪn mɛnʃ kan ziː ˈvɪ.sən kaɪn ˈjɛː.ɡɐ ɛɐ̯.ˈʃiː.sən]',
        englishText: 'No person can confine them, nothing can capture them,',
        aslGloss: '[NO-ONE] [CONFINE] [THOUGHTS-STRONG]',
        keySignWord: 'MUT',
        melodyHz: [392.0, 349.23, 329.63, 293.66, 329.63, 392.0, 349.23, 329.63],
        durationSec: 4.5
      },
      {
        lineIndex: 3,
        nativeText: 'Es bleibet dabei: die Gedanken sind frei!',
        phoneticText: '/ehs BLAHY-bet dah-BAHY: dee guh-DAHN-ken zint FRAHY/',
        ipaText: '[ɛs ˈblaɪ.bət da.ˈbaɪ diː ɡə.ˈdaŋ.kən zɪnt fʁaɪ]',
        englishText: 'And forever it remains true: thoughts are free!',
        aslGloss: '[FOREVER-TRUE] [THOUGHTS] [FREE]',
        keySignWord: 'IDEEN',
        melodyHz: [261.63, 293.66, 329.63, 349.23, 392.0, 329.63, 293.66, 261.63],
        durationSec: 4.5
      }
    ]
  },

  // 8. ITALIAN (IT) — ’O Sole Mio
  {
    id: 'song-it-o-sole-mio',
    countryId: 'it',
    langCode: 'IT',
    langName: 'Italian',
    flag: '🇮🇹',
    titleNative: '’O Sole Mio',
    titleEn: 'My Sunshine',
    artistOrTradition: 'Eduardo di Capua & Giovanni Capurro (1898)',
    genre: 'Canzone Napoletana & Italiana',
    cefr: 'A1',
    tempoBpm: 86,
    youtubeVideoId: 'd_mLFHLSULw',
    culturalOriginNote:
      'One of Italy’s most sunlit melodies—celebrating clear open Italian vowels, expressive geminate consonants, and lyrical bel canto phrasing.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Che bella cosa na jurnata ’e sole,',
        phoneticText: '/keh BEHL-lah KOH-zah nah yoor-NAH-tah eh SOH-leh/',
        ipaText: '[ke ˈbɛl.la ˈkɔ.za na jur.ˈna.ta e ˈso.le]',
        englishText: 'What a wonderful thing a sunny day is,',
        aslGloss: '[WONDERFUL] [SUNNY-DAY] [BRIGHT]',
        keySignWord: 'SOLE',
        melodyHz: [392.0, 392.0, 349.23, 329.63, 293.66, 261.63, 293.66, 329.63],
        durationSec: 4.6
      },
      {
        lineIndex: 1,
        nativeText: 'N’aria serena doppo na tempesta!',
        phoneticText: '/NAH-ryah seh-REH-nah DOHP-poh nah tehm-PEHS-tah/',
        ipaText: '[ˈna.rja se.ˈre.na ˈdop.po na tem.ˈpɛs.ta]',
        englishText: 'A serene, peaceful breeze after a storm!',
        aslGloss: '[PEACEFUL-AIR] [AFTER] [RAIN-STORM]',
        keySignWord: 'PACE',
        melodyHz: [349.23, 349.23, 329.63, 293.66, 261.63, 246.94, 261.63, 293.66],
        durationSec: 4.6
      },
      {
        lineIndex: 2,
        nativeText: 'Pe’ ll’aria fresca pare già na festa,',
        phoneticText: '/peh LAH-ryah FREHS-kah PAH-reh JAH nah FEHS-tah/',
        ipaText: '[pe ˈla.rja ˈfres.ka ˈpa.re dʒa na ˈfɛs.ta]',
        englishText: 'In the fresh morning air it already feels like a festival,',
        aslGloss: '[FRESH-AIR] [FEEL-LIKE] [CELEBRATION]',
        keySignWord: 'FESTA',
        melodyHz: [440.0, 440.0, 392.0, 349.23, 329.63, 349.23, 392.0, 329.63],
        durationSec: 4.6
      },
      {
        lineIndex: 3,
        nativeText: 'Ma n’atu sole cchiù bello, oi ne’, ’o sole mio sta ’nfronte a te!',
        phoneticText: '/mah NAH-too SOH-leh kyoo BEHL-loh, oh SOH-leh MEE-oh stah NFRON-teh ah TEH/',
        ipaText: '[o ˈso.le ˈmi.o sta nˈfron.te a te]',
        englishText: 'Yet an even brighter sun—my own sunshine—shines upon your face!',
        aslGloss: '[BRIGHTER-SUN] [MY-SUNSHINE] [SHINE-ON-YOU]',
        keySignWord: 'LUCE',
        melodyHz: [523.25, 493.88, 440.0, 392.0, 440.0, 392.0, 329.63, 261.63],
        durationSec: 5.0
      }
    ]
  },

  // 9. PORTUGUESE (PT) — Asa Branca
  {
    id: 'song-pt-asa-branca',
    countryId: 'br',
    langCode: 'PT',
    langName: 'Portuguese',
    flag: '🇧🇷',
    titleNative: 'Asa Branca',
    titleEn: 'White Wing (Anthem of the Brazilian Northeast)',
    artistOrTradition: 'Luiz Gonzaga & Humberto Teixeira (1947)',
    genre: 'Baião · Brazilian Folk Classic',
    cefr: 'A2',
    tempoBpm: 106,
    youtubeVideoId: 'zsFSHg2hxbc',
    culturalOriginNote:
      'Known as the anthem of Brazil’s Sertão, Asa Branca showcases warm Brazilian Portuguese nasal diphthongs (sertão, coração, então) and resilient hope for green renewal.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Quando olhei a terra ardendo com a fogueira de São João,',
        phoneticText: '/KWAHN-doo oh-LYAY ah TEH-hah ahr-DAYN-doo kohng ah foh-GAY-rah deh SOWNG zhwowng/',
        ipaText: '[ˈkwɐ̃.du o.ˈʎej a ˈtɛ.ʁɐ aʁ.ˈdẽ.du kõ a fo.ˈɡej.ɾɐ dʒi sɐ̃w ˈʒwɐ̃w]',
        englishText: 'When I looked upon the sun-warmed earth like a St. John bonfire,',
        aslGloss: '[LOOK] [WARM-EARTH] [FESTIVAL-FIRE]',
        keySignWord: 'TERRA',
        melodyHz: [261.63, 293.66, 329.63, 392.0, 392.0, 329.63, 349.23, 349.23],
        durationSec: 4.8
      },
      {
        lineIndex: 1,
        nativeText: 'Eu perguntei a Deus do céu, ai, por que tamanha judiação?',
        phoneticText: '/eh-oo pehr-goon-TAY ah DEH-oosh doo SEH-oo, ahy, pohr keh tah-MAH-nyah/',
        ipaText: '[ew peʁ.ɡũ.ˈtej a ˈdewʃ du ˈsɛw poʁ ki tɐ.ˈmɐ̃.ɲɐ]',
        englishText: 'I asked the heavens above when the gentle rains would return.',
        aslGloss: '[ASK] [SKY] [WHEN] [RAIN-RETURN]',
        keySignWord: 'CHUVA',
        melodyHz: [261.63, 293.66, 329.63, 392.0, 392.0, 349.23, 329.63, 261.63],
        durationSec: 4.8
      },
      {
        lineIndex: 2,
        nativeText: 'Quando o verde dos teus olhos se espalhar na plantação,',
        phoneticText: '/KWAHN-doo oo VEHR-jee doosh teh-oosh OH-lyoosh seh ish-pah-LYAHR nah plahn-tah-SOWNG/',
        ipaText: '[ˈkwɐ̃.du u ˈveʁ.dʒi duʃ tewʃ ˈɔ.ʎuʃ si iʃ.pa.ˈʎaʁ nɐ plɐ̃.ta.ˈsɐ̃w]',
        englishText: 'When the bright green of your eyes spreads across the sprouting fields,',
        aslGloss: '[GREEN] [YOUR-EYES] [SPREAD] [GARDEN-FIELDS]',
        keySignWord: 'VERDE',
        melodyHz: [392.0, 392.0, 349.23, 329.63, 349.23, 329.63, 293.66, 261.63],
        durationSec: 4.8
      },
      {
        lineIndex: 3,
        nativeText: 'Eu te asseguro, não chore não, viu, que eu voltarei, meu coração.',
        phoneticText: '/eh-oo chee ah-seh-GOO-roo, nowng SHOH-ree nowng, keh eh-oo vohl-tah-RAY, meh-oo koh-rah-SOWNG/',
        ipaText: '[ew tʃi a.se.ˈɡu.ɾu nɐ̃w ˈʃɔ.ɾi nɐ̃w ki ew vow.ta.ˈɾej mew ko.ɾa.ˈsɐ̃w]',
        englishText: 'I promise you, do not weep—I shall return, my dear heart.',
        aslGloss: '[PROMISE] [NOT-CRY] [I-RETURN] [MY-HEART]',
        keySignWord: 'AMOR',
        melodyHz: [329.63, 349.23, 329.63, 293.66, 261.63, 293.66, 261.63, 261.63],
        durationSec: 5.0
      }
    ]
  },

  // 10. ARABIC (AR) — طلع البدر علينا (Ṭalaʿa al-Badru ʿAlaynā)
  {
    id: 'song-ar-talaa-al-badru',
    countryId: 'sa',
    langCode: 'AR',
    langName: 'Arabic',
    flag: '🇸🇦',
    titleNative: 'طلع البدر علينا',
    titleEn: 'The Full Moon Has Risen Upon Us',
    artistOrTradition: 'Classical Arabic Heritage Welcoming Song',
    genre: 'نشيد تراثي · Classical Arabic Welcome Chant',
    cefr: 'A1',
    tempoBpm: 94,
    youtubeVideoId: 'M5u7U6t29y4',
    culturalOriginNote:
      'One of the oldest welcoming songs in Arabic heritage, teaching poetic Modern Standard Arabic vowels, Sun/Moon definite article assimilation (البدر al-badru), and warm hospitality.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'طَلَعَ البَدْرُ عَلَيْنَا',
        phoneticText: '/TA-la-a al-BAD-ru a-LAY-naa/',
        ipaText: '[ˈtˤa.la.ʕa al.ˈbad.ru ʕa.ˈlaj.naː]',
        englishText: 'The bright full moon has risen upon us,',
        aslGloss: '[FULL-MOON] [RISE] [SHINE-ON-US]',
        keySignWord: 'MOON',
        melodyHz: [293.66, 329.63, 349.23, 392.0, 392.0, 349.23, 329.63, 293.66],
        durationSec: 4.4
      },
      {
        lineIndex: 1,
        nativeText: 'مِنْ ثَنِيَّاتِ الوَدَاعِ',
        phoneticText: '/min tha-niy-YAA-ti al-wa-DAA-i/',
        ipaText: '[min θa.nij.ˈjaː.ti al.wa.ˈdaː.ʕi]',
        englishText: 'Over the sunlit mountain valleys,',
        aslGloss: '[FROM] [MOUNTAIN-VALLEYS] [WELCOME]',
        keySignWord: 'PEACE',
        melodyHz: [349.23, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 293.66],
        durationSec: 4.4
      },
      {
        lineIndex: 2,
        nativeText: 'وَجَبَ الشُّكْرُ عَلَيْنَا',
        phoneticText: '/WA-ja-ba ash-SHUK-ru a-LAY-naa/',
        ipaText: '[ˈwa.dʒa.ba aʃ.ˈʃuk.ru ʕa.ˈlaj.naː]',
        englishText: 'Gratitude is joyful and incumbent upon us,',
        aslGloss: '[GRATITUDE] [THANKFUL] [TOGETHER]',
        keySignWord: 'THANK',
        melodyHz: [293.66, 329.63, 349.23, 392.0, 440.0, 392.0, 349.23, 329.63],
        durationSec: 4.4
      },
      {
        lineIndex: 3,
        nativeText: 'مَا دَعَا لِلَّهِ دَاعٍ',
        phoneticText: '/maa DA-aa lil-LAA-hi DAA-in/',
        ipaText: '[maː ˈda.ʕaː lil.ˈlaː.hi ˈdaː.ʕin]',
        englishText: 'For every voice calling toward peace and goodness.',
        aslGloss: '[VOICE-CALL] [GOODNESS] [PEACE]',
        keySignWord: 'HOPE',
        melodyHz: [349.23, 329.63, 293.66, 261.63, 293.66, 329.63, 293.66, 293.66],
        durationSec: 4.5
      }
    ]
  },

  // 11. HINDI (HI) — केसरिया बालम (Kesariya Balam)
  {
    id: 'song-hi-kesariya-balam',
    countryId: 'in',
    langCode: 'HI',
    langName: 'Hindi',
    flag: '🇮🇳',
    titleNative: 'केसरिया बालम पधारो म्हारे देश',
    titleEn: 'Welcome to Our Sunlit Land (Folk Hospitality Song)',
    artistOrTradition: 'Rajasthani & North Indian Folk Tradition (Maand Raga)',
    genre: 'लोकगीत · Indian Hospitality Folk Melody',
    cefr: 'A1',
    tempoBpm: 90,
    youtubeVideoId: 'n9t4mN0B1qA',
    culturalOriginNote:
      'Rooted in the ancient Indian ethos of “Atithi Devo Bhava” (The guest is sacred), this welcoming melody highlights Devanagari long vowels and warm aspirated consonants.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'केसरिया बालम आओ जी, पधारो हमारे देश',
        phoneticText: '/keh-sa-ri-YAA BAA-lam AA-o jee, pa-DHAA-ro ha-MAA-re DESH/',
        ipaText: '[keː.sə.ɾɪ.jaː baː.ləm aː.oː dʒiː pə.d̪ʱaː.ɾoː ɦə.maː.ɾeː d̪eːʃ]',
        englishText: 'Saffron-clad traveler, please come—welcome to our homeland!',
        aslGloss: '[TRAVELER] [PLEASE-COME] [WELCOME] [OUR-LAND]',
        keySignWord: 'WELCOME',
        melodyHz: [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66],
        durationSec: 4.8
      },
      {
        lineIndex: 1,
        nativeText: 'यहाँ प्यार और संगीत की मीठी हवा बहती है',
        phoneticText: '/ya-HAAN PYAAR aur san-GEET kee MEE-thee ha-VAA bah-tee hai/',
        ipaText: '[jə.ɦaːⁿ pjaːɾ ɔːɾ səŋ.ɡiːt̪ kiː miː.ʈʰiː ɦə.ʋaː bəɦ.t̪iː ɦɛː]',
        englishText: 'Here a sweet breeze of warmth and music gently flows,',
        aslGloss: '[HERE] [LOVE] [MUSIC] [SWEET-BREEZE]',
        keySignWord: 'MUSIC',
        melodyHz: [329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 329.63],
        durationSec: 4.8
      },
      {
        lineIndex: 2,
        nativeText: 'हर दिल में मित्रता का उजाला खिलता है',
        phoneticText: '/har DIL men mit-ra-TAA kaa u-JAA-laa khil-taa hai/',
        ipaText: '[ɦəɾ d̪ɪl mẽː mɪt̪.ɾə.t̪aː kaː ʊ.dʒaː.laː kʰɪl.t̪aː ɦɛː]',
        englishText: 'In every heart the bright light of friendship blooms,',
        aslGloss: '[EVERY-HEART] [FRIENDSHIP] [BRIGHT-LIGHT] [BLOOM]',
        keySignWord: 'LIGHT',
        melodyHz: [392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 329.63, 392.0],
        durationSec: 4.8
      },
      {
        lineIndex: 3,
        nativeText: 'नमस्ते मेरे दोस्त, पधारो हमारे देश',
        phoneticText: '/na-mas-TEH MEH-reh DOHST, pa-DHAA-ro ha-MAA-re DESH/',
        ipaText: '[nə.məs.t̪eː meː.ɾeː d̪oːst pə.d̪ʱaː.ɾoː ɦə.maː.ɾeː d̪eːʃ]',
        englishText: 'Namaste my friend—welcome warmly to our land.',
        aslGloss: '[NAMASTE] [MY-FRIEND] [WELCOME] [HOMELAND]',
        keySignWord: 'FRIEND',
        melodyHz: [349.23, 329.63, 293.66, 261.63, 293.66, 329.63, 261.63, 261.63],
        durationSec: 4.6
      }
    ]
  },

  // 12. RUSSIAN (RU) — Калинка (Kalinka)
  {
    id: 'song-ru-kalinka',
    countryId: 'ru',
    langCode: 'RU',
    langName: 'Russian',
    flag: '🇷🇺',
    titleNative: 'Калинка',
    titleEn: 'Kalinka (Little Snowball-Berry Tree)',
    artistOrTradition: 'Ivan Larionov (1860) · Russian Folk Chorus',
    genre: 'Русская народная песня · Accelerating Folk Chorus',
    cefr: 'A1',
    tempoBpm: 112,
    youtubeVideoId: 'lOfZLb33uCg',
    culturalOriginNote:
      'Famous for its joyful tempo shifts between lyrical verse and exuberant chorus, Kalinka makes Russian palatalized consonants (-ль-, -ня) and vowel reduction (akan’ye) fun to sing.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Калинка, калинка, калинка моя!',
        phoneticText: '/ka-LEEN-kah, ka-LEEN-kah, ka-LEEN-kah ma-YAH/',
        ipaText: '[kɐ.ˈlʲin.kə kɐ.ˈlʲin.kə kɐ.ˈlʲin.kə mɐ.ˈja]',
        englishText: 'Little berry tree, berry tree, little berry tree of mine!',
        aslGloss: '[BERRY-TREE] [LITTLE] [MY-BELOVED]',
        keySignWord: 'TREE',
        melodyHz: [440.0, 392.0, 349.23, 392.0, 440.0, 392.0, 349.23, 329.63],
        durationSec: 4.2
      },
      {
        lineIndex: 1,
        nativeText: 'В саду ягода малинка, малинка моя!',
        phoneticText: '/f sa-DOO YA-ga-dah ma-LEEN-kah, ma-LEEN-kah ma-YAH/',
        ipaText: '[f sɐ.ˈdu ˈja.ɡə.də mɐ.ˈlʲin.kə mɐ.ˈlʲin.kə mɐ.ˈja]',
        englishText: 'In the garden grows the sweet raspberry, sweet berry of mine!',
        aslGloss: '[IN-GARDEN] [SWEET-BERRY] [GROW] [MINE]',
        keySignWord: 'GARDEN',
        melodyHz: [349.23, 392.0, 440.0, 349.23, 329.63, 293.66, 293.66, 293.66],
        durationSec: 4.4
      },
      {
        lineIndex: 2,
        nativeText: 'Под сосною, под зелёною спать положите вы меня,',
        phoneticText: '/pat sas-NO-yu, pat zee-LYO-na-yu SPAT pa-la-ZHEE-tye vy mee-NYA/',
        ipaText: '[pət sɐs.ˈno.jʊ pət zʲɪ.ˈlʲo.nə.jʊ spatʲ pə.lɐ.ˈʐɨ.tʲɪ vɨ mʲɪ.ˈnʲa]',
        englishText: 'Beneath the green pine tree let me rest in peaceful shade,',
        aslGloss: '[UNDER] [GREEN-PINE] [PEACEFUL-REST]',
        keySignWord: 'PINE',
        melodyHz: [392.0, 392.0, 440.0, 493.88, 440.0, 392.0, 349.23, 329.63],
        durationSec: 4.8
      },
      {
        lineIndex: 3,
        nativeText: 'Ай-люли, люли, ай-люли, малинка моя!',
        phoneticText: '/ahy-lyu-LEE, lyu-LEE, ahy-lyu-LEE, ma-LEEN-kah ma-YAH/',
        ipaText: '[aj lʲʊ.ˈlʲi lʲʊ.ˈlʲi aj lʲʊ.ˈlʲi mɐ.ˈlʲin.kə mɐ.ˈja]',
        englishText: 'Ay-lyuli, lyuli—joyful refrain, sweet berry of mine!',
        aslGloss: '[JOY-CHORUS] [DANCE] [SWEET-BERRY]',
        keySignWord: 'JOY',
        melodyHz: [440.0, 392.0, 349.23, 329.63, 293.66, 329.63, 293.66, 293.66],
        durationSec: 4.4
      }
    ]
  },

  // 13. UKRAINIAN (UK) — Червона рута (Chervona Ruta)
  {
    id: 'song-uk-chervona-ruta',
    countryId: 'ua',
    langCode: 'UK',
    langName: 'Ukrainian',
    flag: '🇺🇦',
    titleNative: 'Червона рута',
    titleEn: 'Chervona Ruta (Carpathian Red Rue Flower)',
    artistOrTradition: 'Volodymyr Ivasiuk (1970) · Ukrainian Cultural Classic',
    genre: 'Українська пісня · Carpathian Folk-Pop',
    cefr: 'A2',
    tempoBpm: 108,
    youtubeVideoId: 'iV_v88bK3Jc',
    culturalOriginNote:
      'Beloved across Ukraine, Chervona Ruta celebrates Carpathian mountain folklore while showcasing melodic Ukrainian open vowels, soft palatalized consonants, and voiced Г (/ɦ/).',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Червону руту не шукай вечорами,',
        phoneticText: '/cher-VO-nu RU-tu ne shu-KAY ve-cho-RA-my/',
        ipaText: '[tʃɛr.ˈwɔ.nʊ ˈru.tʊ nɛ ʃʊ.ˈkɑj wɛ.tʃɔ.ˈrɑ.mɪ]',
        englishText: 'Do not search for the mythical red flower in the evenings,',
        aslGloss: '[RED-FLOWER] [NOT-SEARCH] [EVENING]',
        keySignWord: 'RUTA',
        melodyHz: [329.63, 392.0, 440.0, 493.88, 440.0, 392.0, 329.63, 293.66],
        durationSec: 4.5
      },
      {
        lineIndex: 1,
        nativeText: 'Ти у мене єдина, тільки ти, повір.',
        phoneticText: '/ty u ME-ne ye-DY-na, TIL-ky ty, po-VIR/',
        ipaText: '[tɪ ʊ ˈmɛ.nɛ jɛ.ˈdɪ.nɑ ˈtʲilʲ.kɪ tɪ pɔ.ˈʋʲir]',
        englishText: 'You are my one and only—believe it truly.',
        aslGloss: '[YOU] [ONE-AND-ONLY] [BELIEVE-TRUE]',
        keySignWord: 'TRUE',
        melodyHz: [293.66, 329.63, 392.0, 440.0, 392.0, 349.23, 329.63, 329.63],
        durationSec: 4.5
      },
      {
        lineIndex: 2,
        nativeText: 'Бо твоя врода — то є чистая вода,',
        phoneticText: '/bo tvo-YA VRO-da to ye CHYS-ta-ya vo-DA/',
        ipaText: '[bɔ twɔ.ˈjɑ ˈwrɔ.dɑ tɔ jɛ ˈtʃɪs.tɑ.jɑ wɔ.ˈdɑ]',
        englishText: 'For your kindness is like pure mountain spring water,',
        aslGloss: '[YOUR-BEAUTY] [PURE] [MOUNTAIN-WATER]',
        keySignWord: 'VODA',
        melodyHz: [392.0, 440.0, 493.88, 523.25, 493.88, 440.0, 392.0, 349.23],
        durationSec: 4.6
      },
      {
        lineIndex: 3,
        nativeText: 'То є бистрая вода з синіх гір.',
        phoneticText: '/to ye BYS-tra-ya vo-DA z SY-nikh HIR/',
        ipaText: '[tɔ jɛ ˈbɪs.trɑ.jɑ wɔ.ˈdɑ z ˈsɪ.nʲix ɦʲir]',
        englishText: 'Swift crystal water flowing from the blue Carpathian peaks.',
        aslGloss: '[SWIFT-WATER] [FROM] [BLUE-MOUNTAINS]',
        keySignWord: 'HORY',
        melodyHz: [349.23, 392.0, 329.63, 293.66, 329.63, 293.66, 246.94, 246.94],
        durationSec: 4.5
      }
    ]
  },

  // 14. DUTCH (NL) — Tulpen uit Amsterdam
  {
    id: 'song-nl-tulpen-uit-amsterdam',
    countryId: 'nl',
    langCode: 'NL',
    langName: 'Dutch',
    flag: '🇳🇱',
    titleNative: 'Tulpen uit Amsterdam',
    titleEn: 'Tulips from Amsterdam',
    artistOrTradition: 'Herman Emmink · Classic Dutch Waltz',
    genre: 'Nederlands Levenslied · Spring Waltz',
    cefr: 'A1',
    tempoBpm: 102,
    youtubeVideoId: 'qX69vP35X7E',
    culturalOriginNote:
      'A cheerful springtime waltz cherished across the Netherlands, ideal for practicing Dutch diphthongs (ui in uit, ij in zijn) and long vowels.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'Als de lente komt dan stuur ik jou',
        phoneticText: '/ahls duh LEN-tuh komt dahn STUUR ik yow/',
        ipaText: '[ɑls də ˈlɛn.tə kɔmt dɑn styːr ɪk jʌu]',
        englishText: 'When springtime arrives, I send to you',
        aslGloss: '[WHEN] [SPRING-COME] [I-SEND] [YOU]',
        keySignWord: 'LENTE',
        melodyHz: [261.63, 329.63, 392.0, 329.63, 261.63, 329.63, 392.0, 440.0],
        durationSec: 4.3
      },
      {
        lineIndex: 1,
        nativeText: 'Tulpen uit Amsterdam!',
        phoneticText: '/TUL-pen oyt ahm-ster-DAHM/',
        ipaText: '[ˈtʏl.pən œyt ˌɑm.stər.ˈdɑm]',
        englishText: 'Vibrant tulips from Amsterdam!',
        aslGloss: '[TULIPS] [FROM] [AMSTERDAM]',
        keySignWord: 'TULP',
        melodyHz: [523.25, 493.88, 440.0, 392.0, 349.23, 329.63, 293.66, 392.0],
        durationSec: 4.0
      },
      {
        lineIndex: 2,
        nativeText: 'Duizend gele, duizend rode, wensen jou het allerbeste,',
        phoneticText: '/DOY-zent KHAY-luh, DOY-zent ROH-duh, VEN-sen yow het AH-ler-bes-tuh/',
        ipaText: '[ˈdœy.zənt ˈɣeː.lə ˈdœy.zənt ˈroː.də ˈʋɛn.sən jʌu ɦɛt ˈɑ.lər.ˌbɛs.tə]',
        englishText: 'A thousand golden, a thousand red, wishing you the very best,',
        aslGloss: '[THOUSAND-YELLOW] [THOUSAND-RED] [WISH-YOU-BEST]',
        keySignWord: 'GOED',
        melodyHz: [392.0, 440.0, 392.0, 349.23, 329.63, 349.23, 392.0, 329.63],
        durationSec: 4.8
      },
      {
        lineIndex: 3,
        nativeText: 'Want mijn hart is vol van zonneschijn en vriendschap.',
        phoneticText: '/vahnt mayn HAHRT is vol vahn ZON-nuh-skhayn en VREENT-skhahp/',
        ipaText: '[ʋɑnt mɛin ɦɑrt ɪs vɔl vɑn ˈzɔ.nə.sxɛin ɛn ˈvrint.sxɑp]',
        englishText: 'Because my heart is full of sunshine and friendship.',
        aslGloss: '[BECAUSE] [MY-HEART] [FULL] [SUNSHINE-FRIENDSHIP]',
        keySignWord: 'ZON',
        melodyHz: [293.66, 329.63, 349.23, 392.0, 329.63, 293.66, 261.63, 261.63],
        durationSec: 4.6
      }
    ]
  },

  // 15. HEBREW (HE) — הבה נגילה (Hava Nagila)
  {
    id: 'song-he-hava-nagila',
    countryId: 'il',
    langCode: 'HE',
    langName: 'Hebrew',
    flag: '🇮🇱',
    titleNative: 'הבה נגילה',
    titleEn: 'Hava Nagila (Let Us Rejoice)',
    artistOrTradition: 'Abraham Zevi Idelsohn (1918) · Hebrew Folk Celebration',
    genre: 'שיר עם עברי · Joyful Circle Dance',
    cefr: 'UL1',
    tempoBpm: 116,
    youtubeVideoId: 'vHSNZK4Je-Y',
    culturalOriginNote:
      'Written in Jerusalem in 1918, Hava Nagila’s repetitive, uplifting vocabulary makes Modern Hebrew final-syllable stress (Milra) and joyful imperatives easy to master.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'הָבָה נָגִילָה וְנִשְׂמְחָה',
        phoneticText: '/HA-vah na-GEE-lah ve-nis-me-KHAH/',
        ipaText: '[ˈha.va na.ˈɡi.la ve.nis.me.ˈχa]',
        englishText: 'Come, let us rejoice and be glad together!',
        aslGloss: '[COME] [REJOICE] [HAPPY-TOGETHER]',
        keySignWord: 'GIL',
        melodyHz: [329.63, 329.63, 415.3, 349.23, 329.63, 415.3, 415.3, 493.88],
        durationSec: 4.3
      },
      {
        lineIndex: 1,
        nativeText: 'הָבָה נְרַנְּנָה וְנִשְׂמְחָה',
        phoneticText: '/HA-vah ne-ra-ne-NAH ve-nis-me-KHAH/',
        ipaText: '[ˈha.va ne.ʁa.ne.ˈna ve.nis.me.ˈχa]',
        englishText: 'Come, let us sing out in harmony and celebrate!',
        aslGloss: '[COME] [SING-HARMONY] [CELEBRATE]',
        keySignWord: 'SHIR',
        melodyHz: [415.3, 415.3, 523.25, 493.88, 440.0, 415.3, 349.23, 329.63],
        durationSec: 4.3
      },
      {
        lineIndex: 2,
        nativeText: 'עוּרוּ, עוּרוּ אַחִים!',
        phoneticText: '/OO-roo, OO-roo a-KHEEM/',
        ipaText: '[ˈʔu.ʁu ˈʔu.ʁu a.ˈχim]',
        englishText: 'Awake, awake, dear friends and brothers!',
        aslGloss: '[AWAKE] [DEAR-FRIENDS] [RISE-UP]',
        keySignWord: 'OR',
        melodyHz: [493.88, 493.88, 440.0, 415.3, 440.0, 493.88, 440.0, 415.3],
        durationSec: 4.0
      },
      {
        lineIndex: 3,
        nativeText: 'עוּרוּ אַחִים בְּלֵב שָׂמֵחַ!',
        phoneticText: '/OO-roo a-KHEEM be-LEV sa-ME-akh/',
        ipaText: '[ˈʔu.ʁu a.ˈχim be.ˈlev sa.ˈme.aχ]',
        englishText: 'Awake together with a joyful, open heart!',
        aslGloss: '[AWAKE-TOGETHER] [JOYFUL] [OPEN-HEART]',
        keySignWord: 'LEV',
        melodyHz: [440.0, 415.3, 349.23, 329.63, 349.23, 415.3, 329.63, 329.63],
        durationSec: 4.4
      }
    ]
  },

  // 16. ENGLISH (EN) — This Land Is Your Land
  {
    id: 'song-en-this-land',
    countryId: 'us',
    langCode: 'EN',
    langName: 'English',
    flag: '🇺🇸',
    titleNative: 'This Land Is Your Land',
    titleEn: 'This Land Is Your Land (American Folk Standard)',
    artistOrTradition: 'Woody Guthrie (1940) · Civic Folk Sing-Along',
    genre: 'American Folk Sing-Along',
    cefr: 'UL1',
    tempoBpm: 110,
    youtubeVideoId: 'wxiMrvDbq3s',
    culturalOriginNote:
      'A foundational American folk sing-along with stress-timed English rhythm, clear landscape imagery, and inclusive civic spirit.',
    lyrics: [
      {
        lineIndex: 0,
        nativeText: 'As I was walking that ribbon of highway,',
        phoneticText: '/az AHY wuz WAW-king that RI-bun uv HAHY-way/',
        ipaText: '[æz aɪ wʌz ˈwɔ.kɪŋ ðæt ˈɹɪ.bən ʌv ˈhaɪ.weɪ]',
        englishText: 'As I was walking along that open ribbon of highway,',
        aslGloss: '[WHILE] [I-WALK] [LONG-HIGHWAY]',
        keySignWord: 'WALK',
        melodyHz: [261.63, 293.66, 329.63, 349.23, 349.23, 349.23, 392.0, 349.23],
        durationSec: 4.4
      },
      {
        lineIndex: 1,
        nativeText: 'I saw above me that endless skyway,',
        phoneticText: '/ahy SAW uh-BUV mee that END-les SKAHY-way/',
        ipaText: '[aɪ sɔː ə.ˈbʌv miː ðæt ˈɛnd.ləs ˈskaɪ.weɪ]',
        englishText: 'I saw above me that vast, sunlit skyway,',
        aslGloss: '[I-SEE] [ABOVE-ME] [ENDLESS-SKY]',
        keySignWord: 'SKY',
        melodyHz: [329.63, 329.63, 329.63, 392.0, 329.63, 293.66, 261.63, 293.66],
        durationSec: 4.4
      },
      {
        lineIndex: 2,
        nativeText: 'I saw below me that golden valley,',
        phoneticText: '/ahy SAW bi-LOH mee that GOHL-den VA-lee/',
        ipaText: '[aɪ sɔː bɪ.ˈloʊ miː ðæt ˈɡoʊl.dən ˈvæ.li]',
        englishText: 'I saw below me that golden green valley,',
        aslGloss: '[I-SEE] [BELOW-ME] [GOLDEN-VALLEY]',
        keySignWord: 'GOLD',
        melodyHz: [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 349.23, 329.63],
        durationSec: 4.4
      },
      {
        lineIndex: 3,
        nativeText: 'This land was made for you and me.',
        phoneticText: '/this LAND wuz MAYD for YOO and MEE/',
        ipaText: '[ðɪs lænd wʌz meɪd fɔɹ juː ænd miː]',
        englishText: 'This land was made to be shared by you and me.',
        aslGloss: '[THIS-LAND] [MADE-FOR] [YOU-AND-ME]',
        keySignWord: 'LAND',
        melodyHz: [293.66, 329.63, 349.23, 329.63, 293.66, 261.63, 261.63, 261.63],
        durationSec: 4.2
      }
    ]
  }
];

export const DEFAULT_CULTURAL_PLAYLISTS: CulturalMusicPlaylist[] = [
  {
    id: 'playlist-all-heritage',
    name: '🌍 All 15-Language Cultural Classics',
    description: 'Complete collection of traditional & folk sing-alongs across all 15 language hubs.',
    songIds: CURATED_CULTURAL_SONGS.map((s) => s.id),
    isCustom: false
  },
  {
    id: 'playlist-beginner-singalong',
    name: '🌱 Beginner Phonetic Sing-Alongs (UL1–A1)',
    description: 'Slow-to-moderate tempo folk songs with crystal-clear vowels and memorable refrains.',
    songIds: CURATED_CULTURAL_SONGS.filter((s) => s.cefr === 'UL1' || s.cefr === 'A1').map((s) => s.id),
    isCustom: false
  },
  {
    id: 'playlist-joyful-anthems',
    name: '☀️ Sunlit Celebration & Solidarity Songs',
    description: 'Uplifting community songs celebrating joy, nature, and togetherness.',
    songIds: [
      'song-es-cielito-lindo',
      'song-es-de-colores',
      'song-he-hava-nagila',
      'song-uk-chervona-ruta',
      'song-pt-asa-branca',
      'song-nl-tulpen-uit-amsterdam',
      'song-en-this-land'
    ],
    isCustom: false
  },
  {
    id: 'playlist-my-favorites',
    name: '⭐ My Saved Sing-Along Playlist',
    description: 'Your personal free playlist—add any song or custom YouTube sing-along!',
    songIds: ['song-es-cielito-lindo', 'song-ja-sakura-sakura', 'song-ko-arirang'],
    isCustom: true
  }
];

/**
 * Extracts an 11-character YouTube video ID from any YouTube watch, short, or embed URL,
 * or returns a safe fallback ID if none is detected.
 */
export function extractYouTubeVideoId(urlOrId: string): string {
  const trimmed = (urlOrId || '').trim();
  if (!trimmed) return 'BMJq0f2gE6U';
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch?.[1]) return watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch?.[1]) return shortMatch[1];
  const embedMatch = trimmed.match(/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch?.[1]) return embedMatch[1];
  return 'BMJq0f2gE6U';
}

/**
 * Builds a complete 5-layer multimodal CulturalSongEntry from user-submitted lyrics or phrases
 * so any custom song imported for free automatically includes Native Script, Phonetics, IPA,
 * English meaning, Spatial ASL Gloss, Key Sign Word, and melodic accompaniment notes!
 */
export function buildCustomCulturalSong(params: {
  title: string;
  artist?: string;
  countryId: string;
  youtubeUrlOrId?: string;
  openAudioStreamUrl?: string;
  rawLyricsText: string;
  lyricsAreInEnglish?: boolean;
}): CulturalSongEntry {
  const country =
    GLOBAL_PULSE_COUNTRIES.find((c) => c.id === params.countryId) ||
    GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'es') ||
    GLOBAL_PULSE_COUNTRIES[0];

  const rawLines = params.rawLyricsText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const effectiveLines =
    rawLines.length > 0
      ? rawLines
      : ['Hello my friend, peace and community for all'];

  const scaleNotes = [
    [261.63, 329.63, 392.0, 440.0, 392.0, 329.63],
    [293.66, 349.23, 440.0, 392.0, 349.23, 293.66],
    [329.63, 392.0, 523.25, 493.88, 440.0, 392.0],
    [349.23, 329.63, 293.66, 329.66, 261.63, 261.63]
  ];

  const lyrics: CulturalSongLyricLine[] = effectiveLines.map((line, idx) => {
    let nativeText = line;
    let englishText = line;

    if (params.lyricsAreInEnglish && country.langCode !== 'EN') {
      const tr = translateWithFullAccuracy(line, 'EN', country.langCode);
      nativeText = tr.translatedText;
      englishText = line;
    } else if (!params.lyricsAreInEnglish && country.langCode !== 'EN') {
      const trBack = translateWithFullAccuracy(line, country.langCode, 'EN');
      nativeText = line;
      englishText = trBack.translatedText;
    }

    const phon = generatePhoneticGuide(nativeText, country.langCode);
    const aslRes = translateWithFullAccuracy(englishText, 'EN', 'ASL');
    const cleanAlphaWord =
      englishText
        .replace(/[^a-zA-Z\s]/g, '')
        .split(/\s+/)
        .find((w) => w.length >= 3) || 'SONG';

    return {
      lineIndex: idx,
      nativeText,
      phoneticText: phon.phoneticString,
      ipaText: phon.ipaHint,
      englishText,
      aslGloss: aslRes.translatedText,
      keySignWord: cleanAlphaWord.toUpperCase().slice(0, 8),
      melodyHz: scaleNotes[idx % scaleNotes.length],
      durationSec: 4.5
    };
  });

  return {
    id: `custom-song-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    countryId: country.id,
    langCode: country.langCode,
    langName: country.langName,
    flag: country.flag,
    titleNative: params.title.trim() || `${country.langName} Sing-Along`,
    titleEn: params.title.trim() || 'Custom Cultural Song',
    artistOrTradition: params.artist?.trim() || 'Community Free Sing-Along',
    genre: 'Custom Sing-Along & Sign-Along',
    cefr: 'A1',
    tempoBpm: 96,
    youtubeVideoId: extractYouTubeVideoId(params.youtubeUrlOrId || ''),
    openAudioStreamUrl: params.openAudioStreamUrl?.trim() || undefined,
    culturalOriginNote: `Custom free sing-along added for ${country.langName} (${country.name}) with auto-generated phonetics, translation, and ASL sign glosses.`,
    isCustom: true,
    lyrics
  };
}

class CulturalMusicStorageService {
  private memoryStore = new Map<string, string>();

  private readJson<T>(key: string, fallback: T): T {
    try {
      const raw =
        typeof localStorage !== 'undefined'
          ? localStorage.getItem(key) ?? this.memoryStore.get(key) ?? null
          : this.memoryStore.get(key) ?? null;
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  private writeJson<T>(key: string, val: T): void {
    const serialized = JSON.stringify(val);
    this.memoryStore.set(key, serialized);
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(key, serialized);
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }

  public getCustomSongs(): CulturalSongEntry[] {
    return this.readJson<CulturalSongEntry[]>(CUSTOM_SONGS_STORAGE_KEY, []);
  }

  public getAllSongs(): CulturalSongEntry[] {
    const custom = this.getCustomSongs();
    return [...custom, ...CURATED_CULTURAL_SONGS];
  }

  public addCustomSong(song: CulturalSongEntry, playlistId?: string): CulturalSongEntry[] {
    const existing = this.getCustomSongs();
    const updated = [song, ...existing];
    this.writeJson(CUSTOM_SONGS_STORAGE_KEY, updated);

    if (playlistId) {
      this.toggleSongInPlaylist(playlistId, song.id, true);
    }
    return this.getAllSongs();
  }

  public deleteCustomSong(songId: string): CulturalSongEntry[] {
    const existing = this.getCustomSongs().filter((s) => s.id !== songId);
    this.writeJson(CUSTOM_SONGS_STORAGE_KEY, existing);
    return this.getAllSongs();
  }

  public getAllPlaylists(): CulturalMusicPlaylist[] {
    const saved = this.readJson<CulturalMusicPlaylist[] | null>(
      CUSTOM_PLAYLISTS_STORAGE_KEY,
      null
    );
    if (!saved || saved.length === 0) {
      return DEFAULT_CULTURAL_PLAYLISTS;
    }
    // Ensure all curated songs appear in the "all" playlist
    return saved.map((pl) =>
      pl.id === 'playlist-all-heritage'
        ? { ...pl, songIds: this.getAllSongs().map((s) => s.id) }
        : pl
    );
  }

  public createCustomPlaylist(name: string, description = ''): CulturalMusicPlaylist[] {
    const current = this.getAllPlaylists();
    const newPl: CulturalMusicPlaylist = {
      id: `pl-${Date.now()}`,
      name: name.trim() || 'New Sing-Along Playlist',
      description: description.trim() || 'Custom language-learning sing-along collection',
      songIds: [],
      isCustom: true
    };
    const updated = [...current, newPl];
    this.writeJson(CUSTOM_PLAYLISTS_STORAGE_KEY, updated);
    return updated;
  }

  public toggleSongInPlaylist(
    playlistId: string,
    songId: string,
    forceAdd?: boolean
  ): CulturalMusicPlaylist[] {
    const current = this.getAllPlaylists();
    const updated = current.map((pl) => {
      if (pl.id !== playlistId) return pl;
      const hasSong = pl.songIds.includes(songId);
      if (forceAdd === true && hasSong) return pl;
      const nextIds = hasSong
        ? pl.songIds.filter((id) => id !== songId)
        : [...pl.songIds, songId];
      return { ...pl, songIds: nextIds };
    });
    this.writeJson(CUSTOM_PLAYLISTS_STORAGE_KEY, updated);
    return updated;
  }
}

export const culturalMusicStorageService = new CulturalMusicStorageService();

/**
 * Plays a gentle open-source Web Audio acoustic-marimba/guitar melody sequence in the browser
 * so every song has warm musical accompaniment alongside neural singing/speaking!
 */
export function playOpenSourceMelodyAccompaniment(
  notesHz: number[],
  tempoRate = 1.0
): void {
  if (typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx || !notesHz || notesHz.length === 0) return;

  try {
    const ctx = new AudioCtx();
    const stepSec = Math.max(0.22, 0.42 / Math.max(0.4, tempoRate));
    notesHz.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * stepSec;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.085, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + stepSec * 0.94);

      osc.connect(gain);
      overtone.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      overtone.start(start);
      osc.stop(start + stepSec);
      overtone.stop(start + stepSec);
    });

    setTimeout(
      () => {
        ctx.close().catch(() => {});
      },
      Math.ceil((notesHz.length + 1) * stepSec * 1000)
    );
  } catch {
    // Ignore audio context errors in headless environments
  }
}
