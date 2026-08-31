import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { customerCommunicationPreferenceService, CommunicationPreferenceItem } from '../../../services/customerCommunicationPreferenceService';
import { useNotifications } from '../../../hooks';
import { Mail, Smartphone, Bell, Moon } from 'lucide-react';

export const CustomerCommunicationPreferenceView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const preferences = useMemo(() => customerCommunicationPreferenceService.getAll(), [refreshTrigger]);

  const handleToggleQuietHours = (id: string, currentVal: boolean) => {
    customerCommunicationPreferenceService.updatePreference(id, { doNotDisturbQuietHours: !currentVal });
    addToast('info', 'Quiet Hours Updated', 'Toggled quiet hours DND enforcement.');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CommunicationPreferenceItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'preferredChannel',
      header: 'Preferred Channel',
      cell: (row: CommunicationPreferenceItem) => (
        <Badge variant="primary" size="sm">
          {row.preferredChannel.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'maxWeeklyFrequency',
      header: 'Max Weekly Cap',
      align: 'center' as const,
      cell: (row: CommunicationPreferenceItem) => <span className="font-bold font-mono text-indigo-600">{row.maxWeeklyFrequency} / week</span>,
    },
    {
      key: 'doNotDisturbQuietHours',
      header: 'Quiet Hours DND',
      align: 'right' as const,
      cell: (row: CommunicationPreferenceItem) => (
        <Button variant="outline" size="sm" onClick={() => handleToggleQuietHours(row.id, row.doNotDisturbQuietHours)}>
          {row.doNotDisturbQuietHours ? `DND (${row.quietHoursStart} - ${row.quietHoursEnd})` : 'DISABLED'}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Communication Channel & Frequency Preference Matrix"
        subtitle="Manage customer preferred channels, weekly frequency caps, and Do-Not-Disturb quiet hours."
      />

      <Card title="Communication Preferences Table">
        <Table columns={columns} data={preferences} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
