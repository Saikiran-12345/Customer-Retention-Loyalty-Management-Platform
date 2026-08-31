import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { integrationWebhookService, IntegrationWebhook } from '../../../services/integrationWebhookService';
import { useNotifications, useModal } from '../../../hooks';
import { Webhook, Plus, Check } from 'lucide-react';

export const IntegrationWebhooksView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const webhooks = useMemo(() => integrationWebhookService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [name, setName] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [provider, setProvider] = useState<IntegrationWebhook['provider']>('slack');

  const handleCreateWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !targetUrl.trim()) return;

    integrationWebhookService.createWebhook({
      name: name.trim(),
      provider,
      targetUrl: targetUrl.trim(),
      eventsTrigger: ['churn_alert', 'tier_upgrade'],
      secretToken: `whsec_${Date.now()}`,
      isActive: true,
    });

    addToast('success', 'Webhook Configured', `Created webhook endpoint "${name}".`);
    addModal.close();
    setName('');
    setTargetUrl('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'name',
      header: 'Webhook Integration',
      sortable: true,
      cell: (row: IntegrationWebhook) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.name}</span>
          <span className="font-mono text-[10px] text-slate-400">{row.targetUrl}</span>
        </div>
      ),
    },
    {
      key: 'provider',
      header: 'Platform Provider',
      cell: (row: IntegrationWebhook) => (
        <Badge variant="primary" size="sm">
          {row.provider.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'totalEventsDispatched',
      header: 'Events Dispatched',
      align: 'center' as const,
      cell: (row: IntegrationWebhook) => <span className="font-bold font-mono text-indigo-600">{row.totalEventsDispatched}</span>,
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: IntegrationWebhook) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'ACTIVE' : 'INACTIVE'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Third-Party Integration Webhook Endpoints"
        subtitle="Configure automated HTTP webhooks to broadcast CRM events to Slack, Zapier, Shopify, and Segment."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Webhook Endpoint
          </Button>
        }
      />

      <Card title="Active Third-Party Webhook Endpoints Table">
        <Table columns={columns} data={webhooks} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Add Webhook Integration Endpoint"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateWebhook}>
              Save Webhook
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateWebhook} className="space-y-3 text-xs">
          <Input label="Webhook Name Identifier" value={name} onChange={e => setName(e.target.value)} required />
          <Select
            label="Integration Platform Provider"
            value={provider}
            onChange={e => setProvider(e.target.value as any)}
            options={[
              { label: 'Slack Webhook', value: 'slack' },
              { label: 'Zapier Webhook', value: 'zapier' },
              { label: 'Shopify Store', value: 'shopify' },
              { label: 'Segment Data Stream', value: 'segment' },
              { label: 'Custom HTTP Endpoint', value: 'custom_http' },
            ]}
          />
          <Input label="Destination Target URL" value={targetUrl} onChange={e => setTargetUrl(e.target.value)} required />
        </form>
      </Modal>
    </div>
  );
};
