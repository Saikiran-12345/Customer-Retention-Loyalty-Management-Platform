import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { winbackConversionVelocityService, WinbackVelocityItem } from '../../../services/winbackConversionVelocityService';
import { Zap, Clock, RefreshCw } from 'lucide-react';

export const WinbackConversionVelocityView: React.FC = () => {
  const velocities = useMemo(() => winbackConversionVelocityService.getAll(), []);

  const columns = [
    {
      key: 'campaignSequenceName',
      header: 'Win-Back Campaign Drip Sequence',
      sortable: true,
      cell: (row: WinbackVelocityItem) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignSequenceName}</span>,
    },
    {
      key: 'averageDaysToReengage',
      header: 'Avg Days to Re-engage',
      align: 'center' as const,
      cell: (row: WinbackVelocityItem) => <span className="font-bold font-mono text-indigo-600">{row.averageDaysToReengage} days</span>,
    },
    {
      key: 'reengagedCount',
      header: 'Re-engaged Accounts',
      align: 'center' as const,
      cell: (row: WinbackVelocityItem) => <span className="font-mono text-slate-600">{row.reengagedCount} accounts</span>,
    },
    {
      key: 'conversionVelocityTier',
      header: 'Velocity Rating',
      align: 'right' as const,
      cell: (row: WinbackVelocityItem) => (
        <Badge variant={row.conversionVelocityTier === 'Rapid Re-Engagement' ? 'success' : 'primary'} size="sm">
          {row.conversionVelocityTier.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Win-Back Re-Engagement Conversion Velocity Matrix"
        subtitle="Measure average days elapsed from win-back email dispatch to customer purchase re-engagement."
      />

      <Card title="Win-Back Conversion Velocity Table">
        <Table columns={columns} data={velocities} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
