import React, { useState } from 'react';
import { ValleyCityId } from '../../services/civic-justice/cityDisputeService';
import {
  JobSeekerProfile,
  MUTUAL_AID_CATEGORY_META,
  MutualAidCategory,
  MutualAidRequestItem,
  mutualAidService
} from '../../services/mutual-aid/mutualAidService';

export interface MutualAidViewProps {
  onCompleteTaskEscrow: (coins: number, summaryMsg: string) => void;
  onShowToast: (msg: string) => void;
}

type AidTab = 'board' | 'post_request' | 'job_seekers';

export const MutualAidView: React.FC<MutualAidViewProps> = ({
  onCompleteTaskEscrow,
  onShowToast
}) => {
  const [subTab, setSubTab] = useState<AidTab>('board');
  const [cityFilter, setCityFilter] = useState<'ALL' | ValleyCityId>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | MutualAidCategory>('ALL');

  const [requests, setRequests] = useState<MutualAidRequestItem[]>(() =>
    mutualAidService.getRequests()
  );
  const [seekers] = useState<JobSeekerProfile[]>(() => mutualAidService.getJobSeekers());

  // New Request Composer State
  const [newCity, setNewCity] = useState<ValleyCityId>('Mesa');
  const [newCategory, setNewCategory] = useState<MutualAidCategory>('RIDE');
  const [newTitle, setNewTitle] = useState<string>(
    'Ride from Downtown Mesa Center St to Tempe Town Lake'
  );
  const [newStartLoc, setNewStartLoc] = useState<string>(
    '20 E Main St, Downtown Mesa, AZ'
  );
  const [newEndLoc, setNewEndLoc] = useState<string>(
    'Tempe Beach Park, 80 W Rio Salado Pkwy, Tempe, AZ'
  );
  const [newDetails, setNewDetails] = useState<string>(
    'Need a ride for 2 passengers; happy to practice Spanish/English conversation along the route.'
  );
  const [newDuration, setNewDuration] = useState<string>('25 mins');
  const [newCoins, setNewCoins] = useState<number>(12.5);

  const filteredRequests = requests.filter((r) => {
    const cityMatch = cityFilter === 'ALL' || r.city === cityFilter;
    const catMatch = categoryFilter === 'ALL' || r.category === categoryFilter;
    return cityMatch && catMatch;
  });

  const handleSelectCategoryPreset = (cat: MutualAidCategory) => {
    setNewCategory(cat);
    const meta = MUTUAL_AID_CATEGORY_META[cat];
    setNewCoins(meta.defaultCoins);
    if (cat === 'RIDE') {
      setNewTitle('Ride from Downtown Mesa to Tempe ASU Campus');
      setNewStartLoc('20 E Main St, Mesa, AZ');
      setNewEndLoc('ASU Memorial Union, Tempe, AZ');
      setNewDetails('One passenger, on-time pickup requested.');
      setNewDuration('25 mins');
    } else if (cat === 'FOOD') {
      setNewTitle('Fresh Grocery & Hot Tamale Box Delivery');
      setNewStartLoc('Pickup: Mesa Community Market, 120 N Center St, Mesa, AZ');
      setNewEndLoc('Dropoff: 1420 S Mill Ave, Tempe, AZ');
      setNewDetails('Pick up pre-paid family meal package and drop off at front porch.');
      setNewDuration('30 mins');
    } else if (cat === 'DISHES') {
      setNewTitle('Kitchen Reset & Dishwashing Help');
      setNewStartLoc('1840 S Dobson Rd, Dobson Ranch, Mesa, AZ');
      setNewEndLoc('');
      setNewDetails('Load dishwasher, wash pots/pans, and wipe kitchen counters.');
      setNewDuration('45 mins');
    } else if (cat === 'LAUNDRY') {
      setNewTitle('Wash, Dry & Fold 3 Loads of Laundry');
      setNewStartLoc('712 E Roosevelt St, Phoenix, AZ');
      setNewEndLoc('');
      setNewDetails('Washer/dryer and detergent provided in home.');
      setNewDuration('1 hr 15 mins');
    } else if (cat === 'LAWN') {
      setNewTitle('Lawn Mowing, Edge Trimming & Yard Cleanup');
      setNewStartLoc('3210 S Rural Rd, Tempe, AZ');
      setNewEndLoc('');
      setNewDetails('Front and backyard lawn mowing + desert gravel leaf blowing.');
      setNewDuration('1 hr 30 mins');
    } else if (cat === 'POOL') {
      setNewTitle('Backyard Pool Skimming, Vacuum & Chlorine Check');
      setNewStartLoc('2150 S Dobson Rd, Mesa, AZ');
      setNewEndLoc('');
      setNewDetails('Skim surface leaves, brush tile line, empty baskets, and balance pH/chlorine.');
      setNewDuration('1 hr');
    }
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStartLoc.trim()) return;
    const created = mutualAidService.createRequest({
      city: newCity,
      category: newCategory,
      title: newTitle.trim(),
      startLocation: newStartLoc.trim(),
      endLocation: MUTUAL_AID_CATEGORY_META[newCategory].requiresRoute
        ? newEndLoc.trim()
        : undefined,
      taskDetails: newDetails.trim(),
      estimatedDuration: newDuration,
      rewardCoins: Number(newCoins) || 10,
      languagePair: 'EN ↔ ES'
    });
    setRequests([...mutualAidService.getRequests()]);
    setSubTab('board');
    onShowToast(
      `🤝 Posted "${created.title}" in ${created.city} (${created.rewardCoins.toFixed(2)} 🪙)!`
    );
  };

  const handleAutoMatchJobSeeker = (req: MutualAidRequestItem) => {
    const candidate =
      seekers.find((s) => s.city === req.city && s.skills.includes(req.category)) ||
      seekers[0];
    const updated = mutualAidService.matchWorkerToRequest(req.id, candidate);
    setRequests([...mutualAidService.getRequests()]);
    if (updated) {
      onShowToast(
        `🤝 Matched ${candidate.name} (${candidate.handle}) to "${req.title}" in ${req.city}!`
      );
    }
  };

  const handleCompleteAndClaim = (req: MutualAidRequestItem) => {
    const completed = mutualAidService.completeRequestAndReleaseEscrow(req.id);
    setRequests([...mutualAidService.getRequests()]);
    if (completed) {
      onCompleteTaskEscrow(
        completed.rewardCoins,
        `✅ Completed "${completed.title}" (${completed.city})! Released +${completed.rewardCoins.toFixed(
          2
        )} 🪙 Escrow.`
      );
    }
  };

  return (
    <section className="space-y-5">
      {/* Header & Sub-Navigation */}
      <div className="cupertino-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Mesa · Tempe · Phoenix Mutual Aid &amp; Local Job Matching
            </span>
            <h2 className="font-extrabold text-lg text-slate-900 dark:text-white mt-0.5">
              Rides (Start → End), Food Delivery, Dishes, Laundry, Lawn &amp; Pool Care
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setSubTab('board')}
              className={`px-3.5 py-2 rounded-lg transition ${
                subTab === 'board'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              1. Service Requests ({requests.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('post_request')}
              className={`px-3.5 py-2 rounded-lg transition ${
                subTab === 'post_request'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              2. + Post Request (Ride / Food / Chores)
            </button>
            <button
              type="button"
              onClick={() => setSubTab('job_seekers')}
              className={`px-3.5 py-2 rounded-lg transition ${
                subTab === 'job_seekers'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              3. Job Seekers ({seekers.length})
            </button>
          </div>
        </div>

        {/* City & Category Filters */}
        {subTab === 'board' && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold">
              {(['ALL', 'Mesa', 'Tempe', 'Phoenix'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCityFilter(c)}
                  className={`px-3 py-1 rounded-lg transition ${
                    cityFilter === c
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {c === 'ALL' ? 'All Cities (Mesa · Tempe · PHX)' : c}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1 text-xs font-semibold">
              {(
                ['ALL', 'RIDE', 'FOOD', 'DISHES', 'LAUNDRY', 'LAWN', 'POOL'] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 rounded-lg border transition ${
                    categoryFilter === cat
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {cat === 'ALL' ? 'All Tasks' : cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ==================== TAB 1: SERVICE REQUESTS BOARD ==================== */}
      {subTab === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRequests.map((req) => {
            const meta = MUTUAL_AID_CATEGORY_META[req.category];
            return (
              <div
                key={req.id}
                className="cupertino-card p-5 flex flex-col justify-between gap-4 text-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <i className={`fa-solid ${meta.icon} text-blue-600`}></i>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {meta.label}
                        </span>
                        <span>·</span>
                        <span>City of {req.city}</span>
                        <span>·</span>
                        <span className="font-mono">{req.estimatedDuration}</span>
                      </div>
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white mt-1">
                        {req.title}
                      </h3>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono font-extrabold text-base text-emerald-600 dark:text-emerald-400">
                        +{req.rewardCoins.toFixed(2)} 🪙
                      </span>
                      <span className="block text-[10px] text-slate-400">{req.status}</span>
                    </div>
                  </div>

                  {/* Start & End Location Box */}
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="text-slate-800 dark:text-slate-200">
                      <strong>
                        {req.endLocation ? 'Start / Pickup:' : 'Service Location:'}
                      </strong>{' '}
                      {req.startLocation}
                    </div>
                    {req.endLocation && (
                      <div className="text-blue-700 dark:text-amber-300 font-semibold">
                        <strong>End / Dropoff:</strong> {req.endLocation}
                      </div>
                    )}
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {req.taskDetails}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>
                      Requester: <strong>{req.requesterName}</strong> ({req.requesterHandle})
                    </span>
                    <span className="font-mono">{req.languagePair}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                  {req.matchedWorkerName ? (
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      Matched Worker: {req.matchedWorkerName} ({req.matchedWorkerHandle})
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAutoMatchJobSeeker(req)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold transition"
                    >
                      Auto-Match Job Seeker
                    </button>
                  )}

                  {req.status !== 'Completed' ? (
                    <button
                      type="button"
                      onClick={() => handleCompleteAndClaim(req)}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition"
                    >
                      Fulfill &amp; Earn (+{req.rewardCoins.toFixed(2)} 🪙)
                    </button>
                  ) : (
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      ✓ Completed &amp; Paid
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ==================== TAB 2: POST A NEW SERVICE REQUEST ==================== */}
      {subTab === 'post_request' && (
        <form onSubmit={handleCreateRequest} className="cupertino-card p-6 space-y-4 text-xs">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Post a Mutual Aid or Home Service Request (Mesa, Tempe, Phoenix)
            </h3>
            <p className="text-slate-500 mt-0.5">
              Need a ride (start &amp; end location), food delivery, dishes done, laundry folded, lawn mowed, or pool cleaned? Post it here to match with verified local workers.
            </p>
          </div>

          {/* Quick Category Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {(Object.keys(MUTUAL_AID_CATEGORY_META) as MutualAidCategory[]).map((cat) => {
              const m = MUTUAL_AID_CATEGORY_META[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategoryPreset(cat)}
                  className={`p-3 rounded-xl border text-left transition ${
                    newCategory === cat
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 font-bold'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <i className={`fa-solid ${m.icon} text-blue-600 mb-1 block`}></i>
                  <div className="text-slate-900 dark:text-white font-bold">{cat}</div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{m.label}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                City (Mesa / Tempe / Phoenix)
              </label>
              <select
                value={newCity}
                onChange={(e) => setNewCity(e.target.value as ValleyCityId)}
                className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              >
                <option value="Mesa">City of Mesa, AZ</option>
                <option value="Tempe">City of Tempe, AZ</option>
                <option value="Phoenix">City of Phoenix, AZ</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Estimated Duration
              </label>
              <input
                type="text"
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Escrow Reward (🪙)
              </label>
              <input
                type="number"
                step="0.5"
                value={newCoins}
                onChange={(e) => setNewCoins(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-bold"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
              Request Title
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {MUTUAL_AID_CATEGORY_META[newCategory].requiresRoute
                  ? 'Start Location (Pickup Address)'
                  : 'Service Property Address (Mesa / Tempe / Phoenix)'}
              </label>
              <input
                type="text"
                value={newStartLoc}
                onChange={(e) => setNewStartLoc(e.target.value)}
                placeholder="Enter pickup or property address..."
                className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
              />
            </div>

            {MUTUAL_AID_CATEGORY_META[newCategory].requiresRoute && (
              <div>
                <label className="font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  End Location (Dropoff Destination)
                </label>
                <input
                  type="text"
                  value={newEndLoc}
                  onChange={(e) => setNewEndLoc(e.target.value)}
                  placeholder="Enter destination address..."
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-blue-300 dark:border-blue-800 font-semibold"
                />
              </div>
            )}
          </div>

          <div>
            <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
              Task Instructions &amp; Notes
            </label>
            <textarea
              rows={2}
              value={newDetails}
              onChange={(e) => setNewDetails(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              Publish Service Request to {newCity} Board
            </button>
          </div>
        </form>
      )}

      {/* ==================== TAB 3: JOB SEEKER PROFILES ==================== */}
      {subTab === 'job_seekers' && (
        <div className="cupertino-card p-6 space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Verified Local Job Seekers &amp; Mutual Aid Providers (Mesa · Tempe · Phoenix)
            </h3>
            <p className="text-xs text-slate-500">
              Pre-seeded with Brett McMurdy and bilingual East Valley / Phoenix neighbors ready to fulfill rides, food delivery, dishes, laundry, lawn, and pool care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
            {seekers.map((worker) => (
              <div
                key={worker.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-slate-500">
                    <span>
                      City of {worker.city} · {worker.neighborhood}
                    </span>
                    <span className="font-mono">★ {worker.rating} ({worker.completedJobs} jobs)</span>
                  </div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {worker.name}{' '}
                    <span className="font-mono font-normal text-slate-500">({worker.handle})</span>
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">
                    Languages: <strong>{worker.languages}</strong> · Rank {worker.cefrRank}
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 font-mono text-[11px]">
                    Skills: {worker.skills.join(' · ')} ({worker.hourlyOrTaskRateLabel})
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    ✓ WebAuthn Biometric Verified
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const openReq = requests.find((r) => r.status === 'Open');
                      if (openReq) {
                        mutualAidService.matchWorkerToRequest(openReq.id, worker);
                        setRequests([...mutualAidService.getRequests()]);
                        setSubTab('board');
                        onShowToast(
                          `🤝 Assigned ${worker.name} to "${openReq.title}" (${openReq.city})!`
                        );
                      } else {
                        onShowToast(`✓ ${worker.name} is ready for the next posted request.`);
                      }
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  >
                    Assign to Open Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
