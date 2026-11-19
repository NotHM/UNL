import React, { useState } from 'react';
import { RoleVoucherVerifier } from '../../components/RoleVoucherVerifier';
import { SafeShiftScheduler } from '../../components/SafeShiftScheduler';
import { MerchantServiceItem } from '../../data/unlStoreData';
import {
  MerchantEmployeeRecord,
  roleAccountService
} from '../../services/authentication/roleAccountService';
import { ValleyCityId } from '../../services/civic-justice/cityDisputeService';

export interface MerchantViewProps {
  merchantServices: MerchantServiceItem[];
  merchantDailyPool: number;
  socialRank: string;
  onHandOutCustomerCoins: () => void;
  onPublishService: (service: MerchantServiceItem) => void;
  onBookService: (providerName: string, priceCoins: number, title: string) => void;
  onOpenCityDisputes?: () => void;
  onExitMerchantView?: () => void;
  onShowToast?: (msg: string) => void;
}

const PRE_SEEDED_VALLEY_MERCHANTS: Array<MerchantServiceItem & { city: ValleyCityId }> = [
  {
    id: 'merch_mesa_1',
    city: 'Mesa',
    title: 'Main Street Taquería & Fresh Tortilla Co-op Pass',
    priceCoins: 14.0,
    address: '142 W Main St, Downtown Mesa, AZ 85201',
    socialLinks: '@mesa_mainst_taqueria • web: unl.org/mesa-tacos',
    providerName: 'Brett McMurdy & Familia Ortiz Storefront',
    verifiedRank: 'R12'
  },
  {
    id: 'merch_mesa_2',
    city: 'Mesa',
    title: 'Dobson Ranch Pool Supply & Water Testing Voucher',
    priceCoins: 20.0,
    address: '2055 S Dobson Rd, Mesa, AZ 85202',
    socialLinks: '@dobson_pool_supply • web: unl.org/mesa-pool',
    providerName: 'Sonoran Pool & Patio Cooperative',
    verifiedRank: 'R11'
  },
  {
    id: 'merch_tempe_1',
    city: 'Tempe',
    title: 'Mill Ave Roastery Espresso & Bilingual Study Pass',
    priceCoins: 8.5,
    address: '510 S Mill Ave, Tempe, AZ 85281',
    socialLinks: '@mill_ave_roastery • web: unl.org/tempe-coffee',
    providerName: 'Tempe Student & Neighbor Roasters',
    verifiedRank: 'R14'
  },
  {
    id: 'merch_phx_1',
    city: 'Phoenix',
    title: 'Roosevelt Row Artisan Mercado & Fresh Produce Box',
    priceCoins: 18.0,
    address: '714 N 3rd St, Roosevelt Row, Phoenix, AZ 85004',
    socialLinks: '@roosevelt_mercado_phx • web: unl.org/phx-mercado',
    providerName: 'Phoenix Central Mutual Aid Guild',
    verifiedRank: 'R15'
  }
];

export const MerchantView: React.FC<MerchantViewProps> = ({
  merchantServices,
  merchantDailyPool,
  socialRank,
  onHandOutCustomerCoins,
  onPublishService,
  onBookService,
  onOpenCityDisputes,
  onShowToast
}) => {
  const [merchantTab, setMerchantTab] = useState<'verify' | 'scheduler' | 'storefront'>('verify');
  const [selectedCity, setSelectedCity] = useState<'ALL' | ValleyCityId>('ALL');
  const [merchCity, setMerchCity] = useState<ValleyCityId>('Mesa');
  const [merchTitle, setMerchTitle] = useState<string>(
    'East Valley Bilingual Consultation & Local Guide (1 Hr)'
  );
  const [merchPrice, setMerchPrice] = useState<number>(15.0);
  const [merchAddress, setMerchAddress] = useState<string>(
    '120 W Main St, Downtown Mesa, AZ'
  );
  const [merchSocial, setMerchSocial] = useState<string>(
    '@brett_mcmurdy • hansdevconsult@gmail.com'
  );

  // Employee Roster & Add Employee Form State
  const [employees, setEmployees] = useState<MerchantEmployeeRecord[]>(() =>
    roleAccountService.getEmployees()
  );
  const [empFullName, setEmpFullName] = useState<string>('');
  const [empUsername, setEmpUsername] = useState<string>('');
  const [empPassword, setEmpPassword] = useState<string>('store-pass-2026');
  const [empMerchantName, setEmpMerchantName] = useState<string>(
    'Mesa Main St Tamale & Agua Fresca Co-op'
  );
  const [empCity, setEmpCity] = useState<'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ'>('Mesa, AZ');
  const [empJobTitle, setEmpJobTitle] =
    useState<MerchantEmployeeRecord['jobTitle']>('Cashier & Voucher Verifier');
  const [empDailyLimit, setEmpDailyLimit] = useState<number>(10);

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empFullName.trim() || !empUsername.trim()) return;
    const created = roleAccountService.addMerchantEmployee({
      fullName: empFullName,
      username: empUsername,
      passwordPlain: empPassword,
      merchantName: empMerchantName,
      city: empCity,
      jobTitle: empJobTitle,
      dailyCoinGrantLimit: empDailyLimit
    });
    setEmployees(roleAccountService.getEmployees());
    setEmpFullName('');
    setEmpUsername('');
    onShowToast?.(
      `👤 Added Merchant Employee ${created.fullName} (username: ${created.username} / password: ${created.passwordPlain})`
    );
  };

  const handleToggleEmployee = (empId: string) => {
    const updated = roleAccountService.toggleEmployeeActive(empId);
    setEmployees(roleAccountService.getEmployees());
    if (updated) {
      onShowToast?.(
        `${updated.active ? '✅ Activated' : '⏸️ Suspended'} employee ${updated.fullName}`
      );
    }
  };

  const combinedCatalog = [
    ...PRE_SEEDED_VALLEY_MERCHANTS,
    ...merchantServices.map((s) => ({
      ...s,
      city: (s.address.includes('Tempe')
        ? 'Tempe'
        : s.address.includes('Phoenix')
        ? 'Phoenix'
        : 'Mesa') as ValleyCityId
    }))
  ];

  const visibleMerchants =
    selectedCity === 'ALL'
      ? combinedCatalog
      : combinedCatalog.filter((m) => m.city === selectedCity);

  return (
    <section className="space-y-5 pb-12">
      {/* Focused Merchant Header & Mode Selector */}
      <div className="cupertino-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Merchant Verification &amp; SafeShift Staff Console · Mesa · Tempe · Phoenix
            </span>
            <h2 className="font-extrabold text-lg text-slate-900 dark:text-white mt-0.5">
              Verify Vouchers &amp; Roles · Schedule Staff Without Interpersonal Conflicts
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenCityDisputes && (
              <button
                type="button"
                onClick={onOpenCityDisputes}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                ⚖️ Switch to City Console
              </button>
            )}
          </div>
        </div>

        {/* Focused Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setMerchantTab('verify')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${
              merchantTab === 'verify'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <i className="fa-solid fa-qrcode text-[11px]"></i>
            <span>1. Verify Voucher &amp; Role (QR · BLE · F2A)</span>
          </button>

          <button
            type="button"
            onClick={() => setMerchantTab('scheduler')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${
              merchantTab === 'scheduler'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <i className="fa-solid fa-calendar-check text-[11px]"></i>
            <span>2. SafeShift Staff Scheduler (Avoid Conflicts)</span>
          </button>

          <button
            type="button"
            onClick={() => setMerchantTab('storefront')}
            className={`px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${
              merchantTab === 'storefront'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <i className="fa-solid fa-store text-[11px]"></i>
            <span>3. Storefront Catalog &amp; Employees ({employees.length})</span>
          </button>
        </div>

        {/* Daily Merchant Walk-In Pool */}
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <div className="font-bold text-emerald-900 dark:text-emerald-300">
              Daily Merchant Pool for Walk-In Customers:{' '}
              <span className="font-mono">{merchantDailyPool.toFixed(2)} / 15.00 🪙</span>
            </div>
            <p className="text-emerald-800/80 dark:text-emerald-400 mt-0.5">
              Authorized merchants &amp; storefront employees can reward walk-in customers paying in regular currency.
            </p>
          </div>
          <button
            type="button"
            onClick={onHandOutCustomerCoins}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs whitespace-nowrap"
          >
            Hand Out +5.00 🪙 to Walk-In Customer
          </button>
        </div>
      </div>

      {/* TAB 1: VERIFY VOUCHER & ROLE */}
      {merchantTab === 'verify' && (
        <RoleVoucherVerifier
          contextLabel="Merchant Point-of-Sale Verifier"
          onShowToast={(msg) => onShowToast?.(msg)}
        />
      )}

      {/* TAB 2: SAFESHIFT CONFLICT-AVOIDANCE STAFF SCHEDULER */}
      {merchantTab === 'scheduler' && (
        <SafeShiftScheduler
          mode="merchant"
          onShowToast={(msg) => onShowToast?.(msg)}
        />
      )}

      {/* TAB 3: STOREFRONT EMPLOYEES & CATALOG */}
      {merchantTab === 'storefront' && (
        <div className="cupertino-card p-6 space-y-5">
          {/* Merchant Employee Roster & Add Employee Manager */}
          <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60 space-y-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  👥 Storefront Employee Roster &amp; Role Provisioning
                </h3>
              <p className="text-slate-500 dark:text-slate-400">
                Add employees with default usernames and passwords so they can sign in, verify QR vouchers, and distribute daily customer coins.
              </p>
            </div>
            <span className="font-mono font-bold text-[11px] px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800">
              {employees.length} Active Staff Accounts
            </span>
          </div>

          <form
            onSubmit={handleAddEmployee}
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1"
          >
            <input
              type="text"
              value={empFullName}
              onChange={(e) => setEmpFullName(e.target.value)}
              placeholder="Employee Full Name (e.g., Sofia Reyes)"
              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold"
              required
            />
            <input
              type="text"
              value={empUsername}
              onChange={(e) => setEmpUsername(e.target.value)}
              placeholder="Login Username (e.g., emp_sofia_mesa)"
              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono font-bold"
              required
            />
            <input
              type="text"
              value={empPassword}
              onChange={(e) => setEmpPassword(e.target.value)}
              placeholder="Default Password"
              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono font-bold"
              required
            />
            <input
              type="text"
              value={empMerchantName}
              onChange={(e) => setEmpMerchantName(e.target.value)}
              placeholder="Storefront Business Name"
              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold"
            />
            <select
              value={empCity}
              onChange={(e) =>
                setEmpCity(e.target.value as 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ')
              }
              className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold"
            >
              <option value="Mesa, AZ">Mesa, AZ</option>
              <option value="Tempe, AZ">Tempe, AZ</option>
              <option value="Phoenix, AZ">Phoenix, AZ</option>
            </select>
            <div className="flex items-center gap-2">
              <select
                value={empJobTitle}
                onChange={(e) =>
                  setEmpJobTitle(e.target.value as MerchantEmployeeRecord['jobTitle'])
                }
                className="flex-1 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold"
              >
                <option value="Cashier & Voucher Verifier">Cashier &amp; Voucher Verifier</option>
                <option value="Shift Manager">Shift Manager</option>
                <option value="Mutual Aid Dispatcher">Mutual Aid Dispatcher</option>
                <option value="Kitchen / Barista Lead">Kitchen / Barista Lead</option>
              </select>
              <input
                type="number"
                min={5}
                max={50}
                value={empDailyLimit}
                onChange={(e) => setEmpDailyLimit(Number(e.target.value))}
                className="w-16 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono font-bold"
                title="Daily Coin Allowance"
              />
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs transition"
              >
                + Add Storefront Employee &amp; Create Login Credentials
              </button>
            </div>
          </form>

          {/* Employee List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
            {employees.map((emp) => (
              <div
                key={emp.id}
                className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-black text-slate-900 dark:text-white">
                      {emp.fullName}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        emp.active
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {emp.active ? 'ACTIVE' : 'PAUSED'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {emp.jobTitle} · {emp.city}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {emp.merchantName}
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-700 dark:text-slate-300">
                    user: <strong>{emp.username}</strong> · pass: <strong>{emp.passwordPlain}</strong>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 dark:border-slate-800">
                  <span className="font-mono text-[10px] text-slate-500">
                    Allowance: {emp.dailyCoinGrantLimit} 🪙/day
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleEmployee(emp.id)}
                    className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {emp.active ? 'Suspend' : 'Activate'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Publish New Merchant Item */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
          <h3 className="font-bold text-slate-800 dark:text-slate-200">
            Publish Storefront Item or Local Service (Mesa, Tempe, Phoenix)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              value={merchCity}
              onChange={(e) => {
                const c = e.target.value as ValleyCityId;
                setMerchCity(c);
                setMerchAddress(
                  c === 'Mesa'
                    ? '120 W Main St, Downtown Mesa, AZ'
                    : c === 'Tempe'
                    ? '510 S Mill Ave, Tempe, AZ'
                    : '714 N 3rd St, Roosevelt Row, Phoenix, AZ'
                );
              }}
              className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
            >
              <option value="Mesa">City of Mesa, AZ</option>
              <option value="Tempe">City of Tempe, AZ</option>
              <option value="Phoenix">City of Phoenix, AZ</option>
            </select>
            <input
              type="text"
              value={merchTitle}
              onChange={(e) => setMerchTitle(e.target.value)}
              placeholder="Service / Item Title"
              className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
            />
            <input
              type="number"
              step="0.5"
              value={merchPrice}
              onChange={(e) => setMerchPrice(Number(e.target.value))}
              placeholder="Price in 🪙"
              className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-bold"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={merchAddress}
              onChange={(e) => setMerchAddress(e.target.value)}
              placeholder="Physical Business Address"
              className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
            <input
              type="text"
              value={merchSocial}
              onChange={(e) => setMerchSocial(e.target.value)}
              placeholder="Contact / Web Links"
              className="w-full px-3.5 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (!merchTitle.trim()) return;
                onPublishService({
                  id: `srv_${Date.now()}`,
                  title: merchTitle,
                  priceCoins: merchPrice || 10,
                  address: `${merchAddress} (${merchCity})`,
                  socialLinks: merchSocial,
                  providerName: 'Brett McMurdy Storefront',
                  verifiedRank: socialRank
                });
              }}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs"
            >
              Publish to {merchCity} Storefront Directory
            </button>
          </div>
        </div>

        {/* City Filter & Storefront Listings */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold">
            {(['ALL', 'Mesa', 'Tempe', 'Phoenix'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  selectedCity === c
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {c === 'ALL' ? `All Metro (${combinedCatalog.length})` : c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleMerchants.map((srv) => (
            <div
              key={srv.id}
              className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center justify-between text-slate-500 text-[11px]">
                  <span>City of {srv.city}</span>
                  <span className="font-mono">Verified {srv.verifiedRank}</span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                  {srv.title}
                </div>
                <p className="text-slate-500 mt-1">{srv.address}</p>
                <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                  Provider: <strong>{srv.providerName}</strong>
                </p>
                <p className="font-mono text-[11px] text-blue-600 dark:text-blue-400 mt-0.5">
                  {srv.socialLinks}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800">
                <span className="text-[11px] text-slate-500">
                  Protected by {srv.city} Mediator &amp; Jury Escrow
                </span>
                <button
                  type="button"
                  onClick={() => onBookService(srv.providerName, srv.priceCoins, srv.title)}
                  className="px-4 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs font-mono whitespace-nowrap"
                >
                  Purchase ({srv.priceCoins.toFixed(2)} 🪙)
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

