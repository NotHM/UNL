import React, { useState } from 'react';
import {
  BiometricAuditLogEntry,
  BiometricClearanceTier,
  fingerprintAuthEngine
} from '../services/fingerprintAuthEngine';

export interface FingerprintAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  clearanceTier: BiometricClearanceTier;
  duressMode: boolean;
  socialRank: string;
  onSetClearanceTier: (tier: BiometricClearanceTier) => void;
  onToggleDuress: (duress: boolean) => void;
  onSlashRank: () => void;
  onShowToast: (msg: string) => void;
}

export const FingerprintAuthModal: React.FC<FingerprintAuthModalProps> = ({
  isOpen,
  onClose,
  clearanceTier,
  duressMode,
  socialRank,
  onSetClearanceTier,
  onToggleDuress,
  onSlashRank,
  onShowToast
}) => {
  const [pinInput, setPinInput] = useState<string>('1234');
  const [isScanningFp, setIsScanningFp] = useState<boolean>(false);
  const [auditLogs, setAuditLogs] = useState<BiometricAuditLogEntry[]>(() =>
    fingerprintAuthEngine.getAuditLogs()
  );

  if (!isOpen) return null;

  const handleHardwareFingerprintScan = async () => {
    setIsScanningFp(true);
    const res = await fingerprintAuthEngine.authenticateHardwareFingerprint();
    setTimeout(() => {
      setIsScanningFp(false);
      onSetClearanceTier(res.clearanceTier);
      onToggleDuress(res.duressTriggered);
      setAuditLogs([...fingerprintAuthEngine.getAuditLogs()]);
      onShowToast(res.statusMessage);
    }, 320);
  };

  const handlePinAuthenticate = (pinToUse: string) => {
    const res = fingerprintAuthEngine.authenticateWithPin(pinToUse);
    onSetClearanceTier(res.clearanceTier);
    onToggleDuress(res.duressTriggered);
    setAuditLogs([...fingerprintAuthEngine.getAuditLogs()]);
    onShowToast(res.statusMessage);
  };

  const handleSlashSimulation = () => {
    fingerprintAuthEngine.recordRankSlashAudit('Disputed double-spent ZKP transit claim');
    setAuditLogs([...fingerprintAuthEngine.getAuditLogs()]);
    onSlashRank();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="cupertino-card w-full max-w-lg p-6 space-y-5 max-h-[92vh] overflow-y-auto text-xs">
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3.5">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Sectioned Fingerprint &amp; WebAuthn Security Module
            </span>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-0.5">
              Passwordless Biometric Enclave &amp; Clearance Gate
            </h3>
            <p className="text-slate-500 font-mono text-[11px] mt-0.5">
              Key: {fingerprintAuthEngine.getPublicKeyFingerprint()}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-sm shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Interactive Fingerprint Scanner Touch Target */}
        <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleHardwareFingerprintScan}
              data-testid="scan-hardware-fingerprint-btn"
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition shadow-lg ${
                isScanningFp
                  ? 'bg-emerald-500 text-slate-950 scale-105 ring-4 ring-emerald-400/40'
                  : clearanceTier === 'hardware' && !duressMode
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-amber-400 hover:bg-slate-700'
              }`}
              title="Tap to Scan Biometric Fingerprint"
            >
              <i className="fa-solid fa-fingerprint"></i>
            </button>
            <div className="space-y-1">
              <div className="font-extrabold text-sm">
                {isScanningFp
                  ? 'Verifying Secure Enclave Biometrics...'
                  : '1. Hardware WebAuthn Fingerprint (1.0× Rate)'}
              </div>
              <p className="text-[11px] text-slate-300 max-w-xs">
                TouchID / FaceID / Android BiometricPrompt hardware enclave signing. Unlocks 100% (1.0×) Social Currency earning rate.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleHardwareFingerprintScan}
            className="px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs whitespace-nowrap"
          >
            {clearanceTier === 'hardware' && !duressMode ? 'Active (1.0×) ✓' : 'Scan Fingerprint'}
          </button>
        </div>

        {/* Software PIN Fallback (0.5x) & Coercion Duress PIN (9911) */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-sm text-slate-900 dark:text-white">
              2. Software PIN (0.5× Rate) &amp; Coercion Duress PIN (9911)
            </span>
            <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
              {duressMode ? 'DURESS DECOY (45 🪙)' : clearanceTier === 'pin' ? 'PIN 0.5× ACTIVE' : 'STANDBY'}
            </span>
          </div>

          <p className="text-[11px] text-slate-500">
            Enter a standard PIN (e.g. <code className="font-mono font-bold">1234</code>) for 0.5× sybil-safe fallback rate, or enter Duress Safety PIN{' '}
            <code className="font-mono font-bold text-rose-600">9911</code> to mask your real wallet behind a 45 🪙 decoy balance.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN (1234 or 9911)"
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold w-36"
            />
            <button
              type="button"
              onClick={() => handlePinAuthenticate(pinInput)}
              className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold"
            >
              Verify PIN (0.5×)
            </button>
            <button
              type="button"
              onClick={() => {
                setPinInput('9911');
                handlePinAuthenticate('9911');
              }}
              data-testid="activate-duress-pin-btn"
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
            >
              Test Duress PIN (9911)
            </button>
          </div>
        </div>

        {/* Automated Social Rank Slashing Guard */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
          <div className="flex items-center justify-between font-extrabold">
            <span>⚡ Automated Anti-Sybil Social Rank Slashing Guard</span>
            <span className="font-mono">Current Rank: {socialRank}</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Submitting forged ZKP-PoT transit proofs or double-spending offline vouchers triggers cryptographic slashing.
          </p>
          <button
            type="button"
            onClick={handleSlashSimulation}
            className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold"
          >
            Simulate Disputed Claim Slashing Audit (-1 Rank)
          </button>
        </div>

        {/* Live Cryptographic Enclave Audit Log */}
        <div className="p-3.5 rounded-2xl bg-slate-950 text-slate-200 font-mono text-[11px] space-y-1.5 max-h-36 overflow-y-auto">
          <div className="text-emerald-400 font-bold">
            Live Ed25519 Biometric &amp; Enclave Attestation Log:
          </div>
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="py-1 border-b border-slate-800 flex items-center justify-between gap-2"
            >
              <span className="truncate">
                [{log.timestamp}] {log.event}
              </span>
              <span className="text-amber-300 shrink-0">{log.signatureHex.slice(0, 18)}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-xs"
        >
          Close Biometric Security Gate
        </button>
      </div>
    </div>
  );
};
