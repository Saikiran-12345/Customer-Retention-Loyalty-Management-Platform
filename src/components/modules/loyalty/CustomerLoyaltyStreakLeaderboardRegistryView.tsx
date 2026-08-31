import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { customerLoyaltyStreakLeaderboardRegistryService, StreakLeaderboardItem } from '../../../services/customerLoyaltyStreakLeaderboardRegistryService';
import { Trophy, Award, Flame, Zap } from 'lucide-react';

export const CustomerLoyaltyStreakLeaderboardRegistryView: React.FC = () => {
  const items = useMemo(() => customerLoyaltyStreakLeaderboardRegistryService.getAll(), []);

  const columns = [
    {
      key: 'rankIndex',
      header: 'Rank',
      align: 'center' as const,
      cell: (row: StreakLeaderboardItem) => <span className="font-extrabold font-mono text-indigo-600">#{row.rankIndex}</span>,
    },
    {
      key: 'customerName',
      header: 'Member Account',
      sortable: true,
      cell: (row: StreakLeaderboardItem) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'consecutiveMonthsStreak',
      header: 'Monthly Streak',
      align: 'center' as const,
      cell: (row: StreakLeaderboardItem) => <span className="font-bold font-mono text-rose-600">🔥 {row.consecutiveMonthsStreak} months</span>,
    },
    {
      key: 'totalStreakPointsBonus',
      header: 'Bonus Points Earned',
      align: 'center' as const,
      cell: (row: StreakLeaderboardItem) => <span className="font-bold font-mono text-emerald-600">+{row.totalStreakPointsBonus.toLocaleString()} PTS</span>,
    },
    {
      key: 'badgeLevelTitle',
      header: 'Badge Title',
      align: 'right' as const,
      cell: (row: StreakLeaderboardItem) => (
        <Badge variant="warning" size="sm">
          🏆 {row.badgeLevelTitle}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="VIP Loyalty Member Purchase Streak Leaderboard & Reward Badges"
        subtitle="Rank VIP members by consecutive monthly order streaks, streak bonus points, and unlocked badges."
      />

      <Card title="Streak Leaderboard Table">
        <Table columns={columns} data={items} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
