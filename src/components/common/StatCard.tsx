import React from 'react';

export interface StatCardProps {
  title: string;
  value: string | number;
  changePercentage?: number;
  trendText?: string;
  icon?: React.ReactNode;
  iconBgColor?: string;
  badge?: React.ReactNode;
  subtext?: string;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  changePercentage,
  trendText,
  icon,
  iconBgColor = 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
  badge,
  subtext,
  className = '',
}) => {
  const isPositive = changePercentage !== undefined && changePercentage >= 0;

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs transition-transform hover:-translate-y-0.5 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </span>
        {icon && (
          <div className={`p-2.5 rounded-lg ${iconBgColor} flex items-center justify-center`}>
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</span>
        {badge}
      </div>

      {(changePercentage !== undefined || trendText || subtext) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {changePercentage !== undefined && (
            <span
              className={`inline-flex items-center font-semibold ${
                isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {isPositive ? '▲ +' : '▼ '}
              {Math.abs(changePercentage)}%
            </span>
          )}
          {trendText && <span className="text-slate-500 dark:text-slate-400">{trendText}</span>}
          {subtext && <span className="text-slate-400 dark:text-slate-500 ml-auto">{subtext}</span>}
        </div>
      )}
    </div>
  );
};
