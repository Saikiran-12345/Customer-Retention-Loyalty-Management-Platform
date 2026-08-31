import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Badge, Button } from '../../common';
import { customerConsentPrivacyService, PrivacyConsentRecord } from '../../../services/customerConsentPrivacyService';
import { useNotifications } from '../../../hooks';
import { ShieldCheck, Lock, CheckCircle2, XCircle } from 'lucide-react';

export const CustomerConsentPrivacyView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const records = useMemo(() => customerConsentPrivacyService.getAll(), [refreshTrigger]);

  const handleToggleSms = (id: string, currentSms: boolean) => {
    customerConsentPrivacyService.updateConsent(id, { smsConsent: !currentSms });
    addToast('info', 'Consent Preference Saved', 'Updated customer SMS opt-in status.');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: PrivacyConsentRecord) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'emailConsent',
      header: 'Email Opt-In',
      align: 'center' as const,
      cell: (row: PrivacyConsentRecord) =>
        row.emailConsent ? (
          <Badge variant="success" size="sm">
            OPTED IN
          </Badge>
        ) : (
          <Badge variant="danger" size="sm">
            OPTED OUT
          </Badge>
        ),
    },
    {
      key: 'smsConsent',
      header: 'SMS Opt-In',
      align: 'center' as const,
      cell: (row: PrivacyConsentRecord) => (
        <Button variant="outline" size="sm" onClick={() => handleToggleSms(row.id, row.smsConsent)}>
          {row.smsConsent ? 'OPTED IN' : 'OPTED OUT'}
        </Button>
      ),
    },
    {
      key: 'dsarStatus',
      header: 'DSAR Compliance Request',
      align: 'right' as const,
      cell: (row: PrivacyConsentRecord) =>
        row.dsarRequestType ? (
          <Badge variant="primary" size="sm">
            {row.dsarRequestType.toUpperCase()} ({row.dsarStatus?.toUpperCase()})
          </Badge>
        ) : (
          <span className="text-xs text-slate-400">None</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="GDPR & CCPA Customer Privacy Consent & DSAR Compliance"
        subtitle="Audit marketing opt-in channels, email/SMS consents, and fulfill Data Subject Access Requests (DSAR)."
      />

      <Card title="Privacy Consent Audit Table">
        <Table columns={columns} data={records} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
