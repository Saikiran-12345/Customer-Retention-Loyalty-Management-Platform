/**
 * Customer Acquisition CAC & 3-Year LTV Payback Master Calculator Service
 */

import { storageService } from './storageService';

export interface PaybackMasterRecord {
  id: string;
  acquisitionChannel: string;
  realizedCacUsd: number;
  projected3YearLtvUsd: number;
  ltvToCacRatio: number;
  paybackPeriodMonths: number;
  channelUnitEconomicsGrade: 'A+' | 'A' | 'B' | 'C';
}

const STORAGE_KEY = 'crm_payback_master_records';

export const INITIAL_PAYBACK_MASTER_RECORDS: PaybackMasterRecord[] = [
  {
    id: 'pay-master-1',
    acquisitionChannel: 'Google PPC Paid Search',
    realizedCacUsd: 45.31,
    projected3YearLtvUsd: 240.0,
    ltvToCacRatio: 5.3,
    paybackPeriodMonths: 4.2,
    channelUnitEconomicsGrade: 'A+',
  },
  {
    id: 'pay-master-2',
    acquisitionChannel: 'Meta Instagram Retargeting',
    realizedCacUsd: 65.0,
    projected3YearLtvUsd: 195.0,
    ltvToCacRatio: 3.0,
    paybackPeriodMonths: 7.8,
    channelUnitEconomicsGrade: 'A',
  },
];

export class CohortLtvCacPaybackMasterService {
  getAll(): PaybackMasterRecord[] {
    return storageService.getItem<PaybackMasterRecord[]>(STORAGE_KEY, INITIAL_PAYBACK_MASTER_RECORDS);
  }
}

export const cohortLtvCacPaybackMasterService = new CohortLtvCacPaybackMasterService();
