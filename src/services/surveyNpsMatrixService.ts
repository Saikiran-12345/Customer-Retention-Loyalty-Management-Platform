/**
 * Net Promoter Score Breakdown & Distribution Matrix Service
 */

import { storageService } from './storageService';

export interface NpsDistributionMetric {
  id: string;
  quarterPeriod: string; // e.g. "Q1 2026"
  promoterPercentage: number;
  passivePercentage: number;
  detractorPercentage: number;
  netPromoterScore: number;
  totalSurveysCount: number;
}

const STORAGE_KEY = 'crm_nps_matrix';

export const INITIAL_NPS_MATRIX: NpsDistributionMetric[] = [
  {
    id: 'nps-mat-1',
    quarterPeriod: 'Q1 2026',
    promoterPercentage: 62.4,
    passivePercentage: 24.1,
    detractorPercentage: 13.5,
    netPromoterScore: 49,
    totalSurveysCount: 850,
  },
  {
    id: 'nps-mat-2',
    quarterPeriod: 'Q4 2025',
    promoterPercentage: 58.0,
    passivePercentage: 26.0,
    detractorPercentage: 16.0,
    netPromoterScore: 42,
    totalSurveysCount: 720,
  },
];

export class SurveyNpsMatrixService {
  getAll(): NpsDistributionMetric[] {
    return storageService.getItem<NpsDistributionMetric[]>(STORAGE_KEY, INITIAL_NPS_MATRIX);
  }
}

export const surveyNpsMatrixService = new SurveyNpsMatrixService();
