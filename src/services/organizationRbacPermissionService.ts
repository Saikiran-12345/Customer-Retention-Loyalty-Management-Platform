/**
 * Enterprise Organization Role-Based Access Control (RBAC) Service
 */

import { storageService } from './storageService';

export interface SystemUserRole {
  id: string;
  roleName: string; // e.g. "Super Admin", "Marketing Manager", "Support Agent", "Finance Auditor"
  description: string;
  canManageCustomers: boolean;
  canExportReports: boolean;
  canManageLoyaltyRules: boolean;
  canManageSystemSettings: boolean;
  assignedUserCount: number;
}

const STORAGE_KEY = 'crm_user_roles';

export const INITIAL_USER_ROLES: SystemUserRole[] = [
  {
    id: 'role-1',
    roleName: 'Super System Administrator',
    description: 'Full unconstrained administrative access to all CRM domain modules & security settings.',
    canManageCustomers: true,
    canExportReports: true,
    canManageLoyaltyRules: true,
    canManageSystemSettings: true,
    assignedUserCount: 3,
  },
  {
    id: 'role-2',
    roleName: 'Loyalty & Marketing Manager',
    description: 'Manage marketing campaigns, audience segments, discount vouchers, and tier rules.',
    canManageCustomers: true,
    canExportReports: true,
    canManageLoyaltyRules: true,
    canManageSystemSettings: false,
    assignedUserCount: 8,
  },
  {
    id: 'role-3',
    roleName: 'Customer Support Representative',
    description: 'Read-only access to customer profiles, support queues, and manual points adjustment.',
    canManageCustomers: true,
    canExportReports: false,
    canManageLoyaltyRules: false,
    canManageSystemSettings: false,
    assignedUserCount: 15,
  },
];

export class OrganizationRbacPermissionService {
  getAll(): SystemUserRole[] {
    return storageService.getItem<SystemUserRole[]>(STORAGE_KEY, INITIAL_USER_ROLES);
  }
}

export const organizationRbacPermissionService = new OrganizationRbacPermissionService();
