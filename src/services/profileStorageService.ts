export interface PronunciationAttemptRecord {
  id: string;
  cardId: string;
  phraseNative: string;
  phraseEn: string;
  langCode: string;
  attemptScores: [number, number, number];
  averageAccuracy: number;
  pointsAwarded: number;
  timestamp: string;
}

export type StreakDayCode = 'Th' | 'Fr' | 'Sa' | 'Su' | 'Mo' | 'Tu' | 'We';

export const STREAK_DAY_LABELS: StreakDayCode[] = [
  'Th',
  'Fr',
  'Sa',
  'Su',
  'Mo',
  'Tu',
  'We'
];

export function createDefaultWeeklyStreakDays(
  completedCount = 5
): Record<StreakDayCode, boolean> {
  return {
    Th: completedCount >= 1,
    Fr: completedCount >= 2,
    Sa: completedCount >= 3,
    Su: completedCount >= 4,
    Mo: completedCount >= 5,
    Tu: completedCount >= 6,
    We: completedCount >= 7
  };
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  nativeLanguage: string; // Defaults to 'EN'
  activeCountryId: string; // Defaults to 'es'
  pointsBalance: number;
  cefrScore: number; // 10 - 160
  rankTitle: string;
  streakDays: number;
  weeklyStreakDays?: Record<StreakDayCode, boolean>;
  characterMastery?: Record<string, number>; // key: `${langCode}:${char}` -> 0..100
  completedLevelQuizzes: string[]; // e.g. ['es:UL1', 'es:A1']
  completedMilestoneExams: string[]; // e.g. ['es:MILESTONE_UL2', 'es:MILESTONE_A2']
  completedSubLevels?: string[]; // e.g. ['es:ul1-1', 'es:a1-1']
  masteredFlashcards: string[];
  pronunciationHistory: PronunciationAttemptRecord[];
  createdAt: string;
}

export interface AppGlobalSettings {
  nativeLanguage: string; // 'EN' default
  defaultTargetCountryId: string; // 'es' default
  brailleEnabled: boolean; // App-level toggle, false by default
  brailleScale: 'large' | 'xl'; // Extra-large tactile braille
}

export interface ProfileStorageState {
  activeProfileId: string;
  profiles: UserProfile[];
  settings: AppGlobalSettings;
}

const STORAGE_KEY = 'globalpulse_profiles_and_settings_v2';

export function computeRankTitleFromScore(cefrScore: number, points: number): string {
  if (cefrScore >= 145 || points >= 1200) return 'C2 · Mastery Polyglot Fellow';
  if (cefrScore >= 130 || points >= 850) return 'C1 · Autonomous Cultural Envoy';
  if (cefrScore >= 100 || points >= 550) return 'B2 · Vantage Diplomate';
  if (cefrScore >= 60 || points >= 280) return 'B1 · Threshold Communicator';
  if (cefrScore >= 30 || points >= 120) return 'A2 · Waystage Navigator';
  if (cefrScore >= 20 || points >= 60) return 'A1 · Breakthrough Explorer';
  return 'UL 1–2 · Tourist Pass Initiate';
}

const DEFAULT_PROFILES: UserProfile[] = [
  {
    id: 'profile-default-en',
    name: 'Alex Rivera',
    avatar: '🧭',
    nativeLanguage: 'EN',
    activeCountryId: 'es',
    pointsBalance: 150,
    cefrScore: 64,
    rankTitle: computeRankTitleFromScore(64, 150),
    streakDays: 12,
    weeklyStreakDays: createDefaultWeeklyStreakDays(5),
    characterMastery: {
      'ES:a': 100,
      'ES:e': 75,
      'ES:i': 50,
      'ES:ñ': 80,
      'JA:あ': 100,
      'JA:い': 75,
      'JA:う': 50,
      'KO:ㄱ': 100,
      'KO:ㅏ': 80,
      'ZH:b': 90
    },
    completedLevelQuizzes: ['es:UL1'],
    completedMilestoneExams: [],
    masteredFlashcards: [],
    pronunciationHistory: [],
    createdAt: '2026-11-01T10:00:00.000Z'
  },
  {
    id: 'profile-scholar-en',
    name: 'Dr. Elena Vance',
    avatar: '🎓',
    nativeLanguage: 'EN',
    activeCountryId: 'es',
    pointsBalance: 420,
    cefrScore: 105,
    rankTitle: computeRankTitleFromScore(105, 420),
    streakDays: 28,
    weeklyStreakDays: createDefaultWeeklyStreakDays(7),
    characterMastery: {},
    completedLevelQuizzes: ['es:UL1', 'es:UL2', 'es:A1', 'es:A2', 'es:B1'],
    completedMilestoneExams: ['es:MILESTONE_UL1_UL2', 'es:MILESTONE_A1_A2'],
    masteredFlashcards: ['es-fc-0', 'es-fc-1'],
    pronunciationHistory: [],
    createdAt: '2026-10-15T08:30:00.000Z'
  },
  {
    id: 'profile-traveler-en',
    name: 'Marcus Chen',
    avatar: '✈️',
    nativeLanguage: 'EN',
    activeCountryId: 'es',
    pointsBalance: 45,
    cefrScore: 22,
    rankTitle: computeRankTitleFromScore(22, 45),
    streakDays: 4,
    weeklyStreakDays: createDefaultWeeklyStreakDays(4),
    characterMastery: {},
    completedLevelQuizzes: [],
    completedMilestoneExams: [],
    masteredFlashcards: [],
    pronunciationHistory: [],
    createdAt: '2026-11-02T14:15:00.000Z'
  }
];

const DEFAULT_STATE: ProfileStorageState = {
  activeProfileId: 'profile-default-en',
  profiles: DEFAULT_PROFILES,
  settings: {
    nativeLanguage: 'EN',
    defaultTargetCountryId: 'es',
    brailleEnabled: false,
    brailleScale: 'xl'
  }
};

class ProfileStorageService {
  private state: ProfileStorageState;
  private listeners: Array<() => void> = [];

  constructor() {
    this.state = this.loadFromStorage();
  }

  private loadFromStorage(): ProfileStorageState {
    if (typeof window === 'undefined' || !window.localStorage) {
      return structuredClone(DEFAULT_STATE);
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw) as Partial<ProfileStorageState>;
      const profiles =
        Array.isArray(parsed.profiles) && parsed.profiles.length > 0
          ? parsed.profiles.map((p) => ({
              ...p,
              nativeLanguage: p.nativeLanguage || 'EN',
              activeCountryId: p.activeCountryId || 'es',
              rankTitle: computeRankTitleFromScore(p.cefrScore ?? 20, p.pointsBalance ?? 0),
              weeklyStreakDays:
                p.weeklyStreakDays ||
                createDefaultWeeklyStreakDays(Math.min(7, Math.max(1, p.streakDays ?? 5))),
              characterMastery: p.characterMastery || {},
              completedLevelQuizzes: p.completedLevelQuizzes || [],
              completedMilestoneExams: p.completedMilestoneExams || [],
              completedSubLevels: p.completedSubLevels || [],
              masteredFlashcards: p.masteredFlashcards || [],
              pronunciationHistory: p.pronunciationHistory || []
            }))
          : structuredClone(DEFAULT_PROFILES);

      const activeProfileId =
        profiles.find((p) => p.id === parsed.activeProfileId)?.id || profiles[0].id;

      return {
        activeProfileId,
        profiles,
        settings: {
          nativeLanguage: parsed.settings?.nativeLanguage || 'EN',
          defaultTargetCountryId: parsed.settings?.defaultTargetCountryId || 'es',
          brailleEnabled: Boolean(parsed.settings?.brailleEnabled ?? false),
          brailleScale: parsed.settings?.brailleScale || 'xl'
        }
      };
    } catch (_) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  private saveToStorage(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (_) {
        // Ignore quota errors in sandboxed frames
      }
    }
    this.listeners.forEach((l) => l());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  public getState(): ProfileStorageState {
    return this.state;
  }

  public getActiveProfile(): UserProfile {
    return (
      this.state.profiles.find((p) => p.id === this.state.activeProfileId) ||
      this.state.profiles[0]
    );
  }

  public getSettings(): AppGlobalSettings {
    return this.state.settings;
  }

  public updateSettings(patch: Partial<AppGlobalSettings>): AppGlobalSettings {
    this.state.settings = {
      ...this.state.settings,
      ...patch
    };
    if (patch.nativeLanguage) {
      const active = this.getActiveProfile();
      active.nativeLanguage = patch.nativeLanguage;
    }
    this.saveToStorage();
    return this.state.settings;
  }

  public setBrailleEnabled(enabled: boolean): void {
    this.state.settings.brailleEnabled = enabled;
    this.saveToStorage();
  }

  public switchProfile(profileId: string): UserProfile {
    const found = this.state.profiles.find((p) => p.id === profileId);
    if (found) {
      this.state.activeProfileId = found.id;
      this.state.settings.nativeLanguage = found.nativeLanguage || 'EN';
      this.saveToStorage();
      return found;
    }
    return this.getActiveProfile();
  }

  public createProfile(input: {
    name: string;
    avatar?: string;
    nativeLanguage?: string;
    activeCountryId?: string;
  }): UserProfile {
    const cleanName = input.name.trim() || 'New Learner';
    const newProfile: UserProfile = {
      id: `profile-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      avatar: input.avatar || '🌟',
      nativeLanguage: (input.nativeLanguage || 'EN').toUpperCase(),
      activeCountryId: input.activeCountryId || 'es',
      pointsBalance: 0,
      cefrScore: 15,
      rankTitle: computeRankTitleFromScore(15, 0),
      streakDays: 1,
      weeklyStreakDays: createDefaultWeeklyStreakDays(1),
      characterMastery: {},
      completedLevelQuizzes: [],
      completedMilestoneExams: [],
      completedSubLevels: [],
      masteredFlashcards: [],
      pronunciationHistory: [],
      createdAt: new Date().toISOString()
    };
    this.state.profiles.push(newProfile);
    this.state.activeProfileId = newProfile.id;
    this.saveToStorage();
    return newProfile;
  }

  public deleteProfile(profileId: string): void {
    if (this.state.profiles.length <= 1) return;
    this.state.profiles = this.state.profiles.filter((p) => p.id !== profileId);
    if (this.state.activeProfileId === profileId) {
      this.state.activeProfileId = this.state.profiles[0].id;
    }
    this.saveToStorage();
  }

  public getWeeklyStreakDays(profile?: UserProfile): Record<StreakDayCode, boolean> {
    const target = profile || this.getActiveProfile();
    if (!target.weeklyStreakDays) {
      target.weeklyStreakDays = createDefaultWeeklyStreakDays(
        Math.min(7, Math.max(1, target.streakDays || 5))
      );
    }
    return target.weeklyStreakDays;
  }

  public toggleStreakDay(dayCode: StreakDayCode): UserProfile {
    const active = this.getActiveProfile();
    const map = this.getWeeklyStreakDays(active);
    map[dayCode] = !map[dayCode];
    active.weeklyStreakDays = { ...map };
    const completedCount = STREAK_DAY_LABELS.filter((d) => active.weeklyStreakDays?.[d]).length;
    active.streakDays = Math.max(completedCount, active.streakDays);
    this.saveToStorage();
    return active;
  }

  public markTodayStreakComplete(): UserProfile {
    const active = this.getActiveProfile();
    const map = this.getWeeklyStreakDays(active);
    const jsDayToCode: Record<number, StreakDayCode> = {
      0: 'Su',
      1: 'Mo',
      2: 'Tu',
      3: 'We',
      4: 'Th',
      5: 'Fr',
      6: 'Sa'
    };
    const todayCode = jsDayToCode[new Date().getDay()] || 'Th';
    if (!map[todayCode]) {
      map[todayCode] = true;
      active.weeklyStreakDays = { ...map };
      active.streakDays = Math.max(1, (active.streakDays || 0) + 1);
      this.saveToStorage();
    }
    return active;
  }

  public getCharacterMastery(langCode: string, char: string): number {
    const active = this.getActiveProfile();
    if (!active.characterMastery) return 0;
    const key = `${langCode.toUpperCase()}:${char}`;
    return Math.min(100, Math.max(0, active.characterMastery[key] || 0));
  }

  public recordCharacterMastery(
    langCode: string,
    char: string,
    deltaPct = 35
  ): number {
    const active = this.getActiveProfile();
    if (!active.characterMastery) {
      active.characterMastery = {};
    }
    const key = `${langCode.toUpperCase()}:${char}`;
    const prev = active.characterMastery[key] || 0;
    const next = Math.min(100, Math.max(0, prev + deltaPct));
    active.characterMastery[key] = next;
    this.markTodayStreakComplete();
    this.saveToStorage();
    return next;
  }

  public awardPointsToActiveProfile(
    points: number,
    cefrDelta = 0
  ): UserProfile {
    const active = this.getActiveProfile();
    const validPoints = Math.max(0, Math.round(points));
    active.pointsBalance += validPoints;
    active.cefrScore = Math.min(160, Math.max(10, active.cefrScore + cefrDelta));
    active.rankTitle = computeRankTitleFromScore(active.cefrScore, active.pointsBalance);
    this.markTodayStreakComplete();
    this.saveToStorage();
    return active;
  }

  public setActiveCountryForProfile(countryId: string): void {
    const active = this.getActiveProfile();
    active.activeCountryId = countryId;
    this.saveToStorage();
  }

  public recordPronunciationEvaluation(record: PronunciationAttemptRecord): UserProfile {
    const active = this.getActiveProfile();
    active.pronunciationHistory.unshift(record);
    if (active.pronunciationHistory.length > 50) {
      active.pronunciationHistory.length = 50;
    }
    if (record.pointsAwarded > 0) {
      active.pointsBalance += record.pointsAwarded;
      if (record.averageAccuracy >= 85) {
        active.cefrScore = Math.min(160, active.cefrScore + 1);
      }
      if (!active.masteredFlashcards.includes(record.cardId) && record.averageAccuracy >= 75) {
        active.masteredFlashcards.push(record.cardId);
      }
    }
    active.rankTitle = computeRankTitleFromScore(active.cefrScore, active.pointsBalance);
    this.saveToStorage();
    return active;
  }

  public recordQuizCompletion(
    quizKey: string,
    isMilestoneExam: boolean,
    pointsEarned: number,
    cefrBoost: number
  ): UserProfile {
    const active = this.getActiveProfile();
    if (isMilestoneExam) {
      if (!active.completedMilestoneExams.includes(quizKey)) {
        active.completedMilestoneExams.push(quizKey);
      }
    } else {
      if (!active.completedLevelQuizzes.includes(quizKey)) {
        active.completedLevelQuizzes.push(quizKey);
      }
    }
    active.pointsBalance += Math.max(0, Math.round(pointsEarned));
    active.cefrScore = Math.min(160, active.cefrScore + cefrBoost);
    active.rankTitle = computeRankTitleFromScore(active.cefrScore, active.pointsBalance);
    this.saveToStorage();
    return active;
  }

  public recordSubLevelCompletion(
    subLevelKey: string,
    pointsEarned: number,
    cefrBoost = 1
  ): UserProfile {
    const active = this.getActiveProfile();
    if (!active.completedSubLevels) {
      active.completedSubLevels = [];
    }
    if (!active.completedSubLevels.includes(subLevelKey)) {
      active.completedSubLevels.push(subLevelKey);
    }
    active.pointsBalance += Math.max(0, Math.round(pointsEarned));
    active.cefrScore = Math.min(160, active.cefrScore + cefrBoost);
    active.rankTitle = computeRankTitleFromScore(active.cefrScore, active.pointsBalance);
    this.saveToStorage();
    return active;
  }

  public exportProfilesBackupJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  public importProfilesBackupJson(jsonStr: string): boolean {
    try {
      const parsed = JSON.parse(jsonStr) as ProfileStorageState;
      if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
        return false;
      }
      this.state = {
        activeProfileId: parsed.activeProfileId || parsed.profiles[0].id,
        profiles: parsed.profiles,
        settings: {
          nativeLanguage: parsed.settings?.nativeLanguage || 'EN',
          defaultTargetCountryId: parsed.settings?.defaultTargetCountryId || 'es',
          brailleEnabled: Boolean(parsed.settings?.brailleEnabled ?? false),
          brailleScale: parsed.settings?.brailleScale || 'xl'
        }
      };
      this.saveToStorage();
      return true;
    } catch (_) {
      return false;
    }
  }
}

export const profileStorageService = new ProfileStorageService();
