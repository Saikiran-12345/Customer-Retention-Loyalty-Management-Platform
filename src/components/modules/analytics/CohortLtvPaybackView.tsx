import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { cohortLtvPaybackService } from '../../../services/cohortLtvPaybackService';
import { CacLtvPaybackItem } from '../../../utils/cohortLtvPaybackEngine';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, Clock, TrendingUp } from 'lucide-react';

export const CohortLtvPaybackView: React.FC = () => {
  const items = useMemo(() => cohortLtvPaybackService.getPaybackMatrix(), []);

  const columns = [
    {
      key: 'cohortName',
      header: 'Customer Acquisition Channel Cohort',
      sortable: true,
      cell: (row: CacLtvPaybackItem) => <span className="font-bold text-slate-900 dark:text-white">{row.cohortName}</span>,
    },
    {
      key: 'customerAcquisitionCostCac',
      header: 'Customer Acquisition Cost (CAC)',
      align: 'right' as const,
      cell: (row: CacLtvPaybackItem) => <span className="font-mono text-slate-500">{formatCurrency(row.customerAcquisitionCostCac)}</span>,
    },
    {
      key: 'average3YearLtv',
      header: 'Average 3-Year LTV',
      align: 'right' as const,
      cell: (row: CacLtvPaybackItem) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.average3YearLtv)}</span>,
    },
    {
      key: 'ltvToCacRatio',
      header: 'LTV : CAC Ratio',
      align: 'center' as const,
      cell: (row: CacLtvPaybackItem) => <span className="font-bold font-mono text-indigo-600">{row.ltvToCacRatio}x</span>,
    },
    {
      key: 'paybackMonths',
      header: 'CAC Payback Period',
      align: 'right' as const,
      cell: (row: CacLtvPaybackItem) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.paybackMonths} months</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Acquisition Cost (CAC) Payback Period & LTV Matrix"
        subtitle="Analyze acquisition cost payback periods, LTV:CAC multiples, and channel unit economics."
      />

      <Card title="CAC Payback & LTV Ratio Matrix Table">
        <Table columns={columns} data={items} keyExtractor={r => r.cohortName} />
      </Card>
    </div>
  );
};
