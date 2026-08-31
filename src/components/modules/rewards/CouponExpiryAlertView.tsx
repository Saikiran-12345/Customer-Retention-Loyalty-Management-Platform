import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { couponExpiryAlertService, CouponExpiryAlertItem } from '../../../services/couponExpiryAlertService';
import { evaluateCouponUrgency } from '../../../utils/couponExpiryAlertEngine';
import { useNotifications } from '../../../hooks';
import { Tag, Send, Clock, AlertTriangle } from 'lucide-react';

export const CouponExpiryAlertView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const alerts = useMemo(() => couponExpiryAlertService.getAll(), [refreshTrigger]);

  const handleSendReminder = (id: string, code: string) => {
    couponExpiryAlertService.sendReminder(id);
    addToast('success', 'Reminder Email Sent', `Dispatched expiration reminder for voucher "${code}".`);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'voucherCode',
      header: 'Voucher Code & Discount',
      sortable: true,
      cell: (row: CouponExpiryAlertItem) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block">{row.voucherCode}</span>
          <span className="text-[11px] text-slate-400">{row.discountValueText}</span>
        </div>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer Account',
      cell: (row: CouponExpiryAlertItem) => <span className="font-bold text-slate-800 dark:text-slate-200">{row.customerName}</span>,
    },
    {
      key: 'expirationDaysRemaining',
      header: 'Days Remaining',
      align: 'center' as const,
      cell: (row: CouponExpiryAlertItem) => (
        <span className="font-bold font-mono text-rose-600">{row.expirationDaysRemaining} days</span>
      ),
    },
    {
      key: 'reminderEmailStatus',
      header: 'Reminder Dispatch Status',
      align: 'right' as const,
      cell: (row: CouponExpiryAlertItem) =>
        row.reminderEmailStatus === 'sent' ? (
          <Badge variant="success" size="sm">
            SENT
          </Badge>
        ) : (
          <Button variant="outline" size="sm" leftIcon={<Send className="w-3.5 h-3.5" />} onClick={() => handleSendReminder(row.id, row.voucherCode)}>
            Send Reminder
          </Button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Discount Coupon Expiration Warning Alerts & Automated Reminders"
        subtitle="Track unredeemed promotional coupon codes expiring within 7 days and dispatch automated email reminders."
      />

      <Card title="Expiring Coupon Codes Audit Table">
        <Table columns={columns} data={alerts} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
