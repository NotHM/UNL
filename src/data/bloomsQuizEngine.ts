import { GLOBAL_PULSE_COUNTRIES } from './globalPulseData';
import { translateWithFullAccuracy } from '../services/translationEngine';
import { DETAILED_CEFR_CURRICULUM, resolveElaboratedSubLevel } from './cefrCurriculumData';

export type BloomsCognitiveStage =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate'
  | 'Create';

export const BLOOMS_STAGE_META: Record<
  BloomsCognitiveStage,
  { order: number; badge: string; description: string; colorClass: string }
> = {
  Remember: {
    order: 1,
    badge: 'Stage 1 · Remember',
    description: 'Recall core lexical items, phonetic stress, and survival morphemes.',
    colorClass: 'text-sky-300 border-sky-500/40 bg-sky-500/10'
  },
  Understand: {
    order: 2,
    badge: 'Stage 2 · Understand',
    description: 'Interpret pragmatic meaning, semantic intent, and register.',
    colorClass: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10'
  },
  Apply: {
    order: 3,
    badge: 'Stage 3 · Apply',
    description: 'Deploy grammatical structures accurately in live real-world scenarios.',
    colorClass: 'text-amber-300 border-amber-500/40 bg-amber-500/10'
  },
  Analyze: {
    order: 4,
    badge: 'Stage 4 · Analyze',
    description: 'Contrast morphological patterns, verb mood, and sociolinguistic register.',
    colorClass: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/10'
  },
  Evaluate: {
    order: 5,
    badge: 'Stage 5 · Evaluate',
    description: 'Judge cultural appropriateness, politeness strategy, and discourse precision.',
    colorClass: 'text-purple-300 border-purple-500/40 bg-purple-500/10'
  },
  Create: {
    order: 6,
    badge: 'Stage 6 · Create',
    description: 'Synthesize multi-clause native utterances meeting/exceeding CEFR standards.',
    colorClass: 'text-rose-300 border-rose-500/40 bg-rose-500/10'
  }
};

export interface BloomsQuizQuestion {
  id: string;
  stage: BloomsCognitiveStage;
  cefrLevel: string;
  subLevelCode?: string;
  prompt: string;
  nativeCue: string;
  nativePhonetic: string;
  englishCue: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  rewardPoints: number;
}

export interface BloomsAssessmentPack {
  id: string;
  title: string;
  subtitle: string;
  cefrBand: string;
  isMilestoneExam: boolean;
  coversLevels: string[];
  passingPercentage: number;
  completionBonusPoints: number;
  cefrScoreBoost: number;
  questions: BloomsQuizQuestion[];
}

const LEVEL_METADATA: Array<{
  cefr: string;
  title: string;
  scoreRange: string;
  coreNativeEs: string;
  corePhoneticEs: string;
  coreEn: string;
  grammarFocus: string;
  pragmaticScenario: string;
}> = [
  {
    cefr: 'UL1',
    title: 'Tourist Pass UL 1 · Immediate Survival & Intake',
    scoreRange: '10–30',
    coreNativeEs: 'Disculpe, necesito ayuda para encontrar el agua potable y la estación.',
    corePhoneticEs: 'dees-KOOL-peh neh-seh-SEE-toh ah-YOO-dah PAH-rah ehn-kohn-TRAHR ehl AH-gwah poh-TAH-bleh ee lah ehs-tah-SYOHN',
    coreEn: 'Excuse me, I need help to find drinking water and the station.',
    grammarFocus: 'Polite attention-getters (Disculpe / Por favor) + 1st-person modal need (necesito + infinitive/noun).',
    pragmaticScenario: 'Approaching a station concierge or pharmacist upon first arrival.'
  },
  {
    cefr: 'UL2',
    title: 'Tourist Pass UL 2 · Transit, Dining & Field Transactions',
    scoreRange: '40–59',
    coreNativeEs: 'Buenos días, ¿cuánto cuesta el billete de tren y a qué hora sale?',
    corePhoneticEs: 'BWEH-nohs DEE-ahs KWAHN-toh KWEHS-tah ehl bee-YEH-teh deh trehn ee ah keh OH-rah SAH-leh',
    coreEn: 'Good morning, how much does the train ticket cost and what time does it depart?',
    grammarFocus: 'Interrogative frames (¿Cuánto cuesta...? / ¿A qué hora...?) and numeric/time normalization.',
    pragmaticScenario: 'Purchasing high-speed rail tickets and ordering a complete meal at a local café.'
  },
  {
    cefr: 'A1',
    title: 'CEFR A1 · Breakthrough Personal Identity & Daily Routines',
    scoreRange: '10–29',
    coreNativeEs: 'Hola, me llamo Carlos, soy de Madrid y trabajo como profesor.',
    corePhoneticEs: 'OH-lah meh YAH-moh KAHR-lohs soy deh mah-DREED ee trah-BAH-hoh KOH-moh proh-feh-SOHR',
    coreEn: 'Hello, my name is Carlos, I am from Madrid and I work as a teacher.',
    grammarFocus: 'Reflexive naming (llamarse), ser for origin/profession (without indefinite article), and present indicative.',
    pragmaticScenario: 'Introducing yourself, your origin, and your profession to a new neighbor or colleague.'
  },
  {
    cefr: 'A2',
    title: 'CEFR A2 · Waystage Past Experiences, Health & Social Arrangements',
    scoreRange: '30–59',
    coreNativeEs: 'Ayer visitamos el museo histórico y mañana comeremos con nuestra familia.',
    corePhoneticEs: 'ah-YEHR bee-see-TAH-mohs ehl moo-SEH-oh ees-TOH-ree-koh ee mah-NYAH-nah koh-meh-REH-mohs kohn NWEHS-trah fah-MEE-lyah',
    coreEn: 'Yesterday we visited the historical museum and tomorrow we will eat with our family.',
    grammarFocus: 'Contrast between completed preterite actions (ayer visitamos) and future plans (mañana comeremos).',
    pragmaticScenario: 'Recounting weekend activities and coordinating upcoming social plans.'
  },
  {
    cefr: 'B1',
    title: 'CEFR B1 · Threshold Opinions, Travel Contingencies & Subjunctive Triggers',
    scoreRange: '60–99',
    coreNativeEs: 'Aunque el tren se retrasó, espero que lleguemos a tiempo a la reunión.',
    corePhoneticEs: 'OWN-keh ehl trehn seh rreh-trah-SOH ehs-PEH-roh keh yeh-GEH-mohs ah TYEHM-poh ah lah rreh-oo-NYOHN',
    coreEn: 'Although the train was delayed, I hope that we arrive on time to the meeting.',
    grammarFocus: 'Concessive clauses (aunque + indicative for facts) paired with present subjunctive after hope/emotion (espero que lleguemos).',
    pragmaticScenario: 'Explaining a transit delay professionally while reassuring colleagues.'
  },
  {
    cefr: 'B2',
    title: 'CEFR B2 · Vantage Hypothesis, Professional Negotiation & Nuanced Register',
    scoreRange: '100–129',
    coreNativeEs: 'Si hubiéramos invertido antes en energía limpia, habríamos reducido las emisiones.',
    corePhoneticEs: 'see oo-BYEH-rah-mohs een-behr-TEE-doh AHN-tehs ehn eh-nehr-HEE-ah LEEM-pyah ah-BREE-ah-mohs rreh-doo-SEE-doh lahs eh-mee-SYOH-nehs',
    coreEn: 'If we had invested earlier in clean energy, we would have reduced emissions.',
    grammarFocus: 'Pluperfect subjunctive protasis (si hubiéramos...) + conditional perfect apodosis (habríamos...).',
    pragmaticScenario: 'Debating policy outcomes and counterfactual trade-offs in a professional forum.'
  },
  {
    cefr: 'C1',
    title: 'CEFR C1 · Effective Operational Mastery, Academic & Civic Discourse',
    scoreRange: '130–145',
    coreNativeEs: 'No obstante las dificultades administrativas, logramos tramitar el empadronamiento.',
    corePhoneticEs: 'noh ohbs-TAHN-teh lahs dee-fee-kool-TAH-dehs ahd-mee-nees-trah-TEE-bahs loh-GRAH-mohs trah-mee-TAHR ehl ehm-pah-droh-nah-MYEHN-toh',
    coreEn: 'Notwithstanding the administrative difficulties, we managed to process the municipal registration.',
    grammarFocus: 'High-register discourse connectors (no obstante, sin embargo) and nominalized administrative syntax.',
    pragmaticScenario: 'Navigating formal civic institutions, legal contracts, and academic presentations.'
  },
  {
    cefr: 'C2',
    title: 'CEFR C2 · Mastery Idiomatic Subtlety, Rhetoric & Literary Precision',
    scoreRange: '145–160',
    coreNativeEs: 'Sin lugar a dudas, la sobremesa refleja la filosofía vital de compartir sin prisa.',
    corePhoneticEs: 'seen loo-GAHR ah DOO-dahs lah soh-breh-MEH-sah rreh-FLEH-hah lah fee-loh-soh-FEE-ah bee-TAHL deh kohm-pahr-TEER seen PREE-sah',
    coreEn: 'Without a shadow of a doubt, the post-meal conversation reflects the vital philosophy of sharing unhurriedly.',
    grammarFocus: 'Idiomatic cultural synthesis, rhetorical framing (sin lugar a dudas), and abstract philosophical register.',
    pragmaticScenario: 'Delivering keynote cultural commentary with native-level prosodic and idiomatic command.'
  }
];

/**
 * Builds a complete 50-Question Bloom's Taxonomy Section Exam for any CEFR level
 * (UL1, UL2, A1, A2, B1, B2, C1, C2) covering all 10 sub-levels (5 cognitive questions per sub-level = 50 questions)
 * localized to the active country/language hub.
 */
export function getBloomsQuizForLevel(countryId: string, cefrLevel: string): BloomsAssessmentPack {
  const country =
    GLOBAL_PULSE_COUNTRIES.find((c) => c.id === countryId) ||
    GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'es') ||
    GLOBAL_PULSE_COUNTRIES[0];

  const meta =
    LEVEL_METADATA.find((m) => m.cefr === cefrLevel) || LEVEL_METADATA[2]; // default A1

  const band =
    DETAILED_CEFR_CURRICULUM.find((b) => b.cefr === meta.cefr) ||
    DETAILED_CEFR_CURRICULUM[2];

  const localizedCorePhrase =
    country.langCode === 'ES'
      ? { native: meta.coreNativeEs, phonetic: meta.corePhoneticEs }
      : (() => {
          const tr = translateWithFullAccuracy(meta.coreEn, 'EN', country.langCode);
          return {
            native: tr.translatedText,
            phonetic: tr.tgtPhonetics.phoneticString.replace(/^\/|\/$/g, '')
          };
        })();

  const questions: BloomsQuizQuestion[] = [];

  // Pre-resolve all 10 sub-levels in the active target language so distractors are 100% in the target language
  const resolvedSubLevels = band.subDomains
    .slice(0, 10)
    .map((subDomain) => resolveElaboratedSubLevel(subDomain, band, country.langCode));

  // Iterate across all 10 Sub-Levels of this CEFR section (10 sub-levels * 5 cognitive questions = 50 questions)
  resolvedSubLevels.forEach((elaborated, subIdx) => {
    const distractorSubA = resolvedSubLevels[(subIdx + 3) % resolvedSubLevels.length] || elaborated;
    const distractorSubB = resolvedSubLevels[(subIdx + 6) % resolvedSubLevels.length] || elaborated;
    const distractorSubC = resolvedSubLevels[(subIdx + 8) % resolvedSubLevels.length] || elaborated;

    const frame0 = elaborated.fieldFrames[0] || {
      native: localizedCorePhrase.native,
      phonetic: localizedCorePhrase.phonetic,
      en: meta.coreEn
    };
    const frame1 = elaborated.fieldFrames[1] || frame0;
    const lex0 = elaborated.coreLexicon[0] || {
      native: frame0.native,
      phonetic: frame0.phonetic,
      wordEn: frame0.en,
      pos: 'Phrase'
    };
    const dialogue0 = elaborated.situationalDialogue[0] || {
      speaker: 'Local Speaker',
      role: 'Host',
      native: frame0.native,
      phonetic: frame0.phonetic,
      textEn: frame0.en
    };

    const distractorNative1 =
      distractorSubA.fieldFrames[0]?.native ||
      translateWithFullAccuracy('Excuse me, where is the exit?', 'EN', country.langCode).translatedText;
    const distractorNative2 =
      distractorSubB.fieldFrames[1]?.native ||
      translateWithFullAccuracy('How much does the ticket cost?', 'EN', country.langCode).translatedText;
    const distractorNative3 =
      distractorSubC.situationalDialogue[0]?.native ||
      translateWithFullAccuracy('Thank you very much for your help.', 'EN', country.langCode).translatedText;

    const subCode = elaborated.subLevelCode;

    // 1. Remember Stage Question for Sub-Level
    questions.push({
      id: `${country.id}-${meta.cefr}-sub${subIdx + 1}-remember`,
      stage: 'Remember',
      cefrLevel: meta.cefr,
      subLevelCode: subCode,
      prompt: `[Remember · ${subCode} Lexical Recall] What is the exact English (Main Language) meaning of this ${country.langName} (${subCode}) phrase?`,
      nativeCue: frame0.native,
      nativePhonetic: frame0.phonetic,
      englishCue: frame0.en,
      options: [
        frame0.en,
        distractorSubA.fieldFrames[0]?.en || 'Could you tell me where the airport customs office is located?',
        distractorSubB.fieldFrames[1]?.en || 'We have already reserved a table for eight people tonight.',
        distractorSubC.fieldFrames[0]?.en || 'Please sign the receipt at the bottom of the page.'
      ],
      correctIndex: 0,
      explanation: `Stage 1 (Remember · ${subCode}): "${frame0.native}" (/ ${frame0.phonetic} /) translates directly to "${frame0.en}".`,
      rewardPoints: 10
    });

    // 2. Understand Stage Question for Sub-Level
    questions.push({
      id: `${country.id}-${meta.cefr}-sub${subIdx + 1}-understand`,
      stage: 'Understand',
      cefrLevel: meta.cefr,
      subLevelCode: subCode,
      prompt: `[Understand · ${subCode} Functional Can-Do] Which functional competence does ${subCode} ("${elaborated.title}") establish in ${country.name}?`,
      nativeCue: frame1.native,
      nativePhonetic: frame1.phonetic,
      englishCue: frame1.en,
      options: [
        elaborated.canDoStatement,
        'Filing a maritime cargo insurance claim at a commercial port',
        'Declining an informal invitation using slang with childhood friends',
        'Reading a silent weather broadcast ticker on a train platform'
      ],
      correctIndex: 0,
      explanation: `Stage 2 (Understand · ${subCode}): ${elaborated.canDoStatement}`,
      rewardPoints: 12
    });

    // 3. Apply Stage Question for Sub-Level (100% Target Language Options!)
    questions.push({
      id: `${country.id}-${meta.cefr}-sub${subIdx + 1}-apply`,
      stage: 'Apply',
      cefrLevel: meta.cefr,
      subLevelCode: subCode,
      prompt: `[Apply · ${subCode} Situational Execution] You want to express "${frame0.en}" naturally in ${country.langName}. Which ${country.langName} utterance applies ${subCode} accurately?`,
      nativeCue: frame0.native,
      nativePhonetic: frame0.phonetic,
      englishCue: frame0.en,
      options: [
        frame0.native,
        distractorNative1,
        distractorNative2,
        distractorNative3
      ],
      correctIndex: 0,
      explanation: `Stage 3 (Apply · ${subCode}): "${frame0.native}" accurately deploys ${elaborated.grammarFocus}`,
      rewardPoints: 15
    });

    // 4. Analyze Stage Question for Sub-Level
    questions.push({
      id: `${country.id}-${meta.cefr}-sub${subIdx + 1}-analyze`,
      stage: 'Analyze',
      cefrLevel: meta.cefr,
      subLevelCode: subCode,
      prompt: `[Analyze · ${subCode} Grammatical Structure] Which structural & grammatical principle governs ${subCode} alongside key vocabulary "${lex0.native}" (${lex0.wordEn})?`,
      nativeCue: lex0.native,
      nativePhonetic: lex0.phonetic,
      englishCue: lex0.wordEn,
      options: [
        elaborated.grammarFocus,
        'Passive voice inversion with archaic literary gerunds only',
        'Omission of all verbs in favor of standalone cardinal numbers',
        'Strictly imperative commands addressed only to pets'
      ],
      correctIndex: 0,
      explanation: `Stage 4 (Analyze · ${subCode}): Grammatical mastery requires: ${elaborated.grammarFocus}`,
      rewardPoints: 15
    });

    // 5. Evaluate / Create Stage Question for Sub-Level (100% Target Language Options on Create!)
    const isCreateStage = subIdx % 2 === 1;
    questions.push({
      id: `${country.id}-${meta.cefr}-sub${subIdx + 1}-${isCreateStage ? 'create' : 'evaluate'}`,
      stage: isCreateStage ? 'Create' : 'Evaluate',
      cefrLevel: meta.cefr,
      subLevelCode: subCode,
      prompt: isCreateStage
        ? `[Create · ${subCode} Discourse Synthesis] Select the best ${country.langName} dialogue synthesis for ${subCode} (${dialogue0.speaker}):`
        : `[Evaluate · ${subCode} Sociolinguistic Register] Why is the pragmatic register of "${dialogue0.native}" effective in ${country.name} (${country.hofstede.contextLevel})?`,
      nativeCue: dialogue0.native,
      nativePhonetic: dialogue0.phonetic,
      englishCue: dialogue0.textEn,
      options: isCreateStage
        ? [
            `${dialogue0.native} (${frame0.native})`,
            `${distractorNative1} (${distractorSubA.coreLexicon[0]?.native || ''})`,
            `${distractorNative2} (${distractorSubB.coreLexicon[0]?.native || ''})`,
            `${distractorNative3} (${distractorSubC.coreLexicon[0]?.native || ''})`
          ]
        : [
            elaborated.culturalPragmatics,
            'It intentionally uses rude commands to force faster service.',
            'It avoids all verbs so the listener has to guess the tense.',
            'It mixes three different languages in the same clause.'
          ],
      correctIndex: 0,
      explanation: isCreateStage
        ? `Stage 6 (Create · ${subCode}): Synthesizing "${dialogue0.native}" with "${frame0.native}" demonstrates full ${meta.cefr} autonomous production.`
        : `Stage 5 (Evaluate · ${subCode}): ${elaborated.culturalPragmatics}`,
      rewardPoints: 20
    });
  });

  // Deterministically rotate option positions across 0, 1, 2, 3 so the correct answer is never stuck at Option A
  const shuffledQuestions: BloomsQuizQuestion[] = questions.map((q, qIdx) => {
    const rawOpts = q.options.slice(0, 4);
    const correctAnswerText = rawOpts[q.correctIndex] ?? rawOpts[0];
    const targetPos = (qIdx * 3 + q.id.length) % 4;
    const distractors = rawOpts.filter((_, idx) => idx !== q.correctIndex);
    const rotated: string[] = [];
    let dPtr = 0;
    for (let slot = 0; slot < 4; slot++) {
      if (slot === targetPos) {
        rotated.push(correctAnswerText);
      } else {
        rotated.push(distractors[dPtr] ?? `Alternative option ${slot + 1}`);
        dPtr += 1;
      }
    }
    return {
      ...q,
      options: rotated,
      correctIndex: targetPos
    };
  });

  return {
    id: `${country.id}:LEVEL_${meta.cefr}`,
    title: `${meta.cefr} Comprehensive 50-Question Section Exam`,
    subtitle: `${meta.title} (${meta.scoreRange}) · 50 Questions Across All 10 Sub-Levels & 6 Bloom Stages`,
    cefrBand: meta.cefr,
    isMilestoneExam: false,
    coversLevels: [meta.cefr],
    passingPercentage: 80,
    completionBonusPoints: 100,
    cefrScoreBoost: 6,
    questions: shuffledQuestions
  };
}

/**
 * Comprehensive 2-Level Milestone Mastery Exams (50 Questions Each) after every 2 levels:
 * 1. MILESTONE_UL1_UL2 (After Level 2 of Tourist Pass: UL1 + UL2)
 * 2. MILESTONE_A1_A2 (After Level 2 of Basic User: A1 + A2)
 * 3. MILESTONE_B1_B2 (After Level 2 of Independent User: B1 + B2)
 * 4. MILESTONE_C1_C2 (After Level 2 of Proficient User: C1 + C2)
 */
export const MILESTONE_EXAM_DEFINITIONS: Array<{
  id: 'MILESTONE_UL1_UL2' | 'MILESTONE_A1_A2' | 'MILESTONE_B1_B2' | 'MILESTONE_C1_C2';
  title: string;
  subtitle: string;
  levels: [string, string];
  badge: string;
  bonusPoints: number;
  cefrBoost: number;
}> = [
  {
    id: 'MILESTONE_UL1_UL2',
    title: 'Milestone Exam I · Tourist Pass Complete Mastery (UL 1 + UL 2 · 50 Questions)',
    subtitle: 'Comprehensive 50-Question Bloom’s Examination after completing UL 1 & UL 2 (Scores 10–59)',
    levels: ['UL1', 'UL2'],
    badge: '🏆 UL1–UL2 Survival Diploma (50 Qs)',
    bonusPoints: 150,
    cefrBoost: 10
  },
  {
    id: 'MILESTONE_A1_A2',
    title: 'Milestone Exam II · CEFR Basic User Mastery (A1 + A2 Waystage · 50 Questions)',
    subtitle: 'Comprehensive 50-Question Bloom’s Examination after completing A1 & A2 (Scores 10–59)',
    levels: ['A1', 'A2'],
    badge: '🏆 A1–A2 Waystage Diploma (50 Qs)',
    bonusPoints: 200,
    cefrBoost: 12
  },
  {
    id: 'MILESTONE_B1_B2',
    title: 'Milestone Exam III · CEFR Independent User Mastery (B1 + B2 Vantage · 50 Questions)',
    subtitle: 'Comprehensive 50-Question Bloom’s Examination after completing B1 & B2 (Scores 60–129)',
    levels: ['B1', 'B2'],
    badge: '🏆 B1–B2 Independent Diploma (50 Qs)',
    bonusPoints: 250,
    cefrBoost: 16
  },
  {
    id: 'MILESTONE_C1_C2',
    title: 'Milestone Exam IV · CEFR Proficient Polyglot Capstone (C1 + C2 Mastery · 50 Questions)',
    subtitle: 'Comprehensive 50-Question Bloom’s Examination after completing C1 & C2 (Scores 130–160)',
    levels: ['C1', 'C2'],
    badge: '🏆 C1–C2 Polyglot Fellow Diploma (50 Qs)',
    bonusPoints: 350,
    cefrBoost: 20
  }
];

export function getMilestoneMasteryExam(
  countryId: string,
  milestoneId: 'MILESTONE_UL1_UL2' | 'MILESTONE_A1_A2' | 'MILESTONE_B1_B2' | 'MILESTONE_C1_C2'
): BloomsAssessmentPack {
  const def =
    MILESTONE_EXAM_DEFINITIONS.find((d) => d.id === milestoneId) ||
    MILESTONE_EXAM_DEFINITIONS[1];

  const packA = getBloomsQuizForLevel(countryId, def.levels[0]);
  const packB = getBloomsQuizForLevel(countryId, def.levels[1]);

  // Combine 25 questions from Level A + 25 questions from Level B = 50 rigorous Milestone Exam questions
  const combinedQuestions: BloomsQuizQuestion[] = [
    ...packA.questions.slice(0, 25).map((q) => ({
      ...q,
      id: `${milestoneId}-${q.id}`,
      rewardPoints: q.rewardPoints + 5
    })),
    ...packB.questions.slice(0, 25).map((q) => ({
      ...q,
      id: `${milestoneId}-${q.id}`,
      rewardPoints: q.rewardPoints + 5
    }))
  ];

  return {
    id: `${countryId}:${def.id}`,
    title: def.title,
    subtitle: def.subtitle,
    cefrBand: `${def.levels[0]}+${def.levels[1]}`,
    isMilestoneExam: true,
    coversLevels: def.levels,
    passingPercentage: 82,
    completionBonusPoints: def.bonusPoints,
    cefrScoreBoost: def.cefrBoost,
    questions: combinedQuestions
  };
}

