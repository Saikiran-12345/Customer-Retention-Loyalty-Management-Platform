import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { omnichannelCampaignAudienceReachMatrixService, CampaignReachMatrixRecord } from '../../../services/omnichannelCampaignAudienceReachMatrixService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Activity, DollarSign } from 'lucide-react';

export const OmnichannelCampaignAudienceReachMatrixView: React.FC = () => {
  const records = useMemo(() => omnichannelCampaignAudienceReachMatrixService.getAll(), []);

  const columns = [
    {
      key: 'campaignTitle',
      header: 'Campaign Title',
      sortable: true,
      cell: (row: CampaignReachMatrixRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignTitle}</span>,
    },
    {
      key: 'targetSegment',
      header: 'Target Audience Segment',
      cell: (row: CampaignReachMatrixRecord) => <Badge variant="primary" size="sm">{row.targetSegment}</Badge>,
    },
    {
      key: 'totalAudienceReached',
      header: 'Audience Reached',
      align: 'center' as const,
      cell: (row: CampaignReachMatrixRecord) => <span className="font-bold font-mono text-indigo-600">{row.totalAudienceReached.toLocaleString()}</span>,
    },
    {
      key: 'openEngagementPct',
      header: 'Engagement Open %',
      align: 'center' as const,
      cell: (row: CampaignReachMatrixRecord) => <span className="font-bold font-mono text-emerald-600">{row.openEngagementPct}%</span>,
    },
    {
      key: 'conversionSalesUsd',
      header: 'Attributed Sales ($)',
      align: 'right' as const,
      cell: (row: CampaignReachMatrixRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.conversionSalesUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Omnichannel Campaign Audience Reach & Engagement Matrix"
        subtitle="Audit campaign audience reach volumes, engagement percentages, and attributed dollar sales."
      />

      <Card title="Campaign Reach Matrix Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
