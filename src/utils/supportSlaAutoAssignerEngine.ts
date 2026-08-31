/**
 * Support Ticket Auto-Assignment Decision Engine
 */

import { TicketAutoAssignRule } from '../services/supportSlaAutoAssignerService';

export interface TicketAutoAssignDecision {
  customerTier: string;
  openMinutes: number;
  assignedGroup: string;
  isEscalated: boolean;
}

/**
 * Routes support tickets to specialist agent teams based on SLA rules
 */
export function evaluateTicketAutoAssignment(
  customerTier: string,
  openMinutes: number,
  rules: TicketAutoAssignRule[]
): TicketAutoAssignDecision {
  const matched = rules.find(r => r.tierTarget === customerTier) || rules[rules.length - 1];

  const isEscalated = openMinutes >= (matched ? matched.autoEscalateAfterMinutes : 60);

  return {
    customerTier,
    openMinutes,
    assignedGroup: matched ? matched.assignedAgentGroup : 'General Help Desk',
    isEscalated,
  };
}
