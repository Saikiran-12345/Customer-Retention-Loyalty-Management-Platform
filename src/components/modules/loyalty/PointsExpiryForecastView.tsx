import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { loyaltyPointExpirerService } from '../../../services/loyaltyPointExpirerService';
import { PointsExpiryForecastItem } from '../../../utils/pointsExpiryForecastCalculator';
import { useNotifications } from '../../../hooks';
import { Clock, Send, ShieldAlert } from 'lucide-react';

export const PointsExpiryForecastView: React.FC = () => {
  const { addToast } = useNotifications();
  const forecasts = useMemo(() => loyaltyPointExpirerService.getExpiryForecasts(), []);

  const handleSendReminder = (customerName: string, points: number) => {
    addToast('success', 'Reminder Email Sent', `Dispatched expiration alert for ${points} pts to ${customerName}.`);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: PointsExpiryForecastItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.recommendedReminderAction}</span>
        </div>
      ),
    },
    {
      key: 'warningStatus',
      header: 'Expiry Status',
      cell: (row: PointsExpiryForecastItem) => (
        <Badge variant={row.warningStatus === 'Critical Expiry Alert' ? 'danger' : row.warningStatus === 'Upcoming Expiry' ? 'warning' : 'default'} size="sm">
          {row.warningStatus}
        </Badge>
      ),
    },
    {
      key: 'pointsExpiring30Days',
      header: '30-Day Expiry',
      align: 'right' as const,
      cell: (row: PointsExpiryForecastItem) => (
        <span className={`font-bold font-mono ${row.pointsExpiring30Days > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
          {row.pointsExpiring30Days} pts
        </span>
      ),
    },
    {
      key: 'pointsExpiring60Days',
      header: '60-Day Expiry',
      align: 'right' as const,
      cell: (row: PointsExpiryForecastItem) => <span className="font-mono text-slate-500">{row.pointsExpiring60Days} pts</span>,
    },
    {
      key: 'totalExpiringPoints',
      header: 'Total Expiring',
      align: 'right' as const,
      cell: (row: PointsExpiryForecastItem) => <span className="font-bold font-mono text-indigo-600">{row.totalExpiringPoints} pts</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: PointsExpiryForecastItem) =>
        row.totalExpiringPoints > 0 ? (
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Send className="w-3.5 h-3.5" />}
            onClick={() => handleSendReminder(row.customerName, row.totalExpiringPoints)}
          >
            Remind
          </Button>
        ) : (
          <span className="text-xs text-slate-400">Compliant</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="90-Day Loyalty Points Expiration Forecast & Automated Alerts"
        subtitle="Forecast upcoming 30, 60, and 90-day point expirations and trigger automated email reminders."
      />
      <Card title="90-Day Points Expiry Forecast Table">
        <Table columns={columns} data={forecasts} keyExtractor={r => r.customerId} />
      </Card>
    </div>
  );
};
