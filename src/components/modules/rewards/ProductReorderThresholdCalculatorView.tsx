import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productReorderThresholdCalculatorService, ReorderThresholdItem } from '../../../services/productReorderThresholdCalculatorService';
import { Package, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';

export const ProductReorderThresholdCalculatorView: React.FC = () => {
  const items = useMemo(() => productReorderThresholdCalculatorService.getAll(), []);

  const columns = [
    {
      key: 'productName',
      header: 'Catalog Item',
      sortable: true,
      cell: (row: ReorderThresholdItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.productName}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.productSku}</span>
        </div>
      ),
    },
    {
      key: 'calculatedReorderPointUnits',
      header: 'Reorder Point Trigger',
      align: 'center' as const,
      cell: (row: ReorderThresholdItem) => <span className="font-bold font-mono text-indigo-600">{row.calculatedReorderPointUnits} units</span>,
    },
    {
      key: 'currentStockUnits',
      header: 'Current Warehouse Stock',
      align: 'center' as const,
      cell: (row: ReorderThresholdItem) => (
        <span className={`font-bold font-mono ${row.needsReorder ? 'text-rose-600' : 'text-emerald-600'}`}>
          {row.currentStockUnits} units
        </span>
      ),
    },
    {
      key: 'needsReorder',
      header: 'Purchase Order Trigger',
      align: 'right' as const,
      cell: (row: ReorderThresholdItem) => (
        <Badge variant={row.needsReorder ? 'danger' : 'success'} size="sm">
          {row.needsReorder ? 'REORDER REQUIRED' : 'SUFFICIENT STOCK'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Inventory Safety Stock & Reorder Point Calculator"
        subtitle="Calculate exact reorder point trigger inventory levels based on daily sales velocity and supplier lead times."
      />

      <Card title="Inventory Reorder Thresholds Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
