import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { securitySslCertificateAuditService, SslCertificateItem } from '../../../services/securitySslCertificateAuditService';
import { Lock, ShieldCheck, Globe } from 'lucide-react';

export const SecuritySslCertificateAuditView: React.FC = () => {
  const certs = useMemo(() => securitySslCertificateAuditService.getAll(), []);

  const columns = [
    {
      key: 'domainName',
      header: 'Domain Hostname',
      sortable: true,
      cell: (row: SslCertificateItem) => <span className="font-bold text-slate-900 dark:text-white font-mono">{row.domainName}</span>,
    },
    {
      key: 'issuerAuthority',
      header: 'Issuer CA Authority',
      cell: (row: SslCertificateItem) => <Badge variant="primary" size="sm">{row.issuerAuthority}</Badge>,
    },
    {
      key: 'daysUntilExpiry',
      header: 'Expiry Countdown',
      align: 'center' as const,
      cell: (row: SslCertificateItem) => <span className="font-bold font-mono text-indigo-600">{row.daysUntilExpiry} days left</span>,
    },
    {
      key: 'status',
      header: 'Certificate Status',
      align: 'right' as const,
      cell: (row: SslCertificateItem) => (
        <Badge variant={row.status === 'valid' ? 'success' : 'warning'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise SSL/TLS Security Certificate & Domain Expiry Audit Manager"
        subtitle="Audit SSL/TLS certificates, domain expiration countdowns, issuer authorities, and cipher strengths."
      />

      <Card title="SSL/TLS Certificates Table">
        <Table columns={columns} data={certs} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
