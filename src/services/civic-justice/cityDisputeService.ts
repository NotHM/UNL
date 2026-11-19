export type ValleyCityId = 'Mesa' | 'Tempe' | 'Phoenix';

export type CivicCourtRole = 'Mediator' | 'Petit Juror (12-Peer)' | 'Grand Juror (24-Peer)';

export interface UserCivicProfile {
  fullName: string;
  handle: string;
  email: string;
  primaryCity: ValleyCityId;
  activeCities: ValleyCityId[];
  cefrRank: string;
  languages: string[];
  enclaveVerified: boolean;
  approvedRolesByCity: Record<ValleyCityId, CivicCourtRole[]>;
  completedMediations: number;
  juryVotesCast: number;
  reputationScore: number;
}

export interface CivicOfficialMember {
  id: string;
  name: string;
  handle: string;
  city: ValleyCityId;
  neighborhood: string;
  requestedRole: CivicCourtRole;
  status: 'Approved' | 'Pending Approval';
  languages: string;
  cefrRank: string;
  casesResolved: number;
  endorsements: number;
}

export interface TransactionDisputeCase {
  caseId: string;
  city: ValleyCityId;
  neighborhood: string;
  stage: 'Mediation' | 'Petit Jury Trial' | 'Grand Jury Indictment' | 'Resolved';
  category:
    | 'Ride Share'
    | 'Food Delivery'
    | 'Pool Cleaning'
    | 'Lawn Care'
    | 'Laundry / Dishes'
    | 'Merchant Voucher';
  claimantName: string;
  claimantHandle: string;
  respondentName: string;
  respondentHandle: string;
  escrowAmountCoins: number;
  summary: string;
  evidenceSummary: string;
  assignedMediatorHandle?: string;
  juryVotesRelease: number;
  juryVotesRefund: number;
  juryVotesSplit: number;
  grandJurySlashVotes: number;
  resolutionOutcome?: string;
  stipendRewardCoins: number;
}

export interface CitySummaryMeta {
  id: ValleyCityId;
  fullName: string;
  county: string;
  corridors: string[];
  activeNodes: number;
  cityTreasuryCoins: number;
  activeMediatorsCount: number;
  empanelledJurorsCount: number;
  grandJurorsCount: number;
}

const INITIAL_USER_PROFILE: UserCivicProfile = {
  fullName: 'Brett McMurdy',
  handle: '@brett_mcmurdy',
  email: 'hansdevconsult@gmail.com',
  primaryCity: 'Mesa',
  activeCities: ['Mesa', 'Tempe', 'Phoenix'],
  cefrRank: 'R12 (B2)',
  languages: ['English (Native)', 'Spanish (B2)', 'French (A2)'],
  enclaveVerified: true,
  approvedRolesByCity: {
    Mesa: ['Mediator', 'Petit Juror (12-Peer)', 'Grand Juror (24-Peer)'],
    Tempe: ['Mediator', 'Petit Juror (12-Peer)'],
    Phoenix: ['Petit Juror (12-Peer)', 'Grand Juror (24-Peer)']
  },
  completedMediations: 14,
  juryVotesCast: 29,
  reputationScore: 99.4
};

const INITIAL_CITY_SUMMARIES: Record<ValleyCityId, CitySummaryMeta> = {
  Mesa: {
    id: 'Mesa',
    fullName: 'City of Mesa, AZ',
    county: 'Maricopa County · East Valley Hub',
    corridors: ['Downtown Mesa Main St', 'Dobson Ranch', 'Fiesta District', 'Superstition Springs'],
    activeNodes: 1420,
    cityTreasuryCoins: 48500.0,
    activeMediatorsCount: 18,
    empanelledJurorsCount: 144,
    grandJurorsCount: 24
  },
  Tempe: {
    id: 'Tempe',
    fullName: 'City of Tempe, AZ',
    county: 'Maricopa County · University & Lake Corridor',
    corridors: ['Mill Ave & ASU', 'Tempe Town Lake', 'Apache Blvd Light Rail', 'Kiwanis Park'],
    activeNodes: 1890,
    cityTreasuryCoins: 62400.0,
    activeMediatorsCount: 22,
    empanelledJurorsCount: 168,
    grandJurorsCount: 24
  },
  Phoenix: {
    id: 'Phoenix',
    fullName: 'City of Phoenix, AZ',
    county: 'Maricopa County · Metro Capital Hub',
    corridors: ['Roosevelt Row', 'Midtown Central', 'Camelback Corridor', 'Arcadia & South Mtn'],
    activeNodes: 4350,
    cityTreasuryCoins: 128900.0,
    activeMediatorsCount: 41,
    empanelledJurorsCount: 360,
    grandJurorsCount: 48
  }
};

const INITIAL_CIVIC_ROSTER: CivicOfficialMember[] = [
  {
    id: 'civ_brett_mesa',
    name: 'Brett McMurdy',
    handle: '@brett_mcmurdy',
    city: 'Mesa',
    neighborhood: 'Downtown Mesa / Dobson Corridor',
    requestedRole: 'Grand Juror (24-Peer)',
    status: 'Approved',
    languages: 'EN ↔ ES (B2)',
    cefrRank: 'R12',
    casesResolved: 43,
    endorsements: 38
  },
  {
    id: 'civ_1',
    name: 'Elena Valenzuela',
    handle: '@elena_mesa_az',
    city: 'Mesa',
    neighborhood: 'Dobson Ranch, Mesa',
    requestedRole: 'Mediator',
    status: 'Pending Approval',
    languages: 'ES ↔ EN (C1)',
    cefrRank: 'R15',
    casesResolved: 19,
    endorsements: 24
  },
  {
    id: 'civ_2',
    name: 'Marcus Vance',
    handle: '@marcus_fiesta_mesa',
    city: 'Mesa',
    neighborhood: 'Fiesta District, Mesa',
    requestedRole: 'Petit Juror (12-Peer)',
    status: 'Pending Approval',
    languages: 'EN ↔ ASL (B2)',
    cefrRank: 'R11',
    casesResolved: 8,
    endorsements: 15
  },
  {
    id: 'civ_3',
    name: 'Dr. Sofia Chen-Ramirez',
    handle: '@sofia_asu_tempe',
    city: 'Tempe',
    neighborhood: 'Mill Ave & ASU Campus, Tempe',
    requestedRole: 'Grand Juror (24-Peer)',
    status: 'Pending Approval',
    languages: 'ZH ↔ EN ↔ ES (C2)',
    cefrRank: 'R18',
    casesResolved: 31,
    endorsements: 42
  },
  {
    id: 'civ_4',
    name: 'Devon Al-Mansoor',
    handle: '@devon_kiwanis_tempe',
    city: 'Tempe',
    neighborhood: 'Kiwanis Park, Tempe',
    requestedRole: 'Mediator',
    status: 'Approved',
    languages: 'AR ↔ EN (B2)',
    cefrRank: 'R12',
    casesResolved: 22,
    endorsements: 27
  },
  {
    id: 'civ_5',
    name: 'Mateo Rivera',
    handle: '@mateo_roosevelt_phx',
    city: 'Phoenix',
    neighborhood: 'Roosevelt Row, Phoenix',
    requestedRole: 'Mediator',
    status: 'Pending Approval',
    languages: 'ES ↔ EN (C1)',
    cefrRank: 'R14',
    casesResolved: 16,
    endorsements: 21
  },
  {
    id: 'civ_6',
    name: 'Hannah Lindqvist',
    handle: '@hannah_midtown_phx',
    city: 'Phoenix',
    neighborhood: 'Midtown Central, Phoenix',
    requestedRole: 'Grand Juror (24-Peer)',
    status: 'Pending Approval',
    languages: 'EN ↔ FR ↔ ES (C1)',
    cefrRank: 'R16',
    casesResolved: 29,
    endorsements: 35
  }
];

const INITIAL_DISPUTE_CASES: TransactionDisputeCase[] = [
  {
    caseId: 'DISP-MESA-401',
    city: 'Mesa',
    neighborhood: 'Dobson Ranch, Mesa',
    stage: 'Mediation',
    category: 'Pool Cleaning',
    claimantName: 'Carlos Mendoza',
    claimantHandle: '@carlos_dobson_mesa',
    respondentName: 'Sonoran Pool & Tile Care',
    respondentHandle: '@sonoran_pool_mesa',
    escrowAmountCoins: 25.0,
    summary:
      'Homeowner states main skimmer basket and pH chemical balance were completed, but backwash filter step was skipped due to locked side gate.',
    evidenceSummary:
      'Time-stamped photo of locked gate at 09:15 + chlorine test strip reading 3.0 ppm.',
    assignedMediatorHandle: '@brett_mcmurdy',
    juryVotesRelease: 4,
    juryVotesRefund: 2,
    juryVotesSplit: 5,
    grandJurySlashVotes: 0,
    stipendRewardCoins: 2.5
  },
  {
    caseId: 'DISP-MESA-409',
    city: 'Mesa',
    neighborhood: 'Downtown Main St, Mesa',
    stage: 'Grand Jury Indictment',
    category: 'Merchant Voucher',
    claimantName: 'Mesa Community Coop',
    claimantHandle: '@mesa_mainst_coop',
    respondentName: 'Automated Bot Relay #44',
    respondentHandle: '@sybil_bot_44',
    escrowAmountCoins: 45.0,
    summary:
      'Suspected Sybil replay attack attempting to double-redeem 3 grocery mutual-aid vouchers within 40 seconds across two LoRa nodes.',
    evidenceSummary:
      'Identical Ed25519 nonce signature detected on Meshtastic LoRa #04 and BLE GATT gateway.',
    assignedMediatorHandle: '@brett_mcmurdy',
    juryVotesRelease: 0,
    juryVotesRefund: 12,
    juryVotesSplit: 0,
    grandJurySlashVotes: 19,
    stipendRewardCoins: 5.0
  },
  {
    caseId: 'DISP-TEMPE-218',
    city: 'Tempe',
    neighborhood: 'Mill Ave → Sky Harbor T4',
    stage: 'Petit Jury Trial',
    category: 'Ride Share',
    claimantName: 'Amina Patel (ASU Student)',
    claimantHandle: '@amina_asu_tempe',
    respondentName: 'Valley EV Ride Co-op',
    respondentHandle: '@valley_ev_tempe',
    escrowAmountCoins: 14.0,
    summary:
      'Ride Request Start: ASU Memorial Union, Tempe → End: PHX Sky Harbor Terminal 4. Driver arrived 18 minutes late due to University Dr streetcar construction.',
    evidenceSummary:
      'GPS mesh beacon log shows pickup at 14:23 instead of 14:05; passenger still made flight on time.',
    assignedMediatorHandle: '@devon_kiwanis_tempe',
    juryVotesRelease: 5,
    juryVotesRefund: 2,
    juryVotesSplit: 4,
    grandJurySlashVotes: 0,
    stipendRewardCoins: 3.0
  },
  {
    caseId: 'DISP-PHX-702',
    city: 'Phoenix',
    neighborhood: 'Roosevelt Row → Central High Corridor',
    stage: 'Mediation',
    category: 'Food Delivery',
    claimantName: 'Rosa Gutierrez',
    claimantHandle: '@rosa_central_phx',
    respondentName: 'Barrio Cafe Mutual Kitchen',
    respondentHandle: '@barrio_kitchen_phx',
    escrowAmountCoins: 12.0,
    summary:
      'Hot tamale & fresh produce box delivered to 714 N 3rd St, Phoenix, but 2 vegetarian meals were swapped forchicken.',
    evidenceSummary:
      'Encrypted delivery handoff photo + replacement offer from kitchen.',
    assignedMediatorHandle: '@brett_mcmurdy',
    juryVotesRelease: 3,
    juryVotesRefund: 3,
    juryVotesSplit: 5,
    grandJurySlashVotes: 0,
    stipendRewardCoins: 2.5
  }
];

class CityDisputeService {
  private userProfile: UserCivicProfile = { ...INITIAL_USER_PROFILE };
  private cities: Record<ValleyCityId, CitySummaryMeta> = { ...INITIAL_CITY_SUMMARIES };
  private roster: CivicOfficialMember[] = [...INITIAL_CIVIC_ROSTER];
  private disputes: TransactionDisputeCase[] = [...INITIAL_DISPUTE_CASES];

  public getUserProfile(): UserCivicProfile {
    return { ...this.userProfile };
  }

  public getCitySummaries(): Record<ValleyCityId, CitySummaryMeta> {
    return { ...this.cities };
  }

  public getRosterByCity(city: ValleyCityId): CivicOfficialMember[] {
    return this.roster.filter((m) => m.city === city);
  }

  public getDisputesByCity(city: ValleyCityId): TransactionDisputeCase[] {
    return this.disputes.filter((d) => d.city === city);
  }

  public approveOfficial(memberId: string): CivicOfficialMember | null {
    let approvedMember: CivicOfficialMember | null = null;
    this.roster = this.roster.map((m) => {
      if (m.id !== memberId) return m;
      approvedMember = {
        ...m,
        status: 'Approved',
        endorsements: m.endorsements + 1
      };
      return approvedMember;
    });

    if (approvedMember) {
      const c = (approvedMember as CivicOfficialMember).city;
      const role = (approvedMember as CivicOfficialMember).requestedRole;
      const cityMeta = this.cities[c];
      this.cities[c] = {
        ...cityMeta,
        activeMediatorsCount:
          role === 'Mediator' ? cityMeta.activeMediatorsCount + 1 : cityMeta.activeMediatorsCount,
        empanelledJurorsCount:
          role === 'Petit Juror (12-Peer)'
            ? cityMeta.empanelledJurorsCount + 1
            : cityMeta.empanelledJurorsCount,
        grandJurorsCount:
          role === 'Grand Juror (24-Peer)'
            ? cityMeta.grandJurorsCount + 1
            : cityMeta.grandJurorsCount
      };
    }

    return approvedMember;
  }

  public certifyUserInCityRole(city: ValleyCityId, role: CivicCourtRole): UserCivicProfile {
    const existing = this.userProfile.approvedRolesByCity[city] || [];
    if (!existing.includes(role)) {
      this.userProfile.approvedRolesByCity = {
        ...this.userProfile.approvedRolesByCity,
        [city]: [...existing, role]
      };
    }
    return { ...this.userProfile };
  }

  public adjudicateDispute(
    caseId: string,
    decision: 'MEDIATE_50_50_SPLIT' | 'JURY_RELEASE_TO_WORKER' | 'JURY_REFUND_REQUESTER' | 'GRAND_JURY_SLASH_SYBIL'
  ): TransactionDisputeCase | null {
    let updatedCase: TransactionDisputeCase | null = null;

    this.disputes = this.disputes.map((d) => {
      if (d.caseId !== caseId) return d;

      let outcomeText = '';
      if (decision === 'MEDIATE_50_50_SPLIT') {
        outcomeText = `Mediated by @brett_mcmurdy: 50/50 Fair Split (${(
          d.escrowAmountCoins / 2
        ).toFixed(2)} 🪙 each).`;
      } else if (decision === 'JURY_RELEASE_TO_WORKER') {
        outcomeText = `12-Peer Petit Jury Verdict: Released ${d.escrowAmountCoins.toFixed(
          2
        )} 🪙 to ${d.respondentHandle}.`;
      } else if (decision === 'JURY_REFUND_REQUESTER') {
        outcomeText = `12-Peer Petit Jury Verdict: Refunded ${d.escrowAmountCoins.toFixed(
          2
        )} 🪙 to ${d.claimantHandle}.`;
      } else {
        outcomeText = `24-Peer Grand Jury Indictment: Slashed ${d.escrowAmountCoins.toFixed(
          2
        )} 🪙 from ${d.respondentHandle} & burned Sybil rank.`;
      }

      updatedCase = {
        ...d,
        stage: 'Resolved',
        juryVotesRelease:
          decision === 'JURY_RELEASE_TO_WORKER' ? d.juryVotesRelease + 1 : d.juryVotesRelease,
        juryVotesRefund:
          decision === 'JURY_REFUND_REQUESTER' ? d.juryVotesRefund + 1 : d.juryVotesRefund,
        juryVotesSplit:
          decision === 'MEDIATE_50_50_SPLIT' ? d.juryVotesSplit + 1 : d.juryVotesSplit,
        grandJurySlashVotes:
          decision === 'GRAND_JURY_SLASH_SYBIL'
            ? d.grandJurySlashVotes + 1
            : d.grandJurySlashVotes,
        resolutionOutcome: outcomeText
      };
      return updatedCase;
    });

    if (updatedCase) {
      this.userProfile = {
        ...this.userProfile,
        completedMediations:
          decision === 'MEDIATE_50_50_SPLIT'
            ? this.userProfile.completedMediations + 1
            : this.userProfile.completedMediations,
        juryVotesCast: this.userProfile.juryVotesCast + 1
      };
    }

    return updatedCase;
  }
}

export const cityDisputeService = new CityDisputeService();
