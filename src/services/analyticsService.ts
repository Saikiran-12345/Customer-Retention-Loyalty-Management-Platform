/**
 * Analytics Data Service - Generates time-series and aggregate distribution metrics for dashboard charts
 */

import { customerService } from './customerService';
import { purchaseService } from './purchaseService';
import { loyaltyService } from './loyaltyService';
import { TimeSeriesDataPoint, SegmentDistributionData, TierDistributionData, CategoryRevenueData } from '../types';

export class AnalyticsService {
  /**
   * Generates monthly/daily time series revenue, orders, points, and churn trends
   */
  getTimeSeriesData(days: number = 30): TimeSeriesDataPoint[] {
    const points: TimeSeriesDataPoint[] = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      const label = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

      // Generate realistic daily trend curve based on day offset
      const baseRev = 1200 + Math.sin(i * 0.5) * 400 + (days - i) * 15;
      const orders = Math.max(1, Math.round(baseRev / 250));

      points.push({
        date: dateStr,
        label,
        revenue: Math.round(baseRev),
        ordersCount: orders,
        newCustomers: (i % 3 === 0) ? 2 : 1,
        retainedCustomers: Math.round(orders * 0.8),
        pointsEarned: Math.round(baseRev * 1.5),
        pointsRedeemed: Math.round(baseRev * 0.4),
        churnCount: (i % 7 === 0) ? 1 : 0,
      });
    }

    return points;
  }

  /**
   * Returns revenue breakdown by product category
   */
  getCategoryRevenueDistribution(): CategoryRevenueData[] {
    const purchases = purchaseService.getAll();
    const categoryMap = new Map<string, { revenue: number; ordersCount: number }>();

    purchases.forEach(order => {
      order.items.forEach(item => {
        const cat = item.category || 'General';
        const existing = categoryMap.get(cat) || { revenue: 0, ordersCount: 0 };
        categoryMap.set(cat, {
          revenue: existing.revenue + item.totalPrice,
          ordersCount: existing.ordersCount + 1,
        });
      });
    });

    const totalRev = Array.from(categoryMap.values()).reduce((sum, v) => sum + v.revenue, 0) || 1;

    return Array.from(categoryMap.entries()).map(([category, val]) => ({
      category,
      revenue: val.revenue,
      ordersCount: val.ordersCount,
      sharePercentage: Math.round((val.revenue / totalRev) * 100 * 10) / 10,
    }));
  }

  /**
   * Returns customer count and LTV by customer segment
   */
  getSegmentDistribution(): SegmentDistributionData[] {
    const customers = customerService.getAll();
    const total = customers.length || 1;
    const segments: Array<'new' | 'regular' | 'loyal' | 'vip' | 'inactive' | 'at_risk'> = ['new', 'regular', 'loyal', 'vip', 'inactive', 'at_risk'];

    return segments.map(segment => {
      const segCustomers = customers.filter(c => c.segment === segment);
      const count = segCustomers.length;
      const totalRev = segCustomers.reduce((sum, c) => sum + c.totalSpend, 0);

      return {
        segmentName: segment.replace('_', ' ').toUpperCase(),
        customerCount: count,
        percentage: Math.round((count / total) * 100 * 10) / 10,
        totalRevenue: totalRev,
        averageLtv: count > 0 ? Math.round(totalRev / count) : 0,
      };
    });
  }

  /**
   * Returns distribution of members across loyalty tiers
   */
  getTierDistribution(): TierDistributionData[] {
    const customers = customerService.getAll();
    const total = customers.length || 1;
    const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];

    return tiers.map(tier => {
      const tierMembers = customers.filter(c => c.loyaltyTier === tier);
      const count = tierMembers.length;
      const points = tierMembers.reduce((sum, c) => sum + c.loyaltyPoints, 0);

      return {
        tierName: tier,
        customerCount: count,
        percentage: Math.round((count / total) * 100 * 10) / 10,
        totalPointsBalance: points,
      };
    });
  }
}

export const analyticsService = new AnalyticsService();
