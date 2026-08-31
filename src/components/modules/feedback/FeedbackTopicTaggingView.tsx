import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { feedbackTopicTaggingService } from '../../../services/feedbackTopicTaggingService';
import { TopicTagSummary } from '../../../utils/feedbackTopicTaggingEngine';
import { Tag, Sparkles, MessageSquare } from 'lucide-react';

export const FeedbackTopicTaggingView: React.FC = () => {
  const topics = useMemo(() => feedbackTopicTaggingService.getTopicSummaries(), []);

  const columns = [
    {
      key: 'topicCategory',
      header: 'Feedback Topic Category',
      sortable: true,
      cell: (row: TopicTagSummary) => <span className="font-bold text-slate-900 dark:text-white">{row.topicCategory}</span>,
    },
    {
      key: 'mentionsCount',
      header: 'Total Mentions',
      align: 'center' as const,
      cell: (row: TopicTagSummary) => <span className="font-bold font-mono text-indigo-600">{row.mentionsCount} mentions</span>,
    },
    {
      key: 'sentimentRatioPositivePct',
      header: 'Positive Sentiment Ratio',
      align: 'center' as const,
      cell: (row: TopicTagSummary) => <span className="font-bold font-mono text-emerald-600">{row.sentimentRatioPositivePct}%</span>,
    },
    {
      key: 'topKeywordCluster',
      header: 'Top Keyword Cluster',
      cell: (row: TopicTagSummary) => (
        <div className="flex flex-wrap gap-1">
          {row.topKeywordCluster.map(kw => (
            <span key={kw} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded font-mono">
              {kw}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback Natural Language Topic Tagging & Sentiment Clusters"
        subtitle="Extract key word clusters and sentiment ratios across survey feedback categories."
      />

      <Card title="Feedback Topic Tagging Audit Table">
        <Table columns={columns} data={topics} keyExtractor={r => r.topicCategory} />
      </Card>
    </div>
  );
};
