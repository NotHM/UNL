import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
   backgroundWorkerPool,
  BackgroundWorkerAgentStatus
} from './agents/backgroundWorkerPool';
import { globalPulseAgentHierarchy } from './agents/hierarchy';
import { AutomatedTestDrawer } from './components/AutomatedTestDrawer';
import { BloomsTaxonomyQuizView } from './components/BloomsTaxonomyQuizView';
import { CultureMusicSingAlongView } from './components/CultureMusicSingAlongView';
import { FlashcardPronunciationDeck } from './components/FlashcardPronunciationDeck';
import {
  LearningRewardLogItem,
  LearningRewardsModal
} from './components/LearningRewardsModal';
import { ModelSettingsModal } from './components/ModelSettingsModal';
import { PhoneticChunkPlayer } from './components/PhoneticChunkPlayer';
import { ProfileManagerModal } from './components/ProfileManagerModal';
import { InteractiveSpeakingAndTranslationStudio } from './components/InteractiveSpeakingAndTranslationStudio';
import { SubLevelInteractiveView } from './components/SubLevelInteractiveView';
import { VoterAndVolunteerToolkitView } from './components/VoterAndVolunteerToolkitView';
import {
  DETAILED_CEFR_CURRICULUM,
  resolveLocalizedCurriculumPhrase,
  TOURIST_GRAMMAR_ENGINE,
  TOURIST_PASS_TIERS
} from './data/cefrCurriculumData';
import { getFullDictionaryForCountry } from './data/dictionaryData';
import {
  GLOBAL_PULSE_COUNTRIES,
  GlobalPulseCountry
} from './data/globalPulseData';
import { phononSpeechEngine } from './services/phononEngine';
import {
  profileStorageService,
  UserProfile
} from './services/profileStorageService';
import {
  normalizeSourceTextForLanguageSwitch,
  translateWithFullAccuracy
} from './services/translationEngine';
import { voiceAndAgentProviderService } from './services/voiceAndAgentProviderService';
import { AccessibilityView } from './views/accessibility/AccessibilityView';
import { DictionaryView } from './views/dictionary/DictionaryView';
import { TranslateSubMode, TranslateView } from './views/translate/TranslateView';

export type PrimaryModeType =
  | 'learn'
  | 'dictionary'
  | 'translate'
  | 'culture'
  | 'travel'
  | 'accessibility';

export type LearnSubViewType =
  | 'path'
  | 'sublevel'
  | 'practice'
  | 'tourist'
  | 'flashcards'
  | 'quiz'
  | 'roleplay';

export type CultureSubViewType =
  | 'language'
  | 'music'
  | 'sociocultural'
  | 'aesthetics'
  | 'etiquette'
  | 'archetypes'
  | 'work';

export default function App() {
  // Sidebar & Country State (Learn bar closed by default; default language Spanish 'es' / 'ES')
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [learnMenuOpen, setLearnMenuOpen] = useState<boolean>(false);
  const [countrySearch, setCountrySearch] = useState<string>('');
  const [activeCountryId, setActiveCountryId] = useState<string>('es');

  // Persistent User Profile & Global Settings State (Defaults source language to English 'EN')
  const [activeProfile, setActiveProfile] = useState<UserProfile>(() =>
    profileStorageService.getActiveProfile()
  );
  const [brailleEnabled, setBrailleEnabled] = useState<boolean>(
    () => profileStorageService.getSettings().brailleEnabled
  );

  // Navigation Modes & Unified Learn Sub-Views (Flashcards, Quiz, Roleplay inside Learn!)
  const [activeMode, setActiveMode] = useState<PrimaryModeType>('learn');
  const [learnSubView, setLearnSubView] = useState<LearnSubViewType>('path');
  const [selectedCefrBand, setSelectedCefrBand] = useState<string>('ALL');
  const [activeSubLevelBandCefr, setActiveSubLevelBandCefr] = useState<
    'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  >('UL1');
  const [activeSubLevelId, setActiveSubLevelId] = useState<string>('ul1-1');
  const [activeQuizLevel, setActiveQuizLevel] = useState<string>('A1');
  const [activeMilestoneExamId, setActiveMilestoneExamId] = useState<
    'MILESTONE_UL1_UL2' | 'MILESTONE_A1_A2' | 'MILESTONE_B1_B2' | 'MILESTONE_C1_C2' | null
  >(null);
  const [touristFilter, setTouristFilter] = useState<'ALL' | 'UL 1' | 'UL 2'>('ALL');
  const [translateSubMode, setTranslateSubMode] = useState<TranslateSubMode>('text');
  const [cultureSubView, setCultureSubView] = useState<CultureSubViewType>('language');

  const handleOpenSubLevelStudio = (
    bandCefr: 'UL1' | 'UL2' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2',
    subLevelId: string
  ) => {
    setActiveMode('learn');
    setActiveSubLevelBandCefr(bandCefr);
    setActiveSubLevelId(subLevelId);
    setLearnSubView('sublevel');
  };

  // Translation Engine State (Default source: English 'EN', Default target: Spanish 'ES')
  const [srcLang, setSrcLang] = useState<string>(
    () => profileStorageService.getSettings().nativeLanguage || 'EN'
  );
  const [tgtLang, setTgtLang] = useState<string>('ES');
  const [sourceText, setSourceText] = useState<string>('hello how are you');

  // Dictionary & Flashcard Interactive State
  const [dictSearch, setDictSearch] = useState<string>('');
  const [dictionaryInitialTab, setDictionaryInitialTab] = useState<'lexicon' | 'alphabet'>('alphabet');
  const [flashcardIdx, setFlashcardIdx] = useState<number>(0);

  // Roleplay Scenarios & Live AI Partner Exchange State
  const [selectedActivityChoices, setSelectedActivityChoices] = useState<
    Record<string, number>
  >({});
  const [practiceCamOn, setPracticeCamOn] = useState<boolean>(false);
  const [practiceChatInput, setPracticeChatInput] = useState<string>('');
  const [isAgentReplying, setIsAgentReplying] = useState<boolean>(false);
  const [practiceMessages, setPracticeMessages] = useState<
    Array<{ sender: string; native: string; en: string; time: string }>
  >([
    {
      sender: 'Lucía (Madrid Host)',
      native: '¡Hola! ¿Sobre qué tema te gustaría conversar hoy?',
      en: 'Hello! What topic would you like to talk about today?',
      time: 'Just now'
    }
  ]);
  const practiceVideoRef = useRef<HTMLVideoElement | null>(null);
  const practiceStreamRef = useRef<MediaStream | null>(null);

  // Accessibility Inspector State
  const [brailleInput, setBrailleInput] = useState<string>('GlobalPulse Language Studio');
  const [brailleGrade, setBrailleGrade] = useState<'g2' | 'g1' | 'fallback'>('g2');

  // Earn-Only Learning Points (★ Pts), CEFR Score (10-160), Streak & Modals
  const [pointsBalance, setPointsBalance] = useState<number>(
    () => profileStorageService.getActiveProfile().pointsBalance
  );
  const [cefrScore, setCefrScore] = useState<number>(
    () => profileStorageService.getActiveProfile().cefrScore
  );
  const [streakDays, setStreakDays] = useState<number>(
    () => profileStorageService.getActiveProfile().streakDays
  );
  const [rewardLogs, setRewardLogs] = useState<LearningRewardLogItem[]>([
    {
      id: 'log-1',
      timestamp: '2 mins ago',
      action: 'Completed Spanish Tourist Pass (UL 1.1) Intake Drill',
      countryFlag: '🇪🇸',
      pointsEarned: 15,
      engineBadge: 'Natural Neural Voice'
    },
    {
      id: 'log-2',
      timestamp: '9 mins ago',
      action: 'Real-Time Multimodal Translation (EN → ES)',
      countryFlag: '🇪🇸',
      pointsEarned: 2,
      engineBadge: 'LiquidAI/LFM2.5-Omni'
    }
  ]);

  const [showRewardsModal, setShowRewardsModal] = useState<boolean>(false);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showModelSettings, setShowModelSettings] = useState<boolean>(false);
  const [showTestDrawer, setShowTestDrawer] = useState<boolean>(false);
  const [showMoreMenu, setShowMoreMenu] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    return profileStorageService.subscribe(() => {
      const prof = profileStorageService.getActiveProfile();
      const settings = profileStorageService.getSettings();
      setActiveProfile({ ...prof });
      setPointsBalance(prof.pointsBalance);
      setCefrScore(prof.cefrScore);
      setStreakDays(prof.streakDays);
      setBrailleEnabled(settings.brailleEnabled);
      if (settings.nativeLanguage) {
        setSrcLang(settings.nativeLanguage);
      }
    });
  }, []);

  const activeCountry: GlobalPulseCountry = useMemo(
    () =>
      GLOBAL_PULSE_COUNTRIES.find((c) => c.id === activeCountryId) ||
      GLOBAL_PULSE_COUNTRIES.find((c) => c.id === 'es') ||
      GLOBAL_PULSE_COUNTRIES[0],
    [activeCountryId]
  );

  const fullDictionaryCount = useMemo(
    () => getFullDictionaryForCountry(activeCountry.id).length,
    [activeCountry.id]
  );

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return GLOBAL_PULSE_COUNTRIES;
    return GLOBAL_PULSE_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.nativeName.toLowerCase().includes(q) ||
        c.langName.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 3200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const [workerStatuses, setWorkerStatuses] = useState<BackgroundWorkerAgentStatus[]>(() =>
    backgroundWorkerPool.getStatus()
  );

  useEffect(() => {
    const unsub = backgroundWorkerPool.subscribe(setWorkerStatuses);
    void backgroundWorkerPool.runParallelWorkers(activeCountryId);
    return unsub;
  }, [activeCountryId]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    globalPulseAgentHierarchy.runFullSystemAuditAndSelfHeal({
      sidebarOpen: false,
      activeCountryId: 'es',
      pointsEarned: pointsBalance,
      hasCryptoSpendUI: false,
      supportedSpeeds: [0.25, 0.5, 0.75, 1.0],
      dictionaryCount: fullDictionaryCount,
      voiceProvider: voiceAndAgentProviderService.getState().activeVoiceProvider,
      agentProvider: voiceAndAgentProviderService.getState().activeAgentProvider
    });
  }, [fullDictionaryCount, pointsBalance]);

  useEffect(() => {
    return () => {
      if (practiceStreamRef.current) {
        practiceStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const handleEarnPoints = (
    amount: number,
    actionLabel: string,
    engineBadge = 'GlobalPulse Studio'
  ) => {
    const cleanPoints = Math.max(1, Math.round(amount));
    const updatedProf = profileStorageService.awardPointsToActiveProfile(
      cleanPoints,
      cleanPoints >= 15 ? 2 : 1
    );
    setPointsBalance(updatedProf.pointsBalance);
    setCefrScore(updatedProf.cefrScore);
    setRewardLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        timestamp: 'Just now',
        action: actionLabel,
        countryFlag: activeCountry.flag,
        pointsEarned: cleanPoints,
        engineBadge
      },
      ...prev.slice(0, 24)
    ]);
    globalPulseAgentHierarchy.serviceAgents.pointsLedger.changelogSubAgent.recordChange(
      `Awarded +${cleanPoints} ★ Pts to ${updatedProf.name}`,
      actionLabel,
      ['pointsBalance', activeMode]
    );
    showToast(`★ +${cleanPoints} Pts · ${actionLabel}`);
  };

  const handleSelectCountry = (country: GlobalPulseCountry) => {
    const mainLang = profileStorageService.getSettings().nativeLanguage || 'EN';
    setActiveCountryId(country.id);
    setSrcLang(mainLang);
    setTgtLang(country.langCode);
    setSourceText((prev) => normalizeSourceTextForLanguageSwitch(prev, mainLang));
    setFlashcardIdx(0);
    profileStorageService.setActiveCountryForProfile(country.id);
    globalPulseAgentHierarchy.viewAgents.learn.changelogSubAgent.recordChange(
      `Switched language hub to ${country.name} (${country.langCode})`,
      'User selected new cultural & language hub',
      ['activeCountryId', country.id]
    );
    showToast(
      `${country.flag} Switched to ${country.name} (${country.langName})`
    );
  };

  const handleSendPracticeMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = practiceChatInput.trim();
    if (!trimmed) return;
    const translated = translateWithFullAccuracy(trimmed, 'EN', activeCountry.langCode);
    setPracticeMessages((prev) => [
      ...prev,
      {
        sender: activeProfile.name,
        native: translated.translatedText,
        en: trimmed,
        time: 'Just now'
      }
    ]);
    setPracticeChatInput('');
    phononSpeechEngine.speakPhrase(translated.translatedText, activeCountry.langCode, {
      ttsMode: 'phonon',
      personaId: 'elena'
    });
    handleEarnPoints(2, `Practiced Utterance in ${activeCountry.langName}`, 'Natural Neural Voice');

    setIsAgentReplying(true);
    const agentReply = await voiceAndAgentProviderService.runAgentPrompt(trimmed, {
      targetLangCode: activeCountry.langCode,
      targetLangName: activeCountry.langName,
      countryName: activeCountry.name
    });
    setIsAgentReplying(false);
    setPracticeMessages((prev) => [
      ...prev,
      {
        sender: `${activeCountry.capital} AI Partner (${agentReply.providerUsed})`,
        native: agentReply.nativeReply,
        en: agentReply.englishTranslation,
        time: `${agentReply.latencyMs}ms`
      }
    ]);
  };

  const visibleDetailedCurriculum = useMemo(() => {
    if (selectedCefrBand === 'ALL') return DETAILED_CEFR_CURRICULUM;
    return DETAILED_CEFR_CURRICULUM.filter((b) => b.cefr === selectedCefrBand);
  }, [selectedCefrBand]);

  const visibleTouristPassTiers = useMemo(() => {
    if (touristFilter === 'ALL') return TOURIST_PASS_TIERS;
    return TOURIST_PASS_TIERS.filter((t) => t.parentTier === touristFilter);
  }, [touristFilter]);

  // Minimal 5-Tab Top Navigation Bar (Flashcards, Quizzes, and Roleplay live inside the Learn Sidebar!)
  const PRIMARY_NAV_TABS: Array<{ id: PrimaryModeType; label: string; icon: string }> = [
    { id: 'learn', label: 'Learn', icon: 'fa-graduation-cap' },
    { id: 'dictionary', label: 'Dictionary', icon: 'fa-book-open' },
    { id: 'translate', label: 'Translate', icon: 'fa-language' },
    { id: 'culture', label: 'Culture', icon: 'fa-landmark' },
    { id: 'travel', label: 'Travel', icon: 'fa-plane-departure' }
  ];

  // Map CEFR bands that trigger a 2-Level Milestone Mastery Exam immediately after Level 2 of each pair
  const MILESTONE_AFTER_BAND: Record<
    string,
    {
      id: 'MILESTONE_UL1_UL2' | 'MILESTONE_A1_A2' | 'MILESTONE_B1_B2' | 'MILESTONE_C1_C2';
      label: string;
      bonus: number;
    }
  > = {
    UL2: {
      id: 'MILESTONE_UL1_UL2',
      label: 'Take Tourist Pass (UL 1 + UL 2) Comprehensive Milestone Exam',
      bonus: 75
    },
    A2: {
      id: 'MILESTONE_A1_A2',
      label: 'Take Basic User (A1 + A2 Waystage) Comprehensive Milestone Exam',
      bonus: 100
    },
    B2: {
      id: 'MILESTONE_B1_B2',
      label: 'Take Independent User (B1 + B2 Vantage) Comprehensive Milestone Exam',
      bonus: 150
    },
    C2: {
      id: 'MILESTONE_C1_C2',
      label: 'Take Proficient User (C1 + C2 Mastery) Comprehensive Milestone Exam',
      bonus: 220
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-slate-950 text-slate-100 select-none">
      {/* ==================== COLLAPSIBLE LEFT SIDEBAR: LEARN MODES (FLASHCARDS, QUIZ, ROLEPLAY) + 12 COUNTRIES ==================== */}
      <aside
        data-testid="collapsible-learn-sidebar"
        className={`${
          sidebarOpen ? 'w-76' : 'w-0 overflow-hidden border-r-0'
        } transition-all duration-300 glass-panel border-r border-slate-800 flex flex-col justify-between z-30 shrink-0`}
      >
        {/* Top Brand + Search */}
        <div className="p-4 border-b border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center font-black text-slate-950 text-sm">
                GP
              </div>
              <div>
                <h1 className="font-extrabold text-sm tracking-tight text-white leading-none">
                  GlobalPulse
                </h1>
                <p className="text-[10px] text-sky-400 font-medium tracking-wider uppercase mt-0.5">
                  Main: {srcLang} → Target: {activeCountry.langCode}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="w-7 h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-xs"
              title="Close Sidebar"
            >
              ✕
            </button>
          </div>

          <div className="relative">
            <input
              type="text"
              value={countrySearch}
              onChange={(e) => setCountrySearch(e.target.value)}
              placeholder="Search country or language..."
              aria-label="Search country or language"
              className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
            />
            <i className="fa-solid fa-magnifying-glass text-[11px] text-slate-500 absolute left-3 top-2.5"></i>
          </div>
        </div>

        {/* Scrollable Sidebar Body: Unified Learn Menu + 12 Countries */}
        <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
          {/* Expandable Learn Curriculum Dropdown (Closed by default) */}
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800/90 overflow-hidden">
            <button
              type="button"
              data-testid="sidebar-learn-curriculum-toggle"
              onClick={() => setLearnMenuOpen((o) => !o)}
              className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-slate-800/60 transition"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 text-xs font-bold">
                  🎓
                </span>
                <div>
                  <div className="text-xs font-bold text-white">Learn Studio &amp; Tiers</div>
                  <div className="text-[10px] text-slate-400">
                    CEFR Path · 3D Cards · Quiz · Roleplay
                  </div>
                </div>
              </div>
              <i
                className={`fa-solid fa-chevron-down text-[10px] text-slate-400 transition-transform ${
                  learnMenuOpen ? 'rotate-180' : ''
                }`}
              ></i>
            </button>

            {learnMenuOpen && (
              <div className="px-2.5 pb-2.5 pt-1 border-t border-slate-800/60 space-y-1.5">
                {/* 1. Tourist Pass (20 Sub-Tiers: UL 1.1–1.10 & UL 2.1–2.10) */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('tourist');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'learn' && learnSubView === 'tourist'
                      ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>🎒 Tourist Pass (UL 1 / UL 2)</span>
                  <span className="text-[10px] font-mono text-amber-300">20 Tiers</span>
                </button>

                {/* 1b. Dedicated Sub-Level Studio (All 80 Sub-Levels) */}
                <button
                  type="button"
                  data-testid="sidebar-sublevel-studio-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('sublevel');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'learn' && learnSubView === 'sublevel'
                      ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>📚 Sub-Level Studio</span>
                  <span className="text-[10px] font-mono text-sky-300">80 Views</span>
                </button>

                {/* 2a. Cultural Alphabet & Pronunciation Studio Shortcut */}
                <button
                  type="button"
                  data-testid="sidebar-alphabet-subview-btn"
                  onClick={() => {
                    setDictionaryInitialTab('alphabet');
                    setActiveMode('dictionary');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'dictionary' && dictionaryInitialTab === 'alphabet'
                      ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>🔤 Alphabet &amp; Pronunciation</span>
                  <span className="text-[10px] font-mono text-amber-300">
                    {activeCountry.langCode} Script
                  </span>
                </button>

                {/* 2b. Phonetic Dictionary Shortcut */}
                <button
                  type="button"
                  data-testid="sidebar-dictionary-lexicon-btn"
                  onClick={() => {
                    setDictionaryInitialTab('lexicon');
                    setActiveMode('dictionary');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'dictionary' && dictionaryInitialTab === 'lexicon'
                      ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>📖 Alphabet &amp; Dictionary</span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {fullDictionaryCount}
                  </span>
                </button>

                {/* 3. 3D Flashcards (with 3x Pronunciation Grading) */}
                <button
                  type="button"
                  data-testid="sidebar-3d-flashcards-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('flashcards');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'learn' && learnSubView === 'flashcards'
                      ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>🗂️ 3D Flashcards (3× Grader)</span>
                  <span className="text-[10px] font-mono text-sky-400">Deck</span>
                </button>

                {/* 4. Bloom's Taxonomy Quizzes (Directly below 3D Flashcards as requested!) */}
                <button
                  type="button"
                  data-testid="sidebar-quiz-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('quiz');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'learn' && learnSubView === 'quiz'
                      ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>📝 Bloom&apos;s Quizzes &amp; Exams</span>
                  <span className="text-[10px] font-mono text-emerald-300">6 Stages</span>
                </button>

                {/* 5. Cultural Roleplay & Live AI Partner (Directly below Quiz as requested!) */}
                <button
                  type="button"
                  data-testid="sidebar-roleplay-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('roleplay');
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                    activeMode === 'learn' && learnSubView === 'roleplay'
                      ? 'bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  <span>🎭 Roleplay &amp; Live Exchange</span>
                  <span className="text-[10px] font-mono text-indigo-300">Lab</span>
                </button>

                {/* Vertical Score Progression Track */}
                <div className="pt-1.5 border-t border-slate-800/60">
                  <div className="flex items-center justify-between px-2 pb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      CEFR Progression
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMode('learn');
                        setLearnSubView('path');
                        setSelectedCefrBand('ALL');
                      }}
                      className="text-[10px] font-mono text-sky-400 hover:underline"
                    >
                      10 → 160 (All)
                    </button>
                  </div>

                  <div className="space-y-1 pl-2 border-l border-slate-800 ml-2">
                    {[
                      { cefr: 'UL1', label: 'UL 1 (Tourist)', range: '10–30', text: 'text-amber-300' },
                      { cefr: 'UL2', label: 'UL 2 (Tourist)', range: '40–59', text: 'text-orange-300' },
                      { cefr: 'A1', label: 'A1 (~500w)', range: '10–29', text: 'text-emerald-400' },
                      { cefr: 'A2', label: 'A2 (~1.5kw)', range: '30–59', text: 'text-teal-400' },
                      { cefr: 'B1', label: 'B1 (~3kw)', range: '60–99', text: 'text-sky-400' },
                      { cefr: 'B2', label: 'B2 (~5kw)', range: '100–129', text: 'text-indigo-400' },
                      { cefr: 'C1', label: 'C1 (~8kw+)', range: '130–145', text: 'text-purple-400' },
                      { cefr: 'C2', label: 'C2 (~16kw+)', range: '145–160', text: 'text-rose-400' }
                    ].map((band) => {
                      const isSelected =
                        activeMode === 'learn' &&
                        learnSubView === 'path' &&
                        selectedCefrBand === band.cefr;
                      return (
                        <button
                          key={band.cefr}
                          type="button"
                          onClick={() => {
                            setActiveMode('learn');
                            setLearnSubView('path');
                            setSelectedCefrBand(band.cefr);
                          }}
                          className={`w-full flex items-center justify-between px-2 py-1 rounded-lg text-[11px] transition ${
                            isSelected
                              ? 'bg-slate-800 text-white font-bold'
                              : 'text-slate-300 hover:bg-slate-800/60'
                          }`}
                        >
                          <span className="font-semibold">{band.label}</span>
                          <span className={`font-mono text-[10px] ${band.text}`}>
                            {band.range}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 15 Cultural & Language Hubs */}
          <div className="pt-1">
            <div className="px-2 pb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>15 Global Hubs</span>
              <span className="font-mono text-sky-400">
                {filteredCountries.length}/{GLOBAL_PULSE_COUNTRIES.length}
              </span>
            </div>

            <div className="space-y-1">
              {filteredCountries.map((country) => {
                const isSelected = country.id === activeCountry.id;
                return (
                  <button
                    key={country.id}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition ${
                      isSelected
                        ? 'bg-sky-500/20 border border-sky-500/50 text-white'
                        : 'hover:bg-slate-900/80 text-slate-300 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xl leading-none shrink-0">{country.flag}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{country.name}</div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {country.langName}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                        isSelected
                          ? 'bg-sky-500 text-slate-950 font-extrabold'
                          : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {country.langCode}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar Footer: Active Profile & App Settings */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-900/50 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <button
              type="button"
              onClick={() => setShowProfileModal(true)}
              className="flex items-center gap-1.5 hover:text-sky-400 transition truncate"
            >
              <span>{activeProfile.avatar}</span>
              <span className="font-bold truncate">{activeProfile.name}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowModelSettings(true)}
              className="text-sky-400 hover:underline font-mono text-[10px]"
            >
              Settings
            </button>
          </div>
        </div>
      </aside>

      {/* ==================== RIGHT WORKSPACE: ZEN HEADER + MAIN VIEWPORT ==================== */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* SINGLE ZEN TOP HEADER BAR */}
        <header className="h-16 glass-panel border-b border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-3 shrink-0 z-20">
          {/* Left: Sidebar Toggle + Active Country Identity */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((s) => !s)}
              data-testid="toggle-sidebar-btn"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition shrink-0 ${
                sidebarOpen
                  ? 'bg-sky-500/20 border-sky-500/40 text-sky-300'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-sky-500/50'
              }`}
              title="Switch Language & 15 Cultural Hubs"
            >
              <i className="fa-solid fa-globe"></i>
              <span className="hidden sm:inline">Switch Language</span>
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-2xl sm:text-3xl leading-none shrink-0">
                {activeCountry.flag}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2
                    data-testid="active-country-name"
                    className="text-sm sm:text-base font-extrabold text-white tracking-tight truncate"
                  >
                    {activeCountry.name}
                  </h2>
                  <span className="hidden xl:inline text-xs text-slate-400 font-medium truncate">
                    {activeCountry.nativeName}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
                  <span className="text-emerald-400 font-semibold">Main: {srcLang}</span>
                  <span>→</span>
                  <span className="text-sky-400 font-semibold">{activeCountry.langName}</span>
                  <span className="hidden md:inline">·</span>
                  <span className="hidden md:inline font-mono">CEFR {cefrScore}/160</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Minimal 5-Tab Top Navigation Bar */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 bg-slate-900/90 p-1 rounded-2xl border border-slate-800/90"
          >
            {PRIMARY_NAV_TABS.map((tab) => {
              const isActive = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-testid={`nav-tab-${tab.id}`}
                  onClick={() => setActiveMode(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'bg-sky-500 text-slate-950 font-extrabold shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <i className={`fa-solid ${tab.icon} text-[11px]`}></i>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Active User Profile Switcher, Earn-Only Points Counter & Settings */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="open-profile-switcher-btn"
              onClick={() => setShowProfileModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition"
              title="Switch Learner Profile or Backup Progress"
            >
              <span>{activeProfile.avatar}</span>
              <span className="hidden sm:inline truncate max-w-[100px]">
                {activeProfile.name}
              </span>
            </button>

            <button
              type="button"
              data-testid="points-summary-btn"
              onClick={() => setShowRewardsModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 text-xs font-extrabold transition"
              title="View Earned Learning Points & CEFR Rank"
            >
              <span className="text-sky-400">★</span>
              <span className="font-mono text-white" data-testid="points-balance-value">
                {pointsBalance}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Pts</span>
            </button>

            <button
              type="button"
              data-testid="open-provider-settings-btn"
              onClick={() => setShowModelSettings(true)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${
                brailleEnabled
                  ? 'bg-amber-400/20 border-amber-400/50 text-amber-200'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-sky-400'
              }`}
              title="Configure Main Language (EN), App-Level Braille, Natural Voices & Agents"
            >
              <i className="fa-solid fa-sliders"></i>
              <span className="hidden xl:inline">Settings</span>
              {brailleEnabled && (
                <span className="font-mono text-amber-300 text-xs" title="App-Level Braille ON">
                  ⠿
                </span>
              )}
            </button>
          </div>
        </header>

        {/* ==================== MAIN SCROLLABLE VIEWPORT ==================== */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pb-24 space-y-6">
          {/* -------------------- MODE 1: UNIFIED LEARN WORKSPACE (CEFR PATH, TOURIST PASS, 3D FLASHCARDS, BLOOM'S QUIZZES, ROLEPLAY) -------------------- */}
          {activeMode === 'learn' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Clean Learn Sub-Header with Unified Learn Modes */}
              <div className="glass-panel rounded-3xl p-5 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center flex-wrap gap-2 text-xs text-slate-400">
                    <span className="font-bold text-emerald-400">
                      Main Language: {srcLang} (English Default)
                    </span>
                    <span>·</span>
                    <span className="font-bold text-sky-400">
                      Target: {activeCountry.langName} ({activeCountry.langCode})
                    </span>
                    <span>·</span>
                    <span className="font-mono text-amber-300">{activeProfile.rankTitle}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    {activeCountry.flag} {activeCountry.langName} ({activeCountry.name}) Mastery Curriculum
                  </h3>
                  <p className="text-xs text-slate-400">
                    Every phrase shows its {srcLang} meaning clearly. Click any word chunk for isolated pronunciation at 1/4×, 1/2×, 3/4×, or 1× speed.
                  </p>
                </div>

                {/* Unified Learn Sub-Navigation (Mirrors the Learn Sidebar & 6-Icon Bottom Bar!) */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'path', label: '📈 CEFR Path (80 Sub-Levels)' },
                    { id: 'practice', label: '🎙️ Speaking & Word-Bank Practice' },
                    { id: 'sublevel', label: '📚 Sub-Level Studio (10/Tier)' },
                    { id: 'tourist', label: '🗳️ Community & Tourist Pass (UL 1–2)' },
                    { id: 'flashcards', label: '🗂️ 3D Flashcards (3× Grader)' },
                    { id: 'quiz', label: '📝 Bloom’s Quizzes & Exams' },
                    { id: 'roleplay', label: '🎭 Roleplay & Exchange' }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      data-testid={`learn-subtab-${sub.id}`}
                      onClick={() => setLearnSubView(sub.id as LearnSubViewType)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                        learnSubView === sub.id
                          ? 'bg-cyan-400 text-slate-950 font-extrabold shadow-sm'
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* SUB-VIEW 1-PRACTICE: INTERACTIVE SPEAKING ("Repeat after...") & WORD-BANK TRANSLATION ("Translate this sentence") CONNECTED TO ALL 80 CEFR SUB-LEVELS */}
              {learnSubView === 'practice' && (
                <InteractiveSpeakingAndTranslationStudio
                  country={activeCountry}
                  srcLang={srcLang}
                  initialBandCefr={activeSubLevelBandCefr}
                  initialSubLevelId={activeSubLevelId}
                  showSubLevelSelector={true}
                  onEarnPoints={(pts, reason) =>
                    handleEarnPoints(pts, reason, 'Speaking & Word-Bank Studio')
                  }
                  onShowToast={showToast}
                />
              )}

              {/* SUB-VIEW 1-STUDIO: DEDICATED INTERACTIVE SUB-LEVEL VIEW WITH 5 STEP TABS (80 SUB-LEVELS) */}
              {learnSubView === 'sublevel' && (
                <SubLevelInteractiveView
                  country={activeCountry}
                  srcLang={srcLang}
                  selectedBandCefr={activeSubLevelBandCefr}
                  selectedSubLevelId={activeSubLevelId}
                  onSelectBandAndSubLevel={(bandCefr, subId) => {
                    setActiveSubLevelBandCefr(bandCefr);
                    setActiveSubLevelId(subId);
                  }}
                  onCloseSubLevelView={() => setLearnSubView('path')}
                  onEarnPoints={(pts, reason) =>
                    handleEarnPoints(pts, reason, 'Sub-Level Studio')
                  }
                  onShowToast={showToast}
                />
              )}

              {/* SUB-VIEW 1A: CEFR CAN-DO CURRICULUM + END-OF-LEVEL BLOOM'S QUIZZES + 2-LEVEL MILESTONE EXAMS */}
              {learnSubView === 'path' && (
                <div className="space-y-6">
                  {/* Band Filter Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCefrBand('ALL')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        selectedCefrBand === 'ALL'
                          ? 'bg-white text-slate-950'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      All Levels (UL 1 → C2 · 10–160)
                    </button>

                    {DETAILED_CEFR_CURRICULUM.map((b) => (
                      <button
                        key={b.cefr}
                        type="button"
                        onClick={() => setSelectedCefrBand(b.cefr)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition font-mono ${
                          selectedCefrBand === b.cefr
                            ? 'bg-sky-500 text-slate-950 font-extrabold'
                            : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                        }`}
                      >
                        {b.badgeLabel} ({b.scoreRange})
                      </button>
                    ))}
                  </div>

                  {/* Detailed CEFR + Tourist Pass Band Cards */}
                  <div className="space-y-6">
                    {visibleDetailedCurriculum.map((band) => {
                      const milestoneAfterThisBand = MILESTONE_AFTER_BAND[band.cefr];
                      return (
                        <React.Fragment key={band.cefr}>
                          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-5">
                            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                              <div className="space-y-1.5 max-w-3xl">
                                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                  <span className="font-extrabold text-sky-400">
                                    {band.badgeLabel} · Score {band.scoreRange}
                                  </span>
                                  <span className="text-slate-500">·</span>
                                  <span className="text-slate-300">
                                    Lexicon Target: {band.wordCountTarget}
                                  </span>
                                </div>
                                <h4 className="text-lg font-extrabold text-white">
                                  {band.rankTitle}
                                </h4>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {band.overview}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                {(band.cefr === 'UL1' || band.cefr === 'UL2') && (
                                  <button
                                    type="button"
                                    data-testid={`open-voter-volunteer-from-${band.cefr}`}
                                    onClick={() => setLearnSubView('tourist')}
                                    className="px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold transition"
                                  >
                                    🗳️ Voter Registration &amp; Volunteer Studio →
                                  </button>
                                )}
                                <button
                                  type="button"
                                  data-testid={`take-level-quiz-${band.cefr}`}
                                  onClick={() => {
                                    setActiveQuizLevel(band.cefr);
                                    setActiveMilestoneExamId(null);
                                    setLearnSubView('quiz');
                                  }}
                                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition shrink-0"
                                >
                                  📝 Take {band.cefr} Section Exam (50 Qs · {workerStatuses.filter((w) => w.status === 'completed').length}/4 Agents) →
                                </button>
                              </div>
                            </div>

                            {/* Functional Can-Do Sub-Domains Grid with English Source Meaning Always Visible */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {band.subDomains.map((sub) => {
                                const localized = resolveLocalizedCurriculumPhrase(
                                  sub.practicePhraseEn,
                                  activeCountry.langCode,
                                  sub.practiceByLang
                                );
                                return (
                                  <div
                                    key={sub.id}
                                    className="glass-card rounded-2xl p-4 flex flex-col justify-between space-y-3"
                                  >
                                    <div className="space-y-1.5">
                                      <div className="flex items-center justify-between gap-2">
                                        <h5 className="text-sm font-extrabold text-white">
                                          {sub.title}
                                        </h5>
                                        <div className="flex items-center gap-2 shrink-0">
                                          {sub.scoreAnchor && (
                                            <span className="text-[11px] font-mono font-bold text-sky-300">
                                              {sub.scoreAnchor}
                                            </span>
                                          )}
                                          <button
                                            type="button"
                                            data-testid={`open-sublevel-view-${sub.id}`}
                                            onClick={() =>
                                              handleOpenSubLevelStudio(band.cefr, sub.id)
                                            }
                                            className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-slate-950 border border-sky-500/40 text-[11px] font-extrabold transition"
                                          >
                                            Open View →
                                          </button>
                                        </div>
                                      </div>
                                      <p className="text-xs text-slate-300 leading-relaxed">
                                        {sub.description}
                                      </p>
                                    </div>

                                    {/* Interactive Word-Chunking Player with English Source Meaning always visible */}
                                    <PhoneticChunkPlayer
                                      text={localized.native}
                                      langCode={activeCountry.langCode}
                                      explicitPhonetic={localized.phonetic}
                                      englishMeaning={sub.practicePhraseEn}
                                      compact
                                      onEarnPoints={(pts, reason) =>
                                        handleEarnPoints(pts, reason, 'CEFR Practice')
                                      }
                                      onShowToast={showToast}
                                    />
                                  </div>
                                );
                              })}
                            </div>

                            {/* Linguistic Mechanics + End-of-Level Bloom's Quiz Trigger */}
                            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="space-y-0.5">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                                  Linguistic Mechanics &amp; Grammatical Structures ({band.badgeLabel})
                                </div>
                                <p className="text-xs text-slate-200 leading-relaxed">
                                  {band.linguisticMechanics}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveQuizLevel(band.cefr);
                                    setActiveMilestoneExamId(null);
                                    setLearnSubView('quiz');
                                  }}
                                  className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition"
                                >
                                  📝 End-of-Level {band.cefr} Bloom&apos;s Quiz
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Larger 2-Level Milestone Mastery Exam Gate after UL2, A2, B2, and C2 */}
                          {milestoneAfterThisBand && (
                            <div
                              data-testid={`milestone-exam-gate-${milestoneAfterThisBand.id}`}
                              className="glass-panel rounded-3xl p-6 border border-amber-500/40 bg-slate-900/90 flex flex-wrap items-center justify-between gap-4"
                            >
                              <div className="space-y-1 max-w-2xl">
                                <div className="text-xs font-mono font-bold text-amber-300">
                                  🏆 2-LEVEL CEFR MILESTONE MASTERY EXAMINATION
                                </div>
                                <h4 className="text-base sm:text-lg font-extrabold text-white">
                                  {milestoneAfterThisBand.label}
                                </h4>
                                <p className="text-xs text-slate-300">
                                  Comprehensive 12-question Bloom&apos;s Taxonomy examination (Remember, Understand, Apply, Analyze, Evaluate, Create) exceeding CEFR standards.
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setActiveMilestoneExamId(milestoneAfterThisBand.id);
                                  setLearnSubView('quiz');
                                }}
                                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition shrink-0"
                              >
                                🏆 Start 2-Level Exam (+{milestoneAfterThisBand.bonus} ★ Pts) →
                              </button>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SUB-VIEW 1B: THE TOURIST PASS (UL 1 & UL 2, SCORES 10-59) */}
              {learnSubView === 'tourist' && (
                <div className="space-y-6">
                  <div className="glass-panel rounded-3xl p-6 border border-amber-500/30 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="text-xs font-mono font-bold text-amber-300">
                          RANK BELOW A1 · THE TOURIST PASS (UL 1 / UL 2 · Scores 10–59)
                        </div>
                        <h4 className="text-lg font-extrabold text-white">
                          Immediate Survival, Hospitality &amp; Community Field Kit ({activeCountry.langName})
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Action-oriented survival phrases with clear {srcLang} translations and 1/4×–1× word chunking.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {(['ALL', 'UL 1', 'UL 2'] as const).map((filt) => (
                          <button
                            key={filt}
                            type="button"
                            onClick={() => setTouristFilter(filt)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition font-mono ${
                              touristFilter === filt
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                            }`}
                          >
                            {filt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Dedicated Interactive Voter Registration & Volunteer Communication Studio */}
                  <VoterAndVolunteerToolkitView
                    country={activeCountry}
                    srcLang={srcLang}
                    onSelectCountry={(cId) => {
                      const found = GLOBAL_PULSE_COUNTRIES.find((c) => c.id === cId);
                      if (found) handleSelectCountry(found);
                    }}
                    onOpenSubLevelStudio={handleOpenSubLevelStudio}
                    onEarnPoints={(pts, reason) =>
                      handleEarnPoints(pts, reason, 'Voter & Volunteer Studio')
                    }
                    onShowToast={showToast}
                  />

                  <div className="space-y-5">
                    {visibleTouristPassTiers.map((tier) => {
                      const bandCefr = tier.parentTier === 'UL 1' ? 'UL1' : 'UL2';
                      const subNum = tier.code.split('.')[1] || '1';
                      const mappedSubId = `${bandCefr.toLowerCase()}-${subNum}`;
                      return (
                        <div
                          key={tier.id}
                          className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                            <div className="space-y-1">
                              <span className="text-amber-300 text-xs font-extrabold font-mono">
                                {tier.code} · {tier.scoreLabel}
                              </span>
                              <h5 className="text-base font-extrabold text-white">
                                {tier.title}
                              </h5>
                              <p className="text-xs text-slate-300 leading-relaxed">{tier.summary}</p>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="text-sky-300 text-xs font-mono font-bold">
                                +{tier.rewardCoins} ★ Pts Bonus
                              </span>
                              <button
                                type="button"
                                data-testid={`open-tourist-sublevel-${tier.id}`}
                                onClick={() => {
                                  handleOpenSubLevelStudio(bandCefr, mappedSubId);
                                }}
                                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition"
                              >
                                Open {tier.code} Interactive View →
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            {tier.fieldFrames.map((frame, fIdx) => {
                              const resolved = resolveLocalizedCurriculumPhrase(
                                frame.en,
                                activeCountry.langCode,
                                frame.nativeByLang,
                                bandCefr,
                                fIdx === 0 ? mappedSubId : undefined
                              );
                              return (
                                <PhoneticChunkPlayer
                                  key={fIdx}
                                  text={resolved.native}
                                  langCode={activeCountry.langCode}
                                  explicitPhonetic={resolved.phonetic}
                                  englishMeaning={frame.en}
                                  compact
                                  onEarnPoints={(pts, reason) =>
                                    handleEarnPoints(pts, reason, 'Tourist Pass')
                                  }
                                  onShowToast={showToast}
                                />
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Action-Oriented Grammar Contrast Cards */}
                  <div className="glass-panel rounded-3xl p-6 border border-indigo-500/30 space-y-4">
                    <h4 className="text-lg font-extrabold text-white">
                      Action-Oriented Field Grammar &amp; Register Contrasts
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {TOURIST_GRAMMAR_ENGINE.map((pillar) => {
                        const politeLoc =
                          activeCountry.langCode === 'ES'
                            ? pillar.contrastPair.politeEs
                            : translateWithFullAccuracy(
                                pillar.contrastPair.politeEn,
                                'EN',
                                activeCountry.langCode
                              ).translatedText;
                        return (
                          <div
                            key={pillar.id}
                            className="glass-card rounded-2xl p-4 space-y-3"
                          >
                            <h5 className="text-sm font-extrabold text-white">{pillar.title}</h5>
                            <p className="text-xs text-slate-300">{pillar.focus}</p>
                            <PhoneticChunkPlayer
                              text={politeLoc}
                              langCode={activeCountry.langCode}
                              englishMeaning={pillar.contrastPair.politeEn}
                              compact
                              onEarnPoints={(pts, reason) =>
                                handleEarnPoints(pts, reason, 'Grammar Engine')
                              }
                              onShowToast={showToast}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-VIEW 1C: 3D FLASHCARDS WITH SPEAK, SWAP, & 3-ATTEMPT PRONUNCIATION GRADING */}
              {learnSubView === 'flashcards' && (
                <FlashcardPronunciationDeck
                  country={activeCountry}
                  cardIndex={flashcardIdx}
                  onChangeCardIndex={setFlashcardIdx}
                  onAwardAccuracyPoints={(pts, reason) =>
                    handleEarnPoints(pts, reason, '3-Attempt Pronunciation Grader')
                  }
                  onShowToast={showToast}
                />
              )}

              {/* SUB-VIEW 1D: FULL BLOOM'S TAXONOMY LEVEL QUIZZES & 2-LEVEL MILESTONE EXAMS */}
              {learnSubView === 'quiz' && (
                <BloomsTaxonomyQuizView
                  country={activeCountry}
                  initialCefrLevel={activeQuizLevel}
                  initialMilestoneId={activeMilestoneExamId}
                  onEarnPoints={(pts, reason) =>
                    handleEarnPoints(pts, reason, "Bloom's Taxonomy Assessment")
                  }
                  onShowToast={showToast}
                />
              )}

              {/* SUB-VIEW 1E: CULTURAL ROLEPLAY SCENARIOS & LIVE AI PARTNER EXCHANGE */}
              {learnSubView === 'roleplay' && (
                <div className="space-y-6" data-testid="learn-roleplay-view">
                  {/* Cultural Roleplay Scenarios */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-extrabold text-white">
                      {activeCountry.flag} Real-World {activeCountry.name} Cultural Roleplay Scenarios
                    </h4>
                    {activeCountry.activities.map((act) => {
                      const chosenIdx = selectedActivityChoices[act.id];
                      const chosenOption =
                        chosenIdx !== undefined ? act.options[chosenIdx] : undefined;

                      return (
                        <div
                          key={act.id}
                          className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-xs font-mono text-sky-400">{act.setting}</span>
                              <h5 className="text-base font-extrabold text-white">{act.title}</h5>
                            </div>
                            <span className="text-sky-300 text-xs font-mono font-bold">
                              Reward: +{act.rewardCoins} ★ Pts
                            </span>
                          </div>

                          <PhoneticChunkPlayer
                            text={act.nativeCue}
                            langCode={activeCountry.langCode}
                            explicitPhonetic={act.phoneticCue}
                            label="Hear Cue"
                            onEarnPoints={(pts, reason) =>
                              handleEarnPoints(pts, reason, 'Roleplay Cue')
                            }
                            onShowToast={showToast}
                          />

                          <p className="text-xs font-semibold text-slate-200">{act.prompt}</p>

                          <div className="space-y-2.5">
                            {act.options.map((opt, idx) => {
                              const isSelected = chosenIdx === idx;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setSelectedActivityChoices((prev) => ({
                                      ...prev,
                                      [act.id]: idx
                                    }));
                                    if (opt.score >= 80) {
                                      handleEarnPoints(
                                        act.rewardCoins,
                                        `Mastered Roleplay: ${act.title}`,
                                        'Cultural Roleplay Lab'
                                      );
                                      if (opt.nativeReply) {
                                        phononSpeechEngine.speakPhrase(
                                          opt.nativeReply,
                                          activeCountry.langCode,
                                          { ttsMode: 'phonon', personaId: 'elena' }
                                        );
                                      }
                                    }
                                  }}
                                  className={`w-full p-4 rounded-2xl border text-left transition space-y-1.5 ${
                                    isSelected
                                      ? opt.score >= 80
                                        ? 'bg-emerald-950/30 border-emerald-500 text-white'
                                        : 'bg-amber-950/30 border-amber-500 text-white'
                                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 text-slate-200'
                                  }`}
                                >
                                  <div className="text-xs font-bold leading-relaxed">{opt.text}</div>
                                  {opt.nativeReply && (
                                    <div className="text-xs font-mono text-sky-400">
                                      Reply: &ldquo;{opt.nativeReply}&rdquo;
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {chosenOption && (
                            <div
                              className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                                chosenOption.score >= 80
                                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                                  : 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                              }`}
                            >
                              <div className="font-extrabold mb-1">
                                Cultural Readiness Score: {chosenOption.score}/100
                              </div>
                              <div>{chosenOption.feedback}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Live Conversational AI Partner Exchange */}
                  <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-sky-400">
                          Live AI Conversation Partner ({voiceAndAgentProviderService.getState().activeAgentProvider})
                        </div>
                        <h4 className="text-base font-extrabold text-white">
                          Interactive Word-Chunked Dialogue in {activeCountry.langName}
                        </h4>
                      </div>
                      {isAgentReplying && (
                        <span className="text-xs font-mono text-sky-400">
                          Partner responding...
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                      {practiceMessages.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span className="font-bold text-sky-400">{m.sender}</span>
                            <span>{m.time}</span>
                          </div>
                          <PhoneticChunkPlayer
                            text={m.native}
                            langCode={activeCountry.langCode}
                            englishMeaning={m.en}
                            compact
                            onEarnPoints={(pts, reason) =>
                              handleEarnPoints(pts, reason, 'Conversation Practice')
                            }
                            onShowToast={showToast}
                          />
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSendPracticeMessage} className="pt-2 flex gap-2">
                      <input
                        type="text"
                        value={practiceChatInput}
                        onChange={(e) => setPracticeChatInput(e.target.value)}
                        placeholder={`Type a message in English or ${activeCountry.langName}...`}
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition"
                      >
                        Send &amp; Speak
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* -------------------- MODE 2: FULL INTERACTIVE PHONETIC & ALPHABET DICTIONARY -------------------- */}
          {activeMode === 'dictionary' && (
            <DictionaryView
              country={activeCountry}
              searchQuery={dictSearch}
              onChangeSearchQuery={setDictSearch}
              initialSubTab={dictionaryInitialTab}
              onSendToTranslate={(text, sLang, tLang) => {
                setSourceText(text);
                setSrcLang(sLang);
                setTgtLang(tLang);
                setActiveMode('translate');
              }}
              onEarnPoints={(pts, reason) =>
                handleEarnPoints(pts, reason, 'Phonetic Dictionary')
              }
              onShowToast={showToast}
            />
          )}

          {/* -------------------- MODE 3: REAL-TIME MULTIMODAL TRANSLATE STUDIO -------------------- */}
          {activeMode === 'translate' && (
            <div className="max-w-6xl mx-auto">
              <TranslateView
                srcLang={srcLang}
                tgtLang={tgtLang}
                sourceText={sourceText}
                subMode={translateSubMode}
                onChangeSubMode={setTranslateSubMode}
                onChangeSrcLang={(newSrc) => {
                  setSrcLang(newSrc);
                }}
                onChangeTgtLang={(newTgt) => {
                  setTgtLang(newTgt);
                  setSourceText((prev) => normalizeSourceTextForLanguageSwitch(prev, srcLang));
                  const matchingHub = GLOBAL_PULSE_COUNTRIES.find(
                    (c) => c.langCode === newTgt
                  );
                  if (matchingHub) {
                    setActiveCountryId(matchingHub.id);
                  }
                }}
                onChangeSourceText={setSourceText}
                onOpenAccessibilityWithText={(txt) => {
                  setBrailleInput(txt);
                  setActiveMode('accessibility');
                }}
                onEarnCoins={handleEarnPoints}
                onOpenModelSettings={() => setShowModelSettings(true)}
                onShowToast={showToast}
              />
            </div>
          )}

          {/* -------------------- MODE 4: CULTURE (6 CULTURAL SUB-VIEWS) -------------------- */}
          {activeMode === 'culture' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="glass-panel rounded-3xl p-5 border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-indigo-300">
                      Deep Cultural Intelligence · {activeCountry.region}
                    </div>
                    <h3 className="text-xl font-extrabold text-white mt-1">
                      {activeCountry.flag} {activeCountry.name} Cultural &amp; Sociolinguistic Matrix
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
                    <span>Power Distance: {activeCountry.hofstede.powerDistance}/100</span>
                    <span>·</span>
                    <span>Individualism: {activeCountry.hofstede.individualism}/100</span>
                    <span>·</span>
                    <span className="text-emerald-400 font-bold">
                      {activeCountry.hofstede.contextLevel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                  {[
                    { id: 'language', label: '🗣️ Language & Idioms' },
                    { id: 'music', label: '🎵 Music & Sing-Along' },
                    { id: 'sociocultural', label: '🤝 Sociocultural & Taboos' },
                    { id: 'aesthetics', label: '🎨 Aesthetics & Symbols' },
                    { id: 'etiquette', label: '🍵 Etiquette & Dining' },
                    { id: 'archetypes', label: '🏛️ Cultural Archetypes' },
                    { id: 'work', label: '💼 Work & Negotiation' }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      data-testid={`culture-subtab-${sub.id}`}
                      onClick={() => setCultureSubView(sub.id as CultureSubViewType)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        cultureSubView === sub.id
                          ? 'bg-sky-500 text-slate-950 font-extrabold'
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              {cultureSubView === 'music' && (
                <CultureMusicSingAlongView
                  country={activeCountry}
                  onEarnPoints={handleEarnPoints}
                  onShowToast={showToast}
                />
              )}

              {cultureSubView === 'language' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="glass-card rounded-2xl p-5 space-y-4">
                    <h4 className="text-base font-extrabold text-white">
                      Linguistic Architecture &amp; Register
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {activeCountry.culture.language.overview}
                    </p>
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                        Writing Systems
                      </div>
                      {activeCountry.culture.language.scripts.map((s, i) => (
                        <div
                          key={i}
                          className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-200"
                        >
                          • {s}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                        Politeness &amp; Register Rules
                      </div>
                      {activeCountry.culture.language.toneAndRegister.map((r, i) => (
                        <div
                          key={i}
                          className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300"
                        >
                          {r}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card rounded-2xl p-5 space-y-4">
                    <h4 className="text-base font-extrabold text-white">
                      Essential Cultural Idioms &amp; Proverbs
                    </h4>
                    <div className="space-y-3">
                      {activeCountry.culture.language.idioms.map((id, i) => {
                        const cleanPhrase = id.phrase.split('(')[0].trim();
                        return (
                          <div
                            key={i}
                            className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5"
                          >
                            <div className="text-sm font-extrabold text-amber-300">
                              {id.phrase}
                            </div>
                            <PhoneticChunkPlayer
                              text={cleanPhrase}
                              langCode={activeCountry.langCode}
                              englishMeaning={`${id.meaning} — ${id.usage}`}
                              compact
                              onEarnPoints={(pts, reason) =>
                                handleEarnPoints(pts, reason, 'Cultural Idioms')
                              }
                              onShowToast={showToast}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {cultureSubView === 'sociocultural' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="glass-card rounded-2xl p-5 space-y-3">
                    <h4 className="text-base font-extrabold text-sky-400">Core Values</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {activeCountry.culture.sociocultural.overview}
                    </p>
                    <div className="space-y-2.5 pt-2">
                      {activeCountry.culture.sociocultural.values.map((v, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-slate-900/90 border border-slate-800"
                        >
                          <div className="text-xs font-extrabold text-white">{v.name}</div>
                          <div className="text-xs text-slate-400 mt-1">{v.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card rounded-2xl p-5 space-y-3">
                    <h4 className="text-base font-extrabold text-emerald-400">
                      Cherished Social Customs
                    </h4>
                    <div className="space-y-2.5">
                      {activeCountry.culture.sociocultural.customs.map((c, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-slate-200 leading-relaxed"
                        >
                          ✓ {c}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card rounded-2xl p-5 space-y-3">
                    <h4 className="text-base font-extrabold text-rose-400">
                      Cultural Taboos to Avoid
                    </h4>
                    <div className="space-y-2.5">
                      {activeCountry.culture.sociocultural.taboos.map((t, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/30 text-xs text-slate-200 leading-relaxed"
                        >
                          ⚠️ {t}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {cultureSubView === 'aesthetics' && (
                <div className="glass-card rounded-2xl p-6 space-y-5">
                  <div>
                    <h4 className="text-base font-extrabold text-white">
                      Aesthetic Philosophy &amp; Heritage
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {activeCountry.culture.aesthetics.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                        Artistic Traditions
                      </div>
                      {activeCountry.culture.aesthetics.traditions.map((tr, i) => (
                        <div key={i} className="text-xs text-slate-200">
                          • {tr}
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                        National Symbols
                      </div>
                      {activeCountry.culture.aesthetics.symbols.map((sym, i) => (
                        <div key={i} className="text-xs text-slate-200">
                          • {sym}
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                        Traditional Color Palette
                      </div>
                      {activeCountry.culture.aesthetics.palette.map((pal, i) => (
                        <div key={i} className="text-xs font-mono text-slate-200">
                          • {pal}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {cultureSubView === 'etiquette' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: '🤝 Greeting Protocol', text: activeCountry.culture.etiquette.greeting },
                    { title: '🍽️ Dining & Table Etiquette', text: activeCountry.culture.etiquette.dining },
                    { title: '🎁 Gifting & Hospitality', text: activeCountry.culture.etiquette.gifting },
                    { title: '🧍 Non-Verbal Body Language', text: activeCountry.culture.etiquette.bodyLanguage }
                  ].map((item, idx) => (
                    <div key={idx} className="glass-card rounded-2xl p-5 space-y-2">
                      <h4 className="text-sm font-extrabold text-sky-400">{item.title}</h4>
                      <p className="text-xs text-slate-200 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {cultureSubView === 'archetypes' && (
                <div className="glass-card rounded-2xl p-6 space-y-4">
                  <h4 className="text-base font-extrabold text-white">
                    {activeCountry.culture.archetypes.overview}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeCountry.culture.archetypes.figures.map((fig, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2"
                      >
                        <div className="text-sm font-extrabold text-amber-300">{fig.role}</div>
                        <p className="text-xs text-slate-200">{fig.traits}</p>
                        <div className="text-[11px] text-sky-400 font-mono">
                          Context: {fig.context}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cultureSubView === 'work' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: '🏛️ Organizational Hierarchy', text: activeCountry.culture.work.hierarchy },
                    { title: '📅 Meeting & Decision Protocol', text: activeCountry.culture.work.meetings },
                    { title: '💬 Feedback & Communication Style', text: activeCountry.culture.work.communication },
                    { title: '☕ Workplace Rituals', text: activeCountry.culture.work.rituals }
                  ].map((item, idx) => (
                    <div key={idx} className="glass-card rounded-2xl p-5 space-y-2">
                      <h4 className="text-sm font-extrabold text-indigo-400">{item.title}</h4>
                      <p className="text-xs text-slate-200 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* -------------------- MODE 5: TRAVEL BRIEFING & SURVIVAL PHRASES -------------------- */}
          {activeMode === 'travel' && (
            <div className="max-w-6xl mx-auto space-y-5">
              <div className="glass-panel rounded-3xl p-5 border border-slate-800">
                <div className="text-xs font-bold text-sky-400">
                  Destination Field Guide · {activeCountry.capital}
                </div>
                <h3 className="text-xl font-extrabold text-white mt-1">
                  {activeCountry.flag} {activeCountry.name} Travel &amp; Field Survival Briefing
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-rose-400">
                    🚨 Emergency Number
                  </div>
                  <div className="text-lg font-extrabold text-white font-mono">
                    {activeCountry.travel.emergency}
                  </div>
                </div>
                <div className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-amber-400">
                    💱 Currency &amp; Payment
                  </div>
                  <div className="text-xs font-bold text-white leading-relaxed">
                    {activeCountry.travel.currency}
                  </div>
                </div>
                <div className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-sky-400">
                    🚄 Transit &amp; Mobility
                  </div>
                  <div className="text-xs font-bold text-white leading-relaxed">
                    {activeCountry.travel.transport}
                  </div>
                </div>
                <div className="glass-card rounded-2xl p-4 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-emerald-400">
                    🔌 Power &amp; Tipping
                  </div>
                  <div className="text-xs text-slate-200 leading-relaxed">
                    {activeCountry.travel.plugs} · {activeCountry.travel.tipping}
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
                <h4 className="text-base font-extrabold text-white">
                  Essential {activeCountry.name} Survival Phrases (Click Any Word to Hear Phonetics)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeCountry.travel.phrases.map((p, idx) => (
                    <PhoneticChunkPlayer
                      key={idx}
                      text={p.native}
                      langCode={activeCountry.langCode}
                      explicitPhonetic={p.phonetic}
                      englishMeaning={p.en}
                      compact
                      onEarnPoints={(pts, reason) =>
                        handleEarnPoints(pts, reason, 'Travel Phrasebook')
                      }
                      onShowToast={showToast}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* -------------------- MODE 6: DEDICATED ACCESSIBILITY INSPECTOR -------------------- */}
          {activeMode === 'accessibility' && (
            <div className="max-w-6xl mx-auto">
              <AccessibilityView
                brailleInput={brailleInput}
                brailleGrade={brailleGrade}
                onChangeBrailleInput={setBrailleInput}
                onChangeBrailleGrade={setBrailleGrade}
                onAwardAslReward={(pts: number, reason: string) =>
                  handleEarnPoints(pts, reason, 'Accessibility Studio')
                }
                onShowToast={showToast}
              />
            </div>
          )}
        </main>

        {/* ==================== PERSISTENT 6-ICON BOTTOM NAVIGATION BAR (HOME · WRITING SYSTEMS · PRACTICE · COMMUNITY · PROFILE · MORE) ==================== */}
        {showMoreMenu && (
          <div
            data-testid="bottom-nav-more-drawer"
            className="fixed bottom-16 inset-x-0 z-40 mx-auto max-w-2xl px-4 pb-2"
          >
            <div className="rounded-3xl bg-slate-900/95 backdrop-blur-xl border border-slate-700 p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-black uppercase tracking-wider text-cyan-400">
                  More Learning Tools &amp; Workspaces
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreMenu(false)}
                  className="text-xs font-bold text-slate-400 hover:text-white"
                >
                  Close ✕
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  data-testid="more-menu-lexicon-btn"
                  onClick={() => {
                    setDictionaryInitialTab('lexicon');
                    setActiveMode('dictionary');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">📖 Dictionary</div>
                  <div className="text-[11px] text-slate-400">{fullDictionaryCount} Words</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-translate-btn"
                  onClick={() => {
                    setActiveMode('translate');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">🌐 Translate</div>
                  <div className="text-[11px] text-slate-400">Live Voice &amp; Text</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-flashcards-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('flashcards');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">🗂️ 3D Cards</div>
                  <div className="text-[11px] text-slate-400">3× Speech Grader</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-quiz-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('quiz');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">📝 Quizzes</div>
                  <div className="text-[11px] text-slate-400">50-Q Section Exams</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-culture-btn"
                  onClick={() => {
                    setActiveMode('culture');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">🏛️ Culture</div>
                  <div className="text-[11px] text-slate-400">Music, Hofstede &amp; Etiquette</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-music-btn"
                  onClick={() => {
                    setActiveMode('culture');
                    setCultureSubView('music');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">🎵 Music Sing-Along</div>
                  <div className="text-[11px] text-slate-400">Lyrics, Phonetics &amp; ASL</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-travel-btn"
                  onClick={() => {
                    setActiveMode('travel');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">✈️ Travel</div>
                  <div className="text-[11px] text-slate-400">Survival Phrasebook</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-accessibility-btn"
                  onClick={() => {
                    setActiveMode('accessibility');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">⠿ Accessibility</div>
                  <div className="text-[11px] text-slate-400">Braille &amp; Sign</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-voter-civic-btn"
                  onClick={() => {
                    setActiveMode('learn');
                    setLearnSubView('tourist');
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">🗳️ Voter &amp; Civic</div>
                  <div className="text-[11px] text-slate-400">Voter Reg &amp; Outreach</div>
                </button>
                <button
                  type="button"
                  data-testid="more-menu-settings-btn"
                  onClick={() => {
                    setShowModelSettings(true);
                    setShowMoreMenu(false);
                  }}
                  className="p-3 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-left transition"
                >
                  <div className="text-sm font-extrabold text-white">⚙️ Settings</div>
                  <div className="text-[11px] text-slate-400">Voices &amp; Test Suite</div>
                </button>
              </div>
            </div>
          </div>
        )}

        <nav
          aria-label="Persistent Six-Icon Bottom Navigation"
          data-testid="persistent-six-icon-bottom-nav"
          className="fixed bottom-0 inset-x-0 h-16 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 px-2 sm:px-6 flex items-center justify-around z-30 shadow-2xl"
        >
          {/* 1. Home (Learn Path & Sub-Levels) */}
          <button
            type="button"
            data-testid="bottom-nav-home"
            onClick={() => {
              setActiveMode('learn');
              setLearnSubView('path');
              setShowMoreMenu(false);
            }}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl text-[11px] font-extrabold transition ${
              activeMode === 'learn' && (learnSubView === 'path' || learnSubView === 'sublevel')
                ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-house text-sm mb-0.5"></i>
            <span>Home</span>
          </button>

          {/* 2. Writing Systems (Dictionary Alphabet & Character Hub Subview) */}
          <button
            type="button"
            data-testid="bottom-nav-writing-systems"
            onClick={() => {
              setDictionaryInitialTab('alphabet');
              setActiveMode('dictionary');
              setShowMoreMenu(false);
            }}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl text-[11px] font-extrabold transition ${
              activeMode === 'dictionary' && dictionaryInitialTab === 'alphabet'
                ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-sm font-black leading-none mb-0.5">あ</span>
            <span>Writing Systems</span>
          </button>

          {/* 3. Practice (Interactive Speaking "Repeat after..." & Word-Bank Translation "Translate this sentence") */}
          <button
            type="button"
            data-testid="bottom-nav-practice"
            onClick={() => {
              setActiveMode('learn');
              setLearnSubView('practice');
              setShowMoreMenu(false);
            }}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl text-[11px] font-extrabold transition ${
              activeMode === 'learn' &&
              (learnSubView === 'practice' ||
                learnSubView === 'flashcards' ||
                learnSubView === 'quiz')
                ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-dumbbell text-sm mb-0.5"></i>
            <span>Practice</span>
          </button>

          {/* 4. Profile (Opens Profile Modal Popup with 7-Day Daily Streak Tracker Th..We) */}
          <button
            type="button"
            data-testid="bottom-nav-profile"
            onClick={() => {
              setShowProfileModal(true);
              setShowMoreMenu(false);
            }}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl text-[11px] font-extrabold transition ${
              showProfileModal
                ? 'text-orange-400 bg-orange-500/10 border border-orange-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-circle-user text-sm mb-0.5"></i>
            <span>Profile</span>
          </button>

          {/* 6. More (Quick Switcher for Lexicon, Translate, Culture, Travel, Accessibility, Settings) */}
          <button
            type="button"
            data-testid="bottom-nav-more"
            onClick={() => setShowMoreMenu((prev) => !prev)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl text-[11px] font-extrabold transition ${
              showMoreMenu ||
              activeMode === 'translate' ||
              activeMode === 'culture' ||
              activeMode === 'travel' ||
              activeMode === 'accessibility'
                ? 'text-cyan-400 bg-cyan-500/10 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <i className="fa-solid fa-ellipsis text-sm mb-0.5"></i>
            <span>More</span>
          </button>
        </nav>
      </div>

      {/* ==================== MODALS & DRAWERS ==================== */}
      <LearningRewardsModal
        isOpen={showRewardsModal}
        onClose={() => setShowRewardsModal(false)}
        pointsBalance={pointsBalance}
        cefrScore={cefrScore}
        streakDays={streakDays}
        rewardLogs={rewardLogs}
      />

      <ProfileManagerModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        onProfileSwitched={(prof) => {
          setActiveProfile(prof);
          setPointsBalance(prof.pointsBalance);
          setCefrScore(prof.cefrScore);
          setStreakDays(prof.streakDays);
          setSrcLang(prof.nativeLanguage || 'EN');
          setActiveCountryId(prof.activeCountryId || 'es');
        }}
        onShowToast={showToast}
      />

      <ModelSettingsModal
        isOpen={showModelSettings}
        onClose={() => setShowModelSettings(false)}
        onOpenTestSuite={() => setShowTestDrawer(true)}
        onShowToast={showToast}
      />

      {showTestDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <AutomatedTestDrawer
              isOpen={showTestDrawer}
              onClose={() => setShowTestDrawer(false)}
              uiCallbacks={{
                setSourceText,
                setSrcLang,
                setTgtLang,
                triggerSpeakTarget: () =>
                  phononSpeechEngine.speakPhrase(sourceText, tgtLang)
              }}
              onShowToast={showToast}
            />
          </div>
        </div>
      )}

      {/* Clean Floating Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 lg:bottom-5 right-5 z-50 max-w-md px-4 py-2.5 rounded-2xl bg-slate-900/95 border border-sky-500/50 text-xs font-bold text-white shadow-2xl flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0"></span>
          <span className="truncate">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
