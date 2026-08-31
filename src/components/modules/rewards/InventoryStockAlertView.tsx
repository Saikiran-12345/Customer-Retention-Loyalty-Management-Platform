import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { inventoryStockAlertService, LowStockAlertItem } from '../../../services/inventoryStockAlertService';
import { Package, AlertTriangle, RefreshCw } from 'lucide-react';

export const InventoryStockAlertView: React.FC = () => {
  const items = useMemo(() => inventoryStockAlertService.getAll(), []);

  const columns = [
    {
      key: 'productName',
      header: 'Catalog SKU & Product Item',
      sortable: true,
      cell: (row: LowStockAlertItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.productName}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.sku}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row: LowStockAlertItem) => <Badge variant="primary" size="sm">{row.category}</Badge>,
    },
    {
      key: 'currentStock',
      header: 'Current Stock',
      align: 'center' as const,
      cell: (row: LowStockAlertItem) => (
        <span className={`font-bold font-mono ${row.currentStock === 0 ? 'text-rose-600' : 'text-amber-600'}`}>
          {row.currentStock} units
        </span>
      ),
    },
    {
      key: 'alertLevel',
      header: 'Stock Alert Level',
      align: 'right' as const,
      cell: (row: LowStockAlertItem) => (
        <Badge variant={row.alertLevel === 'critical_out_of_stock' ? 'danger' : 'warning'} size="sm">
          {row.alertLevel.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rewards Catalog & Product Inventory Low-Stock Alert Engine"
        subtitle="Monitor reward catalog stock depletion levels, supplier lead times, and automated re-order thresholds."
      />

      <Card title="Low-Stock Inventory Alerts Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
