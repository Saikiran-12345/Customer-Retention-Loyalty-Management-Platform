import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { omnichannelAudienceReachMatrixService, AudienceReachRecord } from '../../../services/omnichannelAudienceReachMatrixService';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Activity, DollarSign } from 'lucide-react';

export const OmnichannelAudienceReachMatrixView: React.FC = () => {
  const records = useMemo(() => omnichannelAudienceReachMatrixService.getAll(), []);

  const columns = [
    {
      key: 'campaignTitle',
      header: 'Campaign Title',
      sortable: true,
      cell: (row: AudienceReachRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.campaignTitle}</span>,
    },
    {
      key: 'targetAudienceSegment',
      header: 'Target Segment',
      cell: (row: AudienceReachRecord) => <Badge variant="primary" size="sm">{row.targetAudienceSegment}</Badge>,
    },
    {
      key: 'audienceReachedCount',
      header: 'Audience Reached',
      align: 'center' as const,
      cell: (row: AudienceReachRecord) => <span className="font-bold font-mono text-indigo-600">{row.audienceReachedCount.toLocaleString()}</span>,
    },
    {
      key: 'engagementOpenRatePct',
      header: 'Engagement Open %',
      align: 'center' as const,
      cell: (row: AudienceReachRecord) => <span className="font-bold font-mono text-emerald-600">{row.engagementOpenRatePct}%</span>,
    },
    {
      key: 'attributedSalesUsd',
      header: 'Attributed Sales ($)',
      align: 'right' as const,
      cell: (row: AudienceReachRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.attributedSalesUsd)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Omnichannel Campaign Audience Reach & Impression Matrix"
        subtitle="Audit campaign audience reach volumes, engagement open percentages, and attributed dollar sales."
      />

      <Card title="Audience Reach Matrix Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
