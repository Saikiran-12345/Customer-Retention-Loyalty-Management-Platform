import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { productCategoryProfitabilityLedgerService, CategoryProfitabilityLedgerRecord } from '../../../services/productCategoryProfitabilityLedgerService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, Award, TrendingUp, BarChart2 } from 'lucide-react';

export const ProductCategoryProfitabilityLedgerView: React.FC = () => {
  const records = useMemo(() => productCategoryProfitabilityLedgerService.getAll(), []);

  const columns = [
    {
      key: 'categoryName',
      header: 'Catalog Category',
      sortable: true,
      cell: (row: CategoryProfitabilityLedgerRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.categoryName}</span>,
    },
    {
      key: 'totalGrossRevenueUsd',
      header: 'Gross Revenue ($)',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityLedgerRecord) => <span className="font-mono text-slate-500">{formatCurrency(row.totalGrossRevenueUsd)}</span>,
    },
    {
      key: 'totalCogsDeductionUsd',
      header: 'COGS Expense ($)',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityLedgerRecord) => <span className="font-mono text-rose-600 font-bold">-{formatCurrency(row.totalCogsDeductionUsd)}</span>,
    },
    {
      key: 'netMarginProfitUsd',
      header: 'Net Profit ($)',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityLedgerRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.netMarginProfitUsd)}</span>,
    },
    {
      key: 'netMarginPct',
      header: 'Net Margin %',
      align: 'right' as const,
      cell: (row: CategoryProfitabilityLedgerRecord) => <span className="font-extrabold font-mono text-indigo-600">{row.netMarginPct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Catalog Category Net Profit & Gross Revenue Ledger"
        subtitle="Audit gross revenues, COGS expense subtractions, net profit dollars, and net profit margin percentages."
      />

      <Card title="Category Net Profitability Ledger Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
