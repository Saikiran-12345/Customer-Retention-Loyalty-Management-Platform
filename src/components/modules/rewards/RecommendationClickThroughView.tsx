import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { recommendationClickThroughService, RecommendationImpressionItem } from '../../../services/recommendationClickThroughService';
import { ShoppingBag, Eye, MousePointer, Sparkles } from 'lucide-react';

export const RecommendationClickThroughView: React.FC = () => {
  const items = useMemo(() => recommendationClickThroughService.getAll(), []);

  const columns = [
    {
      key: 'recommendationWidgetTitle',
      header: 'Recommendation Widget Component',
      sortable: true,
      cell: (row: RecommendationImpressionItem) => <span className="font-bold text-slate-900 dark:text-white">{row.recommendationWidgetTitle}</span>,
    },
    {
      key: 'impressionsCount',
      header: 'Impressions',
      align: 'center' as const,
      cell: (row: RecommendationImpressionItem) => <span className="font-mono text-slate-600">{row.impressionsCount}</span>,
    },
    {
      key: 'clicksCount',
      header: 'Clicks',
      align: 'center' as const,
      cell: (row: RecommendationImpressionItem) => <span className="font-bold font-mono text-indigo-600">{row.clicksCount}</span>,
    },
    {
      key: 'ctrPercentage',
      header: 'CTR %',
      align: 'center' as const,
      cell: (row: RecommendationImpressionItem) => <span className="font-bold font-mono text-emerald-600">{row.ctrPercentage}%</span>,
    },
    {
      key: 'conversionRatePct',
      header: 'Conversion Rate',
      align: 'right' as const,
      cell: (row: RecommendationImpressionItem) => <span className="font-bold font-mono text-indigo-600">{row.conversionRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Recommendation Click-Through Rate (CTR) & Conversion Analytics"
        subtitle="Track recommendation widget impressions, clicks, CTR percentages, and cross-sell conversion yields."
      />

      <Card title="Recommendation CTR Performance Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
