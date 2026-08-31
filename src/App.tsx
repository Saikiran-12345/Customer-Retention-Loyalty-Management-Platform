import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { NotificationProvider } from './context/NotificationContext';
import { MainLayout, ErrorBoundary } from './components/layout';
import { LoginView } from './components/modules/auth/LoginView';
import { DashboardView } from './components/modules/dashboard/DashboardView';
import { CustomerListView } from './components/modules/customers/CustomerListView';
import { CustomerDetailModal } from './components/modules/customers/CustomerDetailModal';
import { PurchasesListView } from './components/modules/purchases/PurchasesListView';
import { LoyaltyProgramView } from './components/modules/loyalty/LoyaltyProgramView';
import { RewardsCatalogView } from './components/modules/rewards/RewardsCatalogView';
import { SegmentsView } from './components/modules/segments/SegmentsView';
import { RetentionView } from './components/modules/retention/RetentionView';
import { EngagementView } from './components/modules/engagement/EngagementView';
import { FeedbackView } from './components/modules/feedback/FeedbackView';
import { FollowupsView } from './components/modules/followups/FollowupsView';
import { TasksKanbanView } from './components/modules/tasks/TasksKanbanView';
import { CampaignsView } from './components/modules/campaigns/CampaignsView';
import { AnalyticsView } from './components/modules/analytics/AnalyticsView';
import { ReportsView } from './components/modules/reports/ReportsView';
import { ActivityLogView } from './components/modules/activity/ActivityLogView';
import { DataManagementView } from './components/modules/data/DataManagementView';
import { SettingsView } from './components/modules/settings/SettingsView';
import { NotFoundView } from './components/modules/notfound/NotFoundView';
import { useModal } from './hooks';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.hash.slice(1) || '/');

  const addCustomerModal = useModal();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      setCurrentPath(hash || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const renderView = () => {
    switch (currentPath) {
      case '/':
      case '/dashboard':
        return <DashboardView onNavigate={navigate} onOpenAddCustomer={addCustomerModal.open} />;
      case '/customers':
        return <CustomerListView />;
      case '/purchases':
        return <PurchasesListView />;
      case '/activity':
        return <ActivityLogView />;
      case '/loyalty':
        return <LoyaltyProgramView />;
      case '/rewards':
        return <RewardsCatalogView />;
      case '/segments':
        return <SegmentsView />;
      case '/retention':
        return <RetentionView />;
      case '/engagement':
        return <EngagementView />;
      case '/feedback':
        return <FeedbackView />;
      case '/followups':
        return <FollowupsView />;
      case '/tasks':
        return <TasksKanbanView />;
      case '/campaigns':
        return <CampaignsView />;
      case '/analytics':
        return <AnalyticsView />;
      case '/reports':
        return <ReportsView />;
      case '/activity-logs':
        return <ActivityLogView />;
      case '/data-management':
        return <DataManagementView />;
      case '/settings':
        return <SettingsView />;
      default:
        return <NotFoundView onNavigateHome={() => navigate('/')} />;
    }
  };

  return (
    <MainLayout
      currentPath={currentPath}
      onNavigate={navigate}
      onQuickAction={() => navigate('/customers')}
    >
      {renderView()}
    </MainLayout>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <SettingsProvider>
        <AuthProvider>
          <NotificationProvider>
            <AppContent />
          </NotificationProvider>
        </AuthProvider>
      </SettingsProvider>
    </ErrorBoundary>
  );
};

export default App;
