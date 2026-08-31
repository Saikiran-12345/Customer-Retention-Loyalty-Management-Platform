import React from 'react';
import { Customer } from '../../../types';
import { Badge } from '../../common/Badge';
import { formatNumber, formatCurrency } from '../../../utils/formatters';
import { Trophy, Award, Crown } from 'lucide-react';

export interface LoyaltyLeaderboardProps {
  customers: Customer[];
}

export const LoyaltyLeaderboard: React.FC<LoyaltyLeaderboardProps> = ({ customers }) => {
  const sorted = [...customers].sort((a, b) => b.loyaltyPoints - a.loyaltyPoints).slice(0, 5);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <Trophy className="w-4 h-4 text-amber-500" />
        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Top Loyalty Points Earners</h4>
      </div>

      <div className="space-y-2">
        {sorted.map((c, idx) => (
          <div
            key={c.id}
            className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-xs"
          >
            <div className="flex items-center gap-3">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${idx === 0 ? 'bg-amber-400 text-slate-900' : idx === 1 ? 'bg-slate-300 text-slate-900' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-200 text-slate-700'}`}>
                {idx + 1}
              </span>
              <div>
                <span className="font-bold text-slate-900 dark:text-white">{c.firstName} {c.lastName}</span>
                <span className="text-[10px] text-slate-400 block">{c.customerCode}</span>
              </div>
            </div>
            <div className="text-right">
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{formatNumber(c.loyaltyPoints)} pts</span>
              <span className="text-[10px] text-slate-400 block">{formatCurrency(c.totalSpend)} spend</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
