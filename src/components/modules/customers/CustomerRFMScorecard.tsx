import React from 'react';
import { RFMScore } from '../../../utils/customerAnalyticsEngine';
import { Badge } from '../../common/Badge';
import { ProgressBar } from '../../common/ProgressBar';
import { Crown, Flame, Clock, DollarSign, RefreshCw } from 'lucide-react';

export interface CustomerRFMScorecardProps {
  rfmScore: RFMScore;
}

export const CustomerRFMScorecard: React.FC<CustomerRFMScorecardProps> = ({ rfmScore }) => {
  const getBadgeVariant = (label: RFMScore['rfmSegmentLabel']) => {
    switch (label) {
      case 'Champions':
        return 'warning';
      case 'Loyal Customers':
        return 'primary';
      case 'Recent Customers':
        return 'info';
      case 'At Risk':
      case 'Cant Lose Them':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
          <Crown className="w-4 h-4 text-amber-500" />
          <span>RFM Analytics Persona</span>
        </div>
        <Badge variant={getBadgeVariant(rfmScore.rfmSegmentLabel)} size="sm">
          {rfmScore.rfmSegmentLabel}
        </Badge>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-2">
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-lg text-center space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">Recency (R)</span>
          <span className="font-extrabold text-base text-indigo-600 dark:text-indigo-400">{rfmScore.recencyScore} / 5</span>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-lg text-center space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">Frequency (F)</span>
          <span className="font-extrabold text-base text-emerald-600 dark:text-emerald-400">{rfmScore.frequencyScore} / 5</span>
        </div>
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-lg text-center space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">Monetary (M)</span>
          <span className="font-extrabold text-base text-amber-600 dark:text-amber-400">{rfmScore.monetaryScore} / 5</span>
        </div>
      </div>
    </div>
  );
};
