import React, { useMemo } from 'react';
import { PageHeader, Card, Table, Badge } from '../../common';
import { loyaltyProgramGamificationEngineService, GamificationQuestItem } from '../../../services/loyaltyProgramGamificationEngineService';
import { Trophy, Award, Target, Flame } from 'lucide-react';

export const LoyaltyProgramGamificationEngineView: React.FC = () => {
  const quests = useMemo(() => loyaltyProgramGamificationEngineService.getAll(), []);

  const columns = [
    {
      key: 'questTitle',
      header: 'Gamification Challenge Quest Title',
      sortable: true,
      cell: (row: GamificationQuestItem) => <span className="font-bold text-slate-900 dark:text-white">{row.questTitle}</span>,
    },
    {
      key: 'questCategory',
      header: 'Category',
      cell: (row: GamificationQuestItem) => (
        <Badge variant="primary" size="sm">
          {row.questCategory.replace(/_/g, ' ').toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'bonusRewardPoints',
      header: 'Bonus Quest Reward',
      align: 'center' as const,
      cell: (row: GamificationQuestItem) => <span className="font-bold font-mono text-emerald-600">+{row.bonusRewardPoints} PTS</span>,
    },
    {
      key: 'completedCount',
      header: 'Completed Quests',
      align: 'right' as const,
      cell: (row: GamificationQuestItem) => <span className="font-bold font-mono text-indigo-600">{row.completedCount} unlocks</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Loyalty Gamification Quests, Badges & Challenge Engine"
        subtitle="Manage member gamification challenges, streak badges, referral quests, and point reward unlocks."
      />

      <Card title="Gamification Quests Table">
        <Table columns={columns} data={quests} keyExtractor={r => r.id} />
      </Card>
    </div>
  );
};
