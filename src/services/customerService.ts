/**
 * Customer Management Service - CRUD, search, filter, segmentation updates
 */

import { storageService } from './storageService';
import { Customer, CustomerFilterState, CustomerSortOption, CustomerStatsSummary, CustomerStatus, CustomerSegmentType, LoyaltyTierName } from '../types';
import { INITIAL_CUSTOMERS } from '../constants/initialData';
import { filterBySearchQuery, sortItems, paginateItems } from '../utils/filterEngine';
import { calculateLoyaltyTier } from '../utils/loyaltyRules';
import { evaluateCustomerRetentionProfile } from '../utils/retentionEngine';
import { calculateEngagementBreakdown } from '../utils/engagementEngine';

const STORAGE_KEY = 'crm_customers';

export class CustomerService {
  /**
   * Get all customers from local storage, seeded if empty
   */
  getAll(): Customer[] {
    return storageService.getItem<Customer[]>(STORAGE_KEY, INITIAL_CUSTOMERS);
  }

  /**
   * Get single customer by ID
   */
  getById(id: string): Customer | null {
    const customers = this.getAll();
    return customers.find(c => c.id === id) || null;
  }

  /**
   * Create new customer profile
   */
  create(customerData: Omit<Customer, 'id' | 'customerCode' | 'registrationDate' | 'lastActivityDate' | 'churnRiskScore' | 'engagementScore' | 'totalPointsEarned' | 'totalPointsRedeemed' | 'totalPurchases' | 'totalSpend' | 'averageOrderValue' | 'notesCount'>): Customer {
    const customers = this.getAll();
    const nextCodeNumber = 1001 + customers.length;
    const now = new Date().toISOString();

    const newCustomer: Customer = {
      ...customerData,
      id: `cust-${Date.now()}`,
      customerCode: `CUST-${nextCodeNumber}`,
      registrationDate: now,
      lastActivityDate: now,
      lastPurchaseDate: null,
      totalPointsEarned: customerData.loyaltyPoints || 0,
      totalPointsRedeemed: 0,
      totalPurchases: 0,
      totalSpend: 0,
      averageOrderValue: 0,
      notesCount: 0,
      churnRiskScore: 10,
      engagementScore: 75,
      satisfactionRating: 5,
    };

    // Calculate initial tier and scores
    newCustomer.loyaltyTier = calculateLoyaltyTier(newCustomer.totalSpend, newCustomer.totalPointsEarned);
    const retentionProfile = evaluateCustomerRetentionProfile(newCustomer);
    newCustomer.churnRiskScore = retentionProfile.churnRiskScore;
    const engagement = calculateEngagementBreakdown(newCustomer);
    newCustomer.engagementScore = engagement.totalScore;

    customers.unshift(newCustomer);
    storageService.setItem(STORAGE_KEY, customers);
    return newCustomer;
  }

  /**
   * Update existing customer profile
   */
  update(id: string, updates: Partial<Customer>): Customer | null {
    const customers = this.getAll();
    const index = customers.findIndex(c => c.id === id);
    if (index === -1) return null;

    const existing = customers[index];
    const updated: Customer = {
      ...existing,
      ...updates,
      lastActivityDate: new Date().toISOString(),
    };

    // Recalculate tier and churn/engagement scores
    updated.loyaltyTier = calculateLoyaltyTier(updated.totalSpend, updated.totalPointsEarned);
    const retentionProfile = evaluateCustomerRetentionProfile(updated);
    updated.churnRiskScore = retentionProfile.churnRiskScore;
    const engagement = calculateEngagementBreakdown(updated);
    updated.engagementScore = engagement.totalScore;

    customers[index] = updated;
    storageService.setItem(STORAGE_KEY, customers);
    return updated;
  }

  /**
   * Delete customer profile
   */
  delete(id: string): boolean {
    const customers = this.getAll();
    const filtered = customers.filter(c => c.id !== id);
    if (filtered.length === customers.length) return false;
    storageService.setItem(STORAGE_KEY, filtered);
    return true;
  }

  /**
   * Query customers with filtering, sorting, and pagination
   */
  query(
    filters: CustomerFilterState,
    sort: CustomerSortOption,
    page: number = 1,
    pageSize: number = 10
  ) {
    let result = this.getAll();

    // 1. Search Query
    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, [
        'firstName',
        'lastName',
        'email',
        'phone',
        'customerCode',
      ]);
    }

    // 2. Status Filter
    if (filters.status && filters.status !== 'all') {
      result = result.filter(c => c.status === filters.status);
    }

    // 3. Segment Filter
    if (filters.segment && filters.segment !== 'all') {
      result = result.filter(c => c.segment === filters.segment);
    }

    // 4. Loyalty Tier Filter
    if (filters.loyaltyTier && filters.loyaltyTier !== 'all') {
      result = result.filter(c => c.loyaltyTier === filters.loyaltyTier);
    }

    // 5. Numeric Spend & Points range
    if (filters.minSpend !== undefined) result = result.filter(c => c.totalSpend >= filters.minSpend!);
    if (filters.maxSpend !== undefined) result = result.filter(c => c.totalSpend <= filters.maxSpend!);
    if (filters.minPoints !== undefined) result = result.filter(c => c.loyaltyPoints >= filters.minPoints!);
    if (filters.maxPoints !== undefined) result = result.filter(c => c.loyaltyPoints <= filters.maxPoints!);
    if (filters.minChurnRisk !== undefined) result = result.filter(c => c.churnRiskScore >= filters.minChurnRisk!);

    // 6. Tags filter
    if (filters.tags && filters.tags.length > 0) {
      result = result.filter(c => filters.tags.every(tag => c.tags.includes(tag)));
    }

    // 7. Sort
    result = sortItems(result, sort.field as any, sort.order);

    // 8. Paginate
    return paginateItems(result, page, pageSize);
  }

  /**
   * Get high level statistics summary
   */
  getSummaryStats(): CustomerStatsSummary {
    const customers = this.getAll();
    const totalCustomers = customers.length;
    if (totalCustomers === 0) {
      return {
        totalCustomers: 0,
        activeCustomers: 0,
        inactiveCustomers: 0,
        atRiskCustomers: 0,
        vipCustomers: 0,
        newCustomersThisMonth: 0,
        averageSpendPerCustomer: 0,
        averageLoyaltyBalance: 0,
        averageRetentionRate: 100,
      };
    }

    const activeCustomers = customers.filter(c => c.status === 'active' || c.status === 'vip' || c.status === 'new').length;
    const inactiveCustomers = customers.filter(c => c.status === 'inactive' || c.status === 'churned').length;
    const atRiskCustomers = customers.filter(c => c.status === 'at_risk' || c.churnRiskScore >= 50).length;
    const vipCustomers = customers.filter(c => c.status === 'vip' || c.loyaltyTier === 'Diamond' || c.loyaltyTier === 'Platinum').length;

    const totalSpendAll = customers.reduce((sum, c) => sum + c.totalSpend, 0);
    const totalPointsAll = customers.reduce((sum, c) => sum + c.loyaltyPoints, 0);

    const now = new Date();
    const newCustomersThisMonth = customers.filter(c => {
      const reg = new Date(c.registrationDate);
      return reg.getMonth() === now.getMonth() && reg.getFullYear() === now.getFullYear();
    }).length;

    const retentionRate = Math.round((activeCustomers / totalCustomers) * 100);

    return {
      totalCustomers,
      activeCustomers,
      inactiveCustomers,
      atRiskCustomers,
      vipCustomers,
      newCustomersThisMonth,
      averageSpendPerCustomer: totalSpendAll / totalCustomers,
      averageLoyaltyBalance: Math.round(totalPointsAll / totalCustomers),
      averageRetentionRate: retentionRate,
    };
  }

  /**
   * Bulk update status for multiple customers
   */
  bulkUpdateStatus(customerIds: string[], newStatus: CustomerStatus): number {
    const customers = this.getAll();
    let count = 0;
    const updated = customers.map(c => {
      if (customerIds.includes(c.id)) {
        count++;
        return { ...c, status: newStatus, lastActivityDate: new Date().toISOString() };
      }
      return c;
    });
    storageService.setItem(STORAGE_KEY, updated);
    return count;
  }
}

export const customerService = new CustomerService();
