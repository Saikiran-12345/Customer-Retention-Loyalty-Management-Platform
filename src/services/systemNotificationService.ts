/**
 * System Operational & Event Alert Notification Service
 */

import { storageService } from './storageService';
import { NotificationItem } from '../types';

const STORAGE_KEY = 'crm_system_notifications';

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'High Churn Risk Alert',
    message: 'Customer Alex Morgan has passed 90 days without placing an order.',
    type: 'warning',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    link: '#/retention',
  },
  {
    id: 'notif-2',
    title: 'Tier Upgrade Triggered',
    message: 'Customer Samantha Reed upgraded from Silver to Gold Tier.',
    type: 'success',
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    link: '#/loyalty',
  },
  {
    id: 'notif-3',
    title: 'Low Reward Stock',
    message: 'Physical Gift Box reward inventory is down to 2 items.',
    type: 'error',
    isRead: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    link: '#/rewards',
  },
];

export class SystemNotificationService {
  getAll(): NotificationItem[] {
    return storageService.getItem<NotificationItem[]>(STORAGE_KEY, INITIAL_NOTIFICATIONS);
  }

  markAsRead(id: string): void {
    const list = this.getAll().map(n => (n.id === id ? { ...n, isRead: true } : n));
    storageService.setItem(STORAGE_KEY, list);
  }

  markAllAsRead(): void {
    const list = this.getAll().map(n => ({ ...n, isRead: true }));
    storageService.setItem(STORAGE_KEY, list);
  }

  addNotification(title: string, message: string, type: NotificationItem['type'], link?: string): NotificationItem {
    const list = this.getAll();
    const item: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString(),
      link,
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const systemNotificationService = new SystemNotificationService();
