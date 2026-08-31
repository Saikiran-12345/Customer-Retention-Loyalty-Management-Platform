import React, { useMemo } from 'react';
import { PageHeader, Card } from '../../common';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { customerLtvCohortForecasterService } from '../../../services/customerLtvCohortForecasterService';
import { formatCurrency } from '../../../utils/formatters';
import { TrendingUp, DollarSign, Sparkles } from 'lucide-react';

export const LtvCohortForecastView: React.FC = () => {
  const forecast = useMemo(() => customerLtvCohortForecasterService.get3YearForecast(), []);

  const month36Data = forecast[forecast.length - 1];

  return (
    <div className="space-y-6">
      <PageHeader
        title="3-Year Customer LTV Trajectory & Loyalty Multiplier Forecast"
        subtitle="36-month predictive projection model comparing organic baseline LTV versus loyalty program boosted LTV."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 dark:from-indigo-950/30 dark:to-slate-900 border-indigo-200 dark:border-indigo-800">
          <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider block">
            3-Year Organic LTV
          </span>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            {formatCurrency(month36Data.projectedOrganicLtv)}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Baseline organic customer trajectory</span>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-slate-900 border-emerald-200 dark:border-emerald-800">
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider block">
            3-Year Loyalty Boosted LTV
          </span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {formatCurrency(month36Data.projectedLoyaltyBoostedLtv)}
          </div>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 block">+35% uplift from retention & loyalty perks</span>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/30 dark:to-slate-900 border-amber-200 dark:border-amber-800">
          <span className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wider block">
            Cumulative Net Profit Added
          </span>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
            {formatCurrency(month36Data.cumulativeNetProfit)}
          </div>
          <span className="text-[11px] text-slate-500 mt-1 block">Net margin after loyalty rewards cost</span>
        </Card>
      </div>

      <Card title="36-Month LTV Trajectory Comparison Curve (Recharts)">
        <div className="h-84 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="monthLabel" stroke="#64748b" fontSize={11} interval={2} />
              <YAxis stroke="#64748b" fontSize={11} unit="$" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '0.375rem',
                  color: '#fff',
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="projectedLoyaltyBoostedLtv" name="Loyalty Program LTV ($)" fill="#10b981" stroke="#059669" fillOpacity={0.4} />
              <Area type="monotone" dataKey="projectedOrganicLtv" name="Organic Baseline LTV ($)" fill="#6366f1" stroke="#4f46e5" fillOpacity={0.4} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};
