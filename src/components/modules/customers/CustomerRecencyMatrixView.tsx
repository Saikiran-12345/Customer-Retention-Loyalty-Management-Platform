import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { calculateCustomerRecencyDecay, RecencyDecayProfile } from '../../../utils/customerRecencyMatrixEngine';

export const CustomerRecencyMatrixView: React.FC = () => {
  const customers = useMemo(() => customerService.getAll(), []);
  const purchases = useMemo(() => purchaseService.getAll(), []);

  const profiles = useMemo(() => {
    return customers.map(c => calculateCustomerRecencyDecay(c, purchases));
  }, [customers, purchases]);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: RecencyDecayProfile) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'decayCategory',
      header: 'Recency Status',
      cell: (row: RecencyDecayProfile) => (
        <Badge
          variant={
            row.decayCategory === 'Fresh Active'
              ? 'success'
              : row.decayCategory === 'Dormant Account'
              ? 'danger'
              : 'warning'
          }
          size="sm"
        >
          {row.decayCategory}
        </Badge>
      ),
    },
    {
      key: 'daysSinceLastOrder',
      header: 'Days Since Order',
      align: 'right' as const,
      cell: (row: RecencyDecayProfile) => <span className="font-mono font-bold">{row.daysSinceLastOrder} days</span>,
    },
    {
      key: 'reactivationProbabilityPct',
      header: 'Reactivation Chance',
      align: 'center' as const,
      cell: (row: RecencyDecayProfile) => (
        <span className={`font-bold font-mono ${row.reactivationProbabilityPct >= 60 ? 'text-emerald-600' : 'text-rose-600'}`}>
          {row.reactivationProbabilityPct}%
        </span>
      ),
    },
    {
      key: 'recommendedReactivationAction',
      header: 'Reactivation Strategy',
      cell: (row: RecencyDecayProfile) => <span className="text-xs text-slate-600 dark:text-slate-300">{row.recommendedReactivationAction}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Recency Decay & Reactivation Matrix"
        subtitle="Track exponential recency decay rates and automated customer reactivation strategies."
      />
      <Card title="Recency Decay Audit Table">
        <Table columns={columns} data={profiles} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
