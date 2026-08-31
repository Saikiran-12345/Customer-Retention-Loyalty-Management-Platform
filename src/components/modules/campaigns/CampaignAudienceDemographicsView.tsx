import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignAudienceDemographicsService, AudienceDemographicBreakdown } from '../../../services/campaignAudienceDemographicsService';
import { formatCurrency } from '../../../utils/formatters';
import { Users, PieChart, Target } from 'lucide-react';

export const CampaignAudienceDemographicsView: React.FC = () => {
  const demographics = useMemo(() => campaignAudienceDemographicsService.getAll(), []);

  const columns = [
    {
      key: 'demographicGroup',
      header: 'Demographic Target Group',
      sortable: true,
      cell: (row: AudienceDemographicBreakdown) => <span className="font-bold text-slate-900 dark:text-white">{row.demographicGroup}</span>,
    },
    {
      key: 'sharePercentage',
      header: 'Audience Share %',
      align: 'center' as const,
      cell: (row: AudienceDemographicBreakdown) => <span className="font-bold font-mono text-indigo-600">{row.sharePercentage}%</span>,
    },
    {
      key: 'averageOrderValueUsd',
      header: 'Group Average Order Value',
      align: 'right' as const,
      cell: (row: AudienceDemographicBreakdown) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.averageOrderValueUsd)}</span>,
    },
    {
      key: 'conversionRatePct',
      header: 'Conversion Rate',
      align: 'right' as const,
      cell: (row: AudienceDemographicBreakdown) => <span className="font-bold font-mono text-indigo-600">{row.conversionRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Campaign Target Audience Demographic Distribution & AOV Breakdown"
        subtitle="Analyze demographic segment share percentages, average order values (AOV), and conversion rates."
      />

      <Card title="Audience Demographics Breakdown Table">
        <Table columns={columns} data={demographics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
