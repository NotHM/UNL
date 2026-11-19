import { ValleyCityId } from '../civic-justice/cityDisputeService';

export type MutualAidCategory =
  | 'RIDE'
  | 'FOOD'
  | 'DISHES'
  | 'LAUNDRY'
  | 'LAWN'
  | 'POOL';

export interface MutualAidRequestItem {
  id: string;
  city: ValleyCityId;
  category: MutualAidCategory;
  title: string;
  requesterName: string;
  requesterHandle: string;
  languagePair: string;
  startLocation: string;
  endLocation?: string; // Used for RIDE (Start -> End) and FOOD (Pickup -> Dropoff)
  taskDetails: string;
  estimatedDuration: string;
  rewardCoins: number;
  status: 'Open' | 'Matched' | 'Completed';
  matchedWorkerName?: string;
  matchedWorkerHandle?: string;
  createdAt: string;
}

export interface JobSeekerProfile {
  id: string;
  name: string;
  handle: string;
  city: ValleyCityId;
  neighborhood: string;
  languages: string;
  cefrRank: string;
  skills: MutualAidCategory[];
  hourlyOrTaskRateLabel: string;
  completedJobs: number;
  rating: number;
  verifiedBiometric: boolean;
  availableNow: boolean;
}

export const MUTUAL_AID_CATEGORY_META: Record<
  MutualAidCategory,
  { label: string; icon: string; requiresRoute: boolean; defaultCoins: number }
> = {
  RIDE: {
    label: 'Ride Share (Start → End)',
    icon: 'fa-car-side',
    requiresRoute: true,
    defaultCoins: 12.5
  },
  FOOD: {
    label: 'Food & Grocery Delivery',
    icon: 'fa-bowl-food',
    requiresRoute: true,
    defaultCoins: 9.5
  },
  DISHES: {
    label: 'Dishes & Kitchen Reset',
    icon: 'fa-sink',
    requiresRoute: false,
    defaultCoins: 8.5
  },
  LAUNDRY: {
    label: 'Laundry (Wash, Dry & Fold)',
    icon: 'fa-shirt',
    requiresRoute: false,
    defaultCoins: 11.0
  },
  LAWN: {
    label: 'Lawn & Desert Yard Care',
    icon: 'fa-leaf',
    requiresRoute: false,
    defaultCoins: 22.0
  },
  POOL: {
    label: 'Pool Cleaning & Chemical Balance',
    icon: 'fa-water-ladder',
    requiresRoute: false,
    defaultCoins: 25.0
  }
};

const INITIAL_JOB_SEEKERS: JobSeekerProfile[] = [
  {
    id: 'seeker_brett',
    name: 'Brett McMurdy (You)',
    handle: '@brett_mcmurdy',
    city: 'Mesa',
    neighborhood: 'Downtown Mesa / Dobson Ranch',
    languages: 'EN (Native) · ES (B2)',
    cefrRank: 'R12',
    skills: ['RIDE', 'FOOD', 'POOL', 'LAWN', 'DISHES', 'LAUNDRY'],
    hourlyOrTaskRateLabel: '8.50 – 25.00 🪙 / task',
    completedJobs: 34,
    rating: 4.98,
    verifiedBiometric: true,
    availableNow: true
  },
  {
    id: 'seeker_1',
    name: 'Javier Morales',
    handle: '@javier_mesa_yard',
    city: 'Mesa',
    neighborhood: 'Fiesta District & Dobson Ranch, Mesa',
    languages: 'ES (Native) · EN (B1)',
    cefrRank: 'R10',
    skills: ['LAWN', 'POOL', 'RIDE'],
    hourlyOrTaskRateLabel: '15.00 – 25.00 🪙 / task',
    completedJobs: 62,
    rating: 4.95,
    verifiedBiometric: true,
    availableNow: true
  },
  {
    id: 'seeker_2',
    name: 'Lucia Fernandez',
    handle: '@lucia_tempe_care',
    city: 'Tempe',
    neighborhood: 'Maple-Ash & Mill Ave, Tempe',
    languages: 'ES (Native) · EN (B2)',
    cefrRank: 'R12',
    skills: ['DISHES', 'LAUNDRY', 'FOOD'],
    hourlyOrTaskRateLabel: '8.50 – 12.00 🪙 / task',
    completedJobs: 49,
    rating: 4.97,
    verifiedBiometric: true,
    availableNow: true
  },
  {
    id: 'seeker_3',
    name: 'Tariq Al-Mansoor',
    handle: '@tariq_tempe_rides',
    city: 'Tempe',
    neighborhood: 'Apache Blvd & ASU Campus, Tempe',
    languages: 'AR (Native) · EN (C1)',
    cefrRank: 'R14',
    skills: ['RIDE', 'FOOD', 'POOL'],
    hourlyOrTaskRateLabel: '10.00 – 25.00 🪙 / task',
    completedJobs: 81,
    rating: 4.99,
    verifiedBiometric: true,
    availableNow: true
  },
  {
    id: 'seeker_4',
    name: 'Marisol Vega',
    handle: '@marisol_phx_home',
    city: 'Phoenix',
    neighborhood: 'Roosevelt Row & Encanto, Phoenix',
    languages: 'ES (Native) · EN (B2)',
    cefrRank: 'R11',
    skills: ['DISHES', 'LAUNDRY', 'FOOD', 'LAWN'],
    hourlyOrTaskRateLabel: '9.00 – 22.00 🪙 / task',
    completedJobs: 53,
    rating: 4.94,
    verifiedBiometric: true,
    availableNow: true
  }
];

const INITIAL_MUTUAL_AID_REQUESTS: MutualAidRequestItem[] = [
  {
    id: 'req_mesa_ride_1',
    city: 'Mesa',
    category: 'RIDE',
    title: 'Medical Appointment Ride (Dobson Ranch → Banner Desert)',
    requesterName: 'Abuela Carmen Ortiz',
    requesterHandle: '@carmen_mesa',
    languagePair: 'ES ↔ EN',
    startLocation: '2044 S Dobson Rd, Dobson Ranch, Mesa, AZ',
    endLocation: 'Banner Desert Medical Center, 1400 S Dobson Rd, Mesa, AZ',
    taskDetails: 'Need a bilingual English/Spanish ride with walker space in trunk. Round-trip pickup at 10:30 AM.',
    estimatedDuration: '25 mins',
    rewardCoins: 12.5,
    status: 'Open',
    createdAt: '12m ago'
  },
  {
    id: 'req_mesa_pool_1',
    city: 'Mesa',
    category: 'POOL',
    title: 'Post-Monsoon Pool Skimming, Vacuum & Chlorine Check',
    requesterName: 'David & Sarah Miller',
    requesterHandle: '@miller_superstition_mesa',
    languagePair: 'EN ↔ ES',
    startLocation: '4810 E Baseline Rd, Superstition Springs, Mesa, AZ',
    taskDetails: '14,000-gallon backyard diving pool needs leaf skimming, wall brushing, basket cleanout, and pH/chlorine balance.',
    estimatedDuration: '1 hr 15 mins',
    rewardCoins: 25.0,
    status: 'Open',
    createdAt: '28m ago'
  },
  {
    id: 'req_tempe_food_1',
    city: 'Tempe',
    category: 'FOOD',
    title: 'Fresh Produce & Hot Meal Box Delivery',
    requesterName: 'Tempe Community Action Pantry',
    requesterHandle: '@tempe_pantry_coop',
    languagePair: 'EN ↔ ES',
    startLocation: 'Pickup: Escalante Community Garden, 2150 E Orange St, Tempe, AZ',
    endLocation: 'Dropoff: 940 S Mill Ave Apt 204, Tempe, AZ',
    taskDetails: 'Pick up 2 insulated family dinner boxes and fresh citrus bag and deliver to homebound family.',
    estimatedDuration: '20 mins',
    rewardCoins: 9.5,
    status: 'Open',
    createdAt: '35m ago'
  },
  {
    id: 'req_tempe_dishes_1',
    city: 'Tempe',
    category: 'DISHES',
    title: 'Evening Dishes, Pots & Kitchen Counter Reset',
    requesterName: 'Prof. Arthur Pendelton (Recovering from Shoulder Surgery)',
    requesterHandle: '@arthur_kiwanis_tempe',
    languagePair: 'EN ↔ FR',
    startLocation: '5215 S Mill Ave, Kiwanis Neighborhood, Tempe, AZ',
    taskDetails: 'Load dishwasher, hand-wash 4 cooking pots, wipe stove & counters while practicing conversational French or Spanish.',
    estimatedDuration: '45 mins',
    rewardCoins: 8.5,
    status: 'Open',
    createdAt: '1h ago'
  },
  {
    id: 'req_phx_laundry_1',
    city: 'Phoenix',
    category: 'LAUNDRY',
    title: '3 Loads Family Laundry — Wash, Dry & Fold',
    requesterName: 'Elena & Mateo Vargas',
    requesterHandle: '@vargas_roosevelt_phx',
    languagePair: 'ES ↔ EN',
    startLocation: '618 E Roosevelt St, Roosevelt Row, Phoenix, AZ',
    taskDetails: 'In-unit washer/dryer available. Wash, dry, and neatly fold 3 loads of kids & work clothes.',
    estimatedDuration: '1 hr 30 mins',
    rewardCoins: 11.5,
    status: 'Open',
    createdAt: '1h 15m ago'
  },
  {
    id: 'req_phx_lawn_1',
    city: 'Phoenix',
    category: 'LAWN',
    title: 'Bermuda Lawn Mow, Edge Trim & Desert Gravel Blowout',
    requesterName: 'Midtown Senior Cooperative',
    requesterHandle: '@midtown_coop_phx',
    languagePair: 'EN ↔ ES',
    startLocation: '3100 N Central Ave, Midtown, Phoenix, AZ',
    taskDetails: 'Front courtyard lawn mowing, palm frond pickup, and sidewalk edging. Electric mower & blower provided on site.',
    estimatedDuration: '1 hr 30 mins',
    rewardCoins: 22.0,
    status: 'Open',
    createdAt: '2h ago'
  }
];

class MutualAidService {
  private requests: MutualAidRequestItem[] = [...INITIAL_MUTUAL_AID_REQUESTS];
  private seekers: JobSeekerProfile[] = [...INITIAL_JOB_SEEKERS];

  public getRequests(): MutualAidRequestItem[] {
    return [...this.requests];
  }

  public getJobSeekers(): JobSeekerProfile[] {
    return [...this.seekers];
  }

  public createRequest(params: {
    city: ValleyCityId;
    category: MutualAidCategory;
    title: string;
    startLocation: string;
    endLocation?: string;
    taskDetails: string;
    estimatedDuration: string;
    rewardCoins: number;
    languagePair: string;
  }): MutualAidRequestItem {
    const newReq: MutualAidRequestItem = {
      id: `req_${Date.now()}`,
      city: params.city,
      category: params.category,
      title: params.title,
      requesterName: 'Brett McMurdy',
      requesterHandle: '@brett_mcmurdy',
      languagePair: params.languagePair || 'EN ↔ ES',
      startLocation: params.startLocation,
      endLocation: params.endLocation,
      taskDetails: params.taskDetails,
      estimatedDuration: params.estimatedDuration || '45 mins',
      rewardCoins: params.rewardCoins,
      status: 'Open',
      createdAt: 'Just now'
    };
    this.requests = [newReq, ...this.requests];
    return newReq;
  }

  public matchWorkerToRequest(
    requestId: string,
    worker: JobSeekerProfile
  ): MutualAidRequestItem | null {
    let updated: MutualAidRequestItem | null = null;
    this.requests = this.requests.map((r) => {
      if (r.id !== requestId) return r;
      updated = {
        ...r,
        status: 'Matched',
        matchedWorkerName: worker.name,
        matchedWorkerHandle: worker.handle
      };
      return updated;
    });
    return updated;
  }

  public completeRequestAndReleaseEscrow(requestId: string): MutualAidRequestItem | null {
    let completed: MutualAidRequestItem | null = null;
    this.requests = this.requests.map((r) => {
      if (r.id !== requestId) return r;
      completed = {
        ...r,
        status: 'Completed',
        matchedWorkerName: r.matchedWorkerName || 'Brett McMurdy (You)',
        matchedWorkerHandle: r.matchedWorkerHandle || '@brett_mcmurdy'
      };
      return completed;
    });
    return completed;
  }
}

export const mutualAidService = new MutualAidService();
