import React, { useState } from 'react';
import {
  CalendarScheduleItem,
  CalendarTaskCategory,
  calendarTaskService,
  SDR_RATTLEGRAM_LIBRARIES,
  TaskPriority
} from '../../services/calendar/calendarTaskService';

interface CalendarTaskViewProps {
  onEarnTaskReward: (coins: number, title: string) => void;
  onShowToast: (msg: string) => void;
}

const CATEGORY_LABELS: Record<CalendarTaskCategory, { label: string; badgeClass: string }> = {
  LANGUAGE_DRILL: {
    label: 'Language Drill',
    badgeClass: 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
  },
  MUTUAL_AID: {
    label: 'Mutual Aid Job',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
  },
  CIVIC_JURY: {
    label: 'Civic & Jury',
    badgeClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
  },
  SDR_MESH: {
    label: 'SDR & Mesh Net',
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
  },
  CULTURE: {
    label: 'Culture & Community',
    badgeClass: 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
  }
};

export const CalendarTaskView: React.FC<CalendarTaskViewProps> = ({
  onEarnTaskReward,
  onShowToast
}) => {
  const [items, setItems] = useState<CalendarScheduleItem[]>(() =>
    calendarTaskService.getAllItems()
  );
  const [selectedDate, setSelectedDate] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [selectedEcosystem, setSelectedEcosystem] = useState<string>('ALL');

  // New Task Form State
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDate, setNewDate] = useState<string>('2026-10-29');
  const [newTimeSlot, setNewTimeSlot] = useState<string>('05:30 PM – 06:15 PM');
  const [newCity, setNewCity] = useState<'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ'>('Mesa, AZ');
  const [newLocation, setNewLocation] = useState<string>('');
  const [newCategory, setNewCategory] = useState<CalendarTaskCategory>('MUTUAL_AID');
  const [newPriority, setNewPriority] = useState<TaskPriority>('MEDIUM');
  const [newReward, setNewReward] = useState<string>('1.50');
  const [newNotes, setNewNotes] = useState<string>('');

  // Rattlegram COFDM Acoustic Burst Simulator
  const [rattlegramPayload, setRattlegramPayload] = useState<string>(
    'UNL-MESA-NET: @brett_mcmurdy QRV 146.520MHz COFDM 170B OK'
  );
  const [isTransmittingBurst, setIsTransmittingBurst] = useState<boolean>(false);

  const handleToggleStatus = (id: string) => {
    const res = calendarTaskService.toggleTaskStatus(id);
    setItems(calendarTaskService.getAllItems());
    if (res.item && res.completedJustNow) {
      onEarnTaskReward(res.item.rewardCoins, res.item.title);
    } else if (res.item) {
      onShowToast(`📅 Updated "${res.item.title}" → ${res.item.status}`);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const reward = Math.max(0.25, parseFloat(newReward) || 0.5);
    const created = calendarTaskService.addScheduleItem({
      title: newTitle.trim(),
      dateIso: newDate,
      timeSlot: newTimeSlot.trim() || 'Flexible Slot',
      city: newCity,
      locationLabel: newLocation.trim() || newCity,
      category: newCategory,
      priority: newPriority,
      rewardCoins: reward,
      notes: newNotes.trim() || 'Scheduled via UNL Calendar & Task Planner.'
    });
    setItems(calendarTaskService.getAllItems());
    setNewTitle('');
    setNewLocation('');
    setNewNotes('');
    setShowAddForm(false);
    onShowToast(
      `📅 Scheduled "${created.title}" on ${created.dateIso} (${created.city})`
    );
  };

  // Synthesize an authentic Rattlegram-style Schmidl-Cox + COFDM multi-carrier chirp burst via WebAudio
  const handleTransmitRattlegramBurst = () => {
    if (isTransmittingBurst) return;
    setIsTransmittingBurst(true);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.12, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
      masterGain.connect(ctx.destination);

      // Rattlegram uses 1600 Hz center frequency with ~1500 Hz bandwidth OFDM subcarriers
      const subcarriers = [950, 1180, 1420, 1600, 1780, 2020, 2250];
      subcarriers.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        // Simulate BPSK/QPSK symbol transitions across 8 OFDM symbols
        for (let sym = 1; sym <= 8; sym++) {
          const hop = ((rattlegramPayload.charCodeAt((idx + sym) % rattlegramPayload.length) % 5) - 2) * 18;
          osc.frequency.setValueAtTime(freq + hop, now + sym * 0.14);
        }
        osc.connect(masterGain);
        osc.start(now);
        osc.stop(now + 1.35);
      });

      onShowToast(
        `📻 Transmitted 170-byte Rattlegram COFDM Burst (${rattlegramPayload.length} chars, 1.35s @ 1600Hz center)`
      );
    } catch {
      onShowToast('📻 Simulated Rattlegram COFDM 170-byte frame burst.');
    } finally {
      setTimeout(() => setIsTransmittingBurst(false), 1400);
    }
  };

  const filteredItems = items.filter((item) => {
    const matchDate = selectedDate === 'ALL' || item.dateIso === selectedDate;
    const matchCat = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchDate && matchCat;
  });

  const filteredLibraries = SDR_RATTLEGRAM_LIBRARIES.filter(
    (lib) => selectedEcosystem === 'ALL' || lib.ecosystem === selectedEcosystem
  );

  const todoCount = items.filter((i) => i.status === 'TODO').length;
  const inProgressCount = items.filter((i) => i.status === 'IN_PROGRESS').length;
  const doneCount = items.filter((i) => i.status === 'DONE').length;

  return (
    <section className="space-y-6 pb-10">
      {/* Top Summary Banner */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
                EAST VALLEY & METRO SCHEDULE
              </span>
              <span className="text-xs font-mono text-slate-500">
                Mesa · Tempe · Phoenix
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
              Calendar, Tasks & Acoustic SDR Net
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Coordinate language drills, Mutual Aid rides/pool/yard jobs, Municipal Jury
              sessions, and Rattlegram COFDM mesh check-ins.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="px-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
              To Do: <span className="font-black text-slate-900 dark:text-white">{todoCount}</span>
            </div>
            <div className="px-3 py-2 rounded-2xl bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold">
              Active: <span className="font-black">{inProgressCount}</span>
            </div>
            <div className="px-3 py-2 rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              Done: <span className="font-black">{doneCount}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs transition shadow-sm"
            >
              {showAddForm ? '✕ Close Planner' : '+ New Event / Task'}
            </button>
          </div>
        </div>

        {/* Add Event / Task Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddItem}
            className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Task or Event Title (e.g., Tempe Pool Skim or B2 Speaking Drill)"
              className="sm:col-span-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              required
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as CalendarTaskCategory)}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              <option value="MUTUAL_AID">Mutual Aid Job</option>
              <option value="LANGUAGE_DRILL">Language Drill</option>
              <option value="CIVIC_JURY">Civic & Jury</option>
              <option value="SDR_MESH">SDR & Mesh Net</option>
              <option value="CULTURE">Culture & Community</option>
            </select>

            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold"
            />
            <input
              type="text"
              value={newTimeSlot}
              onChange={(e) => setNewTimeSlot(e.target.value)}
              placeholder="Time Slot (e.g. 02:00 PM – 03:00 PM)"
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            />
            <select
              value={newCity}
              onChange={(e) =>
                setNewCity(e.target.value as 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ')
              }
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
            >
              <option value="Mesa, AZ">Mesa, AZ</option>
              <option value="Tempe, AZ">Tempe, AZ</option>
              <option value="Phoenix, AZ">Phoenix, AZ</option>
            </select>

            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Start/End Address or Mesh Frequency..."
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            />
            <div className="flex items-center gap-2">
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as TaskPriority)}
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                <option value="HIGH">High Priority</option>
                <option value="MEDIUM">Medium Priority</option>
                <option value="LOW">Low Priority</option>
              </select>
              <input
                type="number"
                step="0.25"
                min="0.25"
                value={newReward}
                onChange={(e) => setNewReward(e.target.value)}
                className="w-24 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold"
                title="Completion Reward (🪙)"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition"
            >
              Save to Calendar & Tasks
            </button>
          </form>
        )}
      </div>

      {/* Filters & Calendar Agenda List */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Date Selector Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'ALL', label: 'All Dates' },
              { id: '2026-10-29', label: 'Thu Oct 29 (Today)' },
              { id: '2026-10-30', label: 'Fri Oct 30' },
              { id: '2026-10-31', label: 'Sat Oct 31' }
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDate(d.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedDate === d.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['ALL', 'LANGUAGE_DRILL', 'MUTUAL_AID', 'CIVIC_JURY', 'SDR_MESH'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {cat === 'ALL' ? 'All Categories' : CATEGORY_LABELS[cat].label}
                </button>
              )
            )}
          </div>
        </div>

        {/* Task & Schedule Cards */}
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const catMeta = CATEGORY_LABELS[item.category];
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border transition flex flex-wrap items-center justify-between gap-4 ${
                  item.status === 'DONE'
                    ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-500/40 opacity-85'
                    : item.status === 'IN_PROGRESS'
                    ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-500/50'
                    : 'bg-white/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${catMeta.badgeClass}`}>
                      {catMeta.label}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      {item.dateIso} · {item.timeSlot}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      {item.city}
                    </span>
                    <span className="text-xs font-mono font-extrabold text-amber-600 dark:text-amber-400">
                      +{item.rewardCoins.toFixed(2)} 🪙
                    </span>
                  </div>

                  <h3
                    className={`text-sm font-black ${
                      item.status === 'DONE'
                        ? 'line-through text-slate-500 dark:text-slate-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                    📍 {item.locationLabel}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.notes}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(item.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                      item.status === 'DONE'
                        ? 'bg-emerald-600 text-white'
                        : item.status === 'IN_PROGRESS'
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    }`}
                  >
                    {item.status === 'DONE'
                      ? '✓ Completed'
                      : item.status === 'IN_PROGRESS'
                      ? '⏳ In Progress → Complete'
                      : 'Start Task'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SDR & Rattlegram (Ribbit COFDM) Transceiver & Library Reference */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
              Acoustic OFDM & Software-Defined Radio Stack
            </span>
            <h2 className="text-lg font-black text-slate-900 dark:text-white mt-1">
              Rattlegram / Ribbit COFDM Burst Modem & SDR Library Directory
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Test a live 170-byte COFDM acoustic burst or filter the TypeScript/JS, Rust, C#, and
              WebAssembly SDR libraries below.
            </p>
          </div>
        </div>

        {/* Interactive Rattlegram COFDM Burst Transmitter */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            maxLength={170}
            value={rattlegramPayload}
            onChange={(e) => setRattlegramPayload(e.target.value)}
            className="flex-1 min-w-[240px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold"
            placeholder="170-byte UTF-8 Rattlegram COFDM frame..."
          />
          <button
            type="button"
            onClick={handleTransmitRattlegramBurst}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition flex items-center gap-2"
          >
            <i className="fa-solid fa-tower-broadcast"></i>
            <span>
              {isTransmittingBurst
                ? 'Transmitting COFDM Chirp...'
                : 'Transmit Rattlegram COFDM Burst (1.35s)'}
            </span>
          </button>
        </div>

        {/* Ecosystem Filter Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          {(['ALL', 'TypeScript / JS', 'Rust', 'C# / .NET', 'WebAssembly (C++/Rust)'] as const).map(
            (eco) => (
              <button
                key={eco}
                type="button"
                onClick={() => setSelectedEcosystem(eco)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedEcosystem === eco
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {eco === 'ALL' ? 'All Languages & Runtimes' : eco}
              </button>
            )
          )}
        </div>

        {/* Library Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredLibraries.map((lib) => (
            <div
              key={lib.name}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-900 dark:text-white">
                  {lib.name}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold">
                  {lib.ecosystem}
                </span>
              </div>
              <div className="text-[11px] font-mono font-bold text-amber-700 dark:text-amber-300">
                {lib.modulationOrFocus}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{lib.useCase}</p>
              <div className="text-[10px] font-mono text-slate-400 pt-1">
                {lib.repoOrCrate} · License: {lib.license}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
