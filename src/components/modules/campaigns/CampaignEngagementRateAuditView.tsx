import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignEngagementRateAuditService, ChannelEngagementMetric } from '../../../services/campaignEngagementRateAuditService';
import { Activity, Mail, Smartphone, Bell } from 'lucide-react';

export const CampaignEngagementRateAuditView: React.FC = () => {
  const metrics = useMemo(() => campaignEngagementRateAuditService.getAll(), []);

  const columns = [
    {
      key: 'channelType',
      header: 'Marketing Channel',
      sortable: true,
      cell: (row: ChannelEngagementMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.channelType}</span>,
    },
    {
      key: 'totalDeliveredCount',
      header: 'Messages Delivered',
      align: 'center' as const,
      cell: (row: ChannelEngagementMetric) => <span className="font-mono text-slate-500">{row.totalDeliveredCount.toLocaleString()}</span>,
    },
    {
      key: 'openOrViewRatePct',
      header: 'Open / View Rate',
      align: 'center' as const,
      cell: (row: ChannelEngagementMetric) => <span className="font-bold font-mono text-indigo-600">{row.openOrViewRatePct}%</span>,
    },
    {
      key: 'clickThroughRatePct',
      header: 'CTR %',
      align: 'center' as const,
      cell: (row: ChannelEngagementMetric) => <span className="font-bold font-mono text-emerald-600">{row.clickThroughRatePct}%</span>,
    },
    {
      key: 'engagementQualityScore',
      header: 'Engagement Quality',
      align: 'right' as const,
      cell: (row: ChannelEngagementMetric) => (
        <Badge variant="success" size="sm">
          {row.engagementQualityScore.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign Multi-Channel Engagement Rate Audit Matrix"
        subtitle="Compare delivery counts, open rates, CTR percentages, and opt-out rates across SMS, Email, and Push."
      />

      <Card title="Channel Engagement Rates Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
