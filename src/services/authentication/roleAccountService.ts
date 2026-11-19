export type AppUserRole =
  | 'CITIZEN_GRAND_JUROR'
  | 'CITY_ADMIN'
  | 'MERCHANT_OWNER'
  | 'MERCHANT_EMPLOYEE'
  | 'SWORN_JUROR';

export interface UserAccountProfile {
  id: string;
  username: string;
  passwordPlain: string;
  displayName: string;
  handle: string;
  email: string;
  role: AppUserRole;
  roleBadgeLabel: string;
  homeCity: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
  socialRank: string;
  defaultWalletCoins: number;
  permissionsSummary: string[];
  organizationName?: string;
}

export interface MerchantEmployeeRecord {
  id: string;
  fullName: string;
  username: string;
  passwordPlain: string;
  merchantName: string;
  city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
  jobTitle: 'Cashier & Voucher Verifier' | 'Shift Manager' | 'Mutual Aid Dispatcher' | 'Kitchen / Barista Lead';
  dailyCoinGrantLimit: number;
  active: boolean;
  addedByHandle: string;
  createdAt: string;
}

export interface MunicipalIssuedVoucher {
  id: string;
  city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
  title: string;
  category: 'Transit & Ride' | 'Food & Grocery' | 'Utility & Pool/Yard' | 'Cultural & Education';
  valueCoins: number;
  recipientScope: string;
  issuedByHandle: string;
  voucherCode: string;
  issuedAt: string;
}

export const DEFAULT_USER_ACCOUNTS: UserAccountProfile[] = [
  {
    id: 'usr-brett',
    username: 'brett_mcmurdy',
    passwordPlain: 'unl-mesa-2026',
    displayName: 'Brett McMurdy',
    handle: '@brett_mcmurdy',
    email: 'hansdevconsult@gmail.com',
    role: 'CITIZEN_GRAND_JUROR',
    roleBadgeLabel: 'Founder · Grand Juror & Mediator',
    homeCity: 'Mesa, AZ',
    socialRank: 'R10',
    defaultWalletCoins: 350.5,
    permissionsSummary: [
      'Full access to Language, Voice, Braille/ASL, Mutual Aid, Calendar & Mesh Hub',
      'Sworn Mediator, Petit Jury & Grand Jury across Mesa, Tempe & Phoenix',
      'Can issue municipal vouchers, manage merchant employees & adjudicate disputes'
    ],
    organizationName: 'East Valley Mesh Enclave'
  },
  {
    id: 'usr-city-mesa',
    username: 'city_admin_mesa',
    passwordPlain: 'mesa-civic-gov',
    displayName: 'Hon. Valeria Soto (City of Mesa)',
    handle: '@mesa_city_clerk',
    email: 'civic.clerk@mesa.az.unl',
    role: 'CITY_ADMIN',
    roleBadgeLabel: 'Municipal Commissioner (Mesa / Tempe / PHX)',
    homeCity: 'Mesa, AZ',
    socialRank: 'R16',
    defaultWalletCoins: 1200.0,
    permissionsSummary: [
      'Issue official City Vouchers for Mesa, Tempe & Phoenix residents',
      'Approve & swear in Mediators, 12-Peer Petit Jurors & 24-Peer Grand Jurors',
      'Audit municipal escrow dispute dockets'
    ],
    organizationName: 'City of Mesa Civic Treasury'
  },
  {
    id: 'usr-merchant-rosa',
    username: 'merchant_rosa',
    passwordPlain: 'tamale-coop-48',
    displayName: 'Rosa Morales',
    handle: '@rosa_mesa_kitchen',
    email: 'rosa@mesatamalecoop.local',
    role: 'MERCHANT_OWNER',
    roleBadgeLabel: 'Merchant Owner (Mesa & Tempe)',
    homeCity: 'Mesa, AZ',
    socialRank: 'R12',
    defaultWalletCoins: 640.25,
    permissionsSummary: [
      'Add & manage storefront employees with credentials and coin limits',
      'Publish merchant goods & services across Mesa, Tempe & Phoenix',
      'Distribute daily walk-in customer Social Currency rewards'
    ],
    organizationName: 'Mesa Main St Tamale & Agua Fresca Co-op'
  },
  {
    id: 'usr-emp-carlos',
    username: 'emp_carlos_tempe',
    passwordPlain: 'mill-ave-roast',
    displayName: 'Carlos Mendez',
    handle: '@carlos_tempe_barista',
    email: 'carlos@millaveroasters.local',
    role: 'MERCHANT_EMPLOYEE',
    roleBadgeLabel: 'Merchant Employee · Shift Lead',
    homeCity: 'Tempe, AZ',
    socialRank: 'R9',
    defaultWalletCoins: 185.75,
    permissionsSummary: [
      'Redeem & verify customer QR vouchers at point of sale',
      'Hand out walk-in customer coins from storefront daily pool',
      'Coordinate local food & ride mutual aid pickups'
    ],
    organizationName: 'Tempe Mill Ave Espresso & Roasters'
  },
  {
    id: 'usr-juror-elena',
    username: 'juror_elena_rostova',
    passwordPlain: 'petit-jury-12',
    displayName: 'Dr. Elena Rostova',
    handle: '@elena_rostova_az',
    email: 'erostova@asu-tempe-jury.local',
    role: 'SWORN_JUROR',
    roleBadgeLabel: 'Sworn Petit & Grand Juror',
    homeCity: 'Tempe, AZ',
    socialRank: 'R14',
    defaultWalletCoins: 410.0,
    permissionsSummary: [
      'Deliberate and vote on Mesa, Tempe & Phoenix escrow transaction disputes',
      'Inspect cryptographic delivery & cold-chain evidence logs',
      'Earn fractional municipal jury stipends (+1.50 🪙 to +2.50 🪙)'
    ],
    organizationName: 'East Valley Civic Arbitration Panel'
  }
];

const INITIAL_MERCHANT_EMPLOYEES: MerchantEmployeeRecord[] = [
  {
    id: 'emp-101',
    fullName: 'Carlos Mendez',
    username: 'emp_carlos_tempe',
    passwordPlain: 'mill-ave-roast',
    merchantName: 'Tempe Mill Ave Espresso & Roasters',
    city: 'Tempe, AZ',
    jobTitle: 'Shift Manager',
    dailyCoinGrantLimit: 15,
    active: true,
    addedByHandle: '@rosa_mesa_kitchen',
    createdAt: '2026-10-15'
  },
  {
    id: 'emp-102',
    fullName: 'Lucia Hernandez',
    username: 'emp_lucia_mesa',
    passwordPlain: 'main-st-agua',
    merchantName: 'Mesa Main St Tamale & Agua Fresca Co-op',
    city: 'Mesa, AZ',
    jobTitle: 'Cashier & Voucher Verifier',
    dailyCoinGrantLimit: 10,
    active: true,
    addedByHandle: '@rosa_mesa_kitchen',
    createdAt: '2026-10-18'
  },
  {
    id: 'emp-103',
    fullName: 'Devon Brooks',
    username: 'emp_devon_phx',
    passwordPlain: 'roosevelt-solar',
    merchantName: 'Phoenix Roosevelt Row Mercado & Books',
    city: 'Phoenix, AZ',
    jobTitle: 'Mutual Aid Dispatcher',
    dailyCoinGrantLimit: 15,
    active: true,
    addedByHandle: '@brett_mcmurdy',
    createdAt: '2026-10-22'
  }
];

const INITIAL_MUNICIPAL_VOUCHERS: MunicipalIssuedVoucher[] = [
  {
    id: 'mun-v-1',
    city: 'Mesa, AZ',
    title: 'Downtown Mesa Farmer’s Market Fresh Produce Voucher',
    category: 'Food & Grocery',
    valueCoins: 15.0,
    recipientScope: 'All Mesa & East Valley Residents',
    issuedByHandle: '@mesa_city_clerk',
    voucherCode: 'MESA-FOOD-2026-A1',
    issuedAt: '2026-10-28'
  },
  {
    id: 'mun-v-2',
    city: 'Tempe, AZ',
    title: 'Valley Metro Light Rail & Mutual Aid Ride Pass',
    category: 'Transit & Ride',
    valueCoins: 12.5,
    recipientScope: 'Tempe Campus & Mill Ave Commuters',
    issuedByHandle: '@brett_mcmurdy',
    voucherCode: 'TEMPE-RIDE-2026-B4',
    issuedAt: '2026-10-29'
  },
  {
    id: 'mun-v-3',
    city: 'Phoenix, AZ',
    title: 'Phoenix Heat-Relief Pool & Senior Yard Care Grant',
    category: 'Utility & Pool/Yard',
    valueCoins: 20.0,
    recipientScope: 'Phoenix Metro Households',
    issuedByHandle: '@mesa_city_clerk',
    voucherCode: 'PHX-YARD-2026-C9',
    issuedAt: '2026-10-29'
  }
];

class RoleAccountService {
  private accounts: UserAccountProfile[] = [...DEFAULT_USER_ACCOUNTS];
  private currentAccount: UserAccountProfile | null = DEFAULT_USER_ACCOUNTS[0];
  private employees: MerchantEmployeeRecord[] = [...INITIAL_MERCHANT_EMPLOYEES];
  private municipalVouchers: MunicipalIssuedVoucher[] = [...INITIAL_MUNICIPAL_VOUCHERS];

  public getAccounts(): UserAccountProfile[] {
    return [...this.accounts];
  }

  public getCurrentAccount(): UserAccountProfile | null {
    return this.currentAccount;
  }

  public signIn(username: string, passwordPlain: string): {
    success: boolean;
    account?: UserAccountProfile;
    error?: string;
  } {
    const cleanUser = username.trim().toLowerCase().replace(/^@/, '');
    const match = this.accounts.find(
      (a) =>
        a.username.toLowerCase() === cleanUser &&
        a.passwordPlain === passwordPlain.trim()
    );
    if (!match) {
      return {
        success: false,
        error: 'Invalid username or password. Select any default role card below to auto-fill credentials.'
      };
    }
    this.currentAccount = match;
    return { success: true, account: match };
  }

  public signOut(): void {
    this.currentAccount = null;
  }

  public getEmployees(): MerchantEmployeeRecord[] {
    return [...this.employees];
  }

  public addMerchantEmployee(input: {
    fullName: string;
    username: string;
    passwordPlain: string;
    merchantName: string;
    city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
    jobTitle: MerchantEmployeeRecord['jobTitle'];
    dailyCoinGrantLimit: number;
  }): MerchantEmployeeRecord {
    const cleanUsername = input.username.trim().toLowerCase().replace(/\s+/g, '_');
    const newEmp: MerchantEmployeeRecord = {
      id: `emp-${Date.now().toString(36)}`,
      fullName: input.fullName.trim(),
      username: cleanUsername,
      passwordPlain: input.passwordPlain.trim() || 'store-pass-2026',
      merchantName: input.merchantName.trim(),
      city: input.city,
      jobTitle: input.jobTitle,
      dailyCoinGrantLimit: input.dailyCoinGrantLimit,
      active: true,
      addedByHandle: this.currentAccount?.handle || '@brett_mcmurdy',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    this.employees = [newEmp, ...this.employees];

    // Also register as a sign-inable MERCHANT_EMPLOYEE account
    const newAccount: UserAccountProfile = {
      id: `usr-${newEmp.id}`,
      username: newEmp.username,
      passwordPlain: newEmp.passwordPlain,
      displayName: newEmp.fullName,
      handle: `@${newEmp.username}`,
      email: `${newEmp.username}@merchant.local`,
      role: 'MERCHANT_EMPLOYEE',
      roleBadgeLabel: `Merchant Employee · ${newEmp.jobTitle}`,
      homeCity: newEmp.city,
      socialRank: 'R8',
      defaultWalletCoins: 120.0,
      permissionsSummary: [
        `Authorized employee at ${newEmp.merchantName} (${newEmp.city})`,
        `Daily walk-in customer grant allowance: ${newEmp.dailyCoinGrantLimit} 🪙/day`,
        'Can verify customer QR vouchers and fulfill Mutual Aid orders'
      ],
      organizationName: newEmp.merchantName
    };
    this.accounts = [...this.accounts, newAccount];

    return newEmp;
  }

  public toggleEmployeeActive(empId: string): MerchantEmployeeRecord | null {
    let updated: MerchantEmployeeRecord | null = null;
    this.employees = this.employees.map((e) => {
      if (e.id !== empId) return e;
      updated = { ...e, active: !e.active };
      return updated;
    });
    return updated;
  }

  public getMunicipalVouchers(city?: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ'): MunicipalIssuedVoucher[] {
    if (!city) return [...this.municipalVouchers];
    return this.municipalVouchers.filter((v) => v.city === city);
  }

  public issueMunicipalVoucher(input: {
    city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
    title: string;
    category: MunicipalIssuedVoucher['category'];
    valueCoins: number;
    recipientScope: string;
  }): MunicipalIssuedVoucher {
    const cityPrefix =
      input.city === 'Mesa, AZ' ? 'MESA' : input.city === 'Tempe, AZ' ? 'TEMPE' : 'PHX';
    const created: MunicipalIssuedVoucher = {
      id: `mun-v-${Date.now().toString(36)}`,
      city: input.city,
      title: input.title.trim(),
      category: input.category,
      valueCoins: input.valueCoins,
      recipientScope: input.recipientScope.trim() || `All ${input.city} Residents`,
      issuedByHandle: this.currentAccount?.handle || '@brett_mcmurdy',
      voucherCode: `${cityPrefix}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-2026`,
      issuedAt: new Date().toISOString().slice(0, 10)
    };
    this.municipalVouchers = [created, ...this.municipalVouchers];
    return created;
  }
}

export const roleAccountService = new RoleAccountService();
