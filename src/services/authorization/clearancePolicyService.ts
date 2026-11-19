import { AuthClearanceTier } from '../authentication/fingerprintAuthService';

export interface SlashingAuditRecord {
  id: string;
  offenderHandle: string;
  city: 'Mesa' | 'Tempe' | 'Phoenix';
  reason: string;
  slashedAmount: number;
  timestamp: string;
  proofHash: string;
}

export interface ClearanceEvaluation {
  allowed: boolean;
  effectiveMultiplier: number;
  adjustedRewardCoins: number;
  policyLabel: string;
}

export function roundCoins(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatCoins(value: number): string {
  const rounded = roundCoins(value);
  return Number.isInteger(rounded) ? rounded.toFixed(2) : rounded.toFixed(2);
}

class ClearancePolicyService {
  private slashingAuditLog: SlashingAuditRecord[] = [
    {
      id: 'SLASH-901',
      offenderHandle: '@sybil_bot_44',
      city: 'Mesa',
      reason: 'Grand Jury Indictment: Duplicate replay nonce on Dobson Ranch pool service claim',
      slashedAmount: 45.0,
      timestamp: '14m ago',
      proofHash: 'zkp:slash_901_mesa_burn'
    },
    {
      id: 'SLASH-884',
      offenderHandle: '@spoof_relay_19',
      city: 'Tempe',
      reason: 'Grand Jury Indictment: Unfulfilled Mill Ave ride share escrow claim',
      slashedAmount: 18.5,
      timestamp: '2h ago',
      proofHash: 'zkp:slash_884_tempe_burn'
    }
  ];

  /**
   * Evaluates fractional or full coin rewards scaled by Hardware WebAuthn (1.0x) vs Software PIN (0.5x).
   * Language practice rewards are fractional (e.g., 0.25, 0.50, 0.75 🪙).
   */
  public evaluateRewardClearance(
    baseCoins: number,
    clearanceTier: AuthClearanceTier,
    duressMode: boolean = false
  ): ClearanceEvaluation {
    if (duressMode) {
      return {
        allowed: true,
        effectiveMultiplier: 0.5,
        adjustedRewardCoins: roundCoins(Math.max(0.05, baseCoins * 0.5)),
        policyLabel: 'Duress Decoy Mode (0.5x Safe Vault)'
      };
    }

    if (clearanceTier === 'hardware') {
      return {
        allowed: true,
        effectiveMultiplier: 1.0,
        adjustedRewardCoins: roundCoins(baseCoins),
        policyLabel: 'WebAuthn 1.0x Hardware Verified'
      };
    }

    return {
      allowed: true,
      effectiveMultiplier: 0.5,
      adjustedRewardCoins: roundCoins(Math.max(0.05, baseCoins * 0.5)),
      policyLabel: 'Software PIN 0.5x Fallback'
    };
  }

  public canHostMeshModelShard(socialRank: string): boolean {
    const rankNum = parseInt(socialRank.replace(/\D/g, ''), 10) || 8;
    return rankNum >= 8;
  }

  public recordSlashedClaim(
    offenderHandle: string,
    reason: string,
    amount: number,
    city: 'Mesa' | 'Tempe' | 'Phoenix' = 'Mesa'
  ): SlashingAuditRecord {
    const record: SlashingAuditRecord = {
      id: `SLASH-${Math.floor(100 + Math.random() * 899)}`,
      offenderHandle,
      city,
      reason,
      slashedAmount: roundCoins(Math.abs(amount)),
      timestamp: 'Just now',
      proofHash: `zkp:slash_${Date.now().toString(16).slice(-6)}_burn`
    };
    this.slashingAuditLog = [record, ...this.slashingAuditLog];
    return record;
  }

  public getSlashingAuditLog(): SlashingAuditRecord[] {
    return [...this.slashingAuditLog];
  }
}

export const clearancePolicyService = new ClearancePolicyService();
