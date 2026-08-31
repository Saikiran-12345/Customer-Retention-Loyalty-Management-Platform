import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { npsSurveyTemplateManagerService, NpsSurveyTemplate } from '../../../services/npsSurveyTemplateManagerService';
import { useNotifications, useModal } from '../../../hooks';
import { Mail, Plus, MessageSquare, Star } from 'lucide-react';

export const NpsSurveyTemplateManagerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const templates = useMemo(() => npsSurveyTemplateManagerService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [templateTitle, setTemplateTitle] = useState('');
  const [surveyType, setSurveyType] = useState<NpsSurveyTemplate['surveyType']>('nps_email');
  const [headerHeadline, setHeaderHeadline] = useState('');
  const [questionPromptText, setQuestionPromptText] = useState('');

  const handleCreateTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!templateTitle.trim()) return;

    npsSurveyTemplateManagerService.createTemplate({
      templateTitle: templateTitle.trim(),
      surveyType,
      headerHeadline: headerHeadline.trim(),
      questionPromptText: questionPromptText.trim(),
      isActive: true,
    });

    addToast('success', 'Template Created', `Saved survey template "${templateTitle}".`);
    addModal.close();
    setTemplateTitle('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'templateTitle',
      header: 'Survey Email Template Title',
      sortable: true,
      cell: (row: NpsSurveyTemplate) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.templateTitle}</span>
          <span className="text-[11px] text-slate-400">{row.headerHeadline}</span>
        </div>
      ),
    },
    {
      key: 'surveyType',
      header: 'Survey Category',
      cell: (row: NpsSurveyTemplate) => (
        <Badge variant="primary" size="sm">
          {row.surveyType.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'responseRatePct',
      header: 'Avg Response Rate',
      align: 'right' as const,
      cell: (row: NpsSurveyTemplate) => <span className="font-bold font-mono text-emerald-600">{row.responseRatePct}%</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer NPS & CSAT Survey Email Template Manager"
        subtitle="Design post-purchase CSAT emails, quarterly NPS survey templates, and exit feedback forms."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Survey Template
          </Button>
        }
      />

      <Card title="Active Survey Templates Table">
        <Table columns={columns} data={templates} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Survey Template"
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
          <Input label="Template Title" value={templateTitle} onChange={e => setTemplateTitle(e.target.value)} required />
          <Select
            label="Survey Type Category"
            value={surveyType}
            onChange={e => setSurveyType(e.target.value as any)}
            options={[
              { label: 'Net Promoter Score (NPS 0-10)', value: 'nps_email' },
              { label: 'Post-Order CSAT Survey', value: 'csat_post_order' },
              { label: 'Account Exit & Churn Survey', value: 'churn_exit_survey' },
            ]}
          />
          <Input label="Email Header Headline" value={headerHeadline} onChange={e => setHeaderHeadline(e.target.value)} required />
          <Input label="Main Question Prompt" value={questionPromptText} onChange={e => setQuestionPromptText(e.target.value)} required />
        </form>
      </Modal>
    </div>
  );
};
