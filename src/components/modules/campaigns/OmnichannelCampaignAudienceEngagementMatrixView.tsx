import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { omnichannelCampaignAudienceEngagementMatrixService, CampaignEngagementMatrixRecord } from '../../../services/omnichannelCampaignAudienceEngagementMatrixService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Activity, DollarSign, BarChart2 } from 'lucide-react';

export const OmnichannelCampaignAudienceEngagementMatrixView: React.FC = () => {
  const records = useMemo(() => omnichannelCampaignAudienceEngagementMatrixService.getAll(), []);

  const columns = [
    {
      key: 'campaignTitle',
      header: 'Campaign Title',
      sortable: true,
      cell: (row: CampaignEngagementMatrixRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignTitle}</span>,
    },
    {
      key: 'channelType',
      header: 'Dispatch Channel',
      cell: (row: CampaignEngagementMatrixRecord) => <Badge variant="primary" size="sm">{row.channelType}</Badge>,
    },
    {
      key: 'openRatePct',
      header: 'Open Rate %',
      align: 'center' as const,
      cell: (row: CampaignEngagementMatrixRecord) => <span className="font-bold font-mono text-indigo-600">{row.openRatePct}%</span>,
    },
    {
      key: 'clickThroughRatePct',
      header: 'Click CTR %',
      align: 'center' as const,
      cell: (row: CampaignEngagementMatrixRecord) => <span className="font-bold font-mono text-emerald-600">{row.clickThroughRatePct}%</span>,
    },
    {
      key: 'attributedSalesUsd',
      header: 'Attributed Sales ($)',
      align: 'right' as const,
      cell: (row: CampaignEngagementMatrixRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.attributedSalesUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Omnichannel Campaign Audience Engagement & Open Rate Matrix"
        subtitle="Audit open rates, click-through rates, message volumes, and attributed sales across channels."
      />

      <Card title="Campaign Engagement Matrix Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
