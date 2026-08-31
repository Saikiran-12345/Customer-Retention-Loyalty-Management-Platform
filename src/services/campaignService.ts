/**
 * Marketing Campaign Service
 */

import { storageService } from './storageService';
import { Campaign, CampaignFilterState } from '../types';
import { INITIAL_CAMPAIGNS } from '../constants/initialData';
import { filterBySearchQuery, sortItems, paginateItems } from '../utils/filterEngine';

const STORAGE_KEY = 'crm_campaigns';

export class CampaignService {
  getAll(): Campaign[] {
    return storageService.getItem<Campaign[]>(STORAGE_KEY, INITIAL_CAMPAIGNS);
  }

  getById(id: string): Campaign | null {
    return this.getAll().find(c => c.id === id) || null;
  }

  create(data: Omit<Campaign, 'id' | 'createdAt' | 'reachedAudienceCount' | 'conversionCount' | 'conversionRate' | 'totalRevenueGenerated' | 'roi'>): Campaign {
    const list = this.getAll();
    const campaign: Campaign = {
      ...data,
      id: `cmp-${Date.now()}`,
      reachedAudienceCount: Math.round(data.targetAudienceCount * 0.85),
      conversionCount: Math.round(data.targetAudienceCount * 0.15),
      conversionRate: 15.0,
      totalRevenueGenerated: data.budget * 4.5,
      roi: 350.0,
      createdAt: new Date().toISOString(),
    };

    list.unshift(campaign);
    storageService.setItem(STORAGE_KEY, list);
    return campaign;
  }

  update(id: string, updates: Partial<Campaign>): Campaign | null {
    const list = this.getAll();
    const index = list.findIndex(c => c.id === id);
    if (index === -1) return null;

    const updated = { ...list[index], ...updates };
    list[index] = updated;
    storageService.setItem(STORAGE_KEY, list);
    return updated;
  }

  delete(id: string): boolean {
    const list = this.getAll();
    const filtered = list.filter(c => c.id !== id);
    if (filtered.length === list.length) return false;
    storageService.setItem(STORAGE_KEY, filtered);
    return true;
  }

  query(
    filters: CampaignFilterState,
    sortField: keyof Campaign = 'createdAt',
    sortOrder: 'asc' | 'desc' = 'desc',
    page: number = 1,
    pageSize: number = 10
  ) {
    let result = this.getAll();

    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, ['name', 'code', 'description', 'targetSegment']);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter(c => c.status === filters.status);
    }

    if (filters.type && filters.type !== 'all') {
      result = result.filter(c => c.type === filters.type);
    }

    result = sortItems(result, sortField, sortOrder);
    return paginateItems(result, page, pageSize);
  }
}

export const campaignService = new CampaignService();
