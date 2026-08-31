import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { surveyQuestionBankService, SurveyQuestionBankItem } from '../../../services/surveyQuestionBankService';
import { useNotifications, useModal } from '../../../hooks';
import { HelpCircle, Plus, FileText, CheckCircle2 } from 'lucide-react';

export const SurveyQuestionBankView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const questions = useMemo(() => surveyQuestionBankService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [questionText, setQuestionText] = useState('');
  const [responseType, setResponseType] = useState<SurveyQuestionBankItem['responseType']>('nps_rating');
  const [categoryTag, setCategoryTag] = useState<SurveyQuestionBankItem['categoryTag']>('csat');

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    surveyQuestionBankService.createQuestion({
      questionText: questionText.trim(),
      responseType,
      categoryTag,
      isRequired: true,
      isActive: true,
    });

    addToast('success', 'Question Saved', `Added survey question to global question bank.`);
    addModal.close();
    setQuestionText('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'questionText',
      header: 'Survey Question Prompt',
      sortable: true,
      cell: (row: SurveyQuestionBankItem) => <span className="font-bold text-slate-900 dark:text-white">{row.questionText}</span>,
    },
    {
      key: 'responseType',
      header: 'Response Widget Type',
      cell: (row: SurveyQuestionBankItem) => (
        <Badge variant="primary" size="sm">
          {row.responseType.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'categoryTag',
      header: 'Category',
      align: 'center' as const,
      cell: (row: SurveyQuestionBankItem) => (
        <span className="font-mono text-xs text-slate-500">{row.categoryTag.toUpperCase()}</span>
      ),
    },
    {
      key: 'isRequired',
      header: 'Required',
      align: 'right' as const,
      cell: (row: SurveyQuestionBankItem) => (
        <Badge variant={row.isRequired ? 'success' : 'default'} size="sm">
          {row.isRequired ? 'REQUIRED' : 'OPTIONAL'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Feedback Survey Question Bank & Form Configurator"
        subtitle="Manage reusable feedback questions, response widget types (NPS 0-10, Star Ratings, MCQs), and survey forms."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Survey Question
          </Button>
        }
      />

      <Card title="Global Survey Question Bank Table">
        <Table columns={columns} data={questions} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Survey Question"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateQuestion}>
              Save Question
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateQuestion} className="space-y-3 text-xs">
          <Input label="Survey Question Prompt Text" value={questionText} onChange={e => setQuestionText(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Response Widget Type"
              value={responseType}
              onChange={e => setResponseType(e.target.value as any)}
              options={[
                { label: 'NPS Rating Scale (0-10)', value: 'nps_rating' },
                { label: 'Star Rating (1-5 Stars)', value: 'star_rating' },
                { label: 'Multiple Choice Options', value: 'multiple_choice' },
                { label: 'Free Text Comment', value: 'free_text' },
              ]}
            />
            <Select
              label="Category Tag"
              value={categoryTag}
              onChange={e => setCategoryTag(e.target.value as any)}
              options={[
                { label: 'Customer Satisfaction (CSAT)', value: 'csat' },
                { label: 'Member Onboarding', value: 'onboarding' },
                { label: 'Product Feedback', value: 'product_feedback' },
                { label: 'Account Exit & Churn', value: 'churn_exit' },
              ]}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
