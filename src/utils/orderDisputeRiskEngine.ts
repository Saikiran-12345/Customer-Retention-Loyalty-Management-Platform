/**
 * Customer Order Dispute & Fraud/Chargeback Risk Engine
 */

import { CustomerDisputeRecord } from '../services/orderDisputeRiskService';

export interface DisputeRiskEvaluation {
  disputeId: string;
  customerName: string;
  riskCategory: 'High Chargeback Risk' | 'Medium Risk' | 'Low Risk';
  recommendedAction: string;
}

/**
 * Evaluates order dispute records for potential fraud or chargeback risk
 */
export function evaluateDisputeRisk(disputes: CustomerDisputeRecord[]): DisputeRiskEvaluation[] {
  return disputes.map(d => {
    let riskCategory: DisputeRiskEvaluation['riskCategory'] = 'Low Risk';
    let recommendedAction = 'Issue standard store credit refund.';

    if (d.riskScore >= 70 || d.disputeAmount >= 200) {
      riskCategory = 'High Chargeback Risk';
      recommendedAction = 'Request delivery carrier proof of signature & challenge dispute.';
    } else if (d.riskScore >= 40) {
      riskCategory = 'Medium Risk';
      recommendedAction = 'Agent review required prior to approving refund.';
    }

    return {
      disputeId: d.id,
      customerName: d.customerName,
      riskCategory,
      recommendedAction,
    };
  });
}
