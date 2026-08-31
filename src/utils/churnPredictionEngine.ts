/**
 * Machine Learning Style Decision-Tree Churn Prediction Engine
 */

import { Customer, PurchaseRecord, CustomerFeedback } from '../types';
import { calculateDaysBetween } from './retentionEngine';

export interface ChurnPredictionModel {
  customerId: string;
  customerName: string;
  email: string;
  churnProbability: number; // 0.00 to 1.00 (0% to 100%)
  predictedDaysToChurn: number;
  primaryRiskReason: string;
  riskSeverity: 'low' | 'moderate' | 'high' | 'critical';
  confidenceScore: number; // 0 to 100
  mitigationStrategy: string;
}

export interface ChurnModelParameters {
  inactivityWeight: number; // e.g. 0.40
  engagementWeight: number; // e.g. 0.25
  csatWeight: number; // e.g. 0.20
  frequencyWeight: number; // e.g. 0.15
  criticalInactivityDays: number; // e.g. 90
}

export const DEFAULT_CHURN_PARAMETERS: ChurnModelParameters = {
  inactivityWeight: 0.40,
  engagementWeight: 0.25,
  csatWeight: 0.20,
  frequencyWeight: 0.15,
  criticalInactivityDays: 90,
};

/**
 * Evaluates decision tree rules to predict churn probability for a customer profile
 */
export function predictCustomerChurn(
  customer: Customer,
  customerPurchases: PurchaseRecord[] = [],
  customerFeedbacks: CustomerFeedback[] = [],
  params: ChurnModelParameters = DEFAULT_CHURN_PARAMETERS
): ChurnPredictionModel {
  const daysSinceLastPurchase = calculateDaysBetween(customer.lastPurchaseDate);
  const daysSinceLastActivity = calculateDaysBetween(customer.lastActivityDate);

  let inactivityRisk = 0;
  if (daysSinceLastPurchase >= 180) {
    inactivityRisk = 1.0;
  } else if (daysSinceLastPurchase >= 90) {
    inactivityRisk = 0.8;
  } else if (daysSinceLastPurchase >= 45) {
    inactivityRisk = 0.5;
  } else if (daysSinceLastPurchase >= 30) {
    inactivityRisk = 0.25;
  } else {
    inactivityRisk = 0.05;
  }

  const engagementRisk = Math.max(0, (100 - customer.engagementScore) / 100);

  let csatRisk = 0.2;
  if (customer.satisfactionRating) {
    if (customer.satisfactionRating <= 1) csatRisk = 1.0;
    else if (customer.satisfactionRating === 2) csatRisk = 0.85;
    else if (customer.satisfactionRating === 3) csatRisk = 0.5;
    else if (customer.satisfactionRating === 4) csatRisk = 0.15;
    else csatRisk = 0.0;
  }

  let frequencyRisk = 0.2;
  if (customer.totalPurchases === 0) frequencyRisk = 0.9;
  else if (customer.totalPurchases === 1 && daysSinceLastPurchase > 30) frequencyRisk = 0.75;
  else if (customer.totalPurchases <= 3) frequencyRisk = 0.4;
  else frequencyRisk = 0.1;

  const churnProbabilityRaw =
    inactivityRisk * params.inactivityWeight +
    engagementRisk * params.engagementWeight +
    csatRisk * params.csatWeight +
    frequencyRisk * params.frequencyWeight;

  const churnProbability = Math.min(1.0, Math.max(0.0, Math.round(churnProbabilityRaw * 100) / 100));

  let riskSeverity: ChurnPredictionModel['riskSeverity'] = 'low';
  if (churnProbability >= 0.75) riskSeverity = 'critical';
  else if (churnProbability >= 0.50) riskSeverity = 'high';
  else if (churnProbability >= 0.25) riskSeverity = 'moderate';

  let primaryRiskReason = 'Normal customer purchase cycle';
  let mitigationStrategy = 'Maintain standard automated email updates and loyalty points reminders.';

  if (inactivityRisk >= 0.8) {
    primaryRiskReason = `Extended inactivity (${daysSinceLastPurchase} days without an order)`;
    mitigationStrategy = 'Issue 15% Win-Back Discount Voucher with 14-day expiration.';
  } else if (csatRisk >= 0.8) {
    primaryRiskReason = `Low CSAT feedback rating (${customer.satisfactionRating}/5 stars)`;
    mitigationStrategy = 'Schedule urgent phone call outreach and issue 250 goodwill bonus points.';
  } else if (engagementRisk >= 0.7) {
    primaryRiskReason = `Low overall engagement index (${customer.engagementScore}/100)`;
    mitigationStrategy = 'Send product recommendations and double points tier promotion.';
  } else if (frequencyRisk >= 0.75) {
    primaryRiskReason = 'One-time buyer stagnation';
    mitigationStrategy = 'Send onboarding follow-up offer for second purchase.';
  }

  const predictedDaysToChurn = Math.max(0, Math.round((1.0 - churnProbability) * 90));
  const confidenceScore = Math.round(85 + (customerPurchases.length > 3 ? 10 : 0));

  return {
    customerId: customer.id,
    customerName: `${customer.firstName} ${customer.lastName}`,
    email: customer.email,
    churnProbability,
    predictedDaysToChurn,
    primaryRiskReason,
    riskSeverity,
    confidenceScore,
    mitigationStrategy,
  };
}
