/**
 * Customer Order History Analytics Service
 */

import { calculateOrderBasketAnalytics, OrderBasketMetric } from '../utils/orderHistoryAnalyticsEngine';

export class OrderHistoryAnalyticsService {
  getBasketAnalytics(): OrderBasketMetric[] {
    return calculateOrderBasketAnalytics();
  }
}

export const orderHistoryAnalyticsService = new OrderHistoryAnalyticsService();
