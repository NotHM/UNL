import React from 'react';

export interface LearningRewardLogItem {
  id: string;
  timestamp: string;
  action: string;
  countryFlag: string;
  pointsEarned?: number;
  coinsEarned?: number;
  engineBadge?: string;
}

export interface LearningUnlockItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  unlocked: boolean;
}

export interface LearningRewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  pointsBalance: number;
  streakDays: number;
  cefrScore: number;
  rewardLogs: LearningRewardLogItem[];
}

export const LearningRewardsModal: React.FC<LearningRewardsModalProps> = ({
  isOpen,
  onClose,
  pointsBalance,
  streakDays,
  cefrScore,
  rewardLogs
}) => {
  if (!isOpen) return null;

  const getCefrLabel = (score: number) => {
    if (score >= 145) return 'C2 • Mastery (145–160 | ~16,000+ Words)';
    if (score >= 130) return 'C1 • Effective Operational (130–145 | ~8,000+ Words)';
    if (score >= 100) return 'B2 • Vantage Upper-Intermediate (100–129 | ~4,000–5,000 Words)';
    if (score >= 60) return 'B1 • Threshold Intermediate (60–99 | ~2,500–3,000 Words)';
    if (score >= 30) return 'A2 / UL 2 • Waystage & Field Triage (30–59 | ~1,000–1,500 Words)';
    return 'A1 / UL 1 • Breakthrough & Tourist Pass (10–29 | ~500 Words)';
  };

  const progressPct = Math.min(
    100,
    Math.max(5, Math.round(((cefrScore - 10) / (160 - 10)) * 100))
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Learning Points and CEFR Progress"
    >
      <div className="glass-panel border border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl text-slate-100">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-300 font-black text-xl">
              ★
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-white tracking-tight">
                  Learning Points &amp; CEFR Mastery Progress
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  Earn-Only Progress
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Every lesson, pronunciation drill, dictionary lookup, and cultural activity earns cumulative Learning Points. All features are 100% unlocked.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-sm transition"
            title="Close Progress Summary"
          >
            ✕
          </button>
        </div>

        {/* Top Stats Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-sky-500/30">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
              Total Learning Points
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-white">
                {Math.round(pointsBalance)}
              </span>
              <span className="text-xs font-bold text-sky-400">★ PTS</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Strictly earn-only • Sync-ready for future ecosystem apps
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              CEFR &amp; Tourist Pass Score
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-white">{cefrScore}</span>
              <span className="text-xs font-semibold text-slate-400">/ 160</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="text-[10px] text-sky-300 font-semibold mt-1">
              {getCefrLabel(cefrScore)}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Active Study Streak
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-white">{streakDays}</span>
              <span className="text-xs font-bold text-emerald-400">Days</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              Consistent daily language &amp; cultural immersion
            </div>
          </div>
        </div>

        {/* How You Earn Points */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/90 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
            <span>How You Earn Learning Points</span>
            <span className="text-[11px] text-emerald-400 font-mono">No Spending • 100% Free</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="font-bold text-sky-300 font-mono">+2 Pts</div>
              <div className="text-slate-300 font-medium mt-0.5">Phrase Practice</div>
              <div className="text-[10px] text-slate-500">1/4× to 1× natural voice</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="font-bold text-sky-300 font-mono">+1 Pt</div>
              <div className="text-slate-300 font-medium mt-0.5">Word Chunk Tap</div>
              <div className="text-[10px] text-slate-500">Phonetic word breakdown</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="font-bold text-sky-300 font-mono">+20 Pts</div>
              <div className="text-slate-300 font-medium mt-0.5">Cultural Roleplay</div>
              <div className="text-[10px] text-slate-500">Etiquette scenario mastery</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="font-bold text-sky-300 font-mono">+15 Pts</div>
              <div className="text-slate-300 font-medium mt-0.5">CEFR Mastery Test</div>
              <div className="text-[10px] text-slate-500">Per correct answer</div>
            </div>
          </div>
        </div>

        {/* Recent Learning Activity Feed */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Recent Learning &amp; Practice Milestones
          </h3>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {rewardLogs.map((log) => {
              const pts = log.pointsEarned ?? log.coinsEarned ?? 2;
              return (
                <div
                  key={log.id}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base">{log.countryFlag}</span>
                    <div className="truncate">
                      <div className="font-semibold text-slate-200 truncate">{log.action}</div>
                      <div className="text-[10px] text-slate-500 flex items-center gap-2">
                        <span>{log.timestamp}</span>
                        {log.engineBadge && (
                          <span className="text-sky-400 font-mono">• {log.engineBadge}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-emerald-400 shrink-0">
                    +{Math.round(pts)} ★ Pts
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
