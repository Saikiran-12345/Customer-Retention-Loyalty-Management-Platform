/**
 * Referral Self-Referral Fraud Scoring Engine
 */

import { ReferralFraudAuditRecord } from '../services/referralFraudDetectionService';

export interface FraudRiskScoreEvaluation {
  auditId: string;
  referrerName: string;
  riskCategory: 'Critical Fraud Suspicion' | 'Moderate Risk' | 'Low Risk';
  recommendedSecurityAction: string;
}

/**
 * Evaluates referral claims against fraud detection heuristics
 */
export function evaluateReferralFraudHeuristics(audits: ReferralFraudAuditRecord[]): FraudRiskScoreEvaluation[] {
  return audits.map(a => {
    let riskCategory: FraudRiskScoreEvaluation['riskCategory'] = 'Low Risk';
    let recommendedSecurityAction = 'Clear referral payout bonus.';

    if (a.riskScore >= 80 || a.fraudFlagReason === 'same_credit_card') {
      riskCategory = 'Critical Fraud Suspicion';
      recommendedSecurityAction = 'Blacklist advocate account & deny referral bonus payout!';
    } else if (a.riskScore >= 50) {
      riskCategory = 'Moderate Risk';
      recommendedSecurityAction = 'Hold payout pending manual email verification.';
    }

    return {
      auditId: a.id,
      referrerName: a.referrerName,
      riskCategory,
      recommendedSecurityAction,
    };
  });
}
