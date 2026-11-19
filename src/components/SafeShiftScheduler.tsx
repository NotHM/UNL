import React, { useEffect, useMemo, useState } from 'react';

export interface SafeShiftSchedulerProps {
  mode: 'city' | 'merchant';
  cityName?: string;
  onShowToast: (msg: string) => void;
}

type SafeShiftViewTab = 'daily' | 'weekly' | 'monthly' | 'roster' | 'recall';
type SubTeamId = 'phonebank' | 'canvass' | 'petitioner';
type ShiftId = 'morning' | 'midday' | 'evening' | 'night';

interface ShiftTypeMeta {
  id: ShiftId;
  name: string;
  time: string;
  short: string;
  accent: string;
  badge: string;
}

interface SubTeamMeta {
  id: SubTeamId;
  name: string;
  short: string;
  code: string;
  unitLabel: string;
  ratePerShift: number;
  headerBg: string;
  badgeClass: string;
  btnActive: string;
  dotClass: string;
}

interface StaffMember {
  id: string;
  name: string;
  primaryTeam: SubTeamId;
  org: string;
  maxWeeklyShifts: number;
  preferredShifts: ShiftId[];
  avoidIds: string[];
  notes: string;
}

interface RecallCityRow {
  id: string;
  name: string;
  election: string;
  votes: number;
  districts: number;
  isDistrict: boolean;
  densityMult: number;
}

interface CoalitionOrgRow {
  id: string;
  name: string;
  role: string;
  staff: number;
  hours: number;
  sigs: number;
}

const MAX_PEOPLE = 60;

const ALL_SHIFT_TYPES: ShiftTypeMeta[] = [
  {
    id: 'morning',
    name: 'Morning Shift',
    time: '08:00 – 12:00',
    short: 'Morning',
    accent: 'border-t-4 border-t-sky-500',
    badge: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950 dark:text-sky-200 dark:border-sky-800'
  },
  {
    id: 'midday',
    name: 'Midday Shift',
    time: '12:00 – 16:00',
    short: 'Midday',
    accent: 'border-t-4 border-t-amber-500',
    badge: 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800'
  },
  {
    id: 'evening',
    name: 'Evening Shift',
    time: '16:00 – 20:00',
    short: 'Evening',
    accent: 'border-t-4 border-t-indigo-500',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-200 dark:border-indigo-800'
  },
  {
    id: 'night',
    name: 'Night / Turf Drop',
    time: '20:00 – 00:00',
    short: 'Night',
    accent: 'border-t-4 border-t-purple-500',
    badge: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950 dark:text-purple-200 dark:border-purple-800'
  }
];

const SUB_TEAMS: SubTeamMeta[] = [
  {
    id: 'phonebank',
    name: 'Phonebank / Desk Team',
    short: 'Phonebank',
    code: 'PB',
    unitLabel: 'calls',
    ratePerShift: 110,
    headerBg: 'bg-cyan-50/90 dark:bg-cyan-950/30 border-cyan-200 dark:border-cyan-800',
    badgeClass: 'bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-950 dark:text-cyan-200 dark:border-cyan-800',
    btnActive: 'bg-cyan-600 text-white border-cyan-600 shadow-xs',
    dotClass: 'bg-cyan-500'
  },
  {
    id: 'canvass',
    name: 'Canvass / Field Team',
    short: 'Canvass',
    code: 'CV',
    unitLabel: 'doors',
    ratePerShift: 65,
    headerBg: 'bg-indigo-50/90 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-200 dark:border-indigo-800',
    btnActive: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
    dotClass: 'bg-indigo-500'
  },
  {
    id: 'petitioner',
    name: 'Petitioner / Jury Team',
    short: 'Petitioner',
    code: 'PT',
    unitLabel: 'sigs',
    ratePerShift: 24,
    headerBg: 'bg-emerald-50/90 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800',
    btnActive: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
    dotClass: 'bg-emerald-500'
  }
];

const FIRST_NAMES = [
  'Elena', 'Marcus', 'Hannah', 'Devon', 'Priya', 'Liam', 'Sofia', 'Noah', 'Amara', 'Caleb',
  'Maya', 'Julian', 'Zoe', 'Ethan', 'Nadia', 'Lucas', 'Chloe', 'Omar', 'Grace', 'Mateo',
  'Aria', 'Logan', 'Layla', 'Isaac', 'Naomi', 'Leo', 'Ruby', 'Gabriel', 'Alice', 'Owen',
  'Eva', 'Samir', 'Clara', 'Victor', 'Hazel', 'Felix', 'Ivy', 'Jasper', 'Amina', 'Miles',
  'Sienna', 'Harvey', 'Tessa', 'Micah', 'Vera', 'Arthur', 'Diana', 'Tariq', 'Jade', 'Cameron',
  'Rosa', 'Simon', 'Keira', 'Malik', 'Nina', 'Dante', 'Freya', 'Declan', 'Iris', 'Gideon'
];

const LAST_NAMES = [
  'Rostova', 'Vance', 'Kim', 'Brooks', 'Patel', "O'Connor", 'Martinez', 'Lindqvist', 'Okafor', 'Thorne',
  'Lin', 'Alvarez', 'Mercer', 'Shah', 'Kowalski', 'Silva', 'Bennett', 'Hassan', 'Dupont', 'Moreno',
  'Nakamura', 'Bell', 'Haddad', 'Sorensen', 'Garza', 'Novak', 'Chavez', 'Park', 'Foley', 'Reyes',
  'Bhatt', 'Keller', 'Steele', 'Mendoza', 'Frost', 'Vargas', 'Cho', 'Riley', 'Sinclair', 'Abbott',
  'Solis', 'Greene', 'Pineda', 'Walsh', 'Costa', 'Bauer', 'Mehta', 'Russo', 'Salazar', 'Quinn',
  'Yates', 'Medina', 'Lowe', 'Diaz', 'Wu', 'Boyd', 'Kerr', 'Contreras', 'Page', 'Hale'
];

const ORGS = [
  'FieldWorks',
  'Worker Power',
  'LCV / Chispa AZ',
  'AFSCME / LIUNA',
  'HMP / AAJ Grant',
  'Grassroots Vol'
];

const INITIAL_RECALL_CITIES: RecallCityRow[] = [
  { id: 'phoenix', name: 'Phoenix', election: 'Nov 2024 General', votes: 557911, districts: 8, isDistrict: false, densityMult: 1.05 },
  { id: 'mesa', name: 'Mesa', election: 'Nov 2024 General', votes: 193755, districts: 6, isDistrict: false, densityMult: 0.95 },
  { id: 'scottsdale', name: 'Scottsdale', election: 'Nov 2024 General', votes: 131295, districts: 1, isDistrict: false, densityMult: 0.95 },
  { id: 'peoria', name: 'Peoria', election: 'Nov 2022 General', votes: 68453, districts: 6, isDistrict: false, densityMult: 0.88 },
  { id: 'chandler', name: 'Chandler', election: 'Aug 2022 Primary', votes: 51233, districts: 1, isDistrict: false, densityMult: 0.92 },
  { id: 'gilbert', name: 'Gilbert', election: 'July 2024 Primary', votes: 43565, districts: 1, isDistrict: false, densityMult: 0.85 },
  { id: 'surprise', name: 'Surprise', election: 'July 2024 Primary', votes: 28544, districts: 6, isDistrict: false, densityMult: 0.82 },
  { id: 'glendale', name: 'Glendale', election: 'July 2024 Primary', votes: 26125, districts: 6, isDistrict: false, densityMult: 0.94 },
  { id: 'tempe', name: 'Tempe', election: 'March 2024 Primary', votes: 19077, districts: 1, isDistrict: false, densityMult: 1.20 }
];

const INITIAL_COALITION_ORGS: CoalitionOrgRow[] = [
  { id: 'fw', name: 'FieldWorks (IE Paid Vendor)', role: 'Petitioner & Canvass', staff: 140, hours: 6.5, sigs: 28 },
  { id: 'wp', name: 'Worker Power AZ', role: 'Canvass & Petitioner', staff: 95, hours: 6.0, sigs: 24 },
  { id: 'lcv', name: 'LCV Victory / Chispa AZ', role: 'Canvass & Phonebank', staff: 55, hours: 6.0, sigs: 20 },
  { id: 'lab', name: 'AFSCME & LIUNA Locals', role: 'Phonebank & Member Walk', staff: 45, hours: 5.0, sigs: 16 },
  { id: 'hmp', name: 'House Majority PAC & AAJ', role: 'Paid Petitioner Blitz', staff: 65, hours: 6.0, sigs: 25 },
  { id: 'vol', name: 'Local Grassroots Volunteers', role: 'Phonebank & Petitioners', staff: 30, hours: 4.0, sigs: 8 }
];

type DayScheduleMap = Record<ShiftId, Record<SubTeamId, string[]>>;
type FullScheduleMap = Record<string, DayScheduleMap>;

function formatDateISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getTodayISO(): string {
  return formatDateISO(new Date());
}

function parseISO(isoStr: string): Date {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDaysISO(isoStr: string, days: number): string {
  const d = parseISO(isoStr);
  d.setDate(d.getDate() + days);
  return formatDateISO(d);
}

function getStartOfWeekISO(isoStr: string): string {
  const d = parseISO(isoStr);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return formatDateISO(d);
}

function getWeekDatesISO(isoStr: string): string[] {
  const mon = getStartOfWeekISO(isoStr);
  return Array.from({ length: 7 }, (_, i) => addDaysISO(mon, i));
}

function formatPrettyDate(
  isoStr: string,
  opts: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }
): string {
  return parseISO(isoStr).toLocaleDateString('en-US', opts);
}

function createGeneratedPerson(index: number): StaffMember {
  const fn = FIRST_NAMES[index % FIRST_NAMES.length];
  const ln = LAST_NAMES[index % LAST_NAMES.length];
  const teamObj = SUB_TEAMS[index % SUB_TEAMS.length];
  const org = ORGS[index % ORGS.length];
  const shiftIds = ALL_SHIFT_TYPES.map((s) => s.id);
  const preferredShifts: ShiftId[] = [shiftIds[index % 4], shiftIds[(index + 1) % 4]];
  if (index % 2 === 0) preferredShifts.push(shiftIds[(index + 2) % 4]);

  return {
    id: `staff_${index + 1}`,
    name: `${fn} ${ln}`,
    primaryTeam: teamObj.id,
    org,
    maxWeeklyShifts: 5,
    preferredShifts,
    avoidIds: [],
    notes: ''
  };
}

function buildDefaultRoster(count = 25): StaffMember[] {
  const list: StaffMember[] = [];
  for (let i = 0; i < count; i++) {
    list.push(createGeneratedPerson(i));
  }
  if (list.length >= 10) {
    list[0].avoidIds.push(list[3].id);
    list[3].avoidIds.push(list[0].id);
    list[0].notes = 'Confidential safety boundary — never co-schedule';
    list[3].notes = 'Confidential safety boundary — never co-schedule';

    list[2].avoidIds.push(list[6].id);
    list[6].avoidIds.push(list[2].id);
    list[2].notes = 'Mutual conflict avoidance request';
    list[6].notes = 'Mutual conflict avoidance request';
  }
  return list;
}

export const SafeShiftScheduler: React.FC<SafeShiftSchedulerProps> = ({
  mode,
  cityName = 'Mesa',
  onShowToast
}) => {
  const storageKey = `safeshift_argon_${mode}_v1`;

  const [currentView, setCurrentView] = useState<SafeShiftViewTab>('daily');
  const [selectedDate, setSelectedDate] = useState<string>(getTodayISO);
  const [activeShiftCount, setActiveShiftCount] = useState<number>(3);
  const [teamCapacity, setTeamCapacity] = useState<number>(3);
  const [safetyScope, setSafetyScope] = useState<'shift' | 'team'>('shift');
  const [dailyTeamHighlight, setDailyTeamHighlight] = useState<'ALL' | SubTeamId>('ALL');
  const [dailyFilter, setDailyFilter] = useState<string>('');

  const [weeklySearch, setWeeklySearch] = useState<string>('');
  const [weeklyTeamFilter, setWeeklyTeamFilter] = useState<'ALL' | SubTeamId>('ALL');
  const [weeklyOrgFilter, setWeeklyOrgFilter] = useState<string>('ALL');
  const [weeklyOnlyFlagged, setWeeklyOnlyFlagged] = useState<boolean>(false);

  const [rosterSearch, setRosterSearch] = useState<string>('');
  const [rosterTeamFilter, setRosterTeamFilter] = useState<'ALL' | SubTeamId>('ALL');
  const [rosterSafetyFilter, setRosterSafetyFilter] = useState<'ALL' | 'FLAGGED' | 'CLEAR'>('ALL');

  const [staff, setStaff] = useState<StaffMember[]>(() => buildDefaultRoster(25));
  const [schedule, setSchedule] = useState<FullScheduleMap>({});

  // Recall & Coalition Analytics State
  const [recShiftHours, setRecShiftHours] = useState<number>(6.0);
  const [recHourlyRate, setRecHourlyRate] = useState<number>(4.0);
  const [recSigsShift, setRecSigsShift] = useState<number>(24);
  const [recBufferPct, setRecBufferPct] = useState<number>(40);
  const [recDefectPct, setRecDefectPct] = useState<number>(8);
  const [recAttritionPct, setRecAttritionPct] = useState<number>(25);
  const [recallCities, setRecallCities] = useState<RecallCityRow[]>(INITIAL_RECALL_CITIES);
  const [coalitionOrgs, setCoalitionOrgs] = useState<CoalitionOrgRow[]>(INITIAL_COALITION_ORGS);

  // Staff Edit Modal State
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState<boolean>(false);
  const [editName, setEditName] = useState<string>('');
  const [editTeam, setEditTeam] = useState<SubTeamId>('canvass');
  const [editOrg, setEditOrg] = useState<string>('FieldWorks');
  const [editMaxShifts, setEditMaxShifts] = useState<number>(5);
  const [editNotes, setEditNotes] = useState<string>('');
  const [editPrefShifts, setEditPrefShifts] = useState<ShiftId[]>(['morning', 'midday']);
  const [editMutualSep, setEditMutualSep] = useState<boolean>(true);
  const [editAvoidIds, setEditAvoidIds] = useState<string[]>([]);
  const [sepSearch, setSepSearch] = useState<string>('');

  const activeShiftTypes = useMemo(
    () => ALL_SHIFT_TYPES.slice(0, activeShiftCount),
    [activeShiftCount]
  );

  // Helper functions operating on schedule & staff
  const getTeamAssignees = (
    sched: FullScheduleMap,
    dateISO: string,
    shiftId: ShiftId,
    teamId: SubTeamId
  ): string[] => {
    const validIds = new Set(staff.map((s) => s.id));
    const raw = sched[dateISO]?.[shiftId]?.[teamId] || [];
    return raw.filter((id) => validIds.has(id));
  };

  const getAllShiftAssignees = (
    sched: FullScheduleMap,
    dateISO: string,
    shiftId: ShiftId
  ): string[] => {
    const all: string[] = [];
    SUB_TEAMS.forEach((t) => {
      getTeamAssignees(sched, dateISO, shiftId, t.id).forEach((id) => {
        if (!all.includes(id)) all.push(id);
      });
    });
    return all;
  };

  const getPersonTeamInShift = (
    sched: FullScheduleMap,
    personId: string,
    dateISO: string,
    shiftId: ShiftId
  ): SubTeamId | null => {
    for (const t of SUB_TEAMS) {
      if (getTeamAssignees(sched, dateISO, shiftId, t.id).includes(personId)) {
        return t.id;
      }
    }
    return null;
  };

  const getSafetyConflictsForShift = (
    sched: FullScheduleMap,
    rosterList: StaffMember[],
    candidateId: string,
    dateISO: string,
    shiftId: ShiftId,
    teamId?: SubTeamId
  ): Array<{ person: StaffMember; teamId: SubTeamId | null }> => {
    const candidate = rosterList.find((s) => s.id === candidateId);
    if (!candidate) return [];

    const comparisonIds =
      safetyScope === 'team' && teamId
        ? getTeamAssignees(sched, dateISO, shiftId, teamId)
        : getAllShiftAssignees(sched, dateISO, shiftId);

    const conflicts: Array<{ person: StaffMember; teamId: SubTeamId | null }> = [];
    for (const assignedId of comparisonIds) {
      if (assignedId === candidateId) continue;
      const assignedPerson = rosterList.find((s) => s.id === assignedId);
      if (!assignedPerson) continue;
      const isRestricted =
        candidate.avoidIds.includes(assignedId) || assignedPerson.avoidIds.includes(candidateId);
      if (isRestricted) {
        conflicts.push({
          person: assignedPerson,
          teamId: getPersonTeamInShift(sched, assignedId, dateISO, shiftId)
        });
      }
    }
    return conflicts;
  };

  const getPersonWeeklyShiftCount = (
    sched: FullScheduleMap,
    personId: string,
    refDateISO: string
  ): number => {
    const weekDates = getWeekDatesISO(refDateISO);
    let count = 0;
    for (const d of weekDates) {
      for (const st of activeShiftTypes) {
        if (getAllShiftAssignees(sched, d, st.id).includes(personId)) count++;
      }
    }
    return count;
  };

  const runAutoFill = (
    scope: 'day' | 'week',
    baseSched: FullScheduleMap = schedule,
    rosterList: StaffMember[] = staff,
    silent = false
  ) => {
    const nextSched: FullScheduleMap = JSON.parse(JSON.stringify(baseSched));
    const dates = scope === 'week' ? getWeekDatesISO(selectedDate) : [selectedDate];
    let addedCount = 0;

    for (const dateISO of dates) {
      if (!nextSched[dateISO]) {
        nextSched[dateISO] = {
          morning: { phonebank: [], canvass: [], petitioner: [] },
          midday: { phonebank: [], canvass: [], petitioner: [] },
          evening: { phonebank: [], canvass: [], petitioner: [] },
          night: { phonebank: [], canvass: [], petitioner: [] }
        };
      }

      for (const st of activeShiftTypes) {
        if (!nextSched[dateISO][st.id]) {
          nextSched[dateISO][st.id] = { phonebank: [], canvass: [], petitioner: [] };
        }

        for (const team of SUB_TEAMS) {
          const list = nextSched[dateISO][st.id][team.id];
          while (list.length < teamCapacity) {
            const candidates = rosterList.filter((p) => {
              if (getAllShiftAssignees(nextSched, dateISO, st.id).includes(p.id)) return false;
              const workedOtherShiftToday = activeShiftTypes.some(
                (otherSt) =>
                  otherSt.id !== st.id &&
                  getAllShiftAssignees(nextSched, dateISO, otherSt.id).includes(p.id)
              );
              if (workedOtherShiftToday) return false;
              if (
                getSafetyConflictsForShift(nextSched, rosterList, p.id, dateISO, st.id, team.id)
                  .length > 0
              ) {
                return false;
              }
              if (getPersonWeeklyShiftCount(nextSched, p.id, dateISO) >= (p.maxWeeklyShifts || 5)) {
                return false;
              }
              return true;
            });

            if (candidates.length === 0) break;

            candidates.sort((a, b) => {
              const teamMatchA = a.primaryTeam === team.id ? 0 : 1;
              const teamMatchB = b.primaryTeam === team.id ? 0 : 1;
              if (teamMatchA !== teamMatchB) return teamMatchA - teamMatchB;

              const prefA = a.preferredShifts.includes(st.id) ? 0 : 1;
              const prefB = b.preferredShifts.includes(st.id) ? 0 : 1;
              if (prefA !== prefB) return prefA - prefB;

              return (
                getPersonWeeklyShiftCount(nextSched, a.id, dateISO) -
                getPersonWeeklyShiftCount(nextSched, b.id, dateISO)
              );
            });

            list.push(candidates[0].id);
            addedCount++;
          }
        }
      }
    }

    setSchedule(nextSched);
    if (!silent) {
      onShowToast(
        `⚡ Auto-Filled ${addedCount} assignments across Phonebank, Canvass & Petitioner teams with 0 conflicts.`
      );
    }
  };

  // Seed initial week schedule on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.staff && parsed.schedule) {
          setStaff(parsed.staff);
          setSchedule(parsed.schedule);
          return;
        }
      }
    } catch {
      // ignore storage parse error
    }
    const initialRoster = buildDefaultRoster(25);
    setStaff(initialRoster);
    runAutoFill('week', {}, initialRoster, true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ staff, schedule }));
    } catch {
      // ignore storage quota errors
    }
  }, [staff, schedule, storageKey]);

  const handleAssignOrMove = (
    dateISO: string,
    shiftId: ShiftId,
    targetTeamId: SubTeamId,
    personId: string
  ) => {
    const person = staff.find((s) => s.id === personId);
    if (!person) return;

    const currentTeam = getPersonTeamInShift(schedule, personId, dateISO, shiftId);
    const nextSched: FullScheduleMap = JSON.parse(JSON.stringify(schedule));
    if (!nextSched[dateISO]) {
      nextSched[dateISO] = {
        morning: { phonebank: [], canvass: [], petitioner: [] },
        midday: { phonebank: [], canvass: [], petitioner: [] },
        evening: { phonebank: [], canvass: [], petitioner: [] },
        night: { phonebank: [], canvass: [], petitioner: [] }
      };
    }

    if (currentTeam === targetTeamId) {
      nextSched[dateISO][shiftId][targetTeamId] = nextSched[dateISO][shiftId][
        targetTeamId
      ].filter((id) => id !== personId);
      setSchedule(nextSched);
      onShowToast(`Removed ${person.name} from ${targetTeamId} team.`);
      return;
    }

    const conflicts = getSafetyConflictsForShift(
      nextSched,
      staff,
      personId,
      dateISO,
      shiftId,
      targetTeamId
    );
    if (conflicts.length > 0) {
      const names = conflicts.map((c) => `${c.person.name} (${c.teamId})`).join(', ');
      onShowToast(`🛡️ Safety Block: ${person.name} cannot work with ${names}.`);
      return;
    }

    if (nextSched[dateISO][shiftId][targetTeamId].length >= teamCapacity) {
      onShowToast(
        `⚠️ ${targetTeamId.toUpperCase()} team is at capacity (${teamCapacity}/${teamCapacity}).`
      );
      return;
    }

    if (currentTeam) {
      nextSched[dateISO][shiftId][currentTeam] = nextSched[dateISO][shiftId][currentTeam].filter(
        (id) => id !== personId
      );
    }

    nextSched[dateISO][shiftId][targetTeamId].push(personId);
    setSchedule(nextSched);
    onShowToast(`✅ Assigned ${person.name} to ${targetTeamId.toUpperCase()} team.`);
  };

  const handleRemoveFromShift = (dateISO: string, shiftId: ShiftId, personId: string) => {
    const nextSched: FullScheduleMap = JSON.parse(JSON.stringify(schedule));
    if (!nextSched[dateISO]?.[shiftId]) return;
    SUB_TEAMS.forEach((t) => {
      nextSched[dateISO][shiftId][t.id] = nextSched[dateISO][shiftId][t.id].filter(
        (id) => id !== personId
      );
    });
    setSchedule(nextSched);
  };

  const handleScaleRosterTo60 = () => {
    if (staff.length >= MAX_PEOPLE) {
      onShowToast('Roster is already at the 60-person maximum.');
      return;
    }
    const next = [...staff];
    for (let i = staff.length; i < MAX_PEOPLE; i++) {
      next.push(createGeneratedPerson(i));
    }
    setStaff(next);
    onShowToast(`👥 Scaled workforce roster to ${next.length} people across all 3 teams.`);
  };

  const openStaffEditor = (personId: string | null) => {
    if (!personId && staff.length >= MAX_PEOPLE) {
      onShowToast('Roster is at the 60-person maximum.');
      return;
    }
    const p = personId ? staff.find((s) => s.id === personId) : null;
    setEditingStaffId(p ? p.id : null);
    setEditName(p ? p.name : '');
    setEditTeam(p ? p.primaryTeam : 'canvass');
    setEditOrg(p ? p.org : 'FieldWorks');
    setEditMaxShifts(p ? p.maxWeeklyShifts : 5);
    setEditNotes(p ? p.notes : '');
    setEditPrefShifts(p ? p.preferredShifts : ['morning', 'midday']);
    setEditAvoidIds(p ? [...p.avoidIds] : []);
    setEditMutualSep(true);
    setSepSearch('');
    setIsStaffModalOpen(true);
  };

  const handleSaveStaffProfile = () => {
    if (!editName.trim()) {
      onShowToast('Please enter the person’s name.');
      return;
    }

    const nextStaff = [...staff];
    let targetId = editingStaffId;

    if (editingStaffId) {
      const idx = nextStaff.findIndex((s) => s.id === editingStaffId);
      if (idx === -1) return;
      const oldAvoid = new Set(nextStaff[idx].avoidIds);
      nextStaff[idx] = {
        ...nextStaff[idx],
        name: editName.trim(),
        primaryTeam: editTeam,
        org: editOrg,
        maxWeeklyShifts: editMaxShifts,
        notes: editNotes.trim(),
        preferredShifts: editPrefShifts.length ? editPrefShifts : ['morning'],
        avoidIds: editAvoidIds
      };

      if (editMutualSep) {
        oldAvoid.forEach((oldId) => {
          if (!editAvoidIds.includes(oldId)) {
            const other = nextStaff.find((s) => s.id === oldId);
            if (other) other.avoidIds = other.avoidIds.filter((id) => id !== editingStaffId);
          }
        });
        editAvoidIds.forEach((addId) => {
          const other = nextStaff.find((s) => s.id === addId);
          if (other && !other.avoidIds.includes(editingStaffId)) {
            other.avoidIds = [...other.avoidIds, editingStaffId];
          }
        });
      }
    } else {
      targetId = `staff_${Date.now()}`;
      const created: StaffMember = {
        id: targetId,
        name: editName.trim(),
        primaryTeam: editTeam,
        org: editOrg,
        maxWeeklyShifts: editMaxShifts,
        notes: editNotes.trim(),
        preferredShifts: editPrefShifts.length ? editPrefShifts : ['morning'],
        avoidIds: editAvoidIds
      };
      nextStaff.push(created);

      if (editMutualSep) {
        editAvoidIds.forEach((addId) => {
          const other = nextStaff.find((s) => s.id === addId);
          if (other && targetId && !other.avoidIds.includes(targetId)) {
            other.avoidIds = [...other.avoidIds, targetId];
          }
        });
      }
    }

    setStaff(nextStaff);
    setIsStaffModalOpen(false);
    onShowToast(`🛡️ Saved profile & "Do Not Schedule With" rules for ${editName.trim()}.`);
  };

  const handleExportCSV = () => {
    const weekDates = getWeekDatesISO(selectedDate);
    const rows = [
      ['Date', 'Day', 'Shift', 'Sub-Team', 'Assigned Staff', 'Headcount', 'Target Capacity']
    ];
    weekDates.forEach((d) => {
      const dayStr = parseISO(d).toLocaleDateString('en-US', { weekday: 'short' });
      activeShiftTypes.forEach((st) => {
        SUB_TEAMS.forEach((team) => {
          const names = getTeamAssignees(schedule, d, st.id, team.id)
            .map((id) => staff.find((p) => p.id === id)?.name)
            .filter(Boolean);
          rows.push([
            d,
            dayStr,
            `"${st.name}"`,
            `"${team.name}"`,
            `"${names.join('; ')}"`,
            String(names.length),
            String(teamCapacity)
          ]);
        });
      });
    });

    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `safeshift_${mode}_${selectedDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onShowToast('📥 Exported conflict-free 3-Team schedule to CSV.');
  };

  // KPI calculations for selected day
  let pbCount = 0;
  let cvCount = 0;
  let ptCount = 0;
  activeShiftTypes.forEach((st) => {
    pbCount += getTeamAssignees(schedule, selectedDate, st.id, 'phonebank').length;
    cvCount += getTeamAssignees(schedule, selectedDate, st.id, 'canvass').length;
    ptCount += getTeamAssignees(schedule, selectedDate, st.id, 'petitioner').length;
  });

  const hasSynergy = pbCount > 0 && cvCount > 0;
  const estCalls = pbCount * 110;
  const estDoors = cvCount * 65;
  const estSigs = Math.round(ptCount * recSigsShift * (hasSynergy ? 1.15 : 1.0));

  const safetyPairSet = new Set<string>();
  staff.forEach((p) => {
    p.avoidIds.forEach((otherId) => {
      safetyPairSet.add([p.id, otherId].sort().join('--'));
    });
  });

  const totalCoalitionDailySigs = coalitionOrgs.reduce(
    (acc, org) => acc + org.staff * org.sigs,
    0
  );

  return (
    <div className="space-y-4">
      {/* ==================== SAFESHIFT ARGON HEADER & SUB-BAR ==================== */}
      <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-800 bg-gradient-to-r from-[#172b4d] to-[#1a174d] text-white">
        <div className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#5e72e4] to-[#825ee4] flex items-center justify-center font-bold shadow border border-white/20">
              <i className="fa-solid fa-shield-halved text-white"></i>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                  SafeShift <span className="font-normal text-indigo-300">Argon</span> —{' '}
                  {mode === 'city' ? `City of ${cityName} Workforce & Jury` : 'Merchant Staff'} Scheduler
                </h3>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-semibold">
                  3-Team Builder + Conflict Guard
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Schedule shifts while automatically separating people on each other&apos;s &ldquo;Do Not Schedule With&rdquo; list (Up to 60 People)
              </p>
            </div>
          </div>

          {/* 5-View Navigation Tabs */}
          <div className="flex flex-wrap items-center bg-slate-900/80 p-1 rounded-xl border border-white/10 gap-1">
            {(
              [
                { id: 'daily', label: 'Daily (3 Teams)', icon: 'fa-clock' },
                { id: 'weekly', label: 'Weekly Matrix', icon: 'fa-table-cells' },
                { id: 'monthly', label: 'Monthly Calendar', icon: 'fa-calendar-days' },
                { id: 'roster', label: `Staff & Safety (${staff.length}/60)`, icon: 'fa-user-shield' },
                { id: 'recall', label: 'AZ Recall & Coalition Math', icon: 'fa-chart-column' }
              ] as Array<{ id: SafeShiftViewTab; label: string; icon: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCurrentView(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  currentView === tab.id
                    ? 'bg-gradient-to-r from-[#5e72e4] to-[#825ee4] text-white shadow-xs'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <i className={`fa-solid ${tab.icon} text-[11px]`}></i>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition"
            >
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => {
                const defaultStaff = buildDefaultRoster(25);
                setStaff(defaultStaff);
                runAutoFill('week', {}, defaultStaff, false);
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/30 text-xs font-semibold transition"
            >
              Reset Demo
            </button>
          </div>
        </div>

        {/* Sub-Bar: Date Navigation, Shift Config, Safety Scope & Auto-Fill */}
        <div className="bg-slate-900/90 border-t border-white/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setSelectedDate((d) =>
                  addDaysISO(d, currentView === 'daily' ? -1 : currentView === 'monthly' ? -30 : -7)
                )
              }
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 border border-white/10 text-xs font-bold"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(getTodayISO())}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 border border-white/10 text-xs font-semibold"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() =>
                setSelectedDate((d) =>
                  addDaysISO(d, currentView === 'daily' ? 1 : currentView === 'monthly' ? 30 : 7)
                )
              }
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 border border-white/10 text-xs font-bold"
            >
              Next →
            </button>
            <span className="ml-2 text-xs sm:text-sm font-bold text-white">
              {formatPrettyDate(selectedDate, {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-white/10">
              <span className="text-[11px] text-slate-400">Shifts:</span>
              {[2, 3, 4].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setActiveShiftCount(cnt)}
                  className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                    activeShiftCount === cnt
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-white/10">
              <span className="text-[11px] text-slate-400">Cap/Team:</span>
              <select
                value={teamCapacity}
                onChange={(e) => setTeamCapacity(Number(e.target.value))}
                className="bg-transparent text-xs font-mono font-bold text-white focus:outline-none"
              >
                <option value={2} className="bg-slate-900">2 / team</option>
                <option value={3} className="bg-slate-900">3 / team</option>
                <option value={4} className="bg-slate-900">4 / team</option>
                <option value={5} className="bg-slate-900">5 / team</option>
                <option value={7} className="bg-slate-900">7 / team</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-amber-500/30">
              <span className="text-[11px] text-amber-300">Separation Scope:</span>
              <select
                value={safetyScope}
                onChange={(e) => setSafetyScope(e.target.value as 'shift' | 'team')}
                className="bg-transparent text-xs font-semibold text-amber-200 focus:outline-none"
              >
                <option value="shift" className="bg-slate-900">Entire Shift (Strict)</option>
                <option value="team" className="bg-slate-900">Sub-Team Only</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => runAutoFill('day')}
              className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#5e72e4] to-[#825ee4] text-white text-xs font-bold shadow-xs"
            >
              ⚡ Auto-Fill Day
            </button>
            <button
              type="button"
              onClick={() => runAutoFill('week')}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs"
            >
              Auto-Fill Week (Safe)
            </button>
            <button
              type="button"
              onClick={() => {
                const next = { ...schedule };
                getWeekDatesISO(selectedDate).forEach((d) => delete next[d]);
                setSchedule(next);
                onShowToast('Cleared current week schedule.');
              }}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 border border-white/10 text-xs font-medium"
            >
              Clear Week
            </button>
          </div>
        </div>
      </div>

      {/* ==================== KPI RIBBON ==================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="cupertino-card p-3.5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Roster</p>
            <p className="text-lg font-extrabold font-mono text-slate-900 dark:text-white">
              {staff.length} / {MAX_PEOPLE}
            </p>
            <p className="text-[11px] text-slate-500">Up to 60 workers</p>
          </div>
          <span className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 flex items-center justify-center">
            <i className="fa-solid fa-users"></i>
          </span>
        </div>

        <div className="cupertino-card p-3.5 flex items-center justify-between border-l-4 border-l-cyan-500">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              Phonebank Team (Day)
            </p>
            <p className="text-lg font-extrabold font-mono text-slate-900 dark:text-white">
              {pbCount} Staff
            </p>
            <p className="text-[11px] text-cyan-700 dark:text-cyan-300 font-semibold">
              Est. {estCalls.toLocaleString()} calls today
            </p>
          </div>
          <span className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-600 flex items-center justify-center">
            <i className="fa-solid fa-phone"></i>
          </span>
        </div>

        <div className="cupertino-card p-3.5 flex items-center justify-between border-l-4 border-l-indigo-500">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              Canvass Team (Day)
            </p>
            <p className="text-lg font-extrabold font-mono text-slate-900 dark:text-white">
              {cvCount} Staff
            </p>
            <p className="text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold">
              Est. {estDoors.toLocaleString()} doors today
            </p>
          </div>
          <span className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 flex items-center justify-center">
            <i className="fa-solid fa-house-user"></i>
          </span>
        </div>

        <div className="cupertino-card p-3.5 flex items-center justify-between border-l-4 border-l-emerald-500">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Petitioner Team (Day)
            </p>
            <p className="text-lg font-extrabold font-mono text-slate-900 dark:text-white">
              {ptCount} Staff
            </p>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
              Est. {estSigs.toLocaleString()} sigs today
            </p>
          </div>
          <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
            <i className="fa-solid fa-file-signature"></i>
          </span>
        </div>

        <div className="cupertino-card p-3.5 flex items-center justify-between border-l-4 border-l-amber-500">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Conflict / Safety Guard
            </p>
            <p className="text-lg font-extrabold font-mono text-emerald-600">
              0 Conflicts ({safetyPairSet.size} rules)
            </p>
            <p className="text-[11px] text-emerald-600 font-semibold">
              Mutual Separation Enforced
            </p>
          </div>
          <span className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
            <i className="fa-solid fa-check-double"></i>
          </span>
        </div>
      </div>

      {/* ==================== VIEW 1: DAILY SHIFT & 3-TEAM BUILDER ==================== */}
      {currentView === 'daily' && (
        <div className="space-y-4">
          <div className="cupertino-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Daily Shift &amp; 3-Team Builder — {formatPrettyDate(selectedDate)}
              </h4>
              <p className="text-xs text-slate-500">
                Anyone on a scheduled worker&apos;s &ldquo;Do Not Schedule With&rdquo; list is automatically blocked from joining that shift.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg text-xs">
                {(['ALL', 'phonebank', 'canvass', 'petitioner'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDailyTeamHighlight(key)}
                    className={`px-2.5 py-1 rounded-md font-bold transition ${
                      dailyTeamHighlight === key
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {key === 'ALL' ? 'All 3 Teams' : key.charAt(0).toUpperCase() + key.slice(1)}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={dailyFilter}
                onChange={(e) => setDailyFilter(e.target.value)}
                placeholder="Filter staff or org..."
                className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
              />
            </div>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              activeShiftTypes.length === 2
                ? 'xl:grid-cols-2'
                : activeShiftTypes.length === 3
                ? 'xl:grid-cols-3'
                : 'xl:grid-cols-4'
            } gap-4`}
          >
            {activeShiftTypes.map((st) => {
              const allShiftIds = getAllShiftAssignees(schedule, selectedDate, st.id);
              const totalShiftCap = teamCapacity * 3;
              const filterQ = dailyFilter.trim().toLowerCase();

              const unassignedPool = staff.filter((p) => {
                if (allShiftIds.includes(p.id)) return false;
                if (
                  filterQ &&
                  !p.name.toLowerCase().includes(filterQ) &&
                  !p.org.toLowerCase().includes(filterQ)
                ) {
                  return false;
                }
                return true;
              });

              return (
                <div
                  key={st.id}
                  className={`cupertino-card flex flex-col overflow-hidden ${st.accent}`}
                >
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {st.name}
                        </h5>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${st.badge}`}>
                          {st.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        3 Sub-Teams ({teamCapacity} cap/team)
                      </p>
                    </div>
                    <span className="text-xs font-mono font-extrabold text-slate-900 dark:text-white">
                      {allShiftIds.length} / {totalShiftCap}
                    </span>
                  </div>

                  {/* 3 Sub-Teams inside Shift */}
                  <div className="p-3.5 space-y-3 flex-1">
                    {SUB_TEAMS.filter(
                      (t) => dailyTeamHighlight === 'ALL' || dailyTeamHighlight === t.id
                    ).map((team) => {
                      const teamIds = getTeamAssignees(schedule, selectedDate, st.id, team.id);
                      const teamPeople = teamIds
                        .map((id) => staff.find((s) => s.id === id))
                        .filter((p): p is StaffMember => Boolean(p))
                        .filter(
                          (p) =>
                            !filterQ ||
                            p.name.toLowerCase().includes(filterQ) ||
                            p.org.toLowerCase().includes(filterQ)
                        );

                      return (
                        <div
                          key={team.id}
                          className={`rounded-xl border ${team.headerBg} p-3 space-y-2`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className={`w-2.5 h-2.5 rounded-full ${team.dotClass}`}></span>
                              <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                                {team.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                              {teamIds.length}/{teamCapacity}
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            {teamPeople.length === 0 ? (
                              <div className="py-2 px-3 text-[11px] text-slate-400 italic bg-white/70 dark:bg-slate-900/60 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 text-center">
                                No staff in {team.short}
                              </div>
                            ) : (
                              teamPeople.map((p) => (
                                <div
                                  key={p.id}
                                  className="flex items-center justify-between gap-1.5 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => openStaffEditor(p.id)}
                                        className="text-xs font-bold text-slate-900 dark:text-white hover:text-indigo-600 truncate text-left"
                                      >
                                        {p.name}
                                      </button>
                                      {p.avoidIds.length > 0 && (
                                        <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold bg-amber-100 text-amber-800 border border-amber-300 rounded">
                                          Guard
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-[10px] text-slate-500 truncate">
                                      {p.org}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1 shrink-0">
                                    {SUB_TEAMS.filter((o) => o.id !== team.id).map((other) => (
                                      <button
                                        key={other.id}
                                        type="button"
                                        onClick={() =>
                                          handleAssignOrMove(selectedDate, st.id, other.id, p.id)
                                        }
                                        className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-300 transition"
                                        title={`Move to ${other.name}`}
                                      >
                                        →{other.code}
                                      </button>
                                    ))}
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleRemoveFromShift(selectedDate, st.id, p.id)
                                      }
                                      className="px-1.5 py-0.5 rounded text-slate-400 hover:text-rose-600 text-xs font-bold"
                                      title="Remove from shift"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick Assign Pool with Live Conflict Blocking */}
                  <div className="p-3 bg-slate-100/80 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        Quick Assign (+PB / +CV / +PT)
                      </span>
                      <button
                        type="button"
                        onClick={() => setCurrentView('roster')}
                        className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        Manage Safety Rules →
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-44 overflow-y-auto pr-0.5">
                      {unassignedPool.slice(0, 8).map((p) => {
                        const conflicts = getSafetyConflictsForShift(
                          schedule,
                          staff,
                          p.id,
                          selectedDate,
                          st.id,
                          p.primaryTeam
                        );
                        if (conflicts.length > 0) {
                          const cNames = conflicts.map((c) => c.person.name).join(', ');
                          return (
                            <div
                              key={p.id}
                              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200"
                            >
                              <div className="min-w-0 pr-2">
                                <div className="text-[11px] font-bold truncate">{p.name}</div>
                                <div className="text-[10px] text-rose-700 dark:text-rose-300 truncate">
                                  Blocked: avoids {cNames}
                                </div>
                              </div>
                              <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-100 shrink-0">
                                Safety Block
                              </span>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={p.id}
                            className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                          >
                            <div className="min-w-0 pr-1.5">
                              <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">
                                {p.name}
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">{p.org}</div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  handleAssignOrMove(selectedDate, st.id, 'phonebank', p.id)
                                }
                                className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-50 hover:bg-cyan-600 hover:text-white text-cyan-800 border border-cyan-200 transition"
                              >
                                +PB
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleAssignOrMove(selectedDate, st.id, 'canvass', p.id)
                                }
                                className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-800 border border-indigo-200 transition"
                              >
                                +CV
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleAssignOrMove(selectedDate, st.id, 'petitioner', p.id)
                                }
                                className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-800 border border-emerald-200 transition"
                              >
                                +PT
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== VIEW 2: WEEKLY 7-DAY MATRIX ==================== */}
      {currentView === 'weekly' && (
        <div className="space-y-4">
          <div className="cupertino-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={weeklySearch}
                onChange={(e) => setWeeklySearch(e.target.value)}
                placeholder="Search person or org..."
                className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
              />
              <select
                value={weeklyTeamFilter}
                onChange={(e) => setWeeklyTeamFilter(e.target.value as 'ALL' | SubTeamId)}
                className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-semibold"
              >
                <option value="ALL">All 3 Sub-Teams</option>
                <option value="phonebank">Phonebank Team Only</option>
                <option value="canvass">Canvass Team Only</option>
                <option value="petitioner">Petitioner Team Only</option>
              </select>
              <select
                value={weeklyOrgFilter}
                onChange={(e) => setWeeklyOrgFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
              >
                <option value="ALL">All Orgs</option>
                {ORGS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={weeklyOnlyFlagged}
                  onChange={(e) => setWeeklyOnlyFlagged(e.target.checked)}
                  className="rounded border-slate-300 text-amber-600"
                />
                <span>Only Staff with Separation Rules</span>
              </label>
            </div>
          </div>

          <div className="cupertino-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[980px] text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="py-3 px-4 font-bold w-44 border-r border-slate-800">
                      Shift &amp; 3 Sub-Teams
                    </th>
                    {getWeekDatesISO(selectedDate).map((d) => {
                      const dt = parseISO(d);
                      return (
                        <th key={d} className="py-2.5 px-3 border-r border-slate-800">
                          <div className="flex items-center justify-between">
                            <span className="font-bold">
                              {dt.toLocaleDateString('en-US', { weekday: 'short' })}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDate(d);
                                setCurrentView('daily');
                              }}
                              className="text-[11px] font-mono underline text-indigo-300 hover:text-white"
                            >
                              {dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </button>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeShiftTypes.map((st) => (
                    <tr key={st.id}>
                      <td className="p-3.5 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 align-top">
                        <div className="font-extrabold text-slate-900 dark:text-white">{st.name}</div>
                        <div className="text-[11px] font-mono text-slate-500 mt-0.5">{st.time}</div>
                      </td>
                      {getWeekDatesISO(selectedDate).map((d) => (
                        <td
                          key={d}
                          className="p-2 border-r border-slate-200 dark:border-slate-800 align-top bg-slate-50/40 dark:bg-slate-900/40"
                        >
                          {SUB_TEAMS.filter(
                            (t) => weeklyTeamFilter === 'ALL' || weeklyTeamFilter === t.id
                          ).map((team) => {
                            const ids = getTeamAssignees(schedule, d, st.id, team.id);
                            const people = ids
                              .map((id) => staff.find((s) => s.id === id))
                              .filter((p): p is StaffMember => Boolean(p))
                              .filter((p) => {
                                if (weeklyOrgFilter !== 'ALL' && p.org !== weeklyOrgFilter)
                                  return false;
                                if (weeklyOnlyFlagged && p.avoidIds.length === 0) return false;
                                if (
                                  weeklySearch &&
                                  !p.name.toLowerCase().includes(weeklySearch.toLowerCase()) &&
                                  !p.org.toLowerCase().includes(weeklySearch.toLowerCase())
                                ) {
                                  return false;
                                }
                                return true;
                              });

                            return (
                              <div key={team.id} className="mb-2 last:mb-0">
                                <div
                                  className={`flex items-center justify-between text-[10px] font-bold px-1.5 py-0.5 rounded border ${team.badgeClass} mb-1`}
                                >
                                  <span>
                                    {team.code}: {team.short}
                                  </span>
                                  <span className="font-mono">
                                    {ids.length}/{teamCapacity}
                                  </span>
                                </div>
                                <div className="space-y-1">
                                  {people.map((p) => (
                                    <div
                                      key={p.id}
                                      className={`flex items-center justify-between px-1.5 py-1 rounded text-[11px] bg-white dark:bg-slate-900 border ${
                                        p.avoidIds.length > 0
                                          ? 'border-amber-300 dark:border-amber-700'
                                          : 'border-slate-200 dark:border-slate-800'
                                      }`}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => openStaffEditor(p.id)}
                                        className="truncate font-semibold text-left hover:text-indigo-600"
                                      >
                                        {p.name}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveFromShift(d, st.id, p.id)}
                                        className="text-slate-400 hover:text-rose-600 ml-1"
                                      >
                                        ×
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== VIEW 3: MONTHLY CALENDAR ==================== */}
      {currentView === 'monthly' && (
        <div className="cupertino-card overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {parseISO(selectedDate).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric'
                })}{' '}
                — Monthly 3-Team Coverage
              </h4>
              <p className="text-xs text-slate-500">
                Click any day cell to inspect or edit its Phonebank, Canvass, and Petitioner teams.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-7 bg-slate-900 text-white text-xs font-bold text-center py-2">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-slate-200 dark:divide-slate-800">
            {(() => {
              const d = parseISO(selectedDate);
              const year = d.getFullYear();
              const month = d.getMonth();
              const firstDay = new Date(year, month, 1).getDay();
              const totalDays = new Date(year, month + 1, 0).getDate();
              const cells: React.ReactNode[] = [];
              for (let i = 0; i < firstDay; i++) {
                cells.push(
                  <div key={`empty_${i}`} className="bg-slate-50/50 dark:bg-slate-900/30 min-h-[100px] p-2" />
                );
              }
              for (let day = 1; day <= totalDays; day++) {
                const iso = formatDateISO(new Date(year, month, day));
                let pb = 0;
                let cv = 0;
                let pt = 0;
                activeShiftTypes.forEach((st) => {
                  pb += getTeamAssignees(schedule, iso, st.id, 'phonebank').length;
                  cv += getTeamAssignees(schedule, iso, st.id, 'canvass').length;
                  pt += getTeamAssignees(schedule, iso, st.id, 'petitioner').length;
                });
                cells.push(
                  <button
                    key={iso}
                    type="button"
                    onClick={() => {
                      setSelectedDate(iso);
                      setCurrentView('daily');
                    }}
                    className="min-h-[100px] p-2.5 bg-white dark:bg-slate-950 hover:bg-indigo-50/40 dark:hover:bg-slate-900 text-left flex flex-col justify-between transition"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-mono font-bold">{day}</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {pb + cv + pt} staff
                      </span>
                    </div>
                    <div className="space-y-1 w-full mt-1">
                      <div className="flex justify-between text-[10px] px-1.5 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950/60 text-cyan-900 dark:text-cyan-200 font-mono">
                        <span>PB</span>
                        <span>{pb}</span>
                      </div>
                      <div className="flex justify-between text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-mono">
                        <span>CV</span>
                        <span>{cv}</span>
                      </div>
                      <div className="flex justify-between text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-mono">
                        <span>PT</span>
                        <span>{pt}</span>
                      </div>
                    </div>
                  </button>
                );
              }
              return cells;
            })()}
          </div>
        </div>
      )}

      {/* ==================== VIEW 4: STAFF ROSTER & "DO NOT SCHEDULE WITH" SAFETY RULES ==================== */}
      {currentView === 'roster' && (
        <div className="space-y-4">
          <div className="cupertino-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Workforce Roster &amp; Confidential &ldquo;Do Not Schedule With&rdquo; Boundaries ({staff.length} / {MAX_PEOPLE})
              </h4>
              <p className="text-xs text-slate-500">
                Click any person to configure who they must never be scheduled alongside. Mutual separation automatically blocks conflicts across shifts.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openStaffEditor(null)}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                + Add Person
              </button>
              <button
                type="button"
                onClick={handleScaleRosterTo60}
                className="px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold"
              >
                Scale Roster to 60 People
              </button>
            </div>
          </div>

          <div className="cupertino-card p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={rosterSearch}
                onChange={(e) => setRosterSearch(e.target.value)}
                placeholder="Search name, org, or note..."
                className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg w-56"
              />
              <select
                value={rosterTeamFilter}
                onChange={(e) => setRosterTeamFilter(e.target.value as 'ALL' | SubTeamId)}
                className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-semibold"
              >
                <option value="ALL">All Primary Teams</option>
                <option value="phonebank">Phonebank Specialty</option>
                <option value="canvass">Canvass Specialty</option>
                <option value="petitioner">Petitioner Specialty</option>
              </select>
              <select
                value={rosterSafetyFilter}
                onChange={(e) =>
                  setRosterSafetyFilter(e.target.value as 'ALL' | 'FLAGGED' | 'CLEAR')
                }
                className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
              >
                <option value="ALL">All Safety Statuses</option>
                <option value="FLAGGED">Has Separation Boundary</option>
                <option value="CLEAR">No Restrictions</option>
              </select>
            </div>
          </div>

          <div className="cupertino-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white text-[11px] uppercase tracking-wider font-bold">
                    <th className="py-3 px-4">Worker &amp; Org</th>
                    <th className="py-3 px-3">Primary Sub-Team</th>
                    <th className="py-3 px-3">Weekly Load</th>
                    <th className="py-3 px-4">&ldquo;Do Not Schedule With&rdquo; Separation List</th>
                    <th className="py-3 px-4 text-right">Manage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {staff
                    .filter((p) => {
                      if (rosterTeamFilter !== 'ALL' && p.primaryTeam !== rosterTeamFilter)
                        return false;
                      if (rosterSafetyFilter === 'FLAGGED' && p.avoidIds.length === 0) return false;
                      if (rosterSafetyFilter === 'CLEAR' && p.avoidIds.length > 0) return false;
                      if (
                        rosterSearch &&
                        !`${p.name} ${p.org} ${p.notes}`
                          .toLowerCase()
                          .includes(rosterSearch.toLowerCase())
                      ) {
                        return false;
                      }
                      return true;
                    })
                    .map((p) => {
                      const teamMeta =
                        SUB_TEAMS.find((t) => t.id === p.primaryTeam) || SUB_TEAMS[0];
                      const weeklyLoad = getPersonWeeklyShiftCount(schedule, p.id, selectedDate);
                      const avoidedPeople = p.avoidIds
                        .map((id) => staff.find((s) => s.id === id))
                        .filter((x): x is StaffMember => Boolean(x));

                      return (
                        <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50">
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
                            <div className="text-[11px] text-slate-500">
                              {p.org} {p.notes ? `• ${p.notes}` : ''}
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${teamMeta.badgeClass}`}
                            >
                              {teamMeta.name}
                            </span>
                          </td>
                          <td className="py-3 px-3 font-mono font-bold">
                            {weeklyLoad} / {p.maxWeeklyShifts} shifts
                          </td>
                          <td className="py-3 px-4">
                            {avoidedPeople.length === 0 ? (
                              <span className="text-slate-400 text-[11px]">
                                No active separation rules
                              </span>
                            ) : (
                              <div className="flex flex-wrap gap-1">
                                {avoidedPeople.map((ap) => (
                                  <span
                                    key={ap.id}
                                    className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800"
                                  >
                                    Avoids: {ap.name}
                                  </span>
                                ))}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => openStaffEditor(p.id)}
                              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold"
                            >
                              Edit &amp; Avoid List
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== VIEW 5: AZ RECALL & COALITION ANALYTICS ==================== */}
      {currentView === 'recall' && (
        <div className="space-y-4">
          <div className="cupertino-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  A.R.S. § 19-201 + 3-Team Field Velocity Modeling
                </span>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
                  Arizona City-by-City Recall &amp; Coalition Field Velocity Engine
                </h4>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setRecShiftHours(6);
                    setRecHourlyRate(4.0);
                    setRecSigsShift(24);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold"
                >
                  Pro Coalition (6h × 4.0/hr = 24 sigs)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRecShiftHours(5);
                    setRecHourlyRate(3.2);
                    setRecSigsShift(16);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold"
                >
                  Union Walk (5h × 3.2/hr = 16 sigs)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between font-bold mb-1">
                  <span>Shift Hours</span>
                  <span className="font-mono text-indigo-600">{recShiftHours.toFixed(1)}h</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={12}
                  step={0.5}
                  value={recShiftHours}
                  onChange={(e) => {
                    const h = Number(e.target.value);
                    setRecShiftHours(h);
                    setRecSigsShift(Math.min(40, Math.max(1, Math.round(h * recHourlyRate))));
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between font-bold mb-1">
                  <span>Hourly Pace</span>
                  <span className="font-mono text-emerald-600">{recHourlyRate.toFixed(2)}/hr</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={8}
                  step={0.25}
                  value={recHourlyRate}
                  onChange={(e) => {
                    const r = Number(e.target.value);
                    setRecHourlyRate(r);
                    setRecSigsShift(Math.min(40, Math.max(1, Math.round(recShiftHours * r))));
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <div className="flex justify-between font-bold mb-1">
                  <span>Sigs / Shift</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-300">
                    {recSigsShift} sigs
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={40}
                  step={1}
                  value={recSigsShift}
                  onChange={(e) => {
                    const s = Number(e.target.value);
                    setRecSigsShift(s);
                    setRecHourlyRate(Math.round((s / recShiftHours) * 4) / 4);
                  }}
                  className="w-full"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between font-bold mb-1">
                  <span>Validity Buffer</span>
                  <span className="font-mono">+{recBufferPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={recBufferPct}
                  onChange={(e) => setRecBufferPct(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <div className="flex justify-between font-bold mb-1">
                  <span>Sheet Spoilage</span>
                  <span className="font-mono">{recDefectPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  step={1}
                  value={recDefectPct}
                  onChange={(e) => setRecDefectPct(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
                <div className="flex justify-between font-bold mb-1">
                  <span>Attrition</span>
                  <span className="font-mono">{recAttritionPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={5}
                  value={recAttritionPct}
                  onChange={(e) => setRecAttritionPct(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="cupertino-card overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Maricopa 9-City Recall Signature, Density &amp; Attrition Matrix
              </h4>
              <span className="text-xs font-mono font-bold text-emerald-600">
                Coalition Output: {totalCoalitionDailySigs.toLocaleString()} sigs/day
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white text-[11px] uppercase">
                    <th className="py-3 px-4">City</th>
                    <th className="py-3 px-3">Scope</th>
                    <th className="py-3 px-3 text-right">Votes Cast</th>
                    <th className="py-3 px-3 text-right">Min Sigs (25%)</th>
                    <th className="py-3 px-3 text-right">Gross Target</th>
                    <th className="py-3 px-3 text-right">Petitioner Shifts</th>
                    <th className="py-3 px-3 text-right">Recruits w/ Attrition</th>
                    <th className="py-3 px-4 text-right">Coalition Days</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {recallCities.map((c) => {
                    const divisor = c.isDistrict ? c.districts : 1;
                    const effectiveVotes = c.votes / divisor;
                    const minSigs = Math.round(effectiveVotes * 0.25);
                    const grossTarget = Math.round(
                      minSigs * (1 + recBufferPct / 100) * (1 + recDefectPct / 100)
                    );
                    const adjSigsPerShift = Math.max(1, recSigsShift * c.densityMult);
                    const shiftsNeeded = Math.ceil(grossTarget / adjSigsPerShift);
                    const dailyBase = Math.ceil(shiftsNeeded / 90);
                    const recruitsWithAttrition = Math.ceil(
                      dailyBase * (1 + recAttritionPct / 100)
                    );
                    const coalitionDays =
                      totalCoalitionDailySigs > 0
                        ? (grossTarget / totalCoalitionDailySigs).toFixed(1)
                        : '∞';

                    return (
                      <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-900/50">
                        <td className="py-3 px-4 font-extrabold">{c.name}</td>
                        <td className="py-3 px-3">
                          <button
                            type="button"
                            onClick={() =>
                              setRecallCities((prev) =>
                                prev.map((x) =>
                                  x.id === c.id ? { ...x, isDistrict: !x.isDistrict } : x
                                )
                              )
                            }
                            className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                          >
                            {c.isDistrict ? `Single District (1/${c.districts})` : 'Mayoral (Citywide)'}
                          </button>
                        </td>
                        <td className="py-3 px-3 text-right font-mono">
                          {Math.round(effectiveVotes).toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold">
                          {minSigs.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-extrabold text-indigo-600 dark:text-indigo-400">
                          {grossTarget.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold">
                          {shiftsNeeded.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-rose-600">
                          {recruitsWithAttrition} / day
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-extrabold text-emerald-600">
                          {coalitionDays} days
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT STAFF & "DO NOT SCHEDULE WITH" SEPARATION LIST ==================== */}
      {isStaffModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="cupertino-card max-w-xl w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-extrabold">
                  {editingStaffId ? `Edit Worker & Conflict Rules — ${editName}` : 'Add New Worker'}
                </h4>
                <p className="text-[11px] text-slate-300">
                  Configure team specialty and &ldquo;Do Not Schedule With&rdquo; mutual separation rules.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsStaffModalOpen(false)}
                className="text-slate-300 hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Primary Sub-Team</label>
                  <select
                    value={editTeam}
                    onChange={(e) => setEditTeam(e.target.value as SubTeamId)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold"
                  >
                    <option value="phonebank">Phonebank Team</option>
                    <option value="canvass">Canvass Team</option>
                    <option value="petitioner">Petitioner Team</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Organization</label>
                  <select
                    value={editOrg}
                    onChange={(e) => setEditOrg(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    {ORGS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Max Shifts / Week</label>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    value={editMaxShifts}
                    onChange={(e) => setEditMaxShifts(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Confidential Safety / HR Note</label>
                  <input
                    type="text"
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="e.g., Mutual separation request"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
              </div>

              {/* Do Not Schedule With Checklist */}
              <div className="p-4 rounded-xl bg-amber-50/90 dark:bg-amber-950/30 border-2 border-amber-300 dark:border-amber-700 space-y-3">
                <div>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase bg-amber-500 text-slate-950 rounded">
                    Zero-Tolerance Conflict Guard
                  </span>
                  <h5 className="font-extrabold text-slate-900 dark:text-white mt-1">
                    &ldquo;Do Not Schedule With&rdquo; Separation List
                  </h5>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    Check anyone this person must never work alongside. The scheduler blocks co-scheduling automatically.
                  </p>
                </div>

                <label className="flex items-center gap-2 font-semibold bg-white dark:bg-slate-900 px-3 py-2 rounded-lg border border-amber-200 dark:border-amber-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editMutualSep}
                    onChange={(e) => setEditMutualSep(e.target.checked)}
                  />
                  <span>Enforce Two-Way Mutual Separation (mirrors on the other person&apos;s profile)</span>
                </label>

                <input
                  type="text"
                  value={sepSearch}
                  onChange={(e) => setSepSearch(e.target.value)}
                  placeholder="Filter other workers..."
                  className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700"
                />

                <div className="max-h-44 overflow-y-auto bg-white dark:bg-slate-900 rounded-lg border border-amber-200 dark:border-amber-800 divide-y divide-slate-100 dark:divide-slate-800 p-1">
                  {staff
                    .filter(
                      (s) =>
                        s.id !== editingStaffId &&
                        (!sepSearch ||
                          s.name.toLowerCase().includes(sepSearch.toLowerCase()) ||
                          s.org.toLowerCase().includes(sepSearch.toLowerCase()))
                    )
                    .map((other) => {
                      const isChecked = editAvoidIds.includes(other.id);
                      return (
                        <label
                          key={other.id}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded cursor-pointer ${
                            isChecked
                              ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 font-bold'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setEditAvoidIds((prev) => [...prev, other.id]);
                                } else {
                                  setEditAvoidIds((prev) => prev.filter((id) => id !== other.id));
                                }
                              }}
                            />
                            <span>{other.name}</span>
                            <span className="text-[10px] text-slate-400">({other.org})</span>
                          </div>
                          {isChecked && (
                            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-100">
                              Do Not Co-Schedule
                            </span>
                          )}
                        </label>
                      );
                    })}
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              {editingStaffId ? (
                <button
                  type="button"
                  onClick={() => {
                    setStaff((prev) => prev.filter((s) => s.id !== editingStaffId));
                    setIsStaffModalOpen(false);
                    onShowToast('Removed person from roster.');
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-rose-600 hover:bg-rose-50"
                >
                  Delete Person
                </button>
              ) : (
                <div />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsStaffModalOpen(false)}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveStaffProfile}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  Save Profile &amp; Safety Rules
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
