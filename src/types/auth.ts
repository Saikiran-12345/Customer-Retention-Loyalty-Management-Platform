/**
 * Authentication and User Session domain types
 */

export type UserRole = 'admin' | 'manager' | 'agent' | 'analyst';

export interface UserPermissions {
  canManageCustomers: boolean;
  canManageLoyalty: boolean;
  canManageCampaigns: boolean;
  canManageUsers: boolean;
  canExportData: boolean;
  canManageSettings: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  department: string;
  permissions: UserPermissions;
  lastLoginAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token?: string;
}
