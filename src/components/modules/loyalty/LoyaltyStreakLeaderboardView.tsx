import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyStreakLeaderboardService, LeaderboardMember } from '../../../services/loyaltyStreakLeaderboardService';
import { Trophy, Flame, Award, Zap } from 'lucide-react';

export const LoyaltyStreakLeaderboardView: React.FC = () => {
  const members = useMemo(() => loyaltyStreakLeaderboardService.getAll(), []);

  const columns = [
    {
      key: 'rankPosition',
      header: 'Leaderboard Rank',
      align: 'center' as const,
      cell: (row: LeaderboardMember) => (
        <span className="font-bold text-lg font-mono text-amber-500">#{row.rankPosition}</span>
      ),
    },
    {
      key: 'customerName',
      header: 'Member Account',
      sortable: true,
      cell: (row: LeaderboardMember) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-white block">{row.customerName}</span>
          <span className="text-[11px] text-slate-400">{row.customerCode}</span>
        </div>
      ),
    },
    {
      key: 'monthlyConsecutiveStreak',
      header: 'Monthly Streak',
      align: 'center' as const,
      cell: (row: LeaderboardMember) => (
        <span className="font-bold font-mono text-indigo-600">🔥 {row.monthlyConsecutiveStreak} Months</span>
      ),
    },
    {
      key: 'pointsMultiplierBonus',
      header: 'Streak Multiplier',
      align: 'center' as const,
      cell: (row: LeaderboardMember) => <span className="font-bold font-mono text-emerald-600">{row.pointsMultiplierBonus}x</span>,
    },
    {
      key: 'badgeLevel',
      header: 'Gamification Badge',
      align: 'right' as const,
      cell: (row: LeaderboardMember) => <Badge variant="warning" size="sm">{row.badgeLevel}</Badge>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Loyalty Gamification Streak Multipliers & Top Leaderboard"
        subtitle="Rank top customer advocates by monthly purchase streaks, point multiplier bonuses, and gamification badges."
      />

      <Card title="Monthly Streak Leaderboard Table">
        <Table columns={columns} data={members} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
