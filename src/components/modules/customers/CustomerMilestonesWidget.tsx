import React, { useMemo } from 'react';
import { Customer } from '../../../types';
import { calculateCustomerMilestones, CustomerMilestoneItem } from '../../../utils/customerLifetimeMilestonesEngine';
import { Card } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { Award, Trophy, Star, Sparkles } from 'lucide-react';

export interface CustomerMilestonesWidgetProps {
  customer: Customer;
}

export const CustomerMilestonesWidget: React.FC<CustomerMilestonesWidgetProps> = ({ customer }) => {
  const milestones = useMemo(() => calculateCustomerMilestones(customer), [customer]);

  return (
    <Card title="Customer Account Milestones & Badges">
      <div className="space-y-2 text-xs">
        {milestones.map(m => (
          <div key={m.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="p-2 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">{m.title}</span>
              <span className="text-slate-500">{m.description}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
