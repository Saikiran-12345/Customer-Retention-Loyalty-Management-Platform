import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState } from '../types';
import { INITIAL_USER } from '../constants/initialData';
import { storageService } from '../services/storageService';

interface AuthContextType extends AuthState {
  login: (email: string, role?: User['role']) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const STORAGE_KEY = 'crm_auth_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    return storageService.getItem<User | null>(STORAGE_KEY, INITIAL_USER);
  });

  useEffect(() => {
    if (user) {
      storageService.setItem(STORAGE_KEY, user);
    } else {
      storageService.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = (email: string, role: User['role'] = 'admin') => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      role,
      department: 'Customer Loyalty Operations',
      lastLoginAt: new Date().toISOString(),
      permissions: {
        canManageCustomers: true,
        canManageLoyalty: true,
        canManageCampaigns: true,
        canManageUsers: role === 'admin',
        canExportData: true,
        canManageSettings: role === 'admin',
      },
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!user,
        user,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
