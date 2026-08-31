import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input } from '../../common';
import { webhookSubscriptionRegistryService, WebhookSubscription } from '../../../services/webhookSubscriptionRegistryService';
import { useNotifications, useModal } from '../../../hooks';
import { Webhook, Plus, CheckCircle2, ShieldCheck } from 'lucide-react';

export const WebhookSubscriptionRegistryView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const subscriptions = useMemo(() => webhookSubscriptionRegistryService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [endpointUrl, setEndpointUrl] = useState('');

  const handleCreateSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    if (!endpointUrl.trim()) return;

    webhookSubscriptionRegistryService.createSubscription({
      endpointUrl: endpointUrl.trim(),
      subscribedEvents: ['customer.created', 'points.earned', 'tier.upgraded'],
      isActive: true,
    });

    addToast('success', 'Webhook Registered', `Subscribed endpoint "${endpointUrl}".`);
    addModal.close();
    setEndpointUrl('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'endpointUrl',
      header: 'Webhook Destination Endpoint URL',
      sortable: true,
      cell: (row: WebhookSubscription) => (
        <div>
          <span className="font-bold font-mono text-slate-900 dark:text-white block text-xs">{row.endpointUrl}</span>
          <span className="font-mono text-[10px] text-slate-400">Secret: {row.secretKey.substring(0, 12)}...</span>
        </div>
      ),
    },
    {
      key: 'subscribedEvents',
      header: 'Subscribed Events',
      cell: (row: WebhookSubscription) => (
        <div className="flex flex-wrap gap-1">
          {row.subscribedEvents.map(evt => (
            <Badge key={evt} variant="primary" size="sm">
              {evt}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: 'lastDeliveryStatus',
      header: 'Delivery Status',
      align: 'right' as const,
      cell: (row: WebhookSubscription) => (
        <Badge variant={row.lastDeliveryStatus === '200 OK' ? 'success' : 'danger'} size="sm">
          {row.lastDeliveryStatus}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Enterprise Webhook Subscription Registry & Secret Keys"
        subtitle="Manage outbound webhook endpoints subscribing to real-time customer event triggers."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Webhook Endpoint
          </Button>
        }
      />

      <Card title="Registered Webhook Subscriptions Table">
        <Table columns={columns} data={subscriptions} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Register Webhook Endpoint"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateSubscription}>
              Register Endpoint
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateSubscription} className="space-y-3 text-xs">
          <Input label="Endpoint HTTPS URL" value={endpointUrl} onChange={e => setEndpointUrl(e.target.value)} required placeholder="https://api.domain.com/webhooks" />
        </form>
      </Modal>
    </div>
  );
};
