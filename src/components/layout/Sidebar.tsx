import React from 'react';
import { NAVIGATION_ITEMS } from '../../constants/navigation';
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Activity,
  Award,
  Gift,
  Filter,
  UserCheck,
  Zap,
  MessageSquare,
  Calendar,
  CheckSquare,
  Megaphone,
  BarChart3,
  FileText,
  History,
  Database,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  ShoppingCart: <ShoppingCart className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Gift: <Gift className="w-5 h-5" />,
  Filter: <Filter className="w-5 h-5" />,
  UserCheck: <UserCheck className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  MessageSquare: <MessageSquare className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  CheckSquare: <CheckSquare className="w-5 h-5" />,
  Megaphone: <Megaphone className="w-5 h-5" />,
  BarChart3: <BarChart3 className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  History: <History className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Settings: <Settings className="w-5 h-5" />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentPath,
  onNavigate,
  collapsed,
  onToggleCollapse,
}) => {
  const { user, logout } = useAuth();

  const categories = [
    { key: 'core', title: 'Main CRM' },
    { key: 'loyalty', title: 'Loyalty & Rewards' },
    { key: 'retention', title: 'Retention & Actions' },
    { key: 'insights', title: 'Analytics & Reports' },
    { key: 'system', title: 'System & Admin' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 bottom-0 z-30 bg-slate-900 text-slate-300 border-r border-slate-800 transition-all duration-300 flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="p-2 bg-indigo-600 rounded-xl text-white shrink-0 shadow-lg shadow-indigo-600/30">
            <Sparkles className="w-5 h-5" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-base text-white tracking-tight leading-none">RetentionHub</span>
              <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-semibold mt-1">CRM Platform</span>
            </div>
          )}
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors hidden md:block"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {categories.map(cat => {
          const catItems = NAVIGATION_ITEMS.filter(item => item.category === cat.key);
          if (catItems.length === 0) return null;

          return (
            <div key={cat.key} className="space-y-1">
              {!collapsed && (
                <h4 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {cat.title}
                </h4>
              )}
              {catItems.map(item => {
                const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.path)}
                    title={collapsed ? item.label : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/20'
                        : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-100'
                    }`}
                  >
                    <span className="shrink-0">{iconMap[item.iconName]}</span>
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Footer User Info */}
      <div className="p-3 border-t border-slate-800 shrink-0">
        <div className={`flex items-center gap-3 p-2 rounded-xl bg-slate-800/50 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-9 h-9 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/30 shrink-0">
            {user ? user.name.slice(0, 2) : 'SJ'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user?.name || 'Admin User'}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.email || 'admin@crm.com'}</p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={logout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
