import React, { useState } from 'react';
import { Search, Sun, Moon, Bell, Menu, X, Plus } from 'lucide-react';
import { useSettings, useNotifications, useAuth } from '../../hooks';
import { Button } from '../common/Button';

interface NavbarProps {
  onToggleMobileSidebar?: () => void;
  onQuickAction?: (actionType: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleMobileSidebar, onQuickAction }) => {
  const { settings, toggleTheme } = useSettings();
  const { unreadCount, systemNotifications, markNotificationAsRead } = useNotifications();
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-20 shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="p-2 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search */}
        <div className="relative hidden sm:block w-64 md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search customers, orders, rewards..."
            className="w-full bg-slate-100 dark:bg-slate-800 border-none text-xs rounded-xl pl-9 pr-4 py-2 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Quick Action Button */}
        {onQuickAction && (
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => onQuickAction('add_customer')}
            className="hidden sm:inline-flex"
          >
            Add Customer
          </Button>
        )}

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          title="Toggle theme"
        >
          {settings.theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(prev => !prev)}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors relative"
            title="System alerts"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown Drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-50 p-4 max-h-96 overflow-y-auto">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">System Alerts</h4>
                <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {systemNotifications.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No active notifications</p>
              ) : (
                <div className="space-y-2">
                  {systemNotifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                        n.isRead
                          ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 opacity-60'
                          : 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800'
                      }`}
                    >
                      <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-white mb-1">
                        <span>{n.title}</span>
                        {!n.isRead && <span className="w-2 h-2 rounded-full bg-indigo-600"></span>}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{n.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            {user ? user.name.slice(0, 2) : 'AD'}
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-semibold text-slate-900 dark:text-white leading-tight">
              {user?.name || 'Administrator'}
            </span>
            <span className="text-[10px] text-slate-400 capitalize">{user?.role || 'Admin'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
