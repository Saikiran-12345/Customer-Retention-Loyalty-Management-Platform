/**
 * Retention & Churn Risk Analysis Service
 */

import { CustomerRetentionProfile, RetentionOverviewStats, CohortMetric } from '../types';
import { customerService } from './customerService';
import { evaluateCustomerRetentionProfile } from '../utils/retentionEngine';

export class RetentionService {
  /**
   * Evaluate churn risk profiles for all registered customers
   */
  getAllRetentionProfiles(): CustomerRetentionProfile[] {
    const customers = customerService.getAll();
    return customers.map(customer => evaluateCustomerRetentionProfile(customer));
  }

  /**
   * Filter profiles by churn risk level
   */
  getProfilesByRisk(riskLevel: 'low' | 'medium' | 'high' | 'critical'): CustomerRetentionProfile[] {
    return this.getAllRetentionProfiles().filter(p => p.churnRiskLevel === riskLevel);
  }

  /**
   * Returns retention overview dashboard metrics
   */
  getOverviewStats(): RetentionOverviewStats {
    const customers = customerService.getAll();
    const profiles = this.getAllRetentionProfiles();
    const total = customers.length;

    if (total === 0) {
      return {
        retentionRate: 100,
        churnRate: 0,
        activeCustomersCount: 0,
        inactiveCustomersCount: 0,
        atRiskCustomersCount: 0,
        criticalRiskCount: 0,
        winBackSuccessRate: 24.5,
        avgDaysBetweenPurchases: 45,
      };
    }

    const activeCount = customers.filter(c => c.status === 'active' || c.status === 'vip' || c.status === 'new').length;
    const inactiveCount = customers.filter(c => c.status === 'inactive' || c.status === 'churned').length;
    const atRiskCount = profiles.filter(p => p.churnRiskLevel === 'high' || p.churnRiskLevel === 'critical').length;
    const criticalCount = profiles.filter(p => p.churnRiskLevel === 'critical').length;

    const retentionRate = Math.round((activeCount / total) * 100 * 10) / 10;
    const churnRate = Math.round((100 - retentionRate) * 10) / 10;

    const daysSum = profiles.reduce((sum, p) => sum + p.daysSinceLastPurchase, 0);
    const avgDaysBetweenPurchases = Math.round(daysSum / total);

    return {
      retentionRate,
      churnRate,
      activeCustomersCount: activeCount,
      inactiveCustomersCount: inactiveCount,
      atRiskCustomersCount: atRiskCount,
      criticalRiskCount: criticalCount,
      winBackSuccessRate: 24.5,
      avgDaysBetweenPurchases,
    };
  }

  /**
   * Generate realistic cohort retention matrix data for charts and analytical tables
   */
  getCohortData(): CohortMetric[] {
    return [
      { cohortMonth: '2024-01', initialCount: 140, retentionByMonth: [100, 84, 76, 71, 68, 65, 62] },
      { cohortMonth: '2024-02', initialCount: 165, retentionByMonth: [100, 82, 74, 69, 64, 61, 58] },
      { cohortMonth: '2024-03', initialCount: 180, retentionByMonth: [100, 86, 78, 73, 70, 67, 65] },
      { cohortMonth: '2024-04', initialCount: 155, retentionByMonth: [100, 85, 77, 72, 69, 66] },
      { cohortMonth: '2024-05', initialCount: 190, retentionByMonth: [100, 88, 80, 75, 72] },
      { cohortMonth: '2024-06', initialCount: 210, retentionByMonth: [100, 89, 82, 78] },
      { cohortMonth: '2024-07', initialCount: 230, retentionByMonth: [100, 91, 85] },
      { cohortMonth: '2024-08', initialCount: 245, retentionByMonth: [100, 92] },
    ];
  }
}

export const retentionService = new RetentionService();
