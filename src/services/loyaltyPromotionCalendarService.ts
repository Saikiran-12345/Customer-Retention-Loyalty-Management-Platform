/**
 * Loyalty Points Multiplier Promotion Calendar Schedule Service
 */

import { storageService } from './storageService';

export interface PromotionCalendarEvent {
  id: string;
  eventName: string;
  multiplierRate: number; // e.g. 2.0x, 3.0x
  startDate: string;
  endDate: string;
  targetCategory: string; // e.g. "Electronics", "All Products"
  status: 'scheduled' | 'active' | 'completed';
}

const STORAGE_KEY = 'crm_promotion_calendar';

export const INITIAL_PROMOTION_EVENTS: PromotionCalendarEvent[] = [
  {
    id: 'cal-101',
    eventName: 'Labor Day Weekend 2.0x Double Points Special',
    multiplierRate: 2.0,
    startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    targetCategory: 'All Catalog Products',
    status: 'scheduled',
  },
  {
    id: 'cal-102',
    eventName: 'Electronics Triple Points Flash Day (3.0x)',
    multiplierRate: 3.0,
    startDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    targetCategory: 'Electronics & Audio',
    status: 'scheduled',
  },
];

export class LoyaltyPromotionCalendarService {
  getAll(): PromotionCalendarEvent[] {
    return storageService.getItem<PromotionCalendarEvent[]>(STORAGE_KEY, INITIAL_PROMOTION_EVENTS);
  }

  createEvent(evt: Omit<PromotionCalendarEvent, 'id' | 'status'>): PromotionCalendarEvent {
    const list = this.getAll();
    const item: PromotionCalendarEvent = {
      ...evt,
      id: `cal-${Date.now()}`,
      status: 'scheduled',
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const loyaltyPromotionCalendarService = new LoyaltyPromotionCalendarService();
