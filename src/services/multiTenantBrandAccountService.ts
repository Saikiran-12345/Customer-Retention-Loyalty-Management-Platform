/**
 * Multi-Tenant Enterprise Brand Account & Organization Service
 */

import { storageService } from './storageService';

export interface EnterpriseBrandTenant {
  id: string;
  brandName: string;
  domainName: string;
  subscriptionPlan: 'enterprise_starter' | 'enterprise_growth' | 'enterprise_unlimited';
  totalActiveCustomers: number;
  monthlyPointsIssued: number;
  monthlyRevenueAttributed: number;
  isActive: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_brand_tenants';

export const INITIAL_BRAND_TENANTS: EnterpriseBrandTenant[] = [
  {
    id: 'tnt-1',
    brandName: 'Acme Global Retail',
    domainName: 'retail.acmeglobal.com',
    subscriptionPlan: 'enterprise_unlimited',
    totalActiveCustomers: 45200,
    monthlyPointsIssued: 1250000,
    monthlyRevenueAttributed: 385000,
    isActive: true,
    createdAt: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'tnt-2',
    brandName: 'Nordic Apparel Group',
    domainName: 'nordicapparel.eu',
    subscriptionPlan: 'enterprise_growth',
    totalActiveCustomers: 18400,
    monthlyPointsIssued: 480000,
    monthlyRevenueAttributed: 142000,
    isActive: true,
    createdAt: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class MultiTenantBrandAccountService {
  getAll(): EnterpriseBrandTenant[] {
    return storageService.getItem<EnterpriseBrandTenant[]>(STORAGE_KEY, INITIAL_BRAND_TENANTS);
  }

  createTenant(data: Omit<EnterpriseBrandTenant, 'id' | 'totalActiveCustomers' | 'monthlyPointsIssued' | 'monthlyRevenueAttributed' | 'createdAt'>): EnterpriseBrandTenant {
    const list = this.getAll();
    const item: EnterpriseBrandTenant = {
      ...data,
      id: `tnt-${Date.now()}`,
      totalActiveCustomers: 0,
      monthlyPointsIssued: 0,
      monthlyRevenueAttributed: 0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const multiTenantBrandAccountService = new MultiTenantBrandAccountService();
