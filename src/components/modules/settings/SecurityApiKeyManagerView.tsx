import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { securityApiKeyManagerService, ApiKeyItem } from '../../../services/securityApiKeyManagerService';
import { Key, Lock, ShieldCheck, Cpu } from 'lucide-react';

export const SecurityApiKeyManagerView: React.FC = () => {
  const keys = useMemo(() => securityApiKeyManagerService.getAll(), []);

  const columns = [
    {
      key: 'keyLabel',
      header: 'API Integration Token Label',
      sortable: true,
      cell: (row: ApiKeyItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.keyLabel}</span>
          <span className="font-mono text-[11px] text-slate-400">{row.maskedApiKey}</span>
        </div>
      ),
    },
    {
      key: 'assignedService',
      header: 'Third-Party Integration Service',
      cell: (row: ApiKeyItem) => <Badge variant="primary" size="sm">{row.assignedService}</Badge>,
    },
    {
      key: 'status',
      header: 'Key Status',
      align: 'right' as const,
      cell: (row: ApiKeyItem) => (
        <Badge variant={row.status === 'active' ? 'success' : 'danger'} size="sm">
          {row.status.toUpperCase()}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise API Access Key & Third-Party Integration Token Manager"
        subtitle="Manage API integration access tokens for Shopify, Klaviyo, Zendesk, and payment processors."
      />

      <Card title="Active Integration API Keys Table">
        <Table columns={columns} data={keys} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
