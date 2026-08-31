import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerLtvService } from '../../../services/customerLtvService';
import { CustomerLtvMetrics } from '../../../utils/customerLtvCalculator';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, TrendingUp, Award } from 'lucide-react';

export const CustomerLifetimeValueView: React.FC = () => {
  const ltvMetrics = useMemo(() => customerLtvService.getAllLtvMetrics(), []);
  const topLtv = useMemo(() => customerLtvService.getTopLtvCustomers(5), []);

  const columns = [
    {
      key: 'customerId',
      header: 'Customer ID',
      sortable: true,
      cell: (row: CustomerLtvMetrics) => <span className="font-mono font-bold text-slate-900 dark:text-white">{row.customerId}</span>,
    },
    {
      key: 'historicalLtv',
      header: 'Historical LTV',
      align: 'right' as const,
      cell: (row: CustomerLtvMetrics) => <span className="font-bold text-slate-900 dark:text-white">{formatCurrency(row.historicalLtv)}</span>,
    },
    {
      key: 'predictedLtv3Years',
      header: 'Projected 3-Yr LTV',
      align: 'right' as const,
      cell: (row: CustomerLtvMetrics) => <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(row.predictedLtv3Years)}</span>,
    },
    {
      key: 'averageOrderValue',
      header: 'AOV',
      align: 'right' as const,
      cell: (row: CustomerLtvMetrics) => <span>{formatCurrency(row.averageOrderValue)}</span>,
    },
    {
      key: 'netLifetimeProfit',
      header: 'Est. Net Profit',
      align: 'right' as const,
      cell: (row: CustomerLtvMetrics) => <span className="font-bold text-indigo-600">{formatCurrency(row.netLifetimeProfit)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Lifetime Value (LTV) Forecast"
        subtitle="Predictive financial modeling estimating 3-year cumulative revenue and profit contribution per customer."
      />

      <Card title="Top Projected Lifetime Value Accounts">
        <Table columns={columns} data={topLtv} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
