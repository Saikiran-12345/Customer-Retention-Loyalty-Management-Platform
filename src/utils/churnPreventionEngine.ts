/**
 * Churn Mitigation Decision Tree Engine
 */

import { Customer } from '../types';
import { ChurnPlaybookAction } from '../services/churnPreventionService';

export interface CustomerChurnIntervention {
  customerId: string;
  customerName: string;
  churnRiskScore: number;
  riskCategory: 'High Risk' | 'Medium Risk' | 'Low Risk';
  recommendedPlaybookTitle: string;
  incentiveOffer: string;
  recommendedChannel: string;
}

/**
 * Matches high churn risk customers with optimal retention playbook interventions
 */
export function matchCustomerRetentionInterventions(
  customers: Customer[],
  playbooks: ChurnPlaybookAction[]
): CustomerChurnIntervention[] {
  return customers.map(c => {
    let riskCategory: CustomerChurnIntervention['riskCategory'] = 'Low Risk';
    if (c.churnRiskScore >= 70) riskCategory = 'High Risk';
    else if (c.churnRiskScore >= 40) riskCategory = 'Medium Risk';

    const playbook = playbooks.find(p => p.triggerRiskLevel === riskCategory) || playbooks[0];

    return {
      customerId: c.id,
      customerName: `${c.firstName} ${c.lastName}`,
      churnRiskScore: c.churnRiskScore,
      riskCategory,
      recommendedPlaybookTitle: playbook ? playbook.actionTitle : 'Standard Newsletter',
      incentiveOffer: playbook ? playbook.incentiveOffer : 'None',
      recommendedChannel: playbook ? playbook.channel : 'email',
    };
  });
}
