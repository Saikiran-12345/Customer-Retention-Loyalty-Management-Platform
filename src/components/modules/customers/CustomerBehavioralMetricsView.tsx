import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { calculateCustomerBehavioralProfile, CustomerBehavioralProfile } from '../../../utils/customerSegmentationCalculator';
import { formatCurrency } from '../../../utils/formatters';
import { Flame, Zap, ShoppingCart, Tag } from 'lucide-react';

export const CustomerBehavioralMetricsView: React.FC = () => {
  const customers = useMemo(() => customerService.getAll(), []);
  const purchases = useMemo(() => purchaseService.getAll(), []);

  const behavioralProfiles = useMemo(() => {
    return customers.map(c => calculateCustomerBehavioralProfile(c, purchases));
  }, [customers, purchases]);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: CustomerBehavioralProfile) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'recommendedSegment',
      header: 'Behavioral Persona',
      cell: (row: CustomerBehavioralProfile) => (
        <Badge
          variant={
            row.recommendedSegment === 'High Velocity VIP'
              ? 'warning'
              : row.recommendedSegment === 'Bargain Seeker'
              ? 'danger'
              : 'primary'
          }
          size="sm"
        >
          {row.recommendedSegment}
        </Badge>
      ),
    },
    {
      key: 'purchaseVelocityPerMonth',
      header: 'Orders / Mo',
      align: 'right' as const,
      cell: (row: CustomerBehavioralProfile) => <span className="font-bold text-indigo-600 font-mono">{row.purchaseVelocityPerMonth}</span>,
    },
    {
      key: 'spendVelocityPerMonth',
      header: 'Spend / Mo',
      align: 'right' as const,
      cell: (row: CustomerBehavioralProfile) => <span className="font-bold text-emerald-600 font-mono">{formatCurrency(row.spendVelocityPerMonth)}</span>,
    },
    {
      key: 'discountSensitivityScore',
      header: 'Discount Sensitivity',
      align: 'center' as const,
      cell: (row: CustomerBehavioralProfile) => (
        <span className={`font-bold text-xs ${row.discountSensitivityScore > 40 ? 'text-rose-600' : 'text-slate-600'}`}>
          {row.discountSensitivityScore}%
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Behavioral Velocity & Persona Matrix"
        subtitle="Segment customers based on order velocity, category affinities, and price discount sensitivity."
      />
      <Card title="Behavioral Velocity Profiles Audit">
        <Table columns={columns} data={behavioralProfiles} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
