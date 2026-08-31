import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignRevenueAttributionWeightService, AttributionWeightItem } from '../../../services/campaignRevenueAttributionWeightService';
import { Share2, Sliders, CheckCircle2 } from 'lucide-react';

export const CampaignRevenueAttributionWeightView: React.FC = () => {
  const models = useMemo(() => campaignRevenueAttributionWeightService.getAll(), []);

  const columns = [
    {
      key: 'attributionModelName',
      header: 'Attribution Model Name',
      sortable: true,
      cell: (row: AttributionWeightItem) => <span className="font-bold text-slate-900 dark:text-white">{row.attributionModelName}</span>,
    },
    {
      key: 'firstTouchWeightPct',
      header: 'First-Touch Weight %',
      align: 'center' as const,
      cell: (row: AttributionWeightItem) => <span className="font-mono text-indigo-600 font-bold">{row.firstTouchWeightPct}%</span>,
    },
    {
      key: 'leadCreationWeightPct',
      header: 'Lead Creation Weight %',
      align: 'center' as const,
      cell: (row: AttributionWeightItem) => <span className="font-mono text-slate-600">{row.leadCreationWeightPct}%</span>,
    },
    {
      key: 'lastTouchWeightPct',
      header: 'Last-Touch Weight %',
      align: 'center' as const,
      cell: (row: AttributionWeightItem) => <span className="font-mono text-indigo-600 font-bold">{row.lastTouchWeightPct}%</span>,
    },
    {
      key: 'isActiveModel',
      header: 'Model Status',
      align: 'right' as const,
      cell: (row: AttributionWeightItem) => (
        <Badge variant={row.isActiveModel ? 'success' : 'default'} size="sm">
          {row.isActiveModel ? 'ACTIVE SYSTEM MODEL' : 'INACTIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Multi-Touch Campaign Revenue Attribution Model Weighting Matrix"
        subtitle="Configure first-touch, lead-creation, and last-touch attribution percentages across customer conversion funnels."
      />

      <Card title="Revenue Attribution Weighting Models Table">
        <Table columns={columns} data={models} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
