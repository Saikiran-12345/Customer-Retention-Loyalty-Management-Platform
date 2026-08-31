/**
 * Customer Multi-Touchpoint Conversion Journey Mapping Engine
 */

import { TouchpointJourneyStep } from '../services/customerOmnichannelJourneyService';

export interface JourneyMappingSummary {
  customerCode: string;
  customerName: string;
  totalTouchpointsCount: number;
  primaryAttributedChannel: string;
  totalAttributedRevenue: number;
}

/**
 * Maps and aggregates customer multi-touchpoint conversion journeys
 */
export function mapCustomerJourneys(steps: TouchpointJourneyStep[]): JourneyMappingSummary[] {
  const map = new Map<string, JourneyMappingSummary>();

  steps.forEach(s => {
    const existing = map.get(s.customerCode);
    if (existing) {
      existing.totalTouchpointsCount++;
      existing.totalAttributedRevenue += s.conversionUpliftValueUsd;
    } else {
      map.set(s.customerCode, {
        customerCode: s.customerCode,
        customerName: s.customerName,
        totalTouchpointsCount: 1,
        primaryAttributedChannel: s.touchpointChannel.replace(/_/g, ' ').toUpperCase(),
        totalAttributedRevenue: s.conversionUpliftValueUsd,
      });
    }
  });

  return Array.from(map.values());
}
