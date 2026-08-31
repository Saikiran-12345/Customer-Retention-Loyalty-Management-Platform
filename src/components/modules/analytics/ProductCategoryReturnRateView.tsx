import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryReturnRateService, ReturnRateMetric } from '../../../services/productCategoryReturnRateService';
import { formatCurrency } from '../../../utils/formatters';
import { RotateCcw, Package, AlertTriangle } from 'lucide-react';

export const ProductCategoryReturnRateView: React.FC = () => {
  const metrics = useMemo(() => productCategoryReturnRateService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Product Category',
      sortable: true,
      cell: (row: ReturnRateMetric) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'totalOrdersCount',
      header: 'Orders Shipped',
      align: 'center' as const,
      cell: (row: ReturnRateMetric) => <span className="font-mono text-slate-600">{row.totalOrdersCount}</span>,
    },
    {
      key: 'returnRatePercentage',
      header: 'Return Rate %',
      align: 'center' as const,
      cell: (row: ReturnRateMetric) => (
        <span className={`font-bold font-mono ${row.returnRatePercentage > 5.0 ? 'text-rose-600' : 'text-emerald-600'}`}>
          {row.returnRatePercentage}%
        </span>
      ),
    },
    {
      key: 'refundVolumeUsd',
      header: 'Refund Volume ($)',
      align: 'right' as const,
      cell: (row: ReturnRateMetric) => <span className="font-bold font-mono text-rose-600">{formatCurrency(row.refundVolumeUsd)}</span>,
    },
    {
      key: 'primaryReturnReason',
      header: 'Top Return Reason',
      align: 'right' as const,
      cell: (row: ReturnRateMetric) => <span className="font-mono text-xs text-slate-400">{row.primaryReturnReason}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Order Return Rate & Refund Volume Analytics Matrix"
        subtitle="Analyze category return percentages, refund volume totals, and top return reasons."
      />

      <Card title="Product Category Return Rates Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
