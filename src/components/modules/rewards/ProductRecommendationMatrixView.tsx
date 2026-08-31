import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productRecommendationMatrixService } from '../../../services/productRecommendationMatrixService';
import { ProductCrossSellRecommendation } from '../../../utils/productCrossSellEngine';
import { ShoppingBag, ArrowRightLeft, Sparkles } from 'lucide-react';

export const ProductRecommendationMatrixView: React.FC = () => {
  const matrix = useMemo(() => productRecommendationMatrixService.getCrossSellMatrix(), []);

  const columns = [
    {
      key: 'primaryProductName',
      header: 'Primary Catalog Item',
      sortable: true,
      cell: (row: ProductCrossSellRecommendation) => <span className="font-bold text-slate-900 dark:text-white">{row.primaryProductName}</span>,
    },
    {
      key: 'recommendedCrossSellName',
      header: 'Recommended Cross-Sell Item',
      cell: (row: ProductCrossSellRecommendation) => (
        <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">
          + {row.recommendedCrossSellName}
        </span>
      ),
    },
    {
      key: 'affinityScorePct',
      header: 'Co-Purchase Affinity',
      align: 'center' as const,
      cell: (row: ProductCrossSellRecommendation) => <span className="font-bold font-mono text-emerald-600">{row.affinityScorePct}%</span>,
    },
    {
      key: 'expectedMarginIncreasePct',
      header: 'Est. AOV Uplift',
      align: 'right' as const,
      cell: (row: ProductCrossSellRecommendation) => <span className="font-bold text-amber-600">+{row.expectedMarginIncreasePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Cross-Sell Affinity Matrix & Frequently Bought Together Engine"
        subtitle="Item-to-item recommendation affinity scores optimizing Average Order Value (AOV) and bundle margins."
      />

      <Card title="Product Cross-Sell Recommendation Matrix">
        <Table columns={columns} data={matrix} keyExtractor={r => r.primaryProductId} />
      </Card>
    </div>
  );
};
