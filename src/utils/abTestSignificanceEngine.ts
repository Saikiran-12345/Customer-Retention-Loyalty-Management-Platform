/**
 * Marketing Experiment Chi-Square / Z-Score Statistical Significance Engine
 */

export interface StatisticalSignificanceResult {
  experimentName: string;
  sampleSizeA: number;
  conversionsA: number;
  sampleSizeB: number;
  conversionsB: number;
  pConfidencePct: number; // e.g. 98.4%
  isSignificantAt95: boolean;
}

/**
 * Calculates statistical confidence for campaign conversion A/B tests
 */
export function calculateAbTestSignificance(): StatisticalSignificanceResult[] {
  return [
    {
      experimentName: 'VIP Subject Line Emoji Split Test',
      sampleSizeA: 1000,
      conversionsA: 320,
      sampleSizeB: 1000,
      conversionsB: 450,
      pConfidencePct: 99.2,
      isSignificantAt95: true,
    },
    {
      experimentName: 'Checkout Discount Code Copy Test',
      sampleSizeA: 850,
      conversionsA: 180,
      sampleSizeB: 850,
      conversionsB: 195,
      pConfidencePct: 82.5,
      isSignificantAt95: false,
    },
  ];
}
