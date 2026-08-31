/**
 * Customer Follow-up & Reminder Management Service
 */

import { storageService } from './storageService';
import { Followup, FollowupFilterState, FollowupSummaryStats } from '../types';
import { INITIAL_FOLLOWUPS } from '../constants/initialData';
import { filterBySearchQuery, sortItems, paginateItems } from '../utils/filterEngine';

const STORAGE_KEY = 'crm_followups';

export class FollowupService {
  getAll(): Followup[] {
    const list = storageService.getItem<Followup[]>(STORAGE_KEY, INITIAL_FOLLOWUPS);
    const today = new Date().toISOString().split('T')[0];

    // Automatically check for overdue items
    return list.map(item => {
      if (item.status === 'pending' && item.scheduledDate < today) {
        return { ...item, status: 'overdue' };
      }
      return item;
    });
  }

  getById(id: string): Followup | null {
    return this.getAll().find(f => f.id === id) || null;
  }

  getByCustomerId(customerId: string): Followup[] {
    return this.getAll().filter(f => f.customerId === customerId);
  }

  create(data: Omit<Followup, 'id' | 'createdAt' | 'status'>): Followup {
    const list = storageService.getItem<Followup[]>(STORAGE_KEY, INITIAL_FOLLOWUPS);
    const today = new Date().toISOString().split('T')[0];
    const isOverdue = data.scheduledDate < today;

    const followup: Followup = {
      ...data,
      id: `flw-${Date.now()}`,
      status: isOverdue ? 'overdue' : 'pending',
      createdAt: new Date().toISOString(),
    };

    list.unshift(followup);
    storageService.setItem(STORAGE_KEY, list);
    return followup;
  }

  update(id: string, updates: Partial<Followup>): Followup | null {
    const list = storageService.getItem<Followup[]>(STORAGE_KEY, INITIAL_FOLLOWUPS);
    const index = list.findIndex(f => f.id === id);
    if (index === -1) return null;

    const existing = list[index];
    const updated = { ...existing, ...updates };

    if (updates.status === 'completed' && !existing.completedDate) {
      updated.completedDate = new Date().toISOString();
    }

    list[index] = updated;
    storageService.setItem(STORAGE_KEY, list);
    return updated;
  }

  delete(id: string): boolean {
    const list = storageService.getItem<Followup[]>(STORAGE_KEY, INITIAL_FOLLOWUPS);
    const filtered = list.filter(f => f.id !== id);
    if (filtered.length === list.length) return false;
    storageService.setItem(STORAGE_KEY, filtered);
    return true;
  }

  query(
    filters: FollowupFilterState,
    sortField: keyof Followup = 'scheduledDate',
    sortOrder: 'asc' | 'desc' = 'asc',
    page: number = 1,
    pageSize: number = 10
  ) {
    let result = this.getAll();

    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, [
        'customerName',
        'title',
        'description',
        'assignedUser',
      ]);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter(f => f.status === filters.status);
    }

    if (filters.priority && filters.priority !== 'all') {
      result = result.filter(f => f.priority === filters.priority);
    }

    if (filters.channel && filters.channel !== 'all') {
      result = result.filter(f => f.channel === filters.channel);
    }

    result = sortItems(result, sortField, sortOrder);
    return paginateItems(result, page, pageSize);
  }

  getSummaryStats(): FollowupSummaryStats {
    const list = this.getAll();
    const total = list.length;
    if (total === 0) {
      return { totalFollowups: 0, pendingCount: 0, completedCount: 0, overdueCount: 0, cancelledCount: 0, completionRate: 0 };
    }

    const pendingCount = list.filter(f => f.status === 'pending').length;
    const completedCount = list.filter(f => f.status === 'completed').length;
    const overdueCount = list.filter(f => f.status === 'overdue').length;
    const cancelledCount = list.filter(f => f.status === 'cancelled').length;

    const completionRate = Math.round((completedCount / total) * 100);

    return {
      totalFollowups: total,
      pendingCount,
      completedCount,
      overdueCount,
      cancelledCount,
      completionRate,
    };
  }
}

export const followupService = new FollowupService();
