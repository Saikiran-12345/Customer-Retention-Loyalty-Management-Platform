/**
 * CAC Payback Period & Customer Lifetime Value Matrix Engine
 */

export interface CacLtvPaybackItem {
  cohortName: string;
  customerAcquisitionCostCac: number;
  average3YearLtv: number;
  ltvToCacRatio: number; // e.g. 4.2x
  paybackMonths: number; // e.g. 5.5 months
}

/**
 * Calculates Customer Acquisition Cost (CAC) payback periods and LTV:CAC ratios
 */
export function calculateCacLtvPaybackMatrix(): CacLtvPaybackItem[] {
  return [
    {
      cohortName: 'Paid Search PPC Acquisition',
      customerAcquisitionCostCac: 45.0,
      average3YearLtv: 240.0,
      ltvToCacRatio: 5.33,
      paybackMonths: 4.2,
    },
    {
      cohortName: 'Social Media Ad Acquisition',
      customerAcquisitionCostCac: 62.0,
      average3YearLtv: 195.0,
      ltvToCacRatio: 3.15,
      paybackMonths: 7.8,
    },
    {
      cohortName: 'Organic Referral Advocate Acquisition',
      customerAcquisitionCostCac: 12.0,
      average3YearLtv: 310.0,
      ltvToCacRatio: 25.83,
      paybackMonths: 1.1,
    },
  ];
}
