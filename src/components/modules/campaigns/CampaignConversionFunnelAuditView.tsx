import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignConversionFunnelAuditService, FunnelAuditStage } from '../../../services/campaignConversionFunnelAuditService';
import { Filter, Eye, MousePointer, ShoppingCart, CheckCircle2 } from 'lucide-react';

export const CampaignConversionFunnelAuditView: React.FC = () => {
  const funnels = useMemo(() => campaignConversionFunnelAuditService.getAll(), []);

  const columns = [
    {
      key: 'campaignTitle',
      header: 'Marketing Campaign Title',
      sortable: true,
      cell: (row: FunnelAuditStage) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignTitle}</span>,
    },
    {
      key: 'impressionsCount',
      header: 'Impressions',
      align: 'center' as const,
      cell: (row: FunnelAuditStage) => <span className="font-mono text-slate-500">{row.impressionsCount}</span>,
    },
    {
      key: 'clicksCount',
      header: 'Clicks',
      align: 'center' as const,
      cell: (row: FunnelAuditStage) => <span className="font-bold font-mono text-indigo-600">{row.clicksCount}</span>,
    },
    {
      key: 'cartAdditionsCount',
      header: 'Cart Additions',
      align: 'center' as const,
      cell: (row: FunnelAuditStage) => <span className="font-mono text-slate-600">{row.cartAdditionsCount}</span>,
    },
    {
      key: 'ordersCompletedCount',
      header: 'Completed Orders',
      align: 'right' as const,
      cell: (row: FunnelAuditStage) => <span className="font-bold font-mono text-emerald-600">{row.ordersCompletedCount} sales ({row.overallFunnelConversionPct}%)</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign Audience Conversion Funnel Audit Matrix"
        subtitle="Track multi-stage funnel drop-offs (Impressions -> Clicks -> Cart -> Completed Order)."
      />

      <Card title="Campaign Conversion Funnel Audit Table">
        <Table columns={columns} data={funnels} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
