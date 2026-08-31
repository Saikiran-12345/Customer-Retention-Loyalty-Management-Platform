import React, { useMemo } from 'react';
import { Card } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { feedbackService } from '../../../services/feedbackService';
import { Smile, Meh, Frown, Award } from 'lucide-react';

export const NPSGaugeMeterView: React.FC = () => {
  const stats = useMemo(() => feedbackService.getSummaryStats(), []);
  const nps = stats.nps;

  const total = nps.promotersCount + nps.passivesCount + nps.detractorsCount || 1;
  const promoterPct = Math.round((nps.promotersCount / total) * 100);
  const passivePct = Math.round((nps.passivesCount / total) * 100);
  const detractorPct = Math.round((nps.detractorsCount / total) * 100);

  return (
    <Card title="Net Promoter Score (NPS) Gauge Meter" subtitle="Visual classification ratio of Promoters, Passives, and Detractors">
      <div className="space-y-4 text-xs">
        <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col items-center justify-center text-center shadow-xl">
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-400">NET PROMOTER SCORE</span>
          <h2 className="text-5xl font-extrabold my-2 tracking-tight">
            {nps.npsScore > 0 ? `+${nps.npsScore}` : nps.npsScore}
          </h2>
          <Badge variant={nps.npsScore >= 50 ? 'success' : nps.npsScore >= 0 ? 'primary' : 'danger'}>
            {nps.npsScore >= 50 ? 'EXCELLENT NPS' : nps.npsScore >= 0 ? 'GOOD NPS' : 'NEEDS IMPROVEMENT'}
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200">
            <Smile className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <span className="font-bold text-slate-900 dark:text-white block">Promoters (9-10)</span>
            <span className="text-lg font-extrabold text-emerald-600">{promoterPct}%</span>
            <span className="text-[10px] text-slate-400 block">{nps.promotersCount} members</span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200">
            <Meh className="w-5 h-5 text-slate-500 mx-auto mb-1" />
            <span className="font-bold text-slate-900 dark:text-white block">Passives (7-8)</span>
            <span className="text-lg font-extrabold text-slate-600">{passivePct}%</span>
            <span className="text-[10px] text-slate-400 block">{nps.passivesCount} members</span>
          </div>

          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 rounded-xl border border-rose-200">
            <Frown className="w-5 h-5 text-rose-600 mx-auto mb-1" />
            <span className="font-bold text-slate-900 dark:text-white block">Detractors (0-6)</span>
            <span className="text-lg font-extrabold text-rose-600">{detractorPct}%</span>
            <span className="text-[10px] text-slate-400 block">{nps.detractorsCount} members</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
