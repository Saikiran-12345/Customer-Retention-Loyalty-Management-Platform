import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { cohortLtvCacPaybackMasterService, PaybackMasterRecord } from '../../../services/cohortLtvCacPaybackMasterService';
import { formatCurrency } from '../../../utils/formatters';
import { DollarSign, Clock, TrendingUp, Award } from 'lucide-react';

export const CohortLtvCacPaybackMasterView: React.FC = () => {
  const records = useMemo(() => cohortLtvCacPaybackMasterService.getAll(), []);

  const columns = [
    {
      key: 'acquisitionChannel',
      header: 'Acquisition Channel Cohort',
      sortable: true,
      cell: (row: PaybackMasterRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.acquisitionChannel}</span>,
    },
    {
      key: 'realizedCacUsd',
      header: 'Realized CAC',
      align: 'right' as const,
      cell: (row: PaybackMasterRecord) => <span className="font-mono text-slate-500">{formatCurrency(row.realizedCacUsd)}</span>,
    },
    {
      key: 'projected3YearLtvUsd',
      header: '3-Year LTV Projection',
      align: 'right' as const,
      cell: (row: PaybackMasterRecord) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.projected3YearLtvUsd)}</span>,
    },
    {
      key: 'ltvToCacRatio',
      header: 'LTV : CAC Multiple',
      align: 'center' as const,
      cell: (row: PaybackMasterRecord) => <span className="font-extrabold font-mono text-indigo-600">{row.ltvToCacRatio}x</span>,
    },
    {
      key: 'paybackPeriodMonths',
      header: 'CAC Payback Months',
      align: 'right' as const,
      cell: (row: PaybackMasterRecord) => <span className="font-bold font-mono text-slate-900 dark:text-white">{row.paybackPeriodMonths} mos</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Acquisition Cost (CAC) & 3-Year LTV Payback Master Calculator"
        subtitle="Analyze acquisition channel CAC payback windows, LTV:CAC multiples, and unit economics grades."
      />

      <Card title="CAC Payback & LTV Master Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
