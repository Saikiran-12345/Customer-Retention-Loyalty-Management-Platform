import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignChannelMultiTouchRoiCalculatorService, ChannelRoiCalculatorRecord } from '../../../services/campaignChannelMultiTouchRoiCalculatorService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, DollarSign, TrendingUp, Award } from 'lucide-react';

export const CampaignChannelMultiTouchRoiCalculatorView: React.FC = () => {
  const records = useMemo(() => campaignChannelMultiTouchRoiCalculatorService.getAll(), []);

  const columns = [
    {
      key: 'channelName',
      header: 'Marketing Acquisition Channel',
      sortable: true,
      cell: (row: ChannelRoiCalculatorRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.channelName}</span>,
    },
    {
      key: 'totalAdSpendUsd',
      header: 'Total Ad Spend ($)',
      align: 'right' as const,
      cell: (row: ChannelRoiCalculatorRecord) => <span className="font-mono text-slate-500">{formatCurrency(row.totalAdSpendUsd)}</span>,
    },
    {
      key: 'uShapedAttributedRevenueUsd',
      header: 'Attributed Revenue ($)',
      align: 'right' as const,
      cell: (row: ChannelRoiCalculatorRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.uShapedAttributedRevenueUsd)}</span>,
    },
    {
      key: 'netChannelProfitUsd',
      header: 'Net Channel Profit ($)',
      align: 'right' as const,
      cell: (row: ChannelRoiCalculatorRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netChannelProfitUsd)}</span>,
    },
    {
      key: 'roiMultiple',
      header: 'Channel ROI Multiple',
      align: 'center' as const,
      cell: (row: ChannelRoiCalculatorRecord) => <span className="font-extrabold font-mono text-indigo-600 text-base">{row.roiMultiple}x</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Acquisition Channel Multi-Touch ROI & Net Profit Calculator"
        subtitle="Audit marketing ad spend vs attributed revenue, net channel profit, and return on investment multiples."
      />

      <Card title="Channel ROI Calculator Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
