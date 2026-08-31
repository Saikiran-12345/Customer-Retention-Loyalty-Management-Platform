import { describe, it, expect, beforeEach } from 'vitest';
import { systemNotificationService } from '../services/systemNotificationService';

describe('System Notification Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded system notifications', () => {
    const list = systemNotificationService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('adds new system notification item', () => {
    const item = systemNotificationService.addNotification('Low Inventory', 'Stock level low', 'error', '#/rewards');
    expect(item.id).toBeDefined();
    expect(item.type).toBe('error');
  });

  it('marks notifications as read', () => {
    const list = systemNotificationService.getAll();
    const id = list[0].id;
    systemNotificationService.markAsRead(id);
    const updated = systemNotificationService.getAll();
    expect(updated.find(n => n.id === id)?.isRead).toBe(true);
  });
});
