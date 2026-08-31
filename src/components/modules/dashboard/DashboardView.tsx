import React, { useMemo } from 'react';
import {
  Users,
  DollarSign,
  Award,
  UserCheck,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Plus,
  Gift,
  Calendar,
} from 'lucide-react';
import { PageHeader, StatCard, Card, Button, Badge } from '../../common';
import { customerService } from '../../../services/customerService';
import { purchaseService } from '../../../services/purchaseService';
import { loyaltyService } from '../../../services/loyaltyService';
import { retentionService } from '../../../services/retentionService';
import { analyticsService } from '../../../services/analyticsService';
import { followupService } from '../../../services/followupService';
import { formatCurrency, formatDate, formatNumber } from '../../../utils/formatters';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';

interface DashboardViewProps {
  onNavigate: (path: string) => void;
  onOpenAddCustomer: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, onOpenAddCustomer }) => {
  const customerStats = useMemo(() => customerService.getSummaryStats(), []);
  const purchaseStats = useMemo(() => purchaseService.getSummaryStats(), []);
  const loyaltyStats = useMemo(() => loyaltyService.getSummaryStats(), []);
  const retentionStats = useMemo(() => retentionService.getOverviewStats(), []);
  const timeSeriesData = useMemo(() => analyticsService.getTimeSeriesData(14), []);
  const tierDistribution = useMemo(() => analyticsService.getTierDistribution(), []);
  const segmentDistribution = useMemo(() => analyticsService.getSegmentDistribution(), []);
  const pendingFollowups = useMemo(() => followupService.query({ status: 'pending', searchQuery: '', priority: 'all', channel: 'all' }).paginatedItems, []);

  const pieColors = ['#cd7f32', '#c0c0c0', '#ffd700', '#94a3b8', '#06b6d4'];

  return (
    <div className="space-y-6">
      <PageHeader
        title="CRM Dashboard Overview"
        subtitle="Real-time performance metrics, loyalty point distributions, and retention alerts."
        actions={
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Gift className="w-4 h-4" />}
              onClick={() => onNavigate('/rewards')}
            >
              Rewards Catalog
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={onOpenAddCustomer}
            >
              New Customer
            </Button>
          </div>
        }
      />

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Customers"
          value={formatNumber(customerStats.totalCustomers)}
          changePercentage={12.4}
          trendText="vs last month"
          icon={<Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
          iconBgColor="bg-indigo-50 dark:bg-indigo-950/60"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(purchaseStats.totalRevenue)}
          changePercentage={8.2}
          trendText="vs last month"
          icon={<DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
          iconBgColor="bg-emerald-50 dark:bg-emerald-950/60"
        />
        <StatCard
          title="Retention Rate"
          value={`${retentionStats.retentionRate}%`}
          changePercentage={2.1}
          trendText="active cohorts"
          icon={<UserCheck className="w-5 h-5 text-sky-600 dark:text-sky-400" />}
          iconBgColor="bg-sky-50 dark:bg-sky-950/60"
        />
        <StatCard
          title="Active Loyalty Points"
          value={formatNumber(loyaltyStats.netActivePoints)}
          subtext={`${formatNumber(loyaltyStats.totalPointsRedeemed)} redeemed`}
          icon={<Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
          iconBgColor="bg-amber-50 dark:bg-amber-950/60"
        />
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Area Chart */}
        <Card
          title="Revenue & Order Volume Trend"
          subtitle="Daily gross revenue for the past 14 days"
          className="lg:col-span-2"
        >
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  formatter={(val: number) => [`$${val.toLocaleString()}`, 'Revenue']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Loyalty Tier Distribution Pie Chart */}
        <Card
          title="Loyalty Tier Breakdown"
          subtitle="Customer membership distribution"
          action={
            <Button variant="ghost" size="sm" onClick={() => onNavigate('/loyalty')}>
              View Tiers
            </Button>
          }
        >
          <div className="h-56 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierDistribution}
                  dataKey="customerCount"
                  nameKey="tierName"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {tierDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: number) => [val, 'Members']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            {tierDistribution.map((tier, idx) => (
              <div key={tier.tierName} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: pieColors[idx % pieColors.length] }}></span>
                <span className="text-slate-600 dark:text-slate-400 font-medium">{tier.tierName}:</span>
                <span className="font-bold text-slate-900 dark:text-white ml-auto">{tier.customerCount}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Section: Segments Chart + Pending Follow-ups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Segments Bar Chart */}
        <Card
          title="Customer Segments LTV"
          subtitle="Average lifetime value across customer segments"
          action={
            <Button variant="ghost" size="sm" onClick={() => onNavigate('/segments')}>
              View Segments
            </Button>
          }
        >
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segmentDistribution} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <XAxis dataKey="segmentName" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  formatter={(val: number) => [`$${val.toLocaleString()}`, 'Avg LTV']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="averageLtv" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Pending Follow-ups List */}
        <Card
          title="Pending Follow-up Tasks"
          subtitle="Scheduled retention outreach reminders"
          action={
            <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => onNavigate('/followups')}>
              All Follow-ups
            </Button>
          }
        >
          <div className="space-y-3">
            {pendingFollowups.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">No pending follow-ups</p>
            ) : (
              pendingFollowups.slice(0, 4).map(item => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</h5>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.customerName} • {formatDate(item.scheduledDate)}
                      </p>
                    </div>
                  </div>
                  <Badge variant={item.priority === 'urgent' || item.priority === 'high' ? 'danger' : 'warning'} size="sm">
                    {item.priority}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
