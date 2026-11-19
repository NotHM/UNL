import React, { useState } from 'react';
import {
  roleAccountService,
  UserAccountProfile
} from '../../services/authentication/roleAccountService';

interface SignInOutViewProps {
  currentAccount: UserAccountProfile | null;
  onAccountChanged: (account: UserAccountProfile | null) => void;
  onNavigateView: (view: 'translate' | 'city' | 'merchant' | 'mutual_aid' | 'calendar') => void;
  onShowToast: (msg: string) => void;
}

export const SignInOutView: React.FC<SignInOutViewProps> = ({
  currentAccount,
  onAccountChanged,
  onNavigateView,
  onShowToast
}) => {
  const [usernameInput, setUsernameInput] = useState<string>(
    currentAccount?.username || 'brett_mcmurdy'
  );
  const [passwordInput, setPasswordInput] = useState<string>(
    currentAccount?.passwordPlain || 'unl-mesa-2026'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const accounts = roleAccountService.getAccounts();

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = roleAccountService.signIn(usernameInput, passwordInput);
    if (!res.success || !res.account) {
      setErrorMsg(res.error || 'Authentication failed.');
      return;
    }
    setErrorMsg(null);
    onAccountChanged(res.account);
    onShowToast(
      `🔐 Signed in as ${res.account.displayName} (${res.account.roleBadgeLabel})`
    );
  };

  const handleQuickSignIn = (acc: UserAccountProfile) => {
    setUsernameInput(acc.username);
    setPasswordInput(acc.passwordPlain);
    const res = roleAccountService.signIn(acc.username, acc.passwordPlain);
    if (res.success && res.account) {
      setErrorMsg(null);
      onAccountChanged(res.account);
      onShowToast(
        `🔐 Switched role to ${res.account.displayName} (${res.account.roleBadgeLabel})`
      );
    }
  };

  const handleSignOut = () => {
    roleAccountService.signOut();
    onAccountChanged(null);
    setUsernameInput('');
    setPasswordInput('');
    onShowToast('👋 Signed out of active session. Choose a default role or enter credentials.');
  };

  return (
    <section className="space-y-6 pb-10">
      {/* Top Status Banner: Signed In vs Signed Out */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800">
        {currentAccount ? (
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                  ● ACTIVE SESSION
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                  {currentAccount.roleBadgeLabel}
                </span>
                <span className="text-xs font-mono text-slate-500">
                  {currentAccount.homeCity} · Rank {currentAccount.socialRank}
                </span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                {currentAccount.displayName}{' '}
                <span className="text-sm font-mono font-semibold text-slate-400">
                  ({currentAccount.handle})
                </span>
              </h1>
              {currentAccount.organizationName && (
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Organization: {currentAccount.organizationName} · {currentAccount.email}
                </p>
              )}
              <ul className="space-y-1 pt-1">
                {currentAccount.permissionsSummary.map((perm, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2"
                  >
                    <i className="fa-solid fa-circle-check text-emerald-500 text-[10px]"></i>
                    <span>{perm}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              <button
                type="button"
                onClick={handleSignOut}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs transition flex items-center gap-2"
              >
                <i className="fa-solid fa-right-from-bracket"></i>
                <span>Sign Out of {currentAccount.username}</span>
              </button>

              <div className="flex flex-wrap gap-2 pt-2">
                {(currentAccount.role === 'CITY_ADMIN' ||
                  currentAccount.role === 'SWORN_JUROR' ||
                  currentAccount.role === 'CITIZEN_GRAND_JUROR') && (
                  <button
                    type="button"
                    onClick={() => onNavigateView('city')}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold transition"
                  >
                    ⚖️ Open City & Jury Workspace →
                  </button>
                )}
                {(currentAccount.role === 'MERCHANT_OWNER' ||
                  currentAccount.role === 'MERCHANT_EMPLOYEE' ||
                  currentAccount.role === 'CITIZEN_GRAND_JUROR') && (
                  <button
                    type="button"
                    onClick={() => onNavigateView('merchant')}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition"
                  >
                    🏪 Open Merchant & Employee Workspace →
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
                SIGNED OUT
              </span>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                Sign In to Role Workspace
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Enter a username & password below, or click any default role card to test Merchant
                Employee management, City Voucher issuance, or Jury deliberation.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Two-Column Layout: Sign-In Form + Default Role Credentials Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Manual Sign In Form */}
        <form
          onSubmit={handleSignInSubmit}
          className="lg:col-span-4 glass-panel rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 self-start"
        >
          <div>
            <h2 className="text-base font-black text-slate-900 dark:text-white">
              Role Sign-In Credentials
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Authenticate as Citizen/Grand Juror, City Admin, Merchant Owner, Employee, or Juror.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 font-semibold">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Username
            </label>
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="e.g. brett_mcmurdy"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Password
            </label>
            <input
              type="text"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="e.g. unl-mesa-2026"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 text-white font-extrabold text-xs transition shadow-sm"
          >
            🔐 Sign In with Credentials
          </button>
        </form>

        {/* Right Column: Default Roles, Usernames & Passwords Directory */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Default Role Accounts (Usernames & Passwords)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pre-seeded accounts for Mesa, Tempe & Phoenix. Click any account to auto-fill and
                sign in immediately.
              </p>
            </div>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {accounts.length} Pre-Seeded & Employee Roles
            </span>
          </div>

          <div className="space-y-3">
            {accounts.map((acc) => {
              const isCurrent = currentAccount?.id === acc.id;
              return (
                <div
                  key={acc.id}
                  className={`p-4 rounded-2xl border transition flex flex-wrap items-center justify-between gap-3 ${
                    isCurrent
                      ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-black text-slate-900 dark:text-white">
                        {acc.displayName}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold">
                        {acc.roleBadgeLabel}
                      </span>
                      <span className="text-[11px] text-slate-500 font-semibold">
                        {acc.homeCity}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono pt-0.5">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        username: <strong>{acc.username}</strong>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300">
                        password: <strong>{acc.passwordPlain}</strong>
                      </span>
                      <span className="text-slate-500">
                        Wallet: {acc.defaultWalletCoins.toFixed(2)} 🪙
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {acc.permissionsSummary[0]}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {isCurrent ? (
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">
                        ✓ Signed In
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleQuickSignIn(acc)}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-700 dark:bg-white dark:text-slate-900 text-white text-xs font-extrabold transition"
                      >
                        Sign In as {acc.username}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
