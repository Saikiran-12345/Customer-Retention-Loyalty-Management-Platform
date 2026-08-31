import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { omnichannelCampaignTemplateService, OmnichannelTemplate } from '../../../services/omnichannelCampaignTemplateService';
import { useNotifications, useModal } from '../../../hooks';
import { MessageSquare, Plus, Mail, Smartphone } from 'lucide-react';

export const OmnichannelCampaignTemplateView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const templates = useMemo(() => omnichannelCampaignTemplateService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [templateName, setTemplateName] = useState('');
  const [channel, setChannel] = useState<OmnichannelTemplate['channel']>('email');
  const [subjectOrHeader, setSubjectOrHeader] = useState('');
  const [bodyContent, setBodyContent] = useState('');

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!templateName.trim()) return;

    omnichannelCampaignTemplateService.createTemplate({
      templateName: templateName.trim(),
      channel,
      subjectOrHeader: subjectOrHeader.trim(),
      bodyContent: bodyContent.trim(),
      placeholderTags: ['{{first_name}}', '{{points_balance}}'],
      isActive: true,
    });

    addToast('success', 'Template Created', `Saved omnichannel message template "${templateName}".`);
    addModal.close();
    setTemplateName('');
    setSubjectOrHeader('');
    setBodyContent('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'templateName',
      header: 'Omnichannel Template Name',
      sortable: true,
      cell: (row: OmnichannelTemplate) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.templateName}</span>
          <span className="text-[11px] text-slate-400">{row.subjectOrHeader}</span>
        </div>
      ),
    },
    {
      key: 'channel',
      header: 'Channel',
      cell: (row: OmnichannelTemplate) => (
        <Badge variant="primary" size="sm">
          {row.channel.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'totalDispatches',
      header: 'Total Dispatched',
      align: 'center' as const,
      cell: (row: OmnichannelTemplate) => <span className="font-bold font-mono text-indigo-600">{row.totalDispatches}</span>,
    },
    {
      key: 'openRatePct',
      header: 'Avg Open Rate',
      align: 'right' as const,
      cell: (row: OmnichannelTemplate) => <span className="font-bold font-mono text-emerald-600">{row.openRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Omnichannel Campaign Message Templates & Placeholder Tags"
        subtitle="Build reusable Email, SMS, Push Notification, and WhatsApp templates with dynamic personalization tags."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Template
          </Button>
        }
      />

      <Card title="Active Message Templates Table">
        <Table columns={columns} data={templates} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Omnichannel Message Template"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTemplate}>
              Save Template
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTemplate} className="space-y-3 text-xs">
          <Input label="Template Name" value={templateName} onChange={e => setTemplateName(e.target.value)} required />
          <Select
            label="Communication Channel"
            value={channel}
            onChange={e => setChannel(e.target.value as any)}
            options={[
              { label: 'Email Newsletter', value: 'email' },
              { label: 'SMS Text Message', value: 'sms' },
              { label: 'Mobile Push Notification', value: 'push' },
              { label: 'WhatsApp Business', value: 'whatsapp' },
            ]}
          />
          <Input label="Subject Line / Push Title" value={subjectOrHeader} onChange={e => setSubjectOrHeader(e.target.value)} required />
          <div className="space-y-1">
            <label className="font-semibold text-slate-700 dark:text-slate-300">Message Body Content</label>
            <textarea
              className="w-full border rounded-md p-2 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-xs"
              rows={4}
              value={bodyContent}
              onChange={e => setBodyContent(e.target.value)}
              placeholder="Hi {{first_name}}, your points balance is {{points_balance}}..."
              required
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
