export type AuthClearanceTier = 'hardware' | 'pin';

export interface BiometricEnclaveStatus {
  enclaveId: string;
  keyAlgorithm: 'Ed25519-WebAuthn-FIDO2';
  publicKeyFingerprint: string;
  clearanceTier: AuthClearanceTier;
  duressActive: boolean;
  rewardMultiplier: number;
  lastVerifiedAt: string;
  antiSybilStatus: 'VERIFIED_HUMAN' | 'PIN_FALLBACK' | 'DURESS_DECOY_VAULT';
}

export interface FingerprintChallengeResult {
  success: boolean;
  clearanceTier: AuthClearanceTier;
  duressTriggered: boolean;
  rewardMultiplier: number;
  signatureHex: string;
  displayedBalanceOverride?: number;
  message: string;
}

class FingerprintAuthService {
  private enclaveState: BiometricEnclaveStatus = {
    enclaveId: 'ENCLAVE-FIDO2-UNL-09A4',
    keyAlgorithm: 'Ed25519-WebAuthn-FIDO2',
    publicKeyFingerprint: 'ed25519:8f94b2c1...77e1a09d',
    clearanceTier: 'hardware',
    duressActive: false,
    rewardMultiplier: 1.0,
    lastVerifiedAt: 'Active Session',
    antiSybilStatus: 'VERIFIED_HUMAN'
  };

  public getEnclaveStatus(): BiometricEnclaveStatus {
    return { ...this.enclaveState };
  }

  public verifyHardwareFingerprint(): FingerprintChallengeResult {
    const nonce = Math.random().toString(16).slice(2, 10);
    const sig = `ed25519:webauthn_hw_${nonce}_fido2_ok`;

    this.enclaveState = {
      ...this.enclaveState,
      clearanceTier: 'hardware',
      duressActive: false,
      rewardMultiplier: 1.0,
      lastVerifiedAt: new Date().toLocaleTimeString(),
      antiSybilStatus: 'VERIFIED_HUMAN'
    };

    return {
      success: true,
      clearanceTier: 'hardware',
      duressTriggered: false,
      rewardMultiplier: 1.0,
      signatureHex: sig,
      message:
        'Hardware Fingerprint Enclave (WebAuthn FIDO2) verified. Full 1.0x Social Currency rate unlocked.'
    };
  }

  public verifyPinCode(pinInput: string): FingerprintChallengeResult {
    const cleaned = pinInput.trim();

    if (cleaned === '9911') {
      const sig = `ed25519:duress_decoy_${Date.now().toString(16).slice(-6)}`;
      this.enclaveState = {
        ...this.enclaveState,
        clearanceTier: 'pin',
        duressActive: true,
        rewardMultiplier: 0.5,
        lastVerifiedAt: new Date().toLocaleTimeString(),
        antiSybilStatus: 'DURESS_DECOY_VAULT'
      };

      return {
        success: true,
        clearanceTier: 'pin',
        duressTriggered: true,
        rewardMultiplier: 0.5,
        signatureHex: sig,
        displayedBalanceOverride: 45,
        message:
          'Duress Safety PIN (9911) activated. Real Social Wallet hidden; displaying 45 🪙 decoy vault.'
      };
    }

    const sig = `ed25519:pin_sw_${Date.now().toString(16).slice(-6)}`;
    this.enclaveState = {
      ...this.enclaveState,
      clearanceTier: 'pin',
      duressActive: false,
      rewardMultiplier: 0.5,
      lastVerifiedAt: new Date().toLocaleTimeString(),
      antiSybilStatus: 'PIN_FALLBACK'
    };

    return {
      success: true,
      clearanceTier: 'pin',
      duressTriggered: false,
      rewardMultiplier: 0.5,
      signatureHex: sig,
      message:
        'Software PIN fallback verified. Operating at 0.5x Social Currency generation rate.'
    };
  }
}

export const fingerprintAuthService = new FingerprintAuthService();
