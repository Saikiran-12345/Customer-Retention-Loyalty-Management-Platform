import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { campaignBehavioralSegmentationService, BehavioralSegmentItem } from '../../../services/campaignBehavioralSegmentationService';
import { Users, Activity, Target } from 'lucide-react';

export const CampaignBehavioralSegmentationView: React.FC = () => {
  const segments = useMemo(() => campaignBehavioralSegmentationService.getAll(), []);

  const columns = [
    {
      key: 'segmentTitle',
      header: 'Behavioral Segment Title',
      sortable: true,
      cell: (row: BehavioralSegmentItem) => <span className="font-bold text-slate-900 dark:text-white">{row.segmentTitle}</span>,
    },
    {
      key: 'behavioralCategory',
      header: 'Behavior Tag',
      cell: (row: BehavioralSegmentItem) => (
        <Badge variant="primary" size="sm">
          {row.behavioralCategory.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'memberCount',
      header: 'Segment Members',
      align: 'center' as const,
      cell: (row: BehavioralSegmentItem) => <span className="font-bold font-mono text-indigo-600">{row.memberCount}</span>,
    },
    {
      key: 'avgConversionRatePct',
      header: 'Avg Conversion Rate',
      align: 'center' as const,
      cell: (row: BehavioralSegmentItem) => <span className="font-bold font-mono text-emerald-600">{row.avgConversionRatePct}%</span>,
    },
    {
      key: 'topPerformingChannel',
      header: 'Top Channel',
      align: 'right' as const,
      cell: (row: BehavioralSegmentItem) => <span className="font-mono text-xs text-slate-500">{row.topPerformingChannel}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marketing Campaign Audience Behavioral Segmentation & Intent Clusters"
        subtitle="Segment audience members by behavioral vectors (impulse buyers, discount seekers, weekend shoppers)."
      />

      <Card title="Behavioral Audience Segments Table">
        <Table columns={columns} data={segments} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
