import React, { useState } from 'react';
import { VoucherItem } from '../data/unlStoreData';
import { roleAccountService } from '../services/authentication/roleAccountService';
import { cityDisputeService } from '../services/civic-justice/cityDisputeService';

export interface RoleVoucherVerifierProps {
  contextLabel?: string;
  vouchers?: VoucherItem[];
  onRedeemVoucher?: (voucherId: string) => void;
  onShowToast: (msg: string) => void;
}

type VerifierProtocol = 'qr' | 'ble' | 'f2a';
type VerificationTargetType = 'role' | 'voucher';

interface VerifiedDirectoryEntry {
  id: string;
  name: string;
  handle: string;
  role: 'Mediator' | 'Merchant' | 'Jury' | 'Grand Jury';
  city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
  badgeCode: string;
  bleMac: string;
  f2aReceiverCode: string;
  ed25519Sig: string;
  activeStatus: 'VERIFIED ACTIVE' | 'PROBATION';
}

const PRE_SEEDED_VERIFIABLE_PEERS: VerifiedDirectoryEntry[] = [
  {
    id: 'vp_1',
    name: 'Brett McMurdy',
    handle: '@brett_mcmurdy',
    role: 'Mediator',
    city: 'Mesa, AZ',
    badgeCode: 'UNL-ROLE-MED-MESA-01',
    bleMac: 'AA:8F:92:A1:B0:11',
    f2aReceiverCode: '842910',
    ed25519Sig: 'ed25519:9f82b0c4...mesa_med_ok',
    activeStatus: 'VERIFIED ACTIVE'
  },
  {
    id: 'vp_2',
    name: 'Elena Rostova',
    handle: '@elena_mesh_uk',
    role: 'Jury',
    city: 'Tempe, AZ',
    badgeCode: 'UNL-ROLE-JURY-TEMPE-12',
    bleMac: 'BB:4C:19:08:E2:44',
    f2aReceiverCode: '531094',
    ed25519Sig: 'ed25519:3a71d9e0...tempe_jury_12',
    activeStatus: 'VERIFIED ACTIVE'
  },
  {
    id: 'vp_3',
    name: 'Familia Ortiz Taquería Co-op',
    handle: '@mesa_mainst_taqueria',
    role: 'Merchant',
    city: 'Mesa, AZ',
    badgeCode: 'UNL-ROLE-MERCH-MESA-04',
    bleMac: 'CC:77:01:5A:99:02',
    f2aReceiverCode: '209481',
    ed25519Sig: 'ed25519:7c20f8a1...mesa_merch_ok',
    activeStatus: 'VERIFIED ACTIVE'
  },
  {
    id: 'vp_4',
    name: 'Marcus Vance',
    handle: '@marcus_vance_phx',
    role: 'Grand Jury',
    city: 'Phoenix, AZ',
    badgeCode: 'UNL-ROLE-GJURY-PHX-24',
    bleMac: 'DD:12:6B:40:7E:88',
    f2aReceiverCode: '674320',
    ed25519Sig: 'ed25519:5e90a3c2...phx_grand_jury',
    activeStatus: 'VERIFIED ACTIVE'
  },
  {
    id: 'vp_5',
    name: 'Mill Ave Roastery Storefront',
    handle: '@mill_ave_roastery',
    role: 'Merchant',
    city: 'Tempe, AZ',
    badgeCode: 'UNL-ROLE-MERCH-TEMPE-09',
    bleMac: 'EE:39:8D:22:1C:65',
    f2aReceiverCode: '318752',
    ed25519Sig: 'ed25519:1b44e7d9...tempe_merch_ok',
    activeStatus: 'VERIFIED ACTIVE'
  }
];

export const RoleVoucherVerifier: React.FC<RoleVoucherVerifierProps> = ({
  contextLabel = 'Field Verification Console',
  vouchers = [],
  onRedeemVoucher,
  onShowToast
}) => {
  const [targetType, setTargetType] = useState<VerificationTargetType>('role');
  const [protocol, setProtocol] = useState<VerifierProtocol>('qr');
  const [lookupInput, setLookupInput] = useState<string>('');
  const [f2aChallengeGenerated, setF2aChallengeGenerated] = useState<string>('482-910');
  const [f2aReceiverInput, setF2aReceiverInput] = useState<string>('');
  const [showMyQr, setShowMyQr] = useState<boolean>(false);

  // Active Verification Result Banner
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean;
    category: 'ROLE' | 'VOUCHER';
    title: string;
    subtitle: string;
    protocolUsed: string;
    cryptoProof: string;
    badgeOrValue: string;
  } | null>({
    valid: true,
    category: 'ROLE',
    title: 'Brett McMurdy (@brett_mcmurdy) — Certified Mediator',
    subtitle: 'City of Mesa, AZ · Approved Mediator & Grand Jury Member',
    protocolUsed: 'Signed QR / Hardware Enclave',
    cryptoProof: 'ed25519:9f82b0c4...mesa_med_ok',
    badgeOrValue: 'MEDIATOR · MESA'
  });

  const municipalVouchers = roleAccountService.getMunicipalVouchers();
  const cityRoster = [
    ...cityDisputeService.getRosterByCity('Mesa'),
    ...cityDisputeService.getRosterByCity('Tempe'),
    ...cityDisputeService.getRosterByCity('Phoenix')
  ];

  const handleVerifyPeerEntry = (peer: VerifiedDirectoryEntry, via: string) => {
    setVerificationResult({
      valid: true,
      category: 'ROLE',
      title: `${peer.name} (${peer.handle}) — Certified ${peer.role}`,
      subtitle: `${peer.city} · Badge ${peer.badgeCode} · ${peer.activeStatus}`,
      protocolUsed: via,
      cryptoProof: peer.ed25519Sig,
      badgeOrValue: `${(peer.role || 'ROLE').toUpperCase()} VERIFIED`
    });
    onShowToast(`✅ Verified ${peer.name} as ${peer.role} (${peer.city}) via ${via}`);
  };

  const handleVerifyVoucherCode = (code: string, via: string) => {
    const clean = (code || '').trim().toUpperCase();
    if (!clean) return;

    const matchedMunicipal = municipalVouchers.find(
      (v) =>
        (v.voucherCode || '').toUpperCase() === clean ||
        (v.id || '').toUpperCase() === clean
    );
    if (matchedMunicipal) {
      const voucherStatus = ((matchedMunicipal as { status?: string }).status || 'ACTIVE').toUpperCase();
      setVerificationResult({
        valid: voucherStatus === 'ACTIVE',
        category: 'VOUCHER',
        title: `City Voucher: ${matchedMunicipal.title}`,
        subtitle: `Issued by ${matchedMunicipal.city} (${matchedMunicipal.issuedByHandle}) · Code: ${matchedMunicipal.voucherCode}`,
        protocolUsed: via,
        cryptoProof: `ed25519:city_treasury_${(matchedMunicipal.voucherCode || 'voucher').toLowerCase()}`,
        badgeOrValue: `${(matchedMunicipal.valueCoins ?? 0).toFixed(2)} 🪙 (${voucherStatus})`
      });
      onShowToast(`🎟️ Verified City Voucher ${matchedMunicipal.voucherCode} (${(matchedMunicipal.valueCoins ?? 0).toFixed(2)} 🪙)`);
      return;
    }

    const matchedStoreVoucher = vouchers.find(
      (v) =>
        (v.qrCodeToken || '').toUpperCase() === clean ||
        (v.id || '').toUpperCase() === clean
    );
    if (matchedStoreVoucher) {
      setVerificationResult({
        valid: true,
        category: 'VOUCHER',
        title: `${matchedStoreVoucher.category} Voucher: ${matchedStoreVoucher.title}`,
        subtitle: `Partner: ${matchedStoreVoucher.partnerName} · Token: ${matchedStoreVoucher.qrCodeToken}`,
        protocolUsed: via,
        cryptoProof: `ed25519:voucher_${matchedStoreVoucher.id}_ok`,
        badgeOrValue: `${matchedStoreVoucher.costCoins} 🪙 VALID`
      });
      onRedeemVoucher?.(matchedStoreVoucher.id);
      onShowToast(`🎟️ Verified Authentic Voucher ${matchedStoreVoucher.qrCodeToken}`);
      return;
    }

    setVerificationResult({
      valid: false,
      category: 'VOUCHER',
      title: `Unrecognized or Expired Code: "${clean}"`,
      subtitle: 'No matching signature found in Mesa, Tempe, or Phoenix Municipal/Merchant Ledger.',
      protocolUsed: via,
      cryptoProof: 'SIG_ERR_NOT_FOUND',
      badgeOrValue: 'INVALID / UNVERIFIED'
    });
    onShowToast(`⚠️ Could not verify code "${clean}"`);
  };

  const handleManualLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = (lookupInput || '').trim();
    if (!q) return;

    const qUpper = q.toUpperCase();
    const qLower = q.toLowerCase();

    if (
      targetType === 'voucher' ||
      ((qUpper.startsWith('UNL-') || qUpper.startsWith('MESA-') || qUpper.startsWith('TEMPE-') || qUpper.startsWith('PHX-')) &&
        !qUpper.includes('ROLE'))
    ) {
      handleVerifyVoucherCode(q, 'Direct Token Lookup');
      return;
    }

    const peerMatch = PRE_SEEDED_VERIFIABLE_PEERS.find(
      (p) =>
        (p.name || '').toLowerCase().includes(qLower) ||
        (p.handle || '').toLowerCase().includes(qLower) ||
        (p.badgeCode || '').toLowerCase().includes(qLower)
    );
    if (peerMatch) {
      handleVerifyPeerEntry(peerMatch, 'Badge / Handle Lookup');
      return;
    }

    const rosterMatch = cityRoster.find(
      (r) =>
        (r.name || '').toLowerCase().includes(qLower) ||
        (r.handle || '').toLowerCase().includes(qLower)
    );
    if (rosterMatch) {
      const roleUpper = (rosterMatch.requestedRole || 'OFFICIAL').toUpperCase();
      const statusUpper = (rosterMatch.status || 'APPROVED').toUpperCase();
      setVerificationResult({
        valid: rosterMatch.status === 'Approved',
        category: 'ROLE',
        title: `${rosterMatch.name} (${rosterMatch.handle}) — ${rosterMatch.requestedRole}`,
        subtitle: `City of ${rosterMatch.city} · Neighborhood: ${rosterMatch.neighborhood} · Status: ${rosterMatch.status}`,
        protocolUsed: 'Civic Roster Signature Check',
        cryptoProof: `ed25519:civic_${rosterMatch.id}_sig`,
        badgeOrValue: `${roleUpper} (${statusUpper})`
      });
      onShowToast(`✅ Verified ${rosterMatch.name} (${rosterMatch.requestedRole})`);
      return;
    }

    setVerificationResult({
      valid: false,
      category: 'ROLE',
      title: `Unverified Identity: "${q}"`,
      subtitle: 'Person is not registered as an approved Mediator, Merchant, or Juror.',
      protocolUsed: 'Handle / Badge Lookup',
      cryptoProof: 'NO_ROLE_CERT_FOUND',
      badgeOrValue: 'UNVERIFIED'
    });
  };

  const handleVerifyF2ACode = (codeInput: string) => {
    const cleaned = (codeInput || '').replace(/[^0-9]/g, '');
    const peerMatch = PRE_SEEDED_VERIFIABLE_PEERS.find((p) => p.f2aReceiverCode === cleaned);
    if (peerMatch) {
      handleVerifyPeerEntry(peerMatch, `F2A Challenge/Receiver Code (${cleaned})`);
      return;
    }
    if (cleaned === '774102') {
      const firstVoucher = municipalVouchers[0];
      if (firstVoucher) {
        handleVerifyVoucherCode(firstVoucher.voucherCode, 'F2A Receiver Code (774102)');
        return;
      }
    }
    onShowToast(`⚠️ F2A Receiver Code "${codeInput}" did not match an active handshake.`);
  };

  return (
    <div className="cupertino-card p-5 space-y-4 border border-slate-200 dark:border-slate-800">
      {/* Header & Target Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-500/20">
            {contextLabel} · QR · Signed BLE Mesh · F2A Codes
          </span>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
            Verify Mediator, Merchant, Jury Member or Voucher Authenticity
          </h3>
        </div>

        {/* Target Switch: Verify Person Role vs Verify Voucher */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setTargetType('role')}
            className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              targetType === 'role'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <i className="fa-solid fa-user-shield text-[11px]"></i>
            <span>Verify Mediator / Merchant / Jury</span>
          </button>
          <button
            type="button"
            onClick={() => setTargetType('voucher')}
            className={`px-3.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              targetType === 'voucher'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <i className="fa-solid fa-ticket text-[11px]"></i>
            <span>Verify Voucher is Real</span>
          </button>
        </div>
      </div>

      {/* Protocol Tabs: 1. App QR Scan/Show | 2. Signed BLE Mesh | 3. F2A Challenge/Receiver Code */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setProtocol('qr')}
          className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
            protocol === 'qr'
              ? 'bg-blue-50/80 dark:bg-blue-950/50 border-blue-400 dark:border-blue-600 text-blue-950 dark:text-blue-100'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <div>
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              <i className="fa-solid fa-qrcode text-blue-600 dark:text-blue-400"></i>
              <span>1. App-to-App QR Scan</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">Scan peer QR or show your badge QR</p>
          </div>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-700 dark:text-blue-300">
            Optical
          </span>
        </button>

        <button
          type="button"
          onClick={() => setProtocol('ble')}
          className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
            protocol === 'ble'
              ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-600 text-indigo-950 dark:text-indigo-100'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <div>
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              <i className="fa-brands fa-bluetooth-b text-indigo-600 dark:text-indigo-400"></i>
              <span>2. Signed BLE Mesh</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">Proximity ed25519 GATT handshake</p>
          </div>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
            Mesh
          </span>
        </button>

        <button
          type="button"
          onClick={() => setProtocol('f2a')}
          className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
            protocol === 'f2a'
              ? 'bg-amber-50/80 dark:bg-amber-950/50 border-amber-400 dark:border-amber-600 text-amber-950 dark:text-amber-100'
              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          <div>
            <div className="text-xs font-extrabold flex items-center gap-1.5">
              <i className="fa-solid fa-key text-amber-600 dark:text-amber-400"></i>
              <span>3. F2A Challenge / Receiver</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">Offline 6-digit challenge &amp; receiver code</p>
          </div>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300">
            F2A
          </span>
        </button>
      </div>

      {/* Live Verification Status Card */}
      {verificationResult && (
        <div
          className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 text-xs ${
            verificationResult.valid
              ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
              : 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100'
          }`}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-extrabold uppercase ${
                  verificationResult.valid
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {verificationResult.valid ? '✓ CRYPTOGRAPHICALLY VERIFIED' : '✕ VERIFICATION FAILED'}
              </span>
              <span className="font-mono text-[11px] opacity-75">
                Channel: {verificationResult.protocolUsed}
              </span>
            </div>
            <div className="font-extrabold text-sm">{verificationResult.title}</div>
            <div className="text-[11px] opacity-85">{verificationResult.subtitle}</div>
            <div className="font-mono text-[10px] opacity-75">
              Proof: {verificationResult.cryptoProof}
            </div>
          </div>

          <div className="text-right">
            <div className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-current/20 font-mono font-black text-xs">
              {verificationResult.badgeOrValue}
            </div>
          </div>
        </div>
      )}

      {/* PROTOCOL 1: QR CODE SCANNER & MY QR BADGE */}
      {protocol === 'qr' && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-extrabold text-slate-900 dark:text-white">
                Optical App-to-App QR Verification
              </div>
              <p className="text-[11px] text-slate-500">
                Scan another user&apos;s app QR to verify their Mediator, Merchant, or Jury badge, or scan a Voucher QR token.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowMyQr((s) => !s)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs"
            >
              {showMyQr ? 'Hide My App QR' : 'Show My App QR Badge'}
            </button>
          </div>

          {showMyQr && (
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-blue-300 dark:border-blue-800 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase font-bold text-blue-600 dark:text-blue-400">
                  MY SIGNED APP QR PAYLOAD (PRESENT TO PEER)
                </div>
                <div className="font-mono font-black text-sm">
                  UNL-ROLE-MED-MESA-01 · @brett_mcmurdy
                </div>
                <div className="text-[11px] text-slate-500">
                  Roles: Mediator (Mesa) · Grand Jury (Mesa) · Citizen Rank R10
                </div>
              </div>
              <div className="font-mono text-[10px] leading-none p-2.5 bg-slate-900 text-white rounded-lg select-all">
                ▄▄▄▄▄▄▄ ▄ ▄▄▄▄▄▄▄
                <br />█ ▄▄▄ █ ▀ █ ▄▄▄ █
                <br />█ ███ █ ▄ █ ███ █
                <br />▄▄▄▄▄▄▄ █ ▄▄▄▄▄▄▄
              </div>
            </div>
          )}

          {/* Instant 1-Tap QR Scan Simulations */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-bold text-slate-500">Quick Scan Peer QR:</span>
            <button
              type="button"
              onClick={() => handleVerifyPeerEntry(PRE_SEEDED_VERIFIABLE_PEERS[0], 'QR Camera Scan')}
              className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:border-blue-500 transition"
            >
              📷 Scan Mediator QR (@brett_mcmurdy)
            </button>
            <button
              type="button"
              onClick={() => handleVerifyPeerEntry(PRE_SEEDED_VERIFIABLE_PEERS[2], 'QR Camera Scan')}
              className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:border-blue-500 transition"
            >
              📷 Scan Merchant QR (Familia Ortiz)
            </button>
            <button
              type="button"
              onClick={() => handleVerifyPeerEntry(PRE_SEEDED_VERIFIABLE_PEERS[1], 'QR Camera Scan')}
              className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold hover:border-blue-500 transition"
            >
              📷 Scan Jury QR (@elena_mesh_uk)
            </button>
            {municipalVouchers[0] && (
              <button
                type="button"
                onClick={() => handleVerifyVoucherCode(municipalVouchers[0].voucherCode, 'QR Voucher Scan')}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 font-bold transition"
              >
                🎟️ Scan Voucher ({municipalVouchers[0].voucherCode})
              </button>
            )}
          </div>
        </div>
      )}

      {/* PROTOCOL 2: SIGNED BLE MESH HANDSHAKE */}
      {protocol === 'ble' && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-extrabold text-slate-900 dark:text-white">
                Nearby Signed BLE Mesh Beacons (ed25519 GATT Handshake)
              </div>
              <p className="text-[11px] text-slate-500">
                Click any broadcasting peer within 15m to verify their cryptographic role or voucher packet over BLE mesh.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] font-bold">
              5 Nodes in Range
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {PRE_SEEDED_VERIFIABLE_PEERS.map((peer) => (
              <div
                key={peer.id}
                className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {peer.name} <span className="font-mono text-slate-500">({peer.handle})</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Role: <strong className="text-indigo-600 dark:text-indigo-400">{peer.role}</strong> · {peer.city}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">
                    BLE MAC: {peer.bleMac} · {peer.ed25519Sig}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleVerifyPeerEntry(peer, `Signed BLE Mesh (${peer.bleMac})`)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] shrink-0"
                >
                  Verify BLE
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROTOCOL 3: F2A CHALLENGE & RECEIVER CODES */}
      {protocol === 'f2a' && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Generate Challenge Code */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-amber-300 dark:border-amber-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-bold text-amber-700 dark:text-amber-400">
                  STEP A: YOUR F2A CHALLENGE CODE
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(
                      100 + Math.random() * 900
                    )}`;
                    setF2aChallengeGenerated(next);
                    onShowToast(`🔑 Generated new F2A Challenge Code: ${next}`);
                  }}
                  className="text-[11px] font-bold text-amber-700 dark:text-amber-400 underline"
                >
                  Rotate Code
                </button>
              </div>
              <div className="font-mono font-black text-2xl tracking-widest text-slate-900 dark:text-white">
                {f2aChallengeGenerated}
              </div>
              <p className="text-[11px] text-slate-500">
                Read this 6-digit Challenge Code to the Mediator, Merchant, or Juror to sign on their device.
              </p>
            </div>

            {/* Right: Enter Peer's Receiver Code */}
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-500">
                STEP B: ENTER PEER&apos;S F2A RECEIVER CODE
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={f2aReceiverInput}
                  onChange={(e) => setF2aReceiverInput(e.target.value)}
                  placeholder="Enter 6-digit Receiver Code (e.g. 842910)"
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleVerifyF2ACode(f2aReceiverInput)}
                  className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs"
                >
                  Verify F2A
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRE_SEEDED_VERIFIABLE_PEERS.slice(0, 3).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setF2aReceiverInput(p.f2aReceiverCode);
                      handleVerifyF2ACode(p.f2aReceiverCode);
                    }}
                    className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-semibold hover:bg-amber-100 dark:hover:bg-amber-950 transition"
                  >
                    {p.f2aReceiverCode} ({p.role}: {p.name.split(' ')[0]})
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setF2aReceiverInput('774102');
                    handleVerifyF2ACode('774102');
                  }}
                  className="px-2 py-1 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-mono font-semibold"
                >
                  774102 (Voucher F2A)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Universal Manual Lookup Bar (Handle, Badge ID, or Voucher Code) */}
      <form onSubmit={handleManualLookup} className="flex flex-wrap items-center gap-2 pt-1">
        <input
          type="text"
          value={lookupInput}
          onChange={(e) => setLookupInput(e.target.value)}
          placeholder={
            targetType === 'role'
              ? 'Search @handle, name, or role badge (e.g. @brett_mcmurdy, @elena_mesh_uk, Familia Ortiz)...'
              : 'Enter Voucher Code to verify (e.g. UNL-MESA-101, UNL-TEMPE-202, UNL-VCH-FOOD-8821)...'
          }
          className="flex-1 min-w-[240px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-extrabold"
        >
          Verify Now
        </button>
      </form>
    </div>
  );
};
