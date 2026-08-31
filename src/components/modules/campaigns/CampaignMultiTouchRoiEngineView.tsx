import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignMultiTouchRoiEngineService, MultiTouchRoiItem } from '../../../services/campaignMultiTouchRoiEngineService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, TrendingUp, BarChart2 } from 'lucide-react';

export const CampaignMultiTouchRoiEngineView: React.FC = () => {
  const rois = useMemo(() => campaignMultiTouchRoiEngineService.getAll(), []);

  const columns = [
    {
      key: 'campaignChannel',
      header: 'Acquisition Campaign Channel',
      sortable: true,
      cell: (row: MultiTouchRoiItem) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignChannel}</span>,
    },
    {
      key: 'attributedRevenueUsd',
      header: 'Attributed Revenue',
      align: 'right' as const,
      cell: (row: MultiTouchRoiItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.attributedRevenueUsd)}</span>,
    },
    {
      key: 'totalAdCostUsd',
      header: 'Ad Spend Cost',
      align: 'right' as const,
      cell: (row: MultiTouchRoiItem) => <span className="font-mono text-slate-500">{formatCurrency(row.totalAdCostUsd)}</span>,
    },
    {
      key: 'attributedNetRoiPct',
      header: 'Attributed Net ROI %',
      align: 'right' as const,
      cell: (row: MultiTouchRoiItem) => <span className="font-extrabold font-mono text-indigo-600">+{row.attributedNetRoiPct}% ROI</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Touch Campaign Channel ROI & Revenue Yield Engine"
        subtitle="Calculate net ROI percentages and dollar revenue yields per acquisition channel under U-shaped multi-touch models."
      />

      <Card title="Multi-Touch Campaign ROI Table">
        <Table columns={columns} data={rois} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
