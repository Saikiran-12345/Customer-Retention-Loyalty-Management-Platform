import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge } from '../../common';
import { systemNotificationService } from '../../../services/systemNotificationService';
import { NotificationItem } from '../../../types';
import { formatDate, formatRelativeTime } from '../../../utils/formatters';
import { useNotifications } from '../../../hooks';
import { Bell, Check, CheckCheck, Trash2 } from 'lucide-react';

export const NotificationCenterView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const notifications = useMemo(() => systemNotificationService.getAll(), [refreshTrigger]);

  const handleMarkRead = (id: string) => {
    systemNotificationService.markAsRead(id);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleMarkAllRead = () => {
    systemNotificationService.markAllAsRead();
    addToast('success', 'Notifications Cleared', 'Marked all notifications as read.');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'title',
      header: 'Notification Event',
      sortable: true,
      cell: (row: NotificationItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.title}</span>
          <span className="text-[11px] text-slate-400">{row.message}</span>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      cell: (row: NotificationItem) => (
        <Badge
          variant={
            row.type === 'error'
              ? 'danger'
              : row.type === 'warning'
              ? 'warning'
              : row.type === 'success'
              ? 'success'
              : 'info'
          }
          size="sm"
        >
          {row.type.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      header: 'Time',
      align: 'right' as const,
      cell: (row: NotificationItem) => <span className="text-xs text-slate-400">{formatRelativeTime(row.createdAt)}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right' as const,
      cell: (row: NotificationItem) =>
        !row.isRead ? (
          <Button variant="outline" size="sm" onClick={() => handleMarkRead(row.id)}>
            Mark Read
          </Button>
        ) : (
          <span className="text-xs text-slate-400">Read</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Operational System Notification Center"
        subtitle="Review real-time system alerts, high churn risk triggers, stock warnings, and tier migrations."
        actions={
          <Button variant="outline" size="sm" leftIcon={<CheckCheck className="w-4 h-4" />} onClick={handleMarkAllRead}>
            Mark All Read
          </Button>
        }
      />
      <Card title="System Operational Alerts Audit Table">
        <Table columns={columns} data={notifications} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
