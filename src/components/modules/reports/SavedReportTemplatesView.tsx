import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { savedReportTemplateService, SavedReportTemplate } from '../../../services/savedReportTemplateService';
import { useNotifications, useModal } from '../../../hooks';
import { FileSpreadsheet, Plus, Calendar, Play } from 'lucide-react';

export const SavedReportTemplatesView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const templates = useMemo(() => savedReportTemplateService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [reportName, setReportName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<SavedReportTemplate['category']>('loyalty');
  const [scheduleFrequency, setScheduleFrequency] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportName.trim()) return;

    savedReportTemplateService.createReportTemplate({
      reportName: reportName.trim(),
      description: description.trim(),
      category,
      selectedColumns: ['customerCode', 'firstName', 'lastName', 'email', 'totalSpend'],
      filterCriteria: {},
      isScheduled: true,
      scheduleFrequency,
    });

    addToast('success', 'Report Template Saved', `Saved custom report template "${reportName}".`);
    addModal.close();
    setReportName('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'reportName',
      header: 'Saved Report Template',
      sortable: true,
      cell: (row: SavedReportTemplate) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.reportName}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Domain Category',
      cell: (row: SavedReportTemplate) => (
        <Badge variant="primary" size="sm">
          {row.category.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'scheduleFrequency',
      header: 'Automated Schedule',
      align: 'center' as const,
      cell: (row: SavedReportTemplate) => (
        <Badge variant={row.isScheduled ? 'success' : 'default'} size="sm">
          {row.isScheduled ? row.scheduleFrequency?.toUpperCase() : 'MANUAL'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Saved Custom Report Queries & Automated Digests"
        subtitle="Manage saved query configurations, column presets, and recurring report email digests."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Report Preset
          </Button>
        }
      />

      <Card title="Saved Custom Report Templates Table">
        <Table columns={columns} data={templates} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Saved Report Template"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTemplate}>
              Save Preset
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTemplate} className="space-y-3 text-xs">
          <Input label="Report Name" value={reportName} onChange={e => setReportName(e.target.value)} required />
          <Input label="Description & Purpose" value={description} onChange={e => setDescription(e.target.value)} required />
          <Select
            label="Analytics Domain Category"
            value={category}
            onChange={e => setCategory(e.target.value as any)}
            options={[
              { label: 'Loyalty & Rewards', value: 'loyalty' },
              { label: 'Customer Retention', value: 'retention' },
              { label: 'Gross Revenue & LTV', value: 'revenue' },
              { label: 'CSAT Feedback & NPS', value: 'csat' },
              { label: 'Churn Risk Audit', value: 'churn' },
            ]}
          />
          <Select
            label="Automated Dispatch Schedule"
            value={scheduleFrequency}
            onChange={e => setScheduleFrequency(e.target.value as any)}
            options={[
              { label: 'Daily Digest', value: 'daily' },
              { label: 'Weekly Summary', value: 'weekly' },
              { label: 'Monthly Report', value: 'monthly' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
