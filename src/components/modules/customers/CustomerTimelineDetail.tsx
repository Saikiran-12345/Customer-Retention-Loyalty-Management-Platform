import React, { useState } from 'react';
import { Customer } from '../../../types';
import { Badge } from '../../common/Badge';
import { formatDate, formatRelativeTime } from '../../../utils/formatters';
import {
  ShoppingBag,
  Award,
  MessageSquare,
  PhoneCall,
  UserCheck,
  Tag,
  Clock,
  Filter,
} from 'lucide-react';

export interface TimelineEvent {
  id: string;
  type: 'purchase' | 'loyalty' | 'feedback' | 'followup' | 'status_change' | 'note';
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface CustomerTimelineDetailProps {
  customer: Customer;
  events?: TimelineEvent[];
}

export const CustomerTimelineDetail: React.FC<CustomerTimelineDetailProps> = ({ customer }) => {
  const [filterType, setFilterType] = useState<string>('all');

  // Build realistic timeline from customer data
  const generateTimelineEvents = (): TimelineEvent[] => {
    const list: TimelineEvent[] = [
      {
        id: 'ev-1',
        type: 'status_change',
        title: `Account Registered`,
        description: `Customer account created under code ${customer.customerCode}. Default tier set to ${customer.loyaltyTier}.`,
        timestamp: customer.registrationDate,
      },
    ];

    if (customer.lastPurchaseDate) {
      list.push({
        id: 'ev-2',
        type: 'purchase',
        title: `Completed Purchase Order`,
        description: `Placed order totaling $${customer.averageOrderValue.toFixed(2)} and earned loyalty points.`,
        timestamp: customer.lastPurchaseDate,
      });
    }

    if (customer.totalPointsEarned > 0) {
      list.push({
        id: 'ev-3',
        type: 'loyalty',
        title: `Loyalty Points Balance Update`,
        description: `Accumulated ${customer.totalPointsEarned} lifetime points. Current active balance: ${customer.loyaltyPoints} pts.`,
        timestamp: customer.lastActivityDate,
      });
    }

    if (customer.satisfactionRating) {
      list.push({
        id: 'ev-4',
        type: 'feedback',
        title: `Submitted Customer Feedback`,
        description: `CSAT Rating: ${customer.satisfactionRating}/5 stars. Feedback logged in CRM.`,
        timestamp: customer.lastActivityDate,
      });
    }

    return list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  const timelineEvents = generateTimelineEvents();
  const filteredEvents = filterType === 'all' ? timelineEvents : timelineEvents.filter(e => e.type === filterType);

  const getEventIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'purchase':
        return <ShoppingBag className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'loyalty':
        return <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'feedback':
        return <MessageSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'followup':
        return <PhoneCall className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      default:
        return <UserCheck className="w-4 h-4 text-slate-600 dark:text-slate-400" />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Customer Activity Timeline</h4>
        <div className="flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={filterType}
            onChange={e => setFilterType(e.target.value)}
            className="text-xs bg-slate-100 dark:bg-slate-800 border-none rounded px-2 py-1 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All Events</option>
            <option value="purchase">Purchases</option>
            <option value="loyalty">Loyalty</option>
            <option value="feedback">Feedback</option>
            <option value="status_change">Account Status</option>
          </select>
        </div>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {filteredEvents.map(event => (
          <div key={event.id} className="relative flex flex-col gap-1">
            <div className="absolute -left-6 top-0.5 p-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              {getEventIcon(event.type)}
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-white">{event.title}</span>
              <span className="text-[10px] text-slate-400 font-mono">{formatRelativeTime(event.timestamp)}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
