/**
 * Machine Learning Predictive Churn Model & Trajectory Router
 */

export interface MlChurnFeatureWeights {
  inactivityDaysWeight: number; // 0.45
  npsDetractorWeight: number; // 0.35
  slaBreachWeight: number; // 0.20
}

export const DEFAULT_ML_FEATURE_WEIGHTS: MlChurnFeatureWeights = {
  inactivityDaysWeight: 0.45,
  npsDetractorWeight: 0.35,
  slaBreachWeight: 0.20,
};

export function evaluateMlChurnScore(
  inactivityDays: number,
  npsRatingScore: number | undefined,
  supportBreachesCount: number,
  weights: MlChurnFeatureWeights = DEFAULT_ML_FEATURE_WEIGHTS
): number {
  const inactivityComponent = Math.min(100, (inactivityDays / 90) * 100);
  const npsComponent = npsRatingScore !== undefined ? (npsRatingScore <= 6 ? 100 : npsRatingScore <= 8 ? 40 : 0) : 30;
  const breachComponent = Math.min(100, supportBreachesCount * 33.3);

  return Math.round(
    inactivityComponent * weights.inactivityDaysWeight +
    npsComponent * weights.npsDetractorWeight +
    breachComponent * weights.slaBreachWeight
  );
}
