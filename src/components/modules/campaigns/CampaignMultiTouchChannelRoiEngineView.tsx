import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignMultiTouchChannelRoiEngineService, MultiTouchRoiEngineItem } from '../../../services/campaignMultiTouchChannelRoiEngineService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, DollarSign, TrendingUp, Award } from 'lucide-react';

export const CampaignMultiTouchChannelRoiEngineView: React.FC = () => {
  const items = useMemo(() => campaignMultiTouchChannelRoiEngineService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Acquisition Channel',
      sortable: true,
      cell: (row: MultiTouchRoiEngineItem) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'adSpendUsd',
      header: 'Ad Spend ($)',
      align: 'right' as const,
      cell: (row: MultiTouchRoiEngineItem) => <span className="font-mono text-slate-500">{formatCurrency(row.adSpendUsd)}</span>,
    },
    {
      key: 'attributedRevenueUsd',
      header: 'Attributed Revenue ($)',
      align: 'right' as const,
      cell: (row: MultiTouchRoiEngineItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.attributedRevenueUsd)}</span>,
    },
    {
      key: 'netMarginProfitUsd',
      header: 'Net Margin Profit ($)',
      align: 'right' as const,
      cell: (row: MultiTouchRoiEngineItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginProfitUsd)}</span>,
    },
    {
      key: 'roiMultiple',
      header: 'ROI Multiple',
      align: 'center' as const,
      cell: (row: MultiTouchRoiEngineItem) => <span className="font-extrabold font-mono text-indigo-600 text-base">{row.roiMultiple}x</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Channel Multi-Touch ROI & Net Margin Engine"
        subtitle="Audit channel ad spend, multi-touch attributed sales, net margin profit dollars, and ROI multiples."
      />

      <Card title="Multi-Touch ROI Engine Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
