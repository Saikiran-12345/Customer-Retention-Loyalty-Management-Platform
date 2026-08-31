/**
 * System User Security Session Control & Active Logins Service
 */

import { storageService } from './storageService';

export interface UserSessionItem {
  id: string;
  userName: string;
  userRole: string;
  ipAddress: string;
  browserDevice: string;
  loginTime: string;
  lastActiveTime: string;
  isSessionActive: boolean;
}

const STORAGE_KEY = 'crm_user_sessions';

export const INITIAL_USER_SESSIONS: UserSessionItem[] = [
  {
    id: 'sess-1',
    userName: 'Saikiran (Admin)',
    userRole: 'Super Admin',
    ipAddress: '192.168.1.45',
    browserDevice: 'Chrome (Windows 11)',
    loginTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    lastActiveTime: new Date().toISOString(),
    isSessionActive: true,
  },
  {
    id: 'sess-2',
    userName: 'Alex Morgan',
    userRole: 'Senior Support Agent',
    ipAddress: '192.168.1.88',
    browserDevice: 'Firefox (macOS)',
    loginTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    lastActiveTime: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    isSessionActive: true,
  },
];

export class SecuritySessionControlService {
  getAll(): UserSessionItem[] {
    return storageService.getItem<UserSessionItem[]>(STORAGE_KEY, INITIAL_USER_SESSIONS);
  }

  terminateSession(id: string): UserSessionItem | null {
    const list = this.getAll();
    const item = list.find(s => s.id === id);
    if (!item) return null;

    item.isSessionActive = false;
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const securitySessionControlService = new SecuritySessionControlService();
