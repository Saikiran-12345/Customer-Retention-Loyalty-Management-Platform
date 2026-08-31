import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { customDashboardConfiguratorService, DashboardWidgetConfig } from '../../../services/customDashboardConfiguratorService';
import { useNotifications } from '../../../hooks';
import { LayoutDashboard, Sliders, Eye, EyeOff } from 'lucide-react';

export const CustomDashboardConfiguratorView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const widgets = useMemo(() => customDashboardConfiguratorService.getAll(), [refreshTrigger]);

  const handleToggle = (id: string, title: string, currentVal: boolean) => {
    customDashboardConfiguratorService.toggleVisibility(id);
    addToast('info', 'Widget Toggled', `${title} is now ${!currentVal ? 'VISIBLE' : 'HIDDEN'}.`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'widgetTitle',
      header: 'Executive Dashboard Analytics Widget',
      sortable: true,
      cell: (row: DashboardWidgetConfig) => <span className="font-bold text-slate-900 dark:text-white">{row.widgetTitle}</span>,
    },
    {
      key: 'chartType',
      header: 'Visualization Type',
      cell: (row: DashboardWidgetConfig) => (
        <Badge variant="primary" size="sm">
          {row.chartType.toUpperCase()} CHART
        </Badge>
      ),
    },
    {
      key: 'gridColumnWidth',
      header: 'Grid Span Width',
      align: 'center' as const,
      cell: (row: DashboardWidgetConfig) => <span className="font-mono text-xs text-slate-500">{row.gridColumnWidth.toUpperCase()}</span>,
    },
    {
      key: 'isVisible',
      header: 'Visibility Status',
      align: 'right' as const,
      cell: (row: DashboardWidgetConfig) => (
        <Button
          variant={row.isVisible ? 'primary' : 'outline'}
          size="sm"
          onClick={() => handleToggle(row.id, row.widgetTitle, row.isVisible)}
        >
          {row.isVisible ? 'VISIBLE' : 'HIDDEN'}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Custom Executive Analytics Dashboard Widget Configurator"
        subtitle="Customize dashboard widget grid order, chart visualization styles, and metric card visibility."
      />

      <Card title="Analytics Dashboard Widgets Control Table">
        <Table columns={columns} data={widgets} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
