import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { systemFeatureFlagService, FeatureFlagItem } from '../../../services/systemFeatureFlagService';
import { useNotifications } from '../../../hooks';
import { ToggleLeft, ToggleRight, Sliders, Shield } from 'lucide-react';

export const SystemFeatureFlagManagerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const flags = useMemo(() => systemFeatureFlagService.getAll(), [refreshTrigger]);

  const handleToggle = (id: string, flagName: string, currentState: boolean) => {
    systemFeatureFlagService.toggleFlag(id);
    addToast(currentState ? 'warning' : 'success', 'Feature Flag Updated', `${flagName} is now ${!currentState ? 'ENABLED' : 'DISABLED'}.`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'flagName',
      header: 'Feature Flag Module Identifier',
      sortable: true,
      cell: (row: FeatureFlagItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.flagName}</span>
          <span className="font-mono text-[10px] text-slate-400">{row.flagKey}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: FeatureFlagItem) => (
        <Badge variant="primary" size="sm">
          {row.category.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'rolloutPercentage',
      header: 'Rollout Reach',
      align: 'center' as const,
      cell: (row: FeatureFlagItem) => <span className="font-bold font-mono text-indigo-600">{row.rolloutPercentage}%</span>,
    },
    {
      key: 'isEnabled',
      header: 'Flag Status',
      align: 'right' as const,
      cell: (row: FeatureFlagItem) => (
        <Button
          variant={row.isEnabled ? 'primary' : 'outline'}
          size="sm"
          onClick={() => handleToggle(row.id, row.flagName, row.isEnabled)}
        >
          {row.isEnabled ? 'ENABLED' : 'DISABLED'}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Global Configuration & Feature Flag Toggles"
        subtitle="Control runtime module availability, experimental feature rollouts, and domain engine feature flags."
      />

      <Card title="System Feature Flags Control Matrix">
        <Table columns={columns} data={flags} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
