import React, { useEffect, useState } from 'react';
import { LANGUAGES } from '../data/unlEngine';
import {
  ProfileStorageState,
  profileStorageService,
  STREAK_DAY_LABELS,
  UserProfile
} from '../services/profileStorageService';

export interface ProfileManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProfileSwitched: (profile: UserProfile) => void;
  onShowToast: (msg: string) => void;
}

const AVATAR_OPTIONS = ['🧭', '🎓', '✈️', '🌟', '🦉', '🌍', '🏛️', '🎨'];

export const ProfileManagerModal: React.FC<ProfileManagerModalProps> = ({
  isOpen,
  onClose,
  onProfileSwitched,
  onShowToast
}) => {
  const [storageState, setStorageState] = useState<ProfileStorageState>(() =>
    profileStorageService.getState()
  );
  const [newName, setNewName] = useState<string>('');
  const [newAvatar, setNewAvatar] = useState<string>('🌟');
  const [newNativeLang, setNewNativeLang] = useState<string>('EN');
  const [backupJsonText, setBackupJsonText] = useState<string>('');
  const [showBackupBox, setShowBackupBox] = useState<boolean>(false);

  useEffect(() => {
    return profileStorageService.subscribe(() => {
      setStorageState({ ...profileStorageService.getState() });
    });
  }, []);

  if (!isOpen) return null;

  const activeProfile = profileStorageService.getActiveProfile();
  const weeklyStreakMap = profileStorageService.getWeeklyStreakDays(activeProfile);

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = profileStorageService.createProfile({
      name: newName.trim(),
      avatar: newAvatar,
      nativeLanguage: newNativeLang,
      activeCountryId: 'es'
    });
    setNewName('');
    onProfileSwitched(created);
    onShowToast(`👤 Created & switched to profile "${created.name}" (Main: ${created.nativeLanguage})`);
  };

  const handleSelectProfile = (p: UserProfile) => {
    const switched = profileStorageService.switchProfile(p.id);
    onProfileSwitched(switched);
    onShowToast(`👤 Active learner profile: ${switched.name} (${switched.rankTitle})`);
  };

  const handleExportBackup = () => {
    const json = profileStorageService.exportProfilesBackupJson();
    setBackupJsonText(json);
    setShowBackupBox(true);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(json).catch(() => {});
    }
    onShowToast('📋 Exported all learner profiles & progress JSON to clipboard');
  };

  const handleImportBackup = () => {
    if (!backupJsonText.trim()) return;
    const ok = profileStorageService.importProfilesBackupJson(backupJsonText);
    if (ok) {
      const current = profileStorageService.getActiveProfile();
      onProfileSwitched(current);
      onShowToast('✓ Restored learner profiles and CEFR progress from JSON backup');
      setShowBackupBox(false);
    } else {
      onShowToast('⚠️ Invalid backup JSON format');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Learner Profiles & Persistent Progress"
    >
      <div
        data-testid="profile-manager-modal"
        className="glass-panel border border-slate-800 rounded-3xl max-w-3xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl text-slate-100"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="text-xs font-bold text-cyan-400">
              Persistent Multi-User Profiles &amp; CEFR Mastery Ledger
            </div>
            <h2 className="text-lg font-extrabold text-white mt-0.5">
              Switch Learner Profile, Daily Streak &amp; Saved Progress
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Each profile persists its own Main Language (English default), 7-day daily streak, character mastery bars, CEFR score (10–160), and ★ Pts.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-sm transition"
          >
            ✕
          </button>
        </div>

        {/* ==================== 7-DAY DAILY STREAK TRACKER WIDGET ==================== */}
        <div
          data-testid="profile-daily-streak-tracker"
          className="rounded-3xl bg-slate-900/95 border border-orange-500/40 p-5 space-y-4 shadow-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/50 flex items-center justify-center text-2xl">
                🔥
              </div>
              <div>
                <div
                  data-testid="profile-streak-header"
                  className="text-2xl font-black tracking-tight text-orange-400"
                >
                  {activeProfile.streakDays} day streak
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Practice a lesson, character drill, or speaking exercise every day to keep your streak lit!
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono font-bold text-amber-300">
                {STREAK_DAY_LABELS.filter((d) => weeklyStreakMap[d]).length}/7 Days Active
              </span>
            </div>
          </div>

          {/* 7-Day Horizontal Row: Th, Fr, Sa, Su, Mo, Tu, We */}
          <div
            data-testid="profile-streak-days-row"
            className="grid grid-cols-7 gap-2 pt-2 border-t border-slate-800/80 text-center"
          >
            {STREAK_DAY_LABELS.map((dayLabel) => {
              const isCompleted = Boolean(weeklyStreakMap[dayLabel]);
              return (
                <button
                  key={dayLabel}
                  type="button"
                  data-testid={`streak-day-${dayLabel}`}
                  data-completed={isCompleted ? 'true' : 'false'}
                  onClick={() => {
                    const updated = profileStorageService.toggleStreakDay(dayLabel);
                    onProfileSwitched(updated);
                  }}
                  className="flex flex-col items-center gap-2 py-2 rounded-2xl hover:bg-slate-800/50 transition"
                  title={`${dayLabel}: ${isCompleted ? 'Completed (Click to toggle)' : 'Incomplete (Click to mark complete)'}`}
                >
                  <span
                    className={`text-xs font-extrabold tracking-wide ${
                      isCompleted ? 'text-orange-300' : 'text-slate-400'
                    }`}
                  >
                    {dayLabel}
                  </span>
                  {isCompleted ? (
                    <span
                      data-testid={`streak-circle-completed-${dayLabel}`}
                      className="w-9 h-9 rounded-full bg-orange-500 text-slate-950 flex items-center justify-center font-black text-sm shadow-md shadow-orange-500/30"
                    >
                      ✓
                    </span>
                  ) : (
                    <span
                      data-testid={`streak-circle-incomplete-${dayLabel}`}
                      className="w-9 h-9 rounded-full bg-slate-800 border-2 border-slate-700 text-slate-500 flex items-center justify-center text-xs"
                    ></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Existing Profiles List */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-bold uppercase tracking-wider">
              Saved Local Profiles ({storageState.profiles.length})
            </span>
            <button
              type="button"
              onClick={handleExportBackup}
              className="text-sky-400 hover:underline font-semibold"
            >
              Export / Restore JSON Backup
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {storageState.profiles.map((prof) => {
              const isCurrent = prof.id === activeProfile.id;
              return (
                <div
                  key={prof.id}
                  data-testid={`profile-card-${prof.id}`}
                  className={`p-4 rounded-2xl border transition flex flex-wrap items-center justify-between gap-4 ${
                    isCurrent
                      ? 'bg-sky-950/30 border-sky-500/60'
                      : 'bg-slate-900/75 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-700 flex items-center justify-center text-2xl">
                      {prof.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-white">{prof.name}</span>
                        <span className="text-xs font-mono text-sky-400">
                          Main: {prof.nativeLanguage || 'EN'}
                        </span>
                        {isCurrent && (
                          <span className="text-[11px] font-bold text-emerald-400">
                            · Active Profile
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-amber-300 font-semibold mt-0.5">
                        {prof.rankTitle}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400 mt-1">
                        <span>★ {prof.pointsBalance} Pts</span>
                        <span>·</span>
                        <span>CEFR {prof.cefrScore}/160</span>
                        <span>·</span>
                        <span>{prof.completedLevelQuizzes.length} Level Quizzes</span>
                        <span>·</span>
                        <span>{prof.completedMilestoneExams.length} Milestone Diplomas</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!isCurrent && (
                      <button
                        type="button"
                        data-testid={`switch-profile-${prof.id}`}
                        onClick={() => handleSelectProfile(prof)}
                        className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition"
                      >
                        Switch to Profile
                      </button>
                    )}
                    {storageState.profiles.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          profileStorageService.deleteProfile(prof.id);
                          onProfileSwitched(profileStorageService.getActiveProfile());
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-950 hover:bg-rose-950/60 border border-slate-800 text-slate-400 hover:text-rose-300 text-xs transition"
                        title="Delete profile"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Create New Profile Form */}
        <form
          onSubmit={handleCreateProfile}
          className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3"
        >
          <div className="text-xs font-extrabold text-white">Create New Learner Profile</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              data-testid="new-profile-name-input"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Learner name (e.g., Sofia)..."
              className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-500"
            />

            <select
              value={newNativeLang}
              onChange={(e) => setNewNativeLang(e.target.value)}
              aria-label="Default Source Language"
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white font-semibold"
            >
              {Object.values(LANGUAGES)
                .filter((l) => l.code !== 'BRL' && l.code !== 'ASL')
                .map((l) => (
                  <option key={l.code} value={l.code}>
                    Main Language: {l.name} ({l.code})
                  </option>
                ))}
            </select>

            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                {AVATAR_OPTIONS.slice(0, 4).map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setNewAvatar(av)}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${
                      newAvatar === av ? 'bg-sky-500/30 border border-sky-400' : ''
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                data-testid="create-profile-submit-btn"
                className="flex-1 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition whitespace-nowrap"
              >
                + Add Profile
              </button>
            </div>
          </div>
        </form>

        {/* Optional JSON Backup / Restore Box */}
        {showBackupBox && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Profile Backup JSON (Copy or Paste to Restore)</span>
              <button
                type="button"
                onClick={() => setShowBackupBox(false)}
                className="text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <textarea
              rows={4}
              value={backupJsonText}
              onChange={(e) => setBackupJsonText(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 font-mono text-[11px] text-slate-200"
            />
            <button
              type="button"
              onClick={handleImportBackup}
              className="px-4 py-2 rounded-xl bg-sky-500 text-slate-950 font-extrabold text-xs"
            >
              Restore From JSON
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
