import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { omnichannelCampaignOrchestratorService, CampaignOrchestrationItem } from '../../../services/omnichannelCampaignOrchestratorService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Route, Activity, DollarSign } from 'lucide-react';

export const OmnichannelCampaignOrchestratorView: React.FC = () => {
  const orchestrations = useMemo(() => omnichannelCampaignOrchestratorService.getAll(), []);

  const columns = [
    {
      key: 'journeyTitle',
      header: 'Omnichannel Journey Sequence',
      sortable: true,
      cell: (row: CampaignOrchestrationItem) => <span className="font-bold text-slate-900 dark:text-white">{row.journeyTitle}</span>,
    },
    {
      key: 'enrolledAudienceCount',
      header: 'Enrolled Members',
      align: 'center' as const,
      cell: (row: CampaignOrchestrationItem) => <span className="font-bold font-mono text-indigo-600">{row.enrolledAudienceCount.toLocaleString()}</span>,
    },
    {
      key: 'activeStepsCount',
      header: 'Journey Steps',
      align: 'center' as const,
      cell: (row: CampaignOrchestrationItem) => <span className="font-mono text-slate-600">{row.activeStepsCount} steps</span>,
    },
    {
      key: 'completionRatePct',
      header: 'Completion Rate %',
      align: 'center' as const,
      cell: (row: CampaignOrchestrationItem) => <span className="font-bold font-mono text-emerald-600">{row.completionRatePct}%</span>,
    },
    {
      key: 'totalAttributedRevenueUsd',
      header: 'Attributed Revenue',
      align: 'right' as const,
      cell: (row: CampaignOrchestrationItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.totalAttributedRevenueUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Omnichannel Campaign Journey Orchestrator & Multi-Step Drip Engine"
        subtitle="Manage multi-channel automated customer journeys (Email -> SMS -> Push -> Voucher) and revenue attribution."
      />

      <Card title="Campaign Orchestration Journeys Table">
        <Table columns={columns} data={orchestrations} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
