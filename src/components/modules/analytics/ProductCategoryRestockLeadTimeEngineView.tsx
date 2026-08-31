import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryRestockLeadTimeEngineService, LeadTimeEngineRecord } from '../../../services/productCategoryRestockLeadTimeEngineService';
import { Package, Clock, ShieldCheck, RefreshCw } from 'lucide-react';

export const ProductCategoryRestockLeadTimeEngineView: React.FC = () => {
  const records = useMemo(() => productCategoryRestockLeadTimeEngineService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: LeadTimeEngineRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'supplierLeadTimeDays',
      header: 'Supplier Lead Time',
      align: 'center' as const,
      cell: (row: LeadTimeEngineRecord) => <span className="font-bold font-mono text-indigo-600">{row.supplierLeadTimeDays} days</span>,
    },
    {
      key: 'safetyStockBufferUnits',
      header: 'Safety Stock Buffer',
      align: 'center' as const,
      cell: (row: LeadTimeEngineRecord) => <span className="font-mono text-emerald-600 font-bold">{row.safetyStockBufferUnits.toLocaleString()} units</span>,
    },
    {
      key: 'reorderPointThresholdUnits',
      header: 'Reorder Point Trigger',
      align: 'center' as const,
      cell: (row: LeadTimeEngineRecord) => <span className="font-mono text-indigo-600 font-bold">{row.reorderPointThresholdUnits.toLocaleString()} units</span>,
    },
    {
      key: 'stockoutRiskRating',
      header: 'Stock Safety Status',
      align: 'right' as const,
      cell: (row: LeadTimeEngineRecord) => (
        <Badge variant="success" size="sm">
          {row.stockoutRiskRating.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Restock Lead Time & Safety Stock Engine"
        subtitle="Audit supplier lead times, safety stock buffer units, and automated reorder point triggers."
      />

      <Card title="Restock Lead Time Engine Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
