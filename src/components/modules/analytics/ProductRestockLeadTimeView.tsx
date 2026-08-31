import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productRestockLeadTimeService, RestockPredictionItem } from '../../../services/productRestockLeadTimeService';
import { Truck, Clock, AlertTriangle } from 'lucide-react';

export const ProductRestockLeadTimeView: React.FC = () => {
  const predictions = useMemo(() => productRestockLeadTimeService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: RestockPredictionItem) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'supplierLocation',
      header: 'Supplier Vendor Hub',
      cell: (row: RestockPredictionItem) => <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-bold">{row.supplierLocation}</span>,
    },
    {
      key: 'totalLeadTimeDays',
      header: 'Total Lead Time (Freight + Customs)',
      align: 'center' as const,
      cell: (row: RestockPredictionItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.totalLeadTimeDays} days</span>,
    },
    {
      key: 'riskOfDelayPct',
      header: 'Delay Risk %',
      align: 'right' as const,
      cell: (row: RestockPredictionItem) => (
        <span className={`font-bold font-mono ${row.riskOfDelayPct > 20.0 ? 'text-rose-600' : 'text-emerald-600'}`}>
          {row.riskOfDelayPct}%
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Category Restock Freight Lead Time & Customs Delay Predictor"
        subtitle="Predict supplier freight transit days, customs clearance durations, and supply bottleneck risks."
      />

      <Card title="Restock Lead Time Predictions Table">
        <Table columns={columns} data={predictions} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
