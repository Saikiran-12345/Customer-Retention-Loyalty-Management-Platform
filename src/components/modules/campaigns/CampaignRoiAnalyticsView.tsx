import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignRoiCalculatorService } from '../../../services/campaignRoiCalculatorService';
import { CampaignRoiMetrics } from '../../../utils/campaignRoiAnalyticsEngine';
import { formatCurrency } from '../../../utils/formatters';
import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react';

export const CampaignRoiAnalyticsView: React.FC = () => {
  const metrics = useMemo(() => campaignRoiCalculatorService.getCampaignRoiReports(), []);

  const columns = [
    {
      key: 'campaignName',
      header: 'Marketing Campaign Identifier',
      sortable: true,
      cell: (row: CampaignRoiMetrics) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignName}</span>,
    },
    {
      key: 'performanceTier',
      header: 'ROAS Tier',
      cell: (row: CampaignRoiMetrics) => (
        <Badge variant={row.performanceTier === 'Highly Profitable' ? 'success' : row.performanceTier === 'Unprofitable' ? 'danger' : 'primary'} size="sm">
          {row.performanceTier}
        </Badge>
      ),
    },
    {
      key: 'totalBudgetSpent',
      header: 'Budget Spent',
      align: 'right' as const,
      cell: (row: CampaignRoiMetrics) => <span>{formatCurrency(row.totalBudgetSpent)}</span>,
    },
    {
      key: 'totalRevenueGenerated',
      header: 'Gross Revenue',
      align: 'right' as const,
      cell: (row: CampaignRoiMetrics) => <span className="font-bold text-emerald-600">{formatCurrency(row.totalRevenueGenerated)}</span>,
    },
    {
      key: 'roasRatio',
      header: 'ROAS Multiple',
      align: 'center' as const,
      cell: (row: CampaignRoiMetrics) => <span className="font-bold font-mono text-indigo-600 text-sm">{row.roasRatio}x</span>,
    },
    {
      key: 'roiPercentage',
      header: 'Net ROI %',
      align: 'right' as const,
      cell: (row: CampaignRoiMetrics) => <span className="font-bold font-mono text-emerald-600">+{row.roiPercentage}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign ROAS & Net ROI Financial Analytics"
        subtitle="Evaluate Return on Ad Spend (ROAS) multiples, gross revenue generated, budget expenditure, and net ROI percentages."
      />
      <Card title="Campaign ROAS & Profitability Audit Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.campaignId} />
      </Card>
    </div>
  );
};
