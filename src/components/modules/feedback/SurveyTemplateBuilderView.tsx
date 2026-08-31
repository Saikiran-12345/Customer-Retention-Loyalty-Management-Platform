import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { surveyService, SurveyTemplate } from '../../../services/surveyService';
import { useNotifications, useModal } from '../../../hooks';
import { Plus, ListChecks, Sparkles, CheckCircle2 } from 'lucide-react';

export const SurveyTemplateBuilderView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const templates = useMemo(() => surveyService.getAll(), [refreshTrigger]);
  const createModal = useModal();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [triggerType, setTriggerType] = useState<SurveyTemplate['triggerType']>('post_purchase');

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    surveyService.createTemplate({
      title,
      description,
      triggerType,
      isActive: true,
      questions: [
        { id: 'q1', type: 'rating_5', prompt: 'Rate your overall experience with our service', required: true },
        { id: 'q2', type: 'text', prompt: 'What can we improve?', required: false },
      ],
    });

    addToast('success', 'Survey Template Created', `Created survey template "${title}"`);
    createModal.close();
    setTitle('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'title',
      header: 'Survey Template',
      sortable: true,
      cell: (row: SurveyTemplate) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.title}</span>
          <span className="text-[11px] text-slate-400">{row.description}</span>
        </div>
      ),
    },
    {
      key: 'triggerType',
      header: 'Trigger Event',
      cell: (row: SurveyTemplate) => (
        <Badge variant="primary" size="sm">
          {row.triggerType.replace('_', ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'questions',
      header: 'Questions',
      cell: (row: SurveyTemplate) => <span className="font-semibold text-slate-700 dark:text-slate-300">{row.questions.length} questions</span>,
    },
    {
      key: 'isActive',
      header: 'Status',
      align: 'right' as const,
      cell: (row: SurveyTemplate) => (
        <Badge variant={row.isActive ? 'success' : 'default'} size="sm">
          {row.isActive ? 'ACTIVE' : 'DRAFT'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CSAT & NPS Survey Builder"
        subtitle="Configure automated post-purchase surveys, rating questions, and NPS feedback triggers."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={createModal.open}>
            New Survey Template
          </Button>
        }
      />

      <Card title="Survey Questionnaire Templates Directory">
        <Table columns={columns} data={templates} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={createModal.isOpen}
        onClose={createModal.close}
        title="Create CSAT Survey Template"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={createModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTemplate}>
              Save Template
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTemplate} className="space-y-3 text-xs">
          <Input label="Survey Title" value={title} onChange={e => setTitle(e.target.value)} required />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <Select
            label="Automated Trigger Event"
            value={triggerType}
            onChange={e => setTriggerType(e.target.value as any)}
            options={[
              { label: 'Post-Purchase Order Completion', value: 'post_purchase' },
              { label: 'Reward Redemption Event', value: 'reward_redemption' },
              { label: 'Annual Customer Membership Review', value: 'annual_review' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
