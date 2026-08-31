import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { activityLogService } from '../../../services/activityLogService';
import { ActivityLogItem } from '../../../types';
import { formatRelativeTime } from '../../../utils/formatters';
import { History, Shield, Info, AlertTriangle, CheckCircle } from 'lucide-react';

export const ActivityLogView: React.FC = () => {
  const logs = useMemo(() => activityLogService.getAll(), []);

  const columns = [
    {
      key: 'action',
      header: 'Action & Target Entity',
      sortable: true,
      cell: (row: ActivityLogItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.action}</span>
          <span className="text-[11px] text-slate-400">{row.targetEntityName || 'System'}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: ActivityLogItem) => (
        <Badge variant="primary" size="sm">
          {row.category.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      cell: (row: ActivityLogItem) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.description}</span>,
    },
    {
      key: 'performerName',
      header: 'Performed By',
      cell: (row: ActivityLogItem) => <span className="text-xs text-slate-500">{row.performerName}</span>,
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      align: 'right' as const,
      cell: (row: ActivityLogItem) => <span className="text-xs text-slate-400">{formatRelativeTime(row.timestamp)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="System Activity & Audit Logs" subtitle="Chronological audit log of customer interactions, order placements, and point adjustments." />
      <Card title="Audit Trail Log">
        <Table columns={columns} data={logs} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
