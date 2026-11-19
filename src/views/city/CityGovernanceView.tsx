import React, { useState } from 'react';
import { RoleVoucherVerifier } from '../../components/RoleVoucherVerifier';
import { SafeShiftScheduler } from '../../components/SafeShiftScheduler';
import {
  MunicipalIssuedVoucher,
  roleAccountService
} from '../../services/authentication/roleAccountService';
import {
  cityDisputeService,
  CitySummaryMeta,
  CivicCourtRole,
  CivicOfficialMember,
  TransactionDisputeCase,
  UserCivicProfile,
  ValleyCityId
} from '../../services/civic-justice/cityDisputeService';

export interface CityGovernanceViewProps {
  walletBalance?: number;
  onAwardJuryStipend?: (coins: number, summaryMsg: string) => void;
  onAwardCivicStipend?: (coins: number, summaryMsg: string) => void;
  onIssueCityVoucher?: (voucher: MunicipalIssuedVoucher) => void;
  onShowToast: (msg: string) => void;
}

type CitySubTab = 'verify' | 'scheduler' | 'roster' | 'vouchers' | 'disputes';

export const CityGovernanceView: React.FC<CityGovernanceViewProps> = ({
  onAwardJuryStipend,
  onAwardCivicStipend,
  onIssueCityVoucher,
  onShowToast
}) => {
  const [selectedCity, setSelectedCity] = useState<ValleyCityId>('Mesa');
  const [subTab, setSubTab] = useState<CitySubTab>('verify');
  const [userProfile, setUserProfile] = useState<UserCivicProfile>(() =>
    cityDisputeService.getUserProfile()
  );
  const [citySummaries, setCitySummaries] = useState<Record<ValleyCityId, CitySummaryMeta>>(() =>
    cityDisputeService.getCitySummaries()
  );
  const [roster, setRoster] = useState<CivicOfficialMember[]>(() =>
    cityDisputeService.getRosterByCity('Mesa')
  );
  const [disputes, setDisputes] = useState<TransactionDisputeCase[]>(() =>
    cityDisputeService.getDisputesByCity('Mesa')
  );

  // Municipal Voucher Issuance State
  const [issuedVouchers, setIssuedVouchers] = useState<MunicipalIssuedVoucher[]>(() =>
    roleAccountService.getMunicipalVouchers()
  );
  const [voucherTitle, setVoucherTitle] = useState<string>(
    'East Valley Fresh Produce & Mutual Aid Ride Grant'
  );
  const [voucherCategory, setVoucherCategory] =
    useState<MunicipalIssuedVoucher['category']>('Food & Grocery');
  const [voucherCoins, setVoucherCoins] = useState<number>(15.0);
  const [voucherScope, setVoucherScope] = useState<string>(
    'Verified Residents & Job Seekers'
  );

  const activeCityMeta = citySummaries[selectedCity];
  const userRolesInCity = userProfile.approvedRolesByCity[selectedCity] || [];

  const handleSelectCity = (city: ValleyCityId) => {
    setSelectedCity(city);
    setRoster(cityDisputeService.getRosterByCity(city));
    setDisputes(cityDisputeService.getDisputesByCity(city));
  };

  const handleApproveMember = (memberId: string) => {
    const approved = cityDisputeService.approveOfficial(memberId);
    setCitySummaries({ ...cityDisputeService.getCitySummaries() });
    setRoster([...cityDisputeService.getRosterByCity(selectedCity)]);
    if (approved) {
      onShowToast(
        `🏛️ ${selectedCity} Municipal Council approved ${approved.name} (${approved.handle}) as ${approved.requestedRole}!`
      );
    }
  };

  const handleCertifySelfRole = (role: CivicCourtRole) => {
    const nextProfile = cityDisputeService.certifyUserInCityRole(selectedCity, role);
    setUserProfile({ ...nextProfile });
    onShowToast(
      `⚖️ Certified ${nextProfile.fullName} (${nextProfile.handle}) as ${role} in the City of ${selectedCity}!`
    );
  };

  const handleAdjudicateCase = (
    disputeCase: TransactionDisputeCase,
    decision:
      | 'MEDIATE_50_50_SPLIT'
      | 'JURY_RELEASE_TO_WORKER'
      | 'JURY_REFUND_REQUESTER'
      | 'GRAND_JURY_SLASH_SYBIL'
  ) => {
    const resolved = cityDisputeService.adjudicateDispute(disputeCase.caseId, decision);
    setDisputes([...cityDisputeService.getDisputesByCity(selectedCity)]);
    setUserProfile({ ...cityDisputeService.getUserProfile() });
    if (resolved) {
      const rewardFn = onAwardJuryStipend || onAwardCivicStipend;
      rewardFn?.(
        resolved.stipendRewardCoins,
        `⚖️ ${selectedCity} Case ${resolved.caseId} Resolved! Earned +${resolved.stipendRewardCoins.toFixed(
          2
        )} 🪙 Civic Jury Stipend.`
      );
    }
  };

  const handleIssueVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherTitle.trim()) return;
    const cityLabel = `${selectedCity}, AZ` as 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
    const created = roleAccountService.issueMunicipalVoucher({
      city: cityLabel,
      title: voucherTitle,
      category: voucherCategory,
      valueCoins: voucherCoins || 10,
      recipientScope: voucherScope
    });
    setIssuedVouchers(roleAccountService.getMunicipalVouchers());
    onIssueCityVoucher?.(created);
    onShowToast(
      `🎟️ City of ${selectedCity} issued voucher "${created.title}" (${created.voucherCode} · ${created.valueCoins.toFixed(2)} 🪙)`
    );
  };

  const cityVouchers = issuedVouchers.filter((v) => v.city.startsWith(selectedCity));

  return (
    <section className="space-y-5 pb-12">
      {/* Focused City Header & Mode Selector */}
      <div className="cupertino-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{activeCityMeta.fullName}</span>
              <span>·</span>
              <span>Verify Mediators, Merchants, Jury &amp; Vouchers · SafeShift Conflict Scheduler</span>
            </div>
            <h2 className="font-extrabold text-lg text-slate-900 dark:text-white mt-0.5">
              City of {selectedCity} — Verification &amp; SafeShift Scheduling Console
            </h2>
          </div>

          {/* City Switcher: Mesa, Tempe, Phoenix */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold">
            {(['Mesa', 'Tempe', 'Phoenix'] as ValleyCityId[]).map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => handleSelectCity(city)}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedCity === city
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                City of {city}
              </button>
            ))}
          </div>
        </div>

        {/* Focused Sub-Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => setSubTab('verify')}
              className={`px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${
                subTab === 'verify'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <i className="fa-solid fa-qrcode text-[11px]"></i>
              <span>1. Verify Role &amp; Voucher (QR · BLE · F2A)</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('scheduler')}
              className={`px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${
                subTab === 'scheduler'
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <i className="fa-solid fa-calendar-check text-[11px]"></i>
              <span>2. SafeShift Scheduler (Avoid Conflicts)</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('roster')}
              className={`px-3.5 py-2 rounded-lg transition ${
                subTab === 'roster'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              3. Approve Mediators &amp; Jury ({roster.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('vouchers')}
              className={`px-3.5 py-2 rounded-lg transition ${
                subTab === 'vouchers'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              4. Issue Vouchers ({cityVouchers.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('disputes')}
              className={`px-3.5 py-2 rounded-lg transition ${
                subTab === 'disputes'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              5. Disputes ({disputes.length})
            </button>
          </div>
        </div>
      </div>

      {/* ==================== FOCUSED TAB 1: VERIFY MEDIATOR, MERCHANT, JURY & VOUCHER ==================== */}
      {subTab === 'verify' && (
        <RoleVoucherVerifier
          contextLabel={`City of ${selectedCity} Verification Desk`}
          onShowToast={onShowToast}
        />
      )}

      {/* ==================== FOCUSED TAB 2: SAFESHIFT WORKFORCE & CONFLICT SCHEDULER ==================== */}
      {subTab === 'scheduler' && (
        <SafeShiftScheduler
          mode="city"
          cityName={selectedCity}
          onShowToast={onShowToast}
        />
      )}

      {/* ==================== SUB-TAB: TRANSACTION DISPUTE DOCKET ==================== */}
      {subTab === 'disputes' && (
        <div className="space-y-4">
          {disputes.map((d) => (
            <div
              key={d.caseId}
              className="cupertino-card p-5 space-y-4 border border-slate-200 dark:border-slate-800 text-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-slate-500">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">
                      {d.caseId}
                    </span>
                    <span>·</span>
                    <span>
                      {d.city} ({d.neighborhood})
                    </span>
                    <span>·</span>
                    <span>Category: {d.category}</span>
                    <span>·</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Stage: {d.stage}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                    {d.claimantName} ({d.claimantHandle}) vs. {d.respondentName} (
                    {d.respondentHandle})
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 block">Locked Escrow</span>
                  <span className="font-mono font-extrabold text-base text-amber-600 dark:text-amber-400">
                    {d.escrowAmountCoins.toFixed(2)} 🪙
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                  <strong>Dispute Summary:</strong> {d.summary}
                </p>
                <p className="text-slate-500 font-mono text-[11px]">
                  <strong>Submitted Evidence:</strong> {d.evidenceSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-500">
                  <span>Mediator: {d.assignedMediatorHandle || 'Unassigned'}</span>
                  <span>·</span>
                  <span>
                    Petit Jury Tally: Release ({d.juryVotesRelease}) / Refund ({d.juryVotesRefund})
                    / Split ({d.juryVotesSplit})
                  </span>
                  {d.grandJurySlashVotes > 0 && (
                    <>
                      <span>·</span>
                      <span className="text-rose-600 dark:text-rose-400 font-bold">
                        Grand Jury Indict Votes: {d.grandJurySlashVotes}/24
                      </span>
                    </>
                  )}
                </div>

                {d.stage !== 'Resolved' ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAdjudicateCase(d, 'MEDIATE_50_50_SPLIT')}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold transition"
                    >
                      Mediate 50/50 Split (+{d.stipendRewardCoins.toFixed(2)} 🪙)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdjudicateCase(d, 'JURY_RELEASE_TO_WORKER')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
                    >
                      Jury Vote: Pay Worker
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdjudicateCase(d, 'JURY_REFUND_REQUESTER')}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                    >
                      Jury Vote: Refund Requester
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdjudicateCase(d, 'GRAND_JURY_SLASH_SYBIL')}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold transition"
                    >
                      Grand Jury: Indict &amp; Slash
                    </button>
                  </div>
                ) : (
                  <div className="px-3.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-bold">
                    ✓ {d.resolutionOutcome}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== SUB-TAB 2: APPROVE MEDIATORS, JURY & GRAND JURY ==================== */}
      {subTab === 'roster' && (
        <div className="cupertino-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {selectedCity} Municipal Justice Roster — Approve Mediators, Jury &amp; Grand Jury
              </h3>
              <p className="text-xs text-slate-500">
                Approve verified bilingual residents to serve as Tier 1 Mediators, Tier 2 Petit
                Jurors (12-peer), and Tier 3 Grand Jurors (24-peer).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {roster.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-slate-500">
                    <span>{member.neighborhood}</span>
                    <span className="font-mono">
                      Rank {member.cefrRank} · {member.languages}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {member.name}{' '}
                    <span className="font-mono font-normal text-slate-500">({member.handle})</span>
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">
                    Role: <strong>{member.requestedRole}</strong> · Cases Resolved:{' '}
                    <strong>{member.casesResolved}</strong> · Endorsements:{' '}
                    <strong>{member.endorsements}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  <span
                    className={`font-bold ${
                      member.status === 'Approved'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {member.status === 'Approved'
                      ? '✓ Approved by City'
                      : '⏳ Pending City Approval'}
                  </span>

                  {member.status === 'Pending Approval' ? (
                    <button
                      type="button"
                      onClick={() => handleApproveMember(member.id)}
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                    >
                      Approve as {member.requestedRole}
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-400">
                      Active on {selectedCity} Bench
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 3: ISSUE MUNICIPAL VOUCHERS ==================== */}
      {subTab === 'vouchers' && (
        <div className="cupertino-card p-6 space-y-5 text-xs">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              🎟️ City of {selectedCity} Municipal Voucher Issuance Desk
            </h3>
            <p className="text-slate-500">
              Authorized City Administrators and Grand Jurors can mint and issue redeemable civic
              vouchers for Food &amp; Grocery, Transit &amp; Rides, Pool/Yard Aid, and Cultural Programs.
            </p>
          </div>

          <form
            onSubmit={handleIssueVoucher}
            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3"
          >
            <input
              type="text"
              value={voucherTitle}
              onChange={(e) => setVoucherTitle(e.target.value)}
              placeholder="Voucher Title (e.g., Mesa Farmer's Market Produce Pass)"
              className="sm:col-span-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              required
            />
            <select
              value={voucherCategory}
              onChange={(e) =>
                setVoucherCategory(e.target.value as MunicipalIssuedVoucher['category'])
              }
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
            >
              <option value="Food & Grocery">Food &amp; Grocery</option>
              <option value="Transit & Ride">Transit &amp; Ride</option>
              <option value="Utility & Pool/Yard">Utility &amp; Pool/Yard</option>
              <option value="Cultural & Education">Cultural &amp; Education</option>
            </select>
            <input
              type="number"
              step="0.5"
              min="1"
              value={voucherCoins}
              onChange={(e) => setVoucherCoins(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-bold"
              title="Voucher Value (🪙)"
            />
            <input
              type="text"
              value={voucherScope}
              onChange={(e) => setVoucherScope(e.target.value)}
              placeholder="Eligible Recipients (e.g. All Mesa Residents)"
              className="sm:col-span-3 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold transition"
            >
              + Issue {selectedCity} Voucher
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {issuedVouchers.map((v) => (
              <div
                key={v.id}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold">
                      {v.city} · {v.category}
                    </span>
                    <span className="font-mono font-extrabold text-amber-600 dark:text-amber-400">
                      {v.valueCoins.toFixed(2)} 🪙
                    </span>
                  </div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white mt-1">
                    {v.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Scope: {v.recipientScope}
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between font-mono text-[10px] text-slate-500">
                  <span>Code: <strong>{v.voucherCode}</strong></span>
                  <span>By {v.issuedByHandle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
