import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryStockValuationLedgerService, StockValuationLedgerRecord } from '../../../services/productCategoryStockValuationLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { Package, DollarSign, TrendingDown } from 'lucide-react';

export const ProductCategoryStockValuationLedgerView: React.FC = () => {
  const records = useMemo(() => productCategoryStockValuationLedgerService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Warehouse Catalog Category',
      sortable: true,
      cell: (row: StockValuationLedgerRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'totalWarehouseUnits',
      header: 'Warehouse Units',
      align: 'center' as const,
      cell: (row: StockValuationLedgerRecord) => <span className="font-bold font-mono text-indigo-600">{row.totalWarehouseUnits.toLocaleString()} units</span>,
    },
    {
      key: 'grossStockValuationUsd',
      header: 'Gross Stock Valuation',
      align: 'right' as const,
      cell: (row: StockValuationLedgerRecord) => <span className="font-mono text-slate-500">{formatCurrency(row.grossStockValuationUsd)}</span>,
    },
    {
      key: 'depreciatedStockValuationUsd',
      header: 'Depreciated Net Valuation',
      align: 'right' as const,
      cell: (row: StockValuationLedgerRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.depreciatedStockValuationUsd)}</span>,
    },
    {
      key: 'obsoleteStockRiskPct',
      header: 'Obsolescence Risk',
      align: 'right' as const,
      cell: (row: StockValuationLedgerRecord) => (
        <span className={`font-bold font-mono ${row.obsoleteStockRiskPct > 8.0 ? 'text-amber-600' : 'text-emerald-600'}`}>
          {row.obsoleteStockRiskPct}%
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Warehouse Inventory Gross Asset Valuation & Stock Depreciation Ledger"
        subtitle="Audit gross inventory asset valuations, depreciated balance sheet values, and inventory obsolescence risks."
      />

      <Card title="Stock Valuation Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
