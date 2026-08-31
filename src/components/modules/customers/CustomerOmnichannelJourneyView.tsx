import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerOmnichannelJourneyService } from '../../../services/customerOmnichannelJourneyService';
import { mapCustomerJourneys, JourneyMappingSummary } from '../../../utils/customerOmnichannelJourneyEngine';
import { formatCurrency } from '../../../utils/formatters';
import { Share2, Route, Activity } from 'lucide-react';

export const CustomerOmnichannelJourneyView: React.FC = () => {
  const steps = useMemo(() => customerOmnichannelJourneyService.getAll(), []);
  const journeys = useMemo(() => mapCustomerJourneys(steps), [steps]);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: JourneyMappingSummary) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'totalTouchpointsCount',
      header: 'Total Journey Touchpoints',
      align: 'center' as const,
      cell: (row: JourneyMappingSummary) => <span className="font-bold font-mono text-indigo-600">{row.totalTouchpointsCount} touchpoints</span>,
    },
    {
      key: 'primaryAttributedChannel',
      header: 'Primary Converting Channel',
      cell: (row: JourneyMappingSummary) => <Badge variant="primary" size="sm">{row.primaryAttributedChannel}</Badge>,
    },
    {
      key: 'totalAttributedRevenue',
      header: 'Total Attributed Value',
      align: 'right' as const,
      cell: (row: JourneyMappingSummary) => <span className="font-bold font-mono text-emerald-600">{formatCurrency(row.totalAttributedRevenue)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Multi-Touchpoint Conversion Journey Mapping & Attribution"
        subtitle="Track customer interaction channels, email clicks, SMS receipts, and store conversion journeys."
      />

      <Card title="Customer Touchpoint Journeys Table">
        <Table columns={columns} data={journeys} keyExtractor={r => r.customerCode} />
      </Card>
    </div>
  );
};
