/**
 * Navigation item structure and page routes definition
 */

export interface NavItem {
  id: string;
  label: string;
  path: string;
  iconName: string;
  badgeCount?: number;
  category?: 'core' | 'loyalty' | 'retention' | 'insights' | 'system';
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/', iconName: 'LayoutDashboard', category: 'core' },
  { id: 'customers', label: 'Customers', path: '/customers', iconName: 'Users', category: 'core' },
  { id: 'purchases', label: 'Purchases', path: '/purchases', iconName: 'ShoppingCart', category: 'core' },
  { id: 'activity', label: 'Customer Activity', path: '/activity', iconName: 'Activity', category: 'core' },

  { id: 'loyalty-overview', label: 'Loyalty Program', path: '/loyalty', iconName: 'Award', category: 'loyalty' },
  { id: 'rewards', label: 'Rewards Catalog', path: '/rewards', iconName: 'Gift', category: 'loyalty' },
  { id: 'segments', label: 'Customer Segments', path: '/segments', iconName: 'Filter', category: 'loyalty' },

  { id: 'retention', label: 'Retention & Churn', path: '/retention', iconName: 'UserCheck', category: 'retention' },
  { id: 'engagement', label: 'Engagement Score', path: '/engagement', iconName: 'Zap', category: 'retention' },
  { id: 'feedback', label: 'Feedback & NPS', path: '/feedback', iconName: 'MessageSquare', category: 'retention' },
  { id: 'followups', label: 'Follow-ups', path: '/followups', iconName: 'Calendar', category: 'retention' },
  { id: 'tasks', label: 'Tasks Kanban', path: '/tasks', iconName: 'CheckSquare', category: 'retention' },
  { id: 'campaigns', label: 'Campaigns', path: '/campaigns', iconName: 'Megaphone', category: 'retention' },

  { id: 'analytics', label: 'Analytics', path: '/analytics', iconName: 'BarChart3', category: 'insights' },
  { id: 'reports', label: 'Reports Builder', path: '/reports', iconName: 'FileText', category: 'insights' },

  { id: 'activity-logs', label: 'Activity Logs', path: '/activity-logs', iconName: 'History', category: 'system' },
  { id: 'data-management', label: 'Import / Export', path: '/data-management', iconName: 'Database', category: 'system' },
  { id: 'settings', label: 'Settings', path: '/settings', iconName: 'Settings', category: 'system' },
];
