import React, { useState } from 'react';
import {
  BrowserCdnTier,
  CAPACITOR_CONFIG_FILES,
  CEFR_QUIZ_BANKS,
  HubChannelItem,
  LedgerTransactionRow,
  PARTNER_LOCATIONS,
  PendingTransaction,
  PPP_TABLE_BENCHMARKS,
  VoucherItem
} from '../data/unlStoreData';
import { LANGUAGES } from '../data/unlEngine';
import { phononSpeechEngine } from '../services/phononEngine';
import { FingerprintAuthModal } from './FingerprintAuthModal';

export type ActiveModalType =
  | null
  | 'socialWallet'
  | 'biometricGate'
  | 'tablePricing'
  | 'partnerMap'
  | 'walletRules'
  | 'meshEye'
  | 'engineConfig'
  | 'fullChat'
  | 'cefrQuiz'
  | 'addContact';

interface UnlModalsProps {
  activeModal: ActiveModalType;
  onClose: () => void;
  walletBalance: number;
  duressMode: boolean;
  onToggleDuress: (val: boolean) => void;
  clearanceTier: 'hardware' | 'pin';
  onSetClearanceTier: (tier: 'hardware' | 'pin') => void;
  socialRank: string;
  onSlashRank: () => void;
  pendingTxns: PendingTransaction[];
  onResolvePendingTxn: (id: string, action: 'approved_webauthn' | 'approved_pin' | 'slashed') => void;
  vouchers: VoucherItem[];
  onMintVoucher: (voucherId: string) => void;
  onRedeemVoucher: (voucherId: string) => void;
  onSendCoinsP2P: (recipient: string, amount: number, memo: string) => void;
  ledgerRows: LedgerTransactionRow[];
  cdnTiers: BrowserCdnTier[];
  onRelayCdnChunk: (tierNumber: number) => void;
  activeMeshProtocol: string;
  onSelectMeshProtocol: (proto: string) => void;
  hubChannels: HubChannelItem[];
  onSendChatMessage: (channelId: string, msgText: string) => void;
  onReferContact: (name: string, handle: string, lang: string) => void;
  activeQuizLevel: string;
  onCompleteQuiz: (level: string, score: number, total: number) => void;
  onOpenModal: (m: ActiveModalType) => void;
  onShowToast: (msg: string) => void;
}

export const UnlModals: React.FC<UnlModalsProps> = ({
  activeModal,
  onClose,
  walletBalance,
  duressMode,
  onToggleDuress,
  clearanceTier,
  onSetClearanceTier,
  socialRank,
  onSlashRank,
  pendingTxns,
  onResolvePendingTxn,
  vouchers,
  onMintVoucher,
  onRedeemVoucher,
  onSendCoinsP2P,
  ledgerRows,
  cdnTiers,
  onRelayCdnChunk,
  activeMeshProtocol,
  onSelectMeshProtocol,
  hubChannels,
  onSendChatMessage,
  onReferContact,
  activeQuizLevel,
  onCompleteQuiz,
  onOpenModal,
  onShowToast
}) => {
  const [walletTab, setWalletTab] = useState<'inbox' | 'vouchers' | 'send'>('inbox');
  const [p2pRecipient, setP2pRecipient] = useState('@maria_escobar');
  const [p2pAmount, setP2pAmount] = useState(15);
  const [p2pMemo, setP2pMemo] = useState('Spanish tutoring & tapas exchange');

  const [tableTab, setTableTab] = useState<'ppp' | 'ledger'>('ppp');
  const [ledgerSearch, setLedgerSearch] = useState('');

  const [mapCategory, setMapCategory] = useState<string>('All');
  const [selectedVoucherQr, setSelectedVoucherQr] = useState<string | null>(null);

  const [engineTab, setEngineTab] = useState<'capacitor' | 'voices'>('capacitor');
  const [capFileKey, setCapFileKey] = useState<keyof typeof CAPACITOR_CONFIG_FILES>('capacitor.config.ts');
  const [capBuildStatus, setCapBuildStatus] = useState<string>(
    'Ready to bundle dist/ + 4 WASM modules into Android APK & iOS IPA.'
  );

  const [selectedChatId, setSelectedChatId] = useState<string>(hubChannels[0]?.id || 'ch_1');
  const [chatInput, setChatInput] = useState('');
  const [inVoiceCall, setInVoiceCall] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactHandle, setContactHandle] = useState('');
  const [contactLang, setContactLang] = useState('ES');

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!activeModal) return null;

  const displayedBalance = duressMode ? 45 : walletBalance;

  // ==================== 1. SOCIAL WALLET MODAL ====================
  if (activeModal === 'socialWallet') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
        <div className="sunny-outer-card w-full max-w-lg p-5 space-y-4 max-h-[92vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl sunny-pill-btn flex items-center justify-center font-black text-sm shadow-sm">
                UN
              </div>
              <div>
                <h3 className="font-extrabold text-base leading-tight">Brett McMurdy</h3>
                <p className="text-[11px] font-mono text-amber-800 dark:text-amber-400">
                  ID: unl_user_8f92a1b0 · {clearanceTier === 'hardware' ? 'WebAuthn 1.0×' : 'PIN 0.5×'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
          </div>

          {/* Hero Balance Card */}
          <div className="wallet-hero-gradient rounded-3xl p-5 text-slate-950 shadow-md space-y-3">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span>SOCIAL WALLET BALANCE {duressMode ? '(DECOY VIEW)' : ''}</span>
              <button
                type="button"
                onClick={() => onOpenModal('walletRules')}
                className="underline hover:opacity-80"
              >
                View Rules &amp; Limits
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black tracking-tight font-mono">{displayedBalance}</span>
              <span className="coin-disc scale-125 mx-0.5"></span>
              <span className="text-lg font-black">UNL Credits</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-950/15 text-xs font-extrabold">
              <span>Social Rank: {socialRank}</span>
              <span>Daily Cap: 25 / 50 🪙</span>
              <span>Ceiling: 5,000 🪙</span>
            </div>
          </div>

          {/* Segmented Wallet Sub-Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 sunny-inner-box text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setWalletTab('inbox')}
              className={`py-2 px-2 rounded-xl transition whitespace-nowrap ${
                walletTab === 'inbox'
                  ? 'sunny-pill-btn shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-amber-100/50'
              }`}
            >
              Inbox ({pendingTxns.filter((t) => t.status === 'pending').length})
            </button>
            <button
              type="button"
              onClick={() => setWalletTab('vouchers')}
              className={`py-2 px-2 rounded-xl transition whitespace-nowrap ${
                walletTab === 'vouchers'
                  ? 'sunny-pill-btn shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-amber-100/50'
              }`}
            >
              Vouchers ({vouchers.reduce((acc, v) => acc + v.ownedCount, 0)})
            </button>
            <button
              type="button"
              onClick={() => setWalletTab('send')}
              className={`py-2 px-2 rounded-xl transition whitespace-nowrap ${
                walletTab === 'send'
                  ? 'sunny-pill-btn shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-amber-100/50'
              }`}
            >
              Send / Map
            </button>
          </div>

          {/* Sub-Tab 1: Pending Transaction Inbox & Slashing */}
          {walletTab === 'inbox' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold text-slate-700 dark:text-slate-200">
                  Pending Mesh Claims (WebAuthn 1.0× vs PIN 0.5× vs Slashing)
                </span>
              </div>
              {pendingTxns.map((tx) => (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-extrabold text-slate-900 dark:text-slate-100">
                        {tx.sender} <span className="font-mono text-slate-500">{tx.senderHandle}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5">{tx.description}</p>
                    </div>
                    <span className="font-mono font-black text-sm text-amber-800 dark:text-amber-300 shrink-0">
                      +{tx.amount} 🪙
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-slate-500">
                    <span>{tx.meshProtocol}</span>
                    <span>·</span>
                    <span>ZKP: {tx.zkpHash}</span>
                    <span>·</span>
                    <span>{tx.timestamp}</span>
                  </div>

                  {tx.riskFlag && (
                    <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-[11px] font-bold">
                      ⚠️ {tx.riskFlag}
                    </div>
                  )}

                  {tx.status === 'pending' ? (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onResolvePendingTxn(tx.id, 'approved_webauthn')}
                        className="px-3 py-1.5 rounded-xl sunny-pill-btn text-[11px] whitespace-nowrap"
                      >
                        🔐 WebAuthn (1.0× = +{tx.amount} 🪙)
                      </button>
                      <button
                        type="button"
                        onClick={() => onResolvePendingTxn(tx.id, 'approved_pin')}
                        className="px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-[11px] whitespace-nowrap"
                      >
                        🔢 PIN (0.5× = +{Math.round(tx.amount * 0.5)} 🪙)
                      </button>
                      <button
                        type="button"
                        onClick={() => onResolvePendingTxn(tx.id, 'slashed')}
                        className="px-2.5 py-1.5 rounded-xl bg-rose-600 text-white font-extrabold text-[11px] whitespace-nowrap"
                      >
                        ⚡ Dispute &amp; Slash
                      </button>
                    </div>
                  ) : (
                    <div className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                      {tx.status === 'approved_webauthn' && '✓ Approved via Hardware WebAuthn (1.0× Full Credit)'}
                      {tx.status === 'approved_pin' && '✓ Approved via Software PIN (0.5× Credit)'}
                      {tx.status === 'slashed' && '⚡ Slashed & Burned — Fraudulent Node Penalized'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Sub-Tab 2: Transferable Vouchers */}
          {walletTab === 'vouchers' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold">Transferable Mutual Aid &amp; Partner Vouchers</span>
                <button
                  type="button"
                  onClick={() => onOpenModal('partnerMap')}
                  className="text-amber-800 dark:text-amber-300 underline font-extrabold"
                >
                  📍 Open Partner Map
                </button>
              </div>

              {selectedVoucherQr && (
                <div className="sunny-inner-box p-3 text-center space-y-1.5">
                  <div className="text-[11px] font-extrabold text-amber-900 dark:text-amber-300">
                    QR / NFC Offline Redemption Token Ready
                  </div>
                  <div className="font-mono text-sm font-black tracking-widest bg-white dark:bg-slate-900 py-2 px-3 rounded-xl border border-amber-300">
                    {selectedVoucherQr}
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Present to Merchant or encode into a Steganography PNG for offline mesh transfer.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {vouchers.map((v) => (
                  <div
                    key={v.id}
                    className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{v.icon}</span>
                      <div>
                        <div className="font-extrabold text-slate-900 dark:text-slate-100">
                          {v.category}: {v.title}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {v.partnerName} · {v.fiatDiscountEquiv}
                        </div>
                        <div className="text-[11px] font-mono font-bold text-amber-800 dark:text-amber-300 mt-0.5">
                          Cost: {v.costCoins} 🪙 · Owned: {v.ownedCount}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onMintVoucher(v.id)}
                        className="px-3 py-1.5 rounded-xl sunny-pill-btn text-[11px] whitespace-nowrap"
                      >
                        Mint ({v.costCoins} 🪙)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVoucherQr(v.qrCodeToken);
                          onRedeemVoucher(v.id);
                        }}
                        className="px-3 py-1 rounded-xl sunny-inner-box font-bold text-[11px] whitespace-nowrap"
                      >
                        QR / Redeem
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub-Tab 3: P2P Transfer & Partner Map Link */}
          {walletTab === 'send' && (
            <div className="sunny-inner-box p-4 space-y-3 text-xs">
              <h4 className="font-extrabold text-slate-800 dark:text-slate-100">
                Send UNL Credits Over Mesh (Zero-Fee P2P)
              </h4>
              <div className="space-y-2">
                <label className="block font-bold text-slate-600 dark:text-slate-300">
                  Recipient Mesh Handle or DID
                  <input
                    type="text"
                    value={p2pRecipient}
                    onChange={(e) => setP2pRecipient(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 font-mono"
                  />
                </label>
                <label className="block font-bold text-slate-600 dark:text-slate-300">
                  Amount (🪙)
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={p2pAmount}
                    onChange={(e) => setP2pAmount(Number(e.target.value))}
                    className="mt-1 w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 font-mono font-bold"
                  />
                </label>
                <label className="block font-bold text-slate-600 dark:text-slate-300">
                  Service / Mutual Aid Memo
                  <input
                    type="text"
                    value={p2pMemo}
                    onChange={(e) => setP2pMemo(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700"
                  />
                </label>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onSendCoinsP2P(p2pRecipient, p2pAmount, p2pMemo)}
                  className="flex-1 sunny-pill-btn py-2.5 rounded-xl text-xs"
                >
                  Sign &amp; Send {p2pAmount} 🪙
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('partnerMap')}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-amber-300 font-bold text-xs whitespace-nowrap"
                >
                  📍 Partner Map
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-2xl sunny-inner-box font-extrabold text-xs hover:bg-amber-100"
          >
            Close Social Wallet
          </button>
        </div>
      </div>
    );
  }

  // ==================== 2. SECTIONED BIOMETRIC & CLEARANCE GATE MODAL ====================
  if (activeModal === 'biometricGate') {
    return (
      <FingerprintAuthModal
        isOpen={true}
        onClose={onClose}
        clearanceTier={clearanceTier}
        duressMode={duressMode}
        socialRank={socialRank}
        onSetClearanceTier={onSetClearanceTier}
        onToggleDuress={onToggleDuress}
        onSlashRank={onSlashRank}
        onShowToast={onShowToast}
      />
    );
  }

  // ==================== 3. "THE TABLE" (PPP & 100-TXN LEDGER) MODAL ====================
  if (activeModal === 'tablePricing') {
    const filteredLedger = ledgerRows.filter(
      (r) =>
        r.txId.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
        r.fromNode.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
        r.toNode.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
        r.category.toLowerCase().includes(ledgerSearch.toLowerCase())
    );

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
        <div className="sunny-outer-card w-full max-w-3xl p-5 space-y-4 max-h-[92vh] overflow-y-auto">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-extrabold text-base">
                📊 &ldquo;THE TABLE&rdquo; — Relative Purchasing Power Parity &amp; 100-Txn Ledger
              </h3>
              <p className="text-xs text-slate-500">
                1,000 🪙 per active worldwide user · 0.00% net dilution · Real-world mutual aid parity.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-2 p-1 sunny-inner-box text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setTableTab('ppp')}
              className={`flex-1 py-2 rounded-xl transition ${
                tableTab === 'ppp' ? 'sunny-pill-btn' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Global PPP Benchmarks (6 Essential Anchors)
            </button>
            <button
              type="button"
              onClick={() => setTableTab('ledger')}
              className={`flex-1 py-2 rounded-xl transition ${
                tableTab === 'ledger' ? 'sunny-pill-btn' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              100-Transaction Mesh Ledger ({ledgerRows.length} Txns)
            </button>
          </div>

          {tableTab === 'ppp' ? (
            <div className="overflow-x-auto sunny-inner-box p-3">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-amber-300/80 dark:border-slate-700 text-[11px] text-slate-500">
                    <th className="py-2 px-2">Essential Basket Item</th>
                    <th className="py-2 px-2 font-mono">UNL Anchor</th>
                    <th className="py-2 px-2 font-mono">Geneva (USD)</th>
                    <th className="py-2 px-2 font-mono">Sevilla (EUR)</th>
                    <th className="py-2 px-2 font-mono">Kyiv (UAH)</th>
                    <th className="py-2 px-2 font-mono">Seoul (KRW)</th>
                    <th className="py-2 px-2 font-mono">Cairo (EGP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-200/60 dark:divide-slate-800">
                  {PPP_TABLE_BENCHMARKS.map((row) => (
                    <tr key={row.item} className="hover:bg-amber-100/40 dark:hover:bg-slate-800/50">
                      <td className="py-2.5 px-2 font-bold">
                        {row.item}
                        <span className="block text-[10px] font-normal text-slate-500">{row.pppNotes}</span>
                      </td>
                      <td className="py-2.5 px-2 font-mono font-black text-amber-900 dark:text-amber-300 whitespace-nowrap">
                        {row.unlAnchorCoins} 🪙
                      </td>
                      <td className="py-2.5 px-2 font-mono">{row.genevaUsd}</td>
                      <td className="py-2.5 px-2 font-mono">{row.sevillaEur}</td>
                      <td className="py-2.5 px-2 font-mono">{row.kyivUah}</td>
                      <td className="py-2.5 px-2 font-mono">{row.seoulKrw}</td>
                      <td className="py-2.5 px-2 font-mono">{row.cairoEgp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-2.5">
              <input
                type="text"
                value={ledgerSearch}
                onChange={(e) => setLedgerSearch(e.target.value)}
                placeholder="Search 100-Txn Ledger by TxID, @handle, voucher category, or ZKP tier..."
                className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-700 text-xs"
              />
              <div className="max-h-72 overflow-y-auto sunny-inner-box p-2.5 divide-y divide-amber-200/60 dark:divide-slate-800 text-xs">
                {filteredLedger.map((tx) => (
                  <div key={tx.txId} className="py-2 px-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono font-bold text-[11px]">
                        {tx.txId} · <span className="text-amber-800 dark:text-amber-300">{tx.fromNode}</span> →{' '}
                        <span className="text-emerald-700 dark:text-emerald-400">{tx.toNode}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300">
                        {tx.category} · <span className="font-mono text-[10px]">{tx.meshTransport} ({tx.sigPrefix})</span>
                      </div>
                    </div>
                    <div className="text-right font-mono">
                      <span
                        className={`font-black text-xs ${
                          tx.amountCoins < 0 ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {tx.amountCoins > 0 ? `+${tx.amountCoins}` : tx.amountCoins} 🪙
                      </span>
                      <span className="block text-[10px] text-slate-500">
                        {tx.clearanceTier} · {tx.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full sunny-pill-btn py-2.5 rounded-2xl text-xs"
          >
            Close &ldquo;The Table&rdquo;
          </button>
        </div>
      </div>
    );
  }

  // ==================== 4. PARTNER MAP MODAL ====================
  if (activeModal === 'partnerMap') {
    const categories = ['All', 'Food', 'Shelter', 'Medical', 'Café'];
    const visiblePartners =
      mapCategory === 'All'
        ? PARTNER_LOCATIONS
        : PARTNER_LOCATIONS.filter((p) => p.category === mapCategory);

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
        <div className="sunny-outer-card w-full max-w-lg p-5 space-y-4 max-h-[92vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base">📍 Partner Locations &amp; Mutual Aid Map</h3>
              <p className="text-xs text-slate-500">
                Redeem Food, Shelter, Medical &amp; Café vouchers or claim walk-in fiat customer rewards.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setMapCategory(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold transition ${
                  mapCategory === cat
                    ? 'sunny-pill-btn'
                    : 'sunny-inner-box text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive SVG Corridor Radar Map */}
          <div className="sunny-inner-box p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-300">
              <span>Offline Vector Tile Mesh: Sevilla ↔ Geneva Corridor</span>
              <span>4 Active LoRa Beacons</span>
            </div>
            <div className="relative h-32 rounded-xl bg-gradient-to-br from-amber-100/80 via-emerald-50/70 to-sky-100/70 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 border border-amber-300/70 dark:border-slate-700 flex items-center justify-around px-4">
              {visiblePartners.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() =>
                    onShowToast(`📍 ${loc.name} (${loc.distanceKm}) — ${loc.voucherOffer}`)
                  }
                  className="flex flex-col items-center gap-1 group"
                >
                  <span className="w-8 h-8 rounded-full sunny-pill-btn flex items-center justify-center text-xs shadow-md group-hover:scale-110 transition">
                    {loc.category === 'Food'
                      ? '🍲'
                      : loc.category === 'Medical'
                      ? '⚕️'
                      : loc.category === 'Shelter'
                      ? '🛏️'
                      : '☕'}
                  </span>
                  <span className="text-[10px] font-extrabold bg-white/90 dark:bg-slate-900/90 px-2 py-0.5 rounded-md border border-amber-200 dark:border-slate-700 max-w-[110px] truncate">
                    {loc.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {visiblePartners.map((loc) => (
              <div
                key={loc.id}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm">{loc.name}</span>
                  <span className="font-mono text-[11px] text-amber-800 dark:text-amber-300">
                    {loc.distanceKm} · {loc.category}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px]">
                  {loc.address} ({loc.coords})
                </p>
                <p className="font-bold text-emerald-800 dark:text-emerald-400 text-[11px]">
                  {loc.voucherOffer}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-mono text-slate-500">
                    Merchant Daily Fiat Pool: {loc.dailyFiatPoolRemaining}/15 🪙
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onShowToast(`✅ NFC/QR Check-In Verified at ${loc.name}!`)
                    }
                    className="px-3 py-1 rounded-xl sunny-pill-btn text-[11px]"
                  >
                    QR / NFC Check-In
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sunny-pill-btn py-2.5 rounded-2xl text-xs"
          >
            Close Map
          </button>
        </div>
      </div>
    );
  }

  // ==================== 5. WALLET RULES & SCARCITY PLAN MODAL ====================
  if (activeModal === 'walletRules') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="sunny-outer-card w-full max-w-md p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm">
              📜 Social Wallet Scarcity &amp; Zero-Dilution Monetary Rules
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>
          <div className="sunny-inner-box p-4 space-y-2.5 leading-relaxed">
            <p>
              <strong>1. Worldwide Active Population Cap (1,000 🪙 / User):</strong> Total global supply is strictly bounded at 1,000 🪙 multiplied by verified active human users (currently 2.45M users = 2,450,000,000 🪙 • 0.00% net inflation).
            </p>
            <p>
              <strong>2. Daily Earning Cap (50 🪙 / Day):</strong> Users earn up to 50 🪙 daily via CEFR language tests, cultural check-ins, mutual aid tutoring, and 5-Tier Browser CDN OPFS relaying.
            </p>
            <p>
              <strong>3. Anti-Hoarding Personal Ceiling (5,000 🪙):</strong> Balances above 5,000 🪙 auto-convert into community Food, Shelter &amp; Medical Vouchers.
            </p>
            <p>
              <strong>4. Speech Translation is 100% Free Forever:</strong> Translation, phonetic guides, Liblouis Braille, and TTS speech never cost coins.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('socialWallet')}
            className="w-full sunny-pill-btn py-2.5 rounded-2xl text-xs"
          >
            Back to Social Wallet
          </button>
        </div>
      </div>
    );
  }

  // ==================== 6. MESH PROTOCOLS & 5-TIER BROWSER CDN (EYE MODAL) ====================
  if (activeModal === 'meshEye') {
    const protocols = [
      'Multiband Mesh (Meshtastic LoRa + BLE)',
      'Meshtastic LoRa 915MHz Long-Range',
      'BLE GATT Local Peer Mesh',
      'js-libp2p + Simple-Peer WebRTC'
    ];

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
        <div className="sunny-outer-card w-full max-w-xl p-5 space-y-4 max-h-[92vh] overflow-y-auto text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base">
                👁️ Mesh Network Protocols &amp; 5-Tier Browser Storage CDN
              </h3>
              <p className="text-slate-500">
                Cache WASM translation &amp; speech bundles locally and relay chunks via ZKP-PoT (Proof of Transit).
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
          </div>

          <div className="sunny-inner-box p-3.5 space-y-2">
            <div className="font-extrabold">Active P2P Transport Layer:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {protocols.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onSelectMeshProtocol(p)}
                  className={`p-2.5 rounded-xl text-left font-bold border transition ${
                    activeMeshProtocol === p
                      ? 'sunny-pill-btn border-amber-500'
                      : 'bg-white dark:bg-slate-900 border-amber-200 dark:border-slate-700'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-extrabold text-slate-700 dark:text-slate-200">
              5-Tier Browser Storage CDN (OPFS + IndexedDB + Cache API + WebRTC + Vault)
            </div>
            {cdnTiers.map((tier) => (
              <div
                key={tier.tierNumber}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-extrabold text-sm">{tier.name}</span>
                    <span className="block font-mono text-[10px] text-slate-500">{tier.apiName}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRelayCdnChunk(tier.tierNumber)}
                    className="px-3 py-1.5 rounded-xl sunny-pill-btn text-[11px] whitespace-nowrap"
                  >
                    Relay Chunk (+{tier.potRewardCoins} 🪙)
                  </button>
                </div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                  Storage: {tier.usedMb.toFixed(1)} MB / {tier.allocatedMb} MB · Status: {tier.status}
                </div>
                <div className="text-[11px] text-slate-500">
                  Cached: {tier.cachedBundles.join(' · ')}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sunny-pill-btn py-2.5 rounded-2xl text-xs"
          >
            Close Mesh &amp; CDN Console
          </button>
        </div>
      </div>
    );
  }

  // ==================== 7. ENGINE CONFIG & IONIC / CAPACITOR PACKAGING MODAL ====================
  if (activeModal === 'engineConfig') {
    const voices = phononSpeechEngine.loadVoices();

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
        <div className="sunny-outer-card w-full max-w-2xl p-5 space-y-4 max-h-[92vh] overflow-y-auto text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base">
                ⚙️ Engine Diagnostics &amp; Ionic / Capacitor Native Mobile Packaging
              </h3>
              <p className="text-slate-500">
                v0.03 Dual-Layer TTS Voice Queue + Native iOS (IPA) &amp; Android (APK) Build Configs.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
          </div>

          <div className="flex gap-2 p-1 sunny-inner-box font-extrabold">
            <button
              type="button"
              onClick={() => setEngineTab('capacitor')}
              className={`flex-1 py-2 rounded-xl transition ${
                engineTab === 'capacitor' ? 'sunny-pill-btn' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              📱 Ionic / Capacitor Native Packaging (v0.03)
            </button>
            <button
              type="button"
              onClick={() => setEngineTab('voices')}
              className={`flex-1 py-2 rounded-xl transition ${
                engineTab === 'voices' ? 'sunny-pill-btn' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              🔊 Speech Synthesis &amp; Voice Queue ({voices.length} OS Voices)
            </button>
          </div>

          {engineTab === 'capacitor' ? (
            <div className="space-y-3">
              <div className="sunny-inner-box p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-800 dark:text-slate-100">
                    Capacitor CLI &amp; Ionic Native Binary Wrapper (`org.unl.sunny.v003`)
                  </span>
                  <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                    ✓ Ready for iOS / Android
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  Bundles the production React + Vite build (`dist/`) together with pre-cached OPFS WASM binaries (`apertium`, `espeak-ng`, `liblouis`, `whisper-tiny`) and native BLE / Biometric bridges.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(Object.keys(CAPACITOR_CONFIG_FILES) as Array<keyof typeof CAPACITOR_CONFIG_FILES>).map(
                    (fileKey) => (
                      <button
                        key={fileKey}
                        type="button"
                        onClick={() => setCapFileKey(fileKey)}
                        className={`px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold transition ${
                          capFileKey === fileKey
                            ? 'bg-slate-900 text-amber-300'
                            : 'bg-white dark:bg-slate-800 border border-amber-200 dark:border-slate-700'
                        }`}
                      >
                        {fileKey}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="relative">
                <pre className="p-3.5 rounded-2xl bg-slate-950 text-amber-200 font-mono text-[11px] overflow-x-auto max-h-60 leading-relaxed select-all">
                  {CAPACITOR_CONFIG_FILES[capFileKey]}
                </pre>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(CAPACITOR_CONFIG_FILES[capFileKey]).catch(() => {});
                    }
                    onShowToast(`📋 Copied ${capFileKey} to clipboard!`);
                  }}
                  className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-[10px]"
                >
                  Copy {capFileKey}
                </button>
              </div>

              <div className="sunny-inner-box p-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
                  {capBuildStatus}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCapBuildStatus(
                      '✅ Verified: capacitor.config.ts + AndroidManifest.xml + 4 OPFS WASM assets synced (0 errors).'
                    );
                    onShowToast('📦 Capacitor Native Packaging Pipeline Verified!');
                  }}
                  className="sunny-pill-btn px-4 py-1.5 rounded-xl text-xs"
                >
                  Verify Native Packaging Pipeline
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="sunny-inner-box p-3.5 space-y-2">
                <div className="font-extrabold">
                  v0.03 Dual-Layer Audio Pipeline Status (11 UNL Languages)
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  Layer 1 queries `window.speechSynthesis.getVoices()` with asynchronous `onvoiceschanged` binding. Layer 2 synthesizes multi-syllable vowel formants (F1/F2 bandpass filters) so audio is 100% audible even on headless or voice-restricted browsers.
                </p>
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                {Object.values(LANGUAGES).map((lang) => {
                  const statusStr = phononSpeechEngine.getVoiceStatusLabel(lang.code);
                  return (
                    <div
                      key={lang.code}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-extrabold">
                          {lang.name} ({lang.locale}) · Base {lang.baseHz}Hz
                        </div>
                        <div className="text-[11px] font-mono text-slate-500">{statusStr}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          phononSpeechEngine.speakPhrase(
                            lang.code === 'ES'
                              ? '¡Hola! ¿Cómo estás?'
                              : lang.code === 'FR'
                              ? 'Salut, comment ça va ?'
                              : 'Hi, how are you?',
                            lang.code,
                            { ttsMode: 'hybrid' }
                          );
                          onShowToast(`🔊 Tested ${lang.name} voice & formant synthesizer`);
                        }}
                        className="px-3 py-1.5 rounded-xl sunny-pill-btn text-[11px] shrink-0"
                      >
                        🔊 Test Audio
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full sunny-pill-btn py-2.5 rounded-2xl text-xs"
          >
            Close Engine &amp; Packaging Studio
          </button>
        </div>
      </div>
    );
  }

  // ==================== 8. FULL CHAT & VOICE CALL MODAL ====================
  if (activeModal === 'fullChat') {
    const currentChannel =
      hubChannels.find((c) => c.id === selectedChatId) || hubChannels[0];

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3">
        <div className="sunny-outer-card w-full max-w-lg p-5 space-y-3.5 max-h-[90vh] flex flex-col text-xs">
          <div className="flex items-center justify-between border-b border-amber-200 dark:border-slate-700 pb-2.5">
            <div>
              <h3 className="font-extrabold text-sm">UNL Mesh Chats, Groups &amp; #Forums</h3>
              <p className="text-[11px] text-slate-500">
                Auto-translated with phonetic pronunciation subtitles · 100% Free
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setInVoiceCall(!inVoiceCall);
                  onShowToast(
                    !inVoiceCall
                      ? `📞 Started encrypted Simple-Peer mesh audio call with ${currentChannel.name}`
                      : '📴 Ended mesh audio call'
                  );
                }}
                className={`px-3 py-1.5 rounded-xl font-extrabold text-[11px] ${
                  inVoiceCall ? 'bg-rose-600 text-white' : 'sunny-pill-btn'
                }`}
              >
                <i className="fa-solid fa-phone mr-1"></i>
                {inVoiceCall ? 'End Call' : 'Mesh Call'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-xl sunny-inner-box font-bold text-xs"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Channel Switcher Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {hubChannels.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChatId(ch.id)}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition ${
                  currentChannel.id === ch.id
                    ? 'sunny-pill-btn'
                    : 'sunny-inner-box text-slate-600 dark:text-slate-300'
                }`}
              >
                {ch.name}
              </button>
            ))}
          </div>

          {inVoiceCall && (
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 flex items-center justify-between">
              <div>
                <div className="font-extrabold text-emerald-900 dark:text-emerald-300">
                  🎙️ Live Encrypted WebRTC / LoRa Voice Relay Active
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                  Real-time speech translation ({currentChannel.langPair}) streaming at 0 🪙 cost.
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  phononSpeechEngine.speakPhrase(currentChannel.lastMessage, 'ES', { ttsMode: 'hybrid' })
                }
                className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-bold"
              >
                🔊 Hear Stream
              </button>
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto space-y-2.5 p-3 sunny-inner-box max-h-60">
            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-800 dark:text-amber-300 text-[11px]">
                  {currentChannel.name} ({currentChannel.handleOrTag})
                </span>
                <span className="font-mono text-[10px] text-slate-400">{currentChannel.meshChannel}</span>
              </div>
              <p className="font-medium text-slate-800 dark:text-slate-100">{currentChannel.lastMessage}</p>
              <div className="flex items-center justify-between pt-1 border-t border-amber-100 dark:border-slate-800">
                <span className="font-mono text-[11px] text-amber-900 dark:text-amber-400">
                  Phonetics: {currentChannel.lastPhonetic}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    phononSpeechEngine.speakPhrase(currentChannel.lastMessage, 'ES', { ttsMode: 'hybrid' })
                  }
                  className="text-[11px] font-bold text-amber-800 dark:text-amber-300 underline"
                >
                  🔊 Speak
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatInput.trim()) return;
              onSendChatMessage(currentChannel.id, chatInput.trim());
              setChatInput('');
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={`Message ${currentChannel.name} (auto-translates + phonetics)...`}
              className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-700"
            />
            <button type="submit" className="sunny-pill-btn px-4 py-2 rounded-xl">
              Send
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==================== 9. CEFR DIAGNOSTIC QUIZ MODAL ====================
  if (activeModal === 'cefrQuiz') {
    const questions = CEFR_QUIZ_BANKS[activeQuizLevel] || CEFR_QUIZ_BANKS['A1–A2'];
    const correctCount = questions.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
        <div className="sunny-outer-card w-full max-w-lg p-5 space-y-4 max-h-[92vh] overflow-y-auto text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base">
                🎓 Official CEFR {activeQuizLevel} Diagnostic &amp; Phonetics Quiz
              </h3>
              <p className="text-slate-500">
                Complete to verify proficiency rank and earn +50 🪙 Social Wallet reward.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setQuizSubmitted(false);
                setQuizAnswers({});
                onClose();
              }}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3">
            {questions.map((q, qIdx) => (
              <div key={q.id} className="sunny-inner-box p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-extrabold text-slate-900 dark:text-slate-100">
                    Q{qIdx + 1}. {q.prompt}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      phononSpeechEngine.speakPhrase(q.options[q.correctIndex], q.targetLang, {
                        ttsMode: 'hybrid'
                      })
                    }
                    className="px-2.5 py-1 rounded-lg sunny-pill-btn text-[10px] shrink-0"
                  >
                    🔊 Hear Audio
                  </button>
                </div>
                <div className="font-mono text-[11px] text-amber-800 dark:text-amber-300">
                  Phonetic Clue: {q.phoneticHint}
                </div>
                <div className="space-y-1.5 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const selected = quizAnswers[q.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full p-2.5 rounded-xl border text-left transition ${
                          selected
                            ? 'bg-amber-200/90 dark:bg-amber-500/30 border-amber-500 font-extrabold'
                            : 'bg-white dark:bg-slate-900 border-amber-200 dark:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                    ✓ {q.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          {!quizSubmitted ? (
            <button
              type="button"
              onClick={() => {
                setQuizSubmitted(true);
                onCompleteQuiz(activeQuizLevel, correctCount, questions.length);
              }}
              className="w-full sunny-pill-btn py-3 rounded-2xl text-xs"
            >
              Submit Diagnostic &amp; Claim +50 🪙 Reward
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuizSubmitted(false);
                setQuizAnswers({});
                onClose();
              }}
              className="w-full sunny-pill-btn py-3 rounded-2xl text-xs"
            >
              Score: {correctCount}/{questions.length} · Close Quiz
            </button>
          )}
        </div>
      </div>
    );
  }

  // ==================== 10. ADD / REFER CONTACT MODAL ====================
  if (activeModal === 'addContact') {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="sunny-outer-card w-full max-w-md p-5 space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base">🤝 Add Mesh Contact / Refer Friend (+50 🪙)</h3>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-xl sunny-inner-box flex items-center justify-center font-bold"
            >
              ✕
            </button>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Each verified human onboarding increases the Worldwide Population Cap by +1,000 🪙 (0.00% dilution) and awards a +50 🪙 referral stipend.
          </p>
          <div className="space-y-2.5">
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Contact Name (e.g. Mateo Silva)"
              className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-700"
            />
            <input
              type="text"
              value={contactHandle}
              onChange={(e) => setContactHandle(e.target.value)}
              placeholder="Mesh Handle (e.g. @mateo_lora_es)"
              className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-700 font-mono"
            />
            <select
              value={contactLang}
              onChange={(e) => setContactLang(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-slate-700 font-bold"
            >
              {Object.values(LANGUAGES).map((l) => (
                <option key={l.code} value={l.code}>
                  Primary Language: {l.name} ({l.code})
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => {
              onReferContact(
                contactName || 'Mateo Silva',
                contactHandle || '@mateo_lora_es',
                contactLang
              );
              setContactName('');
              setContactHandle('');
              onClose();
            }}
            className="w-full sunny-pill-btn py-2.5 rounded-2xl text-xs"
          >
            Add to Mesh Hub &amp; Claim +50 🪙
          </button>
        </div>
      </div>
    );
  }

  return null;
};
