/**
 * Campaign Audience Demographic Distribution Service
 */

import { storageService } from './storageService';

export interface AudienceDemographicBreakdown {
  id: string;
  demographicGroup: string; // e.g. "Age 25-34", "North America Region", "Mobile Device Users"
  sharePercentage: number;
  averageOrderValueUsd: number;
  conversionRatePct: number;
}

const STORAGE_KEY = 'crm_audience_demographics';

export const INITIAL_DEMOGRAPHICS: AudienceDemographicBreakdown[] = [
  {
    id: 'demo-1',
    demographicGroup: 'Age 25-34 Young Professionals',
    sharePercentage: 42.5,
    averageOrderValueUsd: 165.0,
    conversionRatePct: 4.8,
  },
  {
    id: 'demo-2',
    demographicGroup: 'Age 35-48 Established Families',
    sharePercentage: 35.0,
    averageOrderValueUsd: 210.0,
    conversionRatePct: 5.4,
  },
  {
    id: 'demo-3',
    demographicGroup: 'Mobile App Power Users',
    sharePercentage: 22.5,
    averageOrderValueUsd: 145.0,
    conversionRatePct: 6.2,
  },
];

export class CampaignAudienceDemographicsService {
  getAll(): AudienceDemographicBreakdown[] {
    return storageService.getItem<AudienceDemographicBreakdown[]>(STORAGE_KEY, INITIAL_DEMOGRAPHICS);
  }
}

export const campaignAudienceDemographicsService = new CampaignAudienceDemographicsService();
