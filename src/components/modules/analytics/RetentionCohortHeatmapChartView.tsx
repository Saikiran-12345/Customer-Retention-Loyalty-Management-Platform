import React, { useMemo } from 'react';
import { PageHeader, Card } from '../../common';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { TrendingUp, Users, Calendar } from 'lucide-react';

const COHORT_TREND_DATA = [
  { month: 'Month 0', cohortJan: 100, cohortFeb: 100, cohortMar: 100 },
  { month: 'Month 1', cohortJan: 84, cohortFeb: 88, cohortMar: 91 },
  { month: 'Month 2', cohortJan: 76, cohortFeb: 79, cohortMar: 83 },
  { month: 'Month 3', cohortJan: 71, cohortFeb: 74, cohortMar: 78 },
  { month: 'Month 4', cohortJan: 68, cohortFeb: 72, cohortMar: 76 },
  { month: 'Month 5', cohortJan: 65, cohortFeb: 70, cohortMar: 75 },
];

export const RetentionCohortHeatmapChartView: React.FC = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recharts Monthly Cohort Retention Trend & Decay Trajectory"
        subtitle="Visual analytics plotting retention percentage retention over 6-month lifespans across Jan, Feb, and Mar sign-up cohorts."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Cohort Retention Decay Lines (Recharts)">
          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={COHORT_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} unit="%" domain={[50, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '0.375rem',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="cohortJan" name="Jan 2026 Cohort" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="cohortFeb" name="Feb 2026 Cohort" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="cohortMar" name="Mar 2026 Cohort" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Cohort Retention Cumulative Area Breakdown (Recharts)">
          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={COHORT_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#1e293b',
                    borderRadius: '0.375rem',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="cohortMar" name="Mar Cohort Area" fill="#f59e0b" stroke="#d97706" fillOpacity={0.4} />
                <Area type="monotone" dataKey="cohortFeb" name="Feb Cohort Area" fill="#10b981" stroke="#059669" fillOpacity={0.4} />
                <Area type="monotone" dataKey="cohortJan" name="Jan Cohort Area" fill="#6366f1" stroke="#4f46e5" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
