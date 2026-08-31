import React, { useMemo } from 'react';
import { PageHeader, Card, Badge, ProgressBar } from '../../common';
import { csatAnalyticsService } from '../../../services/csatAnalyticsService';
import { Smile, Frown, Meh, Tag } from 'lucide-react';

export const SentimentAnalysisView: React.FC = () => {
  const report = useMemo(() => csatAnalyticsService.getSentimentReport(), []);

  return (
    <div className="space-y-6">
      <PageHeader title="CSAT Feedback Sentiment Analysis" subtitle="Natural language sentiment classification and positive vs negative feedback drivers." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">POSITIVE SENTIMENT</span>
          <span className="text-2xl font-bold text-emerald-600">{report.positivePct}%</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">NEUTRAL SENTIMENT</span>
          <span className="text-2xl font-bold text-slate-600">{report.neutralPct}%</span>
        </Card>
        <Card className="p-4">
          <span className="text-xs text-slate-500 block">NEGATIVE SENTIMENT</span>
          <span className="text-2xl font-bold text-rose-600">{report.negativePct}%</span>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Top Positive Feedback Drivers">
          <div className="flex flex-wrap gap-2 text-xs">
            {report.topPositiveKeywords.map(k => (
              <span key={k.word} className="px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
                +{k.word} ({k.count})
              </span>
            ))}
          </div>
        </Card>

        <Card title="Top Negative Feedback Drivers">
          <div className="flex flex-wrap gap-2 text-xs">
            {report.topNegativeKeywords.map(k => (
              <span key={k.word} className="px-3 py-1.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 font-bold">
                -{k.word} ({k.count})
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
