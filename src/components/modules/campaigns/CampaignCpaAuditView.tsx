import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignCpaAuditService, ChannelCpaItem } from '../../../services/campaignCpaAuditService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, TrendingDown, Target } from 'lucide-react';

export const CampaignCpaAuditView: React.FC = () => {
  const cpas = useMemo(() => campaignCpaAuditService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Marketing Acquisition Channel',
      sortable: true,
      cell: (row: ChannelCpaItem) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'totalAdSpendUsd',
      header: 'Total Channel Ad Spend',
      align: 'right' as const,
      cell: (row: ChannelCpaItem) => <span className="font-mono text-slate-500">{formatCurrency(row.totalAdSpendUsd)}</span>,
    },
    {
      key: 'newCustomersAcquired',
      header: 'Acquired Customers',
      align: 'center' as const,
      cell: (row: ChannelCpaItem) => <span className="font-bold font-mono text-indigo-600">{row.newCustomersAcquired}</span>,
    },
    {
      key: 'costPerAcquisitionCpa',
      header: 'Realized CPA',
      align: 'right' as const,
      cell: (row: ChannelCpaItem) => (
        <span className={`font-bold font-mono ${row.cpaStatus === 'over_budget' ? 'text-rose-600' : 'text-emerald-600'}`}>
          {formatCurrency(row.costPerAcquisitionCpa)}
        </span>
      ),
    },
    {
      key: 'cpaStatus',
      header: 'CPA SLA Status',
      align: 'right' as const,
      cell: (row: ChannelCpaItem) => (
        <Badge variant={row.cpaStatus === 'under_target' ? 'success' : row.cpaStatus === 'on_target' ? 'primary' : 'danger'} size="sm">
          {row.cpaStatus.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Channel Cost Per Acquisition (CPA) Audit & SLA Matrix"
        subtitle="Audit channel CPA unit economics against target CPA benchmark thresholds."
      />

      <Card title="Acquisition Channel CPA Table">
        <Table columns={columns} data={cpas} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
