/**
 * Referral Affiliate Bonus Payout & Commission Calculator Engine
 */

import { ReferralLedgerEntry } from '../services/referralAffiliateLedgerService';

export interface AffiliateLedgerSummary {
  totalReferralsLogged: number;
  totalPointsCommissionAwarded: number;
  totalCashCreditAwarded: number;
  pendingPayoutCount: number;
}

/**
 * Summarizes affiliate referral commissions and pending payouts
 */
export function summarizeReferralAffiliateLedger(entries: ReferralLedgerEntry[]): AffiliateLedgerSummary {
  let totalPointsCommissionAwarded = 0;
  let totalCashCreditAwarded = 0;
  let pendingPayoutCount = 0;

  entries.forEach(e => {
    if (e.commissionType === 'points') totalPointsCommissionAwarded += e.commissionAmount;
    else if (e.commissionType === 'cash_credit') totalCashCreditAwarded += e.commissionAmount;

    if (e.payoutStatus === 'pending_verification') pendingPayoutCount++;
  });

  return {
    totalReferralsLogged: entries.length,
    totalPointsCommissionAwarded,
    totalCashCreditAwarded,
    pendingPayoutCount,
  };
}
