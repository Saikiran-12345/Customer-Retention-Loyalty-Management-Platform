import React from 'react';
import { Followup } from '../../../types';
import { Badge } from '../../common/Badge';
import { formatDate } from '../../../utils/formatters';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';

export interface FollowupCalendarViewProps {
  followups: Followup[];
  onSelectFollowup: (followup: Followup) => void;
}

export const FollowupCalendarView: React.FC<FollowupCalendarViewProps> = ({
  followups,
  onSelectFollowup,
}) => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();

  // Simple current month grid representation
  const generateMonthDays = () => {
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const grid = [];
    for (let i = 0; i < firstDay; i++) grid.push(null);
    for (let d = 1; d <= daysInMonth; d++) grid.push(d);
    return grid;
  };

  const days = generateMonthDays();

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          {today.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
        </h4>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {daysOfWeek.map(d => (
          <div key={d} className="font-bold text-slate-400 py-1 uppercase text-[10px]">
            {d}
          </div>
        ))}

        {days.map((d, idx) => {
          if (d === null) {
            return <div key={`empty-${idx}`} className="h-16 p-1 bg-slate-50/40 dark:bg-slate-900/40 rounded" />;
          }

          const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const dayFollowups = followups.filter(f => f.scheduledDate.startsWith(dateStr));
          const isToday = d === today.getDate();

          return (
            <div
              key={d}
              className={`h-16 p-1 border rounded flex flex-col justify-between text-[10px] ${
                isToday
                  ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-950/30 font-bold'
                  : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <span className={`text-left font-semibold ${isToday ? 'text-indigo-600' : 'text-slate-500'}`}>{d}</span>
              {dayFollowups.length > 0 && (
                <div className="space-y-0.5 overflow-hidden">
                  {dayFollowups.slice(0, 2).map(f => (
                    <div
                      key={f.id}
                      onClick={() => onSelectFollowup(f)}
                      className="truncate px-1 py-0.5 rounded bg-indigo-600 text-white font-medium text-[9px] cursor-pointer hover:bg-indigo-700"
                    >
                      {f.title}
                    </div>
                  ))}
                  {dayFollowups.length > 2 && (
                    <span className="text-[8px] text-slate-400 block">+{dayFollowups.length - 2} more</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
