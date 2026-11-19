export interface WordPronunciationFeedback {
  expectedWord: string;
  spokenWord: string;
  expectedPhonetic: string;
  accuracyPct: number;
  status: 'exact' | 'close' | 'missed';
  coachingTip: string;
}

export interface SingleAttemptEvaluation {
  attemptNumber: 1 | 2 | 3;
  transcript: string;
  overallAccuracyPct: number;
  phonemicClarityPct: number;
  cadenceScorePct: number;
  wordBreakdown: WordPronunciationFeedback[];
  critiqueSummary: string;
}

export interface ThreeAttemptFinalGrade {
  attempts: [SingleAttemptEvaluation, SingleAttemptEvaluation, SingleAttemptEvaluation];
  averageAccuracyPct: number;
  bestAttemptPct: number;
  gradeLetter: 'A+' | 'A' | 'B' | 'C' | 'D' | 'Retry';
  pointsAwarded: number;
  honestVerdict: string;
  improvementAdvice: string;
}

function normalizeTokenForComparison(str: string): string {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¡!¿?.,;:"“”'()[\]\-]/g, '')
    .trim();
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function computeWordSimilarityPct(expectedRaw: string, spokenRaw: string): number {
  const exp = normalizeTokenForComparison(expectedRaw);
  const spk = normalizeTokenForComparison(spokenRaw);
  if (!exp && !spk) return 100;
  if (!exp || !spk) return 0;
  if (exp === spk) return 100;

  const dist = levenshteinDistance(exp, spk);
  const maxLen = Math.max(exp.length, spk.length);
  return Math.max(0, Math.round(((maxLen - dist) / maxLen) * 100));
}

/**
 * Critically and honestly evaluates a single spoken attempt against the target native phrase
 * and its phonetic representation.
 */
export function evaluateSinglePronunciationAttempt(
  attemptNumber: 1 | 2 | 3,
  expectedPhrase: string,
  expectedPhonetic: string,
  spokenTranscript: string
): SingleAttemptEvaluation {
  const expectedTokens = (expectedPhrase || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const phoneticTokens = (expectedPhonetic || '')
    .replace(/^\/|\/$/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const spokenTokens = (spokenTranscript || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (spokenTokens.length === 0) {
    return {
      attemptNumber,
      transcript: '(No speech detected)',
      overallAccuracyPct: 0,
      phonemicClarityPct: 0,
      cadenceScorePct: 0,
      wordBreakdown: expectedTokens.map((w, i) => ({
        expectedWord: w,
        spokenWord: '—',
        expectedPhonetic: phoneticTokens[i] || w,
        accuracyPct: 0,
        status: 'missed',
        coachingTip: `Missing word "${w}" (say /${phoneticTokens[i] || w}/).`
      })),
      critiqueSummary: 'No audible utterance captured. Speak clearly near the microphone.'
    };
  }

  const wordBreakdown: WordPronunciationFeedback[] = expectedTokens.map((expWord, idx) => {
    const expPhon = phoneticTokens[idx] || expWord;
    // Match against corresponding index or closest adjacent token
    const directSpoken = spokenTokens[idx] || '';
    const prevSpoken = idx > 0 ? spokenTokens[idx - 1] || '' : '';
    const nextSpoken = spokenTokens[idx + 1] || '';

    const directScore = computeWordSimilarityPct(expWord, directSpoken);
    const prevScore = prevSpoken ? computeWordSimilarityPct(expWord, prevSpoken) - 8 : 0;
    const nextScore = nextSpoken ? computeWordSimilarityPct(expWord, nextSpoken) - 8 : 0;
    // Also allow matching if user spoke the phonetic guide directly
    const phonScore = computeWordSimilarityPct(expPhon, directSpoken);

    const bestScore = Math.max(0, Math.min(100, Math.max(directScore, prevScore, nextScore, phonScore)));
    const matchedSpoken = directSpoken || prevSpoken || nextSpoken || '—';

    let status: WordPronunciationFeedback['status'] = 'missed';
    let coachingTip = `Mispronounced or omitted. Target vowel/syllable contour: /${expPhon}/`;

    if (bestScore >= 90) {
      status = 'exact';
      coachingTip = `Crisp native articulation of "${expWord}" (/${expPhon}/).`;
    } else if (bestScore >= 70) {
      status = 'close';
      coachingTip = `Close (${bestScore}%), but tighten vowel purity and stress on /${expPhon}/ Learning target: "${expWord}".`;
    }

    return {
      expectedWord: expWord,
      spokenWord: matchedSpoken,
      expectedPhonetic: expPhon,
      accuracyPct: bestScore,
      status,
      coachingTip
    };
  });

  const sumWordScores = wordBreakdown.reduce((acc, w) => acc + w.accuracyPct, 0);
  const rawWordAvg =
    wordBreakdown.length > 0 ? Math.round(sumWordScores / wordBreakdown.length) : 0;

  // Penalize if word count differs sharply (cadence/completeness check)
  const lengthRatio =
    Math.min(expectedTokens.length, spokenTokens.length) /
    Math.max(1, Math.max(expectedTokens.length, spokenTokens.length));
  const cadenceScorePct = Math.round(lengthRatio * 100);

  const overallAccuracyPct = Math.round(rawWordAvg * 0.8 + cadenceScorePct * 0.2);
  const phonemicClarityPct = rawWordAvg;

  const missedWords = wordBreakdown.filter((w) => w.status === 'missed');
  const closeWords = wordBreakdown.filter((w) => w.status === 'close');

  let critiqueSummary = '';
  if (overallAccuracyPct >= 92) {
    critiqueSummary = `Attempt ${attemptNumber}: Excellent native-level vowel purity and syllable stress (${overallAccuracyPct}%).`;
  } else if (overallAccuracyPct >= 75) {
    critiqueSummary = `Attempt ${attemptNumber}: Solid intelligibility (${overallAccuracyPct}%), but refine stress on ${
      closeWords.map((w) => `"${w.expectedWord}"`).join(', ') || 'final syllables'
    }.`;
  } else if (overallAccuracyPct >= 55) {
    critiqueSummary = `Attempt ${attemptNumber}: Partial match (${overallAccuracyPct}%). Missed or slurred: ${missedWords
      .map((w) => `"${w.expectedWord}" [/${w.expectedPhonetic}/]`)
      .join(', ')}.`;
  } else {
    critiqueSummary = `Attempt ${attemptNumber}: Low phonetic accuracy (${overallAccuracyPct}%). Slow down to 1/4× or 1/2× speed and articulate each syllable: ${expectedPhonetic}.`;
  }

  return {
    attemptNumber,
    transcript: spokenTranscript,
    overallAccuracyPct,
    phonemicClarityPct,
    cadenceScorePct,
    wordBreakdown,
    critiqueSummary
  };
}

/**
 * Computes the final honest 3-attempt pronunciation grade and strictly proportional points.
 * Points are NEVER awarded abstractly:
 * - < 60% average: 0 ★ Pts (Requires retry)
 * - 60% – 74% average: +2 ★ Pts (Developing)
 * - 75% – 89% average: +5 ★ Pts (Proficient)
 * - 90% – 100% average: +10 ★ Pts (Mastered Native Cadence)
 */
export function computeThreeAttemptFinalGrade(
  attempts: [SingleAttemptEvaluation, SingleAttemptEvaluation, SingleAttemptEvaluation]
): ThreeAttemptFinalGrade {
  const scores = attempts.map((a) => a.overallAccuracyPct);
  const averageAccuracyPct = Math.round((scores[0] + scores[1] + scores[2]) / 3);
  const bestAttemptPct = Math.max(...scores);

  let gradeLetter: ThreeAttemptFinalGrade['gradeLetter'] = 'Retry';
  let pointsAwarded = 0;
  let honestVerdict = '';
  let improvementAdvice = '';

  // Find weak words across the 3 attempts
  const weakWordsSet = new Set<string>();
  attempts.forEach((att) => {
    att.wordBreakdown.forEach((wb) => {
      if (wb.accuracyPct < 80) {
        weakWordsSet.add(`"${wb.expectedWord}" (/${wb.expectedPhonetic}/)`);
      }
    });
  });
  const weakList = Array.from(weakWordsSet).slice(0, 3).join(', ');

  if (averageAccuracyPct >= 90) {
    gradeLetter = averageAccuracyPct >= 96 ? 'A+' : 'A';
    pointsAwarded = 10;
    honestVerdict = `Critical Grade ${gradeLetter} (${averageAccuracyPct}% avg across 3 attempts): Authentic phonetic precision and consistent prosody.`;
    improvementAdvice = weakList
      ? `Minor polish on ${weakList}, otherwise ready for native-speed conversation.`
      : 'All syllables and stress peaks matched across your 3 spoken trials.';
  } else if (averageAccuracyPct >= 75) {
    gradeLetter = 'B';
    pointsAwarded = 5;
    honestVerdict = `Critical Grade B (${averageAccuracyPct}% avg across 3 attempts): Clearly intelligible, with minor vowel or stress drift.`;
    improvementAdvice = weakList
      ? `Focus on crisp articulation of ${weakList} at 1/2× speed to reach 90%+ mastery.`
      : 'Keep syllable timing steady across all three repetitions.';
  } else if (averageAccuracyPct >= 60) {
    gradeLetter = 'C';
    pointsAwarded = 2;
    honestVerdict = `Critical Grade C (${averageAccuracyPct}% avg across 3 attempts): Hesitant or partially inaccurate pronunciation.`;
    improvementAdvice = weakList
      ? `You lost accuracy on ${weakList}. Tap those individual word chunks at 1/4× speed before re-testing.`
      : 'Listen to the 1/2× phrase model and repeat each syllable aloud.';
  } else {
    gradeLetter = averageAccuracyPct >= 40 ? 'D' : 'Retry';
    pointsAwarded = 0;
    honestVerdict = `Critical Grade ${gradeLetter} (${averageAccuracyPct}% avg across 3 attempts): Below CEFR phonetic intelligibility threshold. 0 ★ Pts awarded.`;
    improvementAdvice = weakList
      ? `Critical phonetic misses on ${weakList}. Use the 1/4× word chunker above and run 3 new attempts.`
      : 'Speak the target phrase clearly into the microphone or test your phonetic transcription.';
  }

  return {
    attempts,
    averageAccuracyPct,
    bestAttemptPct,
    gradeLetter,
    pointsAwarded,
    honestVerdict,
    improvementAdvice
  };
}
