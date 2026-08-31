/**
 * Support Ticket SLA Breach Risk Evaluator Engine
 */

import { SlaBreachRiskItem } from '../services/supportSlaBreachPredictorService';

export interface SlaRiskEvaluation {
  ticketId: string;
  customerName: string;
  minutesUntilBreach: number;
  urgencyLevel: 'Critical Imminent Breach' | 'Warning' | 'On Schedule';
}

/**
 * Calculates time remaining until SLA breach for open support tickets
 */
export function calculateSlaBreachTimes(items: SlaBreachRiskItem[]): SlaRiskEvaluation[] {
  return items.map(item => {
    const minutesUntilBreach = Math.max(0, item.maxSlaMinutesAllowed - item.openMinutes);

    let urgencyLevel: SlaRiskEvaluation['urgencyLevel'] = 'On Schedule';
    if (minutesUntilBreach <= 15) urgencyLevel = 'Critical Imminent Breach';
    else if (minutesUntilBreach <= 60) urgencyLevel = 'Warning';

    return {
      ticketId: item.ticketId,
      customerName: item.customerName,
      minutesUntilBreach,
      urgencyLevel,
    };
  });
}
