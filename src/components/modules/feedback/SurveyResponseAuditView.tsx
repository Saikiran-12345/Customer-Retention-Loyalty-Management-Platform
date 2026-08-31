import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { surveyResponseService, CustomerSurveyResponseRecord } from '../../../services/surveyResponseService';
import { formatDate } from '../../../utils/formatters';
import { Star, MessageSquare } from 'lucide-react';

export const SurveyResponseAuditView: React.FC = () => {
  const responses = useMemo(() => surveyResponseService.getAll(), []);

  const columns = [
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      cell: (row: CustomerSurveyResponseRecord) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'surveyTitle',
      header: 'Survey Questionnaire',
      cell: (row: CustomerSurveyResponseRecord) => <span className="text-xs font-semibold text-indigo-600">{row.surveyTitle}</span>,
    },
    {
      key: 'ratingScore',
      header: 'CSAT Rating',
      align: 'center' as const,
      cell: (row: CustomerSurveyResponseRecord) => (
        <Badge variant={row.ratingScore >= 4 ? 'success' : row.ratingScore === 3 ? 'warning' : 'danger'} size="sm">
          {row.ratingScore} / 5 Stars
        </Badge>
      ),
    },
    {
      key: 'npsScore',
      header: 'NPS Score',
      align: 'center' as const,
      cell: (row: CustomerSurveyResponseRecord) => <span className="font-mono font-bold">{row.npsScore} / 10</span>,
    },
    {
      key: 'comments',
      header: 'Customer Comment',
      cell: (row: CustomerSurveyResponseRecord) => <span className="italic text-xs text-slate-600 dark:text-slate-300">"{row.comments}"</span>,
    },
    {
      key: 'submittedAt',
      header: 'Date',
      align: 'right' as const,
      cell: (row: CustomerSurveyResponseRecord) => <span className="text-xs text-slate-400">{formatDate(row.submittedAt)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Completed Survey Response Audit Log"
        subtitle="Review raw customer survey responses, ratings, Likert scores, and open-ended text feedback."
      />
      <Card title="Submitted Survey Responses Table">
        <Table columns={columns} data={responses} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
