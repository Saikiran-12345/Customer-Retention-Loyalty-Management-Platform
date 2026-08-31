/**
 * Purchase & Order Management Service
 */

import { storageService } from './storageService';
import { PurchaseRecord, PurchaseFilterState, PurchaseSummaryStats, OrderStatus, PaymentMethod } from '../types';
import { INITIAL_PURCHASES } from '../constants/initialData';
import { customerService } from './customerService';
import { calculateEarnedPoints } from '../utils/loyaltyRules';
import { filterBySearchQuery, sortItems, paginateItems } from '../utils/filterEngine';

const STORAGE_KEY = 'crm_purchases';

export class PurchaseService {
  getAll(): PurchaseRecord[] {
    return storageService.getItem<PurchaseRecord[]>(STORAGE_KEY, INITIAL_PURCHASES);
  }

  getById(id: string): PurchaseRecord | null {
    const records = this.getAll();
    return records.find(r => r.id === id) || null;
  }

  getByCustomerId(customerId: string): PurchaseRecord[] {
    const records = this.getAll();
    return records.filter(r => r.customerId === customerId);
  }

  /**
   * Create a new purchase record and update customer spend & loyalty points automatically
   */
  createPurchase(purchaseData: Omit<PurchaseRecord, 'id' | 'orderNumber' | 'pointsEarned'>): PurchaseRecord {
    const records = this.getAll();
    const customer = customerService.getById(purchaseData.customerId);

    const nextOrderNum = 89400 + records.length + 1;
    const orderNumber = `ORD-${nextOrderNum}`;

    // Calculate points earned based on customer's current tier
    const tier = customer ? customer.loyaltyTier : 'Bronze';
    const pointsEarned = calculateEarnedPoints(purchaseData.totalAmount, tier);

    const newPurchase: PurchaseRecord = {
      ...purchaseData,
      id: `ord-${Date.now()}`,
      orderNumber,
      pointsEarned,
    };

    records.unshift(newPurchase);
    storageService.setItem(STORAGE_KEY, records);

    // Update customer stats if customer exists
    if (customer) {
      const updatedTotalPurchases = customer.totalPurchases + 1;
      const updatedTotalSpend = customer.totalSpend + purchaseData.totalAmount;
      const updatedAvgOrderValue = updatedTotalSpend / updatedTotalPurchases;
      const updatedPoints = customer.loyaltyPoints + pointsEarned;
      const updatedPointsEarned = customer.totalPointsEarned + pointsEarned;

      customerService.update(customer.id, {
        totalPurchases: updatedTotalPurchases,
        totalSpend: updatedTotalSpend,
        averageOrderValue: updatedAvgOrderValue,
        loyaltyPoints: updatedPoints,
        totalPointsEarned: updatedPointsEarned,
        lastPurchaseDate: purchaseData.orderDate,
        status: customer.status === 'new' ? 'active' : customer.status,
      });
    }

    return newPurchase;
  }

  query(
    filters: PurchaseFilterState,
    sortField: keyof PurchaseRecord = 'orderDate',
    sortOrder: 'asc' | 'desc' = 'desc',
    page: number = 1,
    pageSize: number = 10
  ) {
    let result = this.getAll();

    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, [
        'orderNumber',
        'customerName',
        'customerEmail',
        'storeLocation',
      ]);
    }

    if (filters.customerId) {
      result = result.filter(r => r.customerId === filters.customerId);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter(r => r.status === filters.status);
    }

    if (filters.paymentMethod && filters.paymentMethod !== 'all') {
      result = result.filter(r => r.paymentMethod === filters.paymentMethod);
    }

    if (filters.minAmount !== undefined) {
      result = result.filter(r => r.totalAmount >= filters.minAmount!);
    }

    if (filters.maxAmount !== undefined) {
      result = result.filter(r => r.totalAmount <= filters.maxAmount!);
    }

    if (filters.startDate) {
      result = result.filter(r => new Date(r.orderDate) >= new Date(filters.startDate!));
    }

    if (filters.endDate) {
      result = result.filter(r => new Date(r.orderDate) <= new Date(filters.endDate!));
    }

    result = sortItems(result, sortField, sortOrder);
    return paginateItems(result, page, pageSize);
  }

  getSummaryStats(): PurchaseSummaryStats {
    const purchases = this.getAll();
    const totalOrders = purchases.length;
    if (totalOrders === 0) {
      return {
        totalOrders: 0,
        totalRevenue: 0,
        averageOrderValue: 0,
        totalDiscountsGiven: 0,
        totalPointsIssued: 0,
        ordersByStatus: { completed: 0, pending: 0, processing: 0, refunded: 0, cancelled: 0 },
        ordersByPaymentMethod: { credit_card: 0, debit_card: 0, paypal: 0, apple_pay: 0, store_credit: 0, gift_card: 0 },
      };
    }

    const totalRevenue = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
    const averageOrderValue = totalRevenue / totalOrders;
    const totalDiscountsGiven = purchases.reduce((sum, p) => sum + (p.discountAmount || 0), 0);
    const totalPointsIssued = purchases.reduce((sum, p) => sum + p.pointsEarned, 0);

    const ordersByStatus: Record<OrderStatus, number> = { completed: 0, pending: 0, processing: 0, refunded: 0, cancelled: 0 };
    const ordersByPaymentMethod: Record<PaymentMethod, number> = { credit_card: 0, debit_card: 0, paypal: 0, apple_pay: 0, store_credit: 0, gift_card: 0 };

    purchases.forEach(p => {
      if (ordersByStatus[p.status] !== undefined) ordersByStatus[p.status]++;
      if (ordersByPaymentMethod[p.paymentMethod] !== undefined) ordersByPaymentMethod[p.paymentMethod]++;
    });

    return {
      totalOrders,
      totalRevenue,
      averageOrderValue,
      totalDiscountsGiven,
      totalPointsIssued,
      ordersByStatus,
      ordersByPaymentMethod,
    };
  }
}

export const purchaseService = new PurchaseService();
