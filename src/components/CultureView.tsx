import React, { useState } from 'react';
import { LANGUAGES } from '../data/unlEngine';
import { phononSpeechEngine } from '../services/phononEngine';

export interface CultureViewProps {
  tgtLang?: string;
  walletBalance: number;
  clearanceTier: 'hardware' | 'pin';
  onEarnCulturalCoins: (baseCoins: number, reason: string) => void;
  onSpendCulturalCoins: (costCoins: number, itemTitle: string, partnerName: string) => boolean | void;
  onOpenTablePricing?: () => void;
  onOpenTableModal?: () => void;
  onOpenPartnerMap: () => void;
  onShowToast: (msg: string) => void;
}

interface CulturalModuleData {
  langCode: string;
  regionTitle: string;
  greetingEtiquette: string;
  hospitalityCustom: string;
  proverbNative: string;
  proverbPhonetic: string;
  proverbMeaningEn: string;
  comprehensionQuestion: string;
  options: string[];
  correctIdx: number;
}

const CULTURAL_MODULES: Record<string, CulturalModuleData> = {
  ES: {
    langCode: 'ES',
    regionTitle: 'Andalusia & Hispanic Mutual Aid Plaza Culture',
    greetingEtiquette:
      'Use warm eye contact and "¡Buenas!" or "¡Hola! ¿Qué tal?" when entering a shop or neighborhood table. Rushing straight to a request without a greeting is considered abrupt.',
    hospitalityCustom:
      'La Sobremesa: lingering at the table after a meal to share conversation, stories, and community support is sacred—never rush the check while elders or friends are speaking.',
    proverbNative: 'Hoy por ti, mañana por mí.',
    proverbPhonetic: '/OY pohr TEE, mah-NYAH-nah pohr MEE/',
    proverbMeaningEn: 'Today for you, tomorrow for me (the cornerstone of reciprocal mutual aid).',
    comprehensionQuestion:
      'What does the Spanish cultural custom of "La Sobremesa" represent?',
    options: [
      'Lingering at the table after a meal for warm conversation and community',
      'Paying extra for a reserved rooftop table',
      'Ordering food to go without sitting down'
    ],
    correctIdx: 0
  },
  FR: {
    langCode: 'FR',
    regionTitle: 'Francophone Civic Café & Polite Address Etiquette',
    greetingEtiquette:
      'Always begin every interaction with "Bonjour, Madame / Monsieur" before asking a question. Use "vous" for respectful formal address until invited to use "tu".',
    hospitalityCustom:
      'Neighborhood cafés act as civic salons where philosophy, literature, and local mutual aid are debated calmly over espresso.',
    proverbNative: 'Petit à petit, l’oiseau fait son nid.',
    proverbPhonetic: '/puh-TEE tah puh-TEE, lwa-ZOH feh sohn NEE/',
    proverbMeaningEn: 'Little by little, the bird builds its nest (steady community craft).',
    comprehensionQuestion:
      'How should you always open an interaction when entering a shop in France?',
    options: [
      'Say "Bonjour, Madame / Monsieur" before asking your question',
      'Wave silently and point at the item',
      'Use informal "tu" immediately with strangers'
    ],
    correctIdx: 0
  },
  ZH: {
    langCode: 'ZH',
    regionTitle: 'Mandarin Tea Hospitality & Reciprocal Respect (Lǐ尚往来)',
    greetingEtiquette:
      'A slight nod or offering/receiving items with both hands shows sincere respect. Asking "Have you eaten?" (你吃了吗？) is a warm expression of care.',
    hospitalityCustom:
      'When pouring tea for others at the table, tap two fingers lightly on the table to silently say "thank you" without interrupting the speaker.',
    proverbNative: '四海之内皆兄弟。',
    proverbPhonetic: '/sì hǎi zhī nèi jiē xiōng-dì/',
    proverbMeaningEn: 'Within the four seas, all people are brothers and sisters.',
    comprehensionQuestion:
      'What does tapping two fingers lightly on the table signify during tea service?',
    options: [
      'A silent, respectful "thank you" to the person pouring tea',
      'Requesting the bill immediately',
      'Asking for colder water'
    ],
    correctIdx: 0
  },
  AR: {
    langCode: 'AR',
    regionTitle: 'Levantine & Cairo Generosity (Karam) & Majlis Hospitality',
    greetingEtiquette:
      'Placing your right hand over your heart after a handshake or greeting ("Ahlan wa Sahlan") conveys deep sincerity and peace.',
    hospitalityCustom:
      'Guests are offered Arabic coffee or mint tea as a symbol of unconditional welcome and sanctuary before any business is discussed.',
    proverbNative: 'الجار قبل الدار.',
    proverbPhonetic: '/al-JAAR QAB-la ad-DAAR/',
    proverbMeaningEn: 'Seek the neighbor before the house (community matters more than property).',
    comprehensionQuestion:
      'What does the Arabic proverb "Al-jaar qabla ad-daar" teach?',
    options: [
      'Good neighbors and community matter even more than the house itself',
      'Always build a tall fence before buying furniture',
      'Travel only during the morning hours'
    ],
    correctIdx: 0
  }
};

const CULTURAL_SPEND_ITEMS = [
  {
    id: 'spend_tapas',
    title: 'Tapas & Live Folk Music Exchange Pass',
    partner: 'Plaza Cultural Guild · Sevilla / Geneva',
    costCoins: 50,
    fiatEquivalent: '€12.00 / $14.00 PPP Value',
    description:
      'Includes shared tapas plate, beverage, and reserved seat at the weekly bilingual language table.'
  },
  {
    id: 'spend_walk',
    title: '2-Hour Guided Neighborhood Heritage & Dialect Walk',
    partner: 'Local Historian & Polyglot Collective',
    costCoins: 80,
    fiatEquivalent: '€20.00 / $22.00 PPP Value',
    description:
      'Walk historic squares with a certified local speaker learning architecture, idioms, and oral history.'
  },
  {
    id: 'spend_bakery',
    title: 'Artisan Bakery & Community Café Mutual Aid Voucher',
    partner: 'Café Sol & Partner Cooperatives',
    costCoins: 40,
    fiatEquivalent: '€9.50 / $10.50 PPP Value',
    description:
      'Redeemable for fresh bread, coffee, and a warm meal for yourself or a neighbor in need.'
  }
];

export const CultureView: React.FC<CultureViewProps> = ({
  tgtLang = 'ES',
  walletBalance,
  clearanceTier,
  onEarnCulturalCoins,
  onSpendCulturalCoins,
  onOpenTablePricing,
  onOpenTableModal,
  onOpenPartnerMap,
  onShowToast
}) => {
  const [selectedCultureLang, setSelectedCultureLang] = useState<string>(
    CULTURAL_MODULES[tgtLang] ? tgtLang : 'ES'
  );
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});
  const [redeemedItems, setRedeemedItems] = useState<string[]>([]);

  const activeModule =
    CULTURAL_MODULES[selectedCultureLang] || CULTURAL_MODULES.ES;
  const langMeta = LANGUAGES[activeModule.langCode] || LANGUAGES.ES;
  const rateMultiplier = clearanceTier === 'hardware' ? 1.0 : 0.5;

  const handleCompleteCultureLesson = () => {
    if (selectedAnswerIdx !== activeModule.correctIdx) {
      onShowToast('⚠️ Check the cultural notes above and select the matching custom.');
      return;
    }
    const baseReward = 0.5;
    setCompletedLessons((prev) => ({ ...prev, [activeModule.langCode]: true }));
    onEarnCulturalCoins(
      baseReward,
      `🏛️ Completed ${langMeta.name} Cultural Immersion Lesson`
    );
  };

  return (
    <section className="space-y-5">
      {/* ==================== TOP SUMMARY HEADER ==================== */}
      <div className="cupertino-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Cultural Immersion · Earn &amp; Spend Social Currency
            </span>
            <h2 className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white mt-0.5">
              Learn Local Culture, Earn Credits &amp; Spend at Community Partners
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (onOpenTableModal) onOpenTableModal();
                else if (onOpenTablePricing) onOpenTablePricing();
              }}
              data-testid="culture-open-table-ppp-btn"
              className="px-3.5 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-extrabold text-slate-800 dark:text-slate-100 transition"
            >
              📊 View &ldquo;The Table&rdquo; (PPP &amp; 100-Txns)
            </button>
            <button
              type="button"
              onClick={onOpenPartnerMap}
              className="px-3.5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
            >
              📍 Partner Map
            </button>
          </div>
        </div>

        {/* Culture Region Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Select Culture to Explore:</span>
          {Object.values(CULTURAL_MODULES).map((m) => {
            const meta = LANGUAGES[m.langCode] || LANGUAGES.ES;
            const isSelected = activeModule.langCode === m.langCode;
            return (
              <button
                key={m.langCode}
                type="button"
                onClick={() => {
                  setSelectedCultureLang(m.langCode);
                  setSelectedAnswerIdx(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                <span>
                  {meta.name} ({meta.nativeName})
                </span>
                {completedLessons[m.langCode] && <span className="text-emerald-400">✓</span>}
              </button>
            );
          })}
        </div>

        {/* ==================== STEP 1: LEARN THE CULTURE ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
          <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-extrabold text-[10px] uppercase tracking-wider">
                Step 1 · Learn Cultural Etiquette &amp; Proverbs
              </span>
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Fractional Practice Reward: +{(0.5 * rateMultiplier).toFixed(2)} 🪙
              </span>
            </div>

            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              {activeModule.regionTitle}
            </h3>

            <div className="space-y-2 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700">
                <strong className="text-slate-900 dark:text-white block mb-0.5">
                  🤝 Greeting &amp; Social Address:
                </strong>
                {activeModule.greetingEtiquette}
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700">
                <strong className="text-slate-900 dark:text-white block mb-0.5">
                  🍽️ Hospitality &amp; Mutual Aid Tradition:
                </strong>
                {activeModule.hospitalityCustom}
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-slate-900 border border-amber-200 dark:border-slate-700 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                    Cultural Proverb ({activeModule.langCode})
                  </span>
                  <div className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5">
                    &ldquo;{activeModule.proverbNative}&rdquo;
                  </div>
                  <div className="font-mono text-xs text-blue-600 dark:text-amber-300 font-bold">
                    {activeModule.proverbPhonetic}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {activeModule.proverbMeaningEn}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    phononSpeechEngine.speakPhrase(
                      activeModule.proverbNative,
                      activeModule.langCode,
                      { ttsMode: 'phonon', personaId: 'elena' }
                    )
                  }
                  className="px-3.5 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shrink-0"
                >
                  🔊 Hear Proverb
                </button>
              </div>
            </div>
          </div>

          {/* Comprehension Verification Quiz to Earn +25 Coins */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900 text-white flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  Cultural Comprehension Check
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {clearanceTier === 'hardware' ? 'WebAuthn 1.0×' : 'PIN 0.5×'}
                </span>
              </div>
              <div className="font-bold text-sm leading-snug">
                {activeModule.comprehensionQuestion}
              </div>

              <div className="space-y-2 text-xs">
                {activeModule.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedAnswerIdx(idx)}
                    className={`w-full p-3 rounded-xl border text-left transition ${
                      selectedAnswerIdx === idx
                        ? 'bg-blue-600 border-blue-400 text-white font-bold'
                        : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCompleteCultureLesson}
              data-testid="complete-culture-lesson-btn"
              className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition"
            >
              {completedLessons[activeModule.langCode]
                ? '✓ Cultural Lesson Verified (Practice Again)'
                : `Verify Cultural Knowledge & Earn +${(0.5 * rateMultiplier).toFixed(2)} 🪙`}
            </button>
          </div>
        </div>
      </div>

      {/* ==================== STEP 2 & STEP 3: EARN vs SPEND SOCIAL CURRENCY ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* STEP 2: HOW TO EARN SOCIAL CURRENCY */}
        <div className="cupertino-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Step 2 · Earn Social Currency (🪙)
              </span>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-0.5">
                Fractional Language Practice &amp; Local Mesa / Tempe / Phoenix Check-Ins
              </h3>
            </div>
            <span className="font-mono text-xs font-bold text-slate-500">
              Fractional Economy
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                  🎸 Mesa Arts Center / Mill Ave Bilingual Exchange Check-In
                </div>
                <p className="text-slate-500 mt-0.5">
                  Practice speaking in person with Mesa, Tempe, and Phoenix community members.
                </p>
              </div>
              <button
                type="button"
                data-testid="culture-earn-checkin-btn"
                onClick={() =>
                  onEarnCulturalCoins(
                    3.5,
                    '🎉 Checked in to Mesa/Tempe Bilingual Cultural Exchange'
                  )
                }
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold whitespace-nowrap shrink-0"
              >
                Check In (+{(3.5 * rateMultiplier).toFixed(2)} 🪙)
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                  🏛️ Translate &amp; Verify Local Signage (Fractional Drill)
                </div>
                <p className="text-slate-500 mt-0.5">
                  Contribute verified phonetic transcriptions for neighborhood newcomers.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onEarnCulturalCoins(
                    0.75,
                    '🏛️ Verified Local Plaza Signage & Phonetic Guide'
                  )
                }
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold whitespace-nowrap shrink-0"
              >
                Verify (+{(0.75 * rateMultiplier).toFixed(2)} 🪙)
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                  ☕ Host a 15-Minute Beginner Conversation Table
                </div>
                <p className="text-slate-500 mt-0.5">
                  Help A1–A2 neighbors practice polite greetings and ordering.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onEarnCulturalCoins(
                    1.25,
                    '☕ Hosted 15-Minute Community Conversation Table'
                  )
                }
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold whitespace-nowrap shrink-0"
              >
                Host Table (+{(1.25 * rateMultiplier).toFixed(2)} 🪙)
              </button>
            </div>
          </div>
        </div>

        {/* STEP 3: HOW TO SPEND SOCIAL CURRENCY */}
        <div className="cupertino-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Step 3 · Spend Social Currency (🪙)
              </span>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-0.5">
                Redeem Credits for Cultural Experiences &amp; Local Vouchers
              </h3>
            </div>
            <span className="font-mono text-xs font-black text-amber-700 dark:text-amber-300">
              Balance: {walletBalance.toFixed(2)} 🪙
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            {CULTURAL_SPEND_ITEMS.map((item) => {
              const isRedeemed = redeemedItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="text-[11px] font-mono text-blue-600 dark:text-blue-400">
                      {item.partner} · {item.fiatEquivalent}
                    </div>
                    <p className="text-slate-500 text-[11px]">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    data-testid={`culture-spend-${item.id}-btn`}
                    onClick={() => {
                      onSpendCulturalCoins(item.costCoins, item.title, item.partner);
                      if (walletBalance >= item.costCoins) {
                        setRedeemedItems((prev) => [...prev, item.id]);
                      }
                    }}
                    className="px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold whitespace-nowrap shrink-0"
                  >
                    {isRedeemed ? `Redeemed ✓ (${item.costCoins} 🪙)` : `Spend ${item.costCoins} 🪙`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
