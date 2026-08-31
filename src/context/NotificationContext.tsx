import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ToastMessage } from '../types';
import { SystemNotification, notificationService } from '../services/notificationService';

interface NotificationContextType {
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, message?: string, duration?: number) => void;
  removeToast: (id: string) => void;
  systemNotifications: SystemNotification[];
  unreadCount: number;
  markNotificationAsRead: (id: string) => void;
  refreshNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [systemNotifications, setSystemNotifications] = useState<SystemNotification[]>([]);

  const refreshNotifications = useCallback(() => {
    const list = notificationService.getNotifications();
    setSystemNotifications(list);
  }, []);

  useEffect(() => {
    refreshNotifications();
  }, [refreshNotifications]);

  const addToast = useCallback((type: ToastMessage['type'], title: string, message?: string, duration: number = 4000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newToast: ToastMessage = {
      id,
      type,
      title,
      message,
      duration,
      timestamp: new Date().toISOString(),
    };

    setToasts(prev => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const markNotificationAsRead = useCallback((id: string) => {
    setSystemNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  }, []);

  const unreadCount = systemNotifications.filter(n => !n.isRead).length;

  return (
    <NotificationContext.Provider
      value={{
        toasts,
        addToast,
        removeToast,
        systemNotifications,
        unreadCount,
        markNotificationAsRead,
        refreshNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
