import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerLtvPaybackService } from '../../../services/customerLtvPaybackService';
import { CustomerLtvPaybackMetrics } from '../../../utils/customerLtvPaybackCalculator';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, TrendingUp, ShieldCheck } from 'lucide-react';

export const CustomerLtvPaybackView: React.FC = () => {
  const metrics = useMemo(() => customerLtvPaybackService.getAllMetrics(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: CustomerLtvPaybackMetrics) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'financialHealthCategory',
      header: 'Unit Economics Health',
      cell: (row: CustomerLtvPaybackMetrics) => (
        <Badge
          variant={
            row.financialHealthCategory === 'Highly Profitable'
              ? 'success'
              : row.financialHealthCategory === 'Unprofitable CAC'
              ? 'danger'
              : 'primary'
          }
          size="sm"
        >
          {row.financialHealthCategory}
        </Badge>
      ),
    },
    {
      key: 'estimatedCac',
      header: 'Est. CAC',
      align: 'right' as const,
      cell: (row: CustomerLtvPaybackMetrics) => <span>{formatCurrency(row.estimatedCac)}</span>,
    },
    {
      key: 'cumulativeGrossProfit',
      header: 'Gross Profit',
      align: 'right' as const,
      cell: (row: CustomerLtvPaybackMetrics) => <span className="font-bold text-emerald-600">{formatCurrency(row.cumulativeGrossProfit)}</span>,
    },
    {
      key: 'ltvToCacRatio',
      header: 'LTV / CAC Ratio',
      align: 'center' as const,
      cell: (row: CustomerLtvPaybackMetrics) => <span className="font-bold font-mono text-indigo-600 text-sm">{row.ltvToCacRatio}x</span>,
    },
    {
      key: 'paybackPeriodMonths',
      header: 'CAC Payback',
      align: 'right' as const,
      cell: (row: CustomerLtvPaybackMetrics) => <span className="font-mono text-slate-500">{row.paybackPeriodMonths} mo</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Acquisition Cost (CAC) Payback & Unit Economics"
        subtitle="Audit payback periods in months, gross profit contribution, and LTV-to-CAC unit economics ratios."
      />
      <Card title="LTV / CAC Unit Economics Table">
        <Table columns={columns} data={metrics} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
