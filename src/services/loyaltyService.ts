/**
 * Loyalty Program Service - Points transactions, rewards management, reward redemptions
 */

import { storageService } from './storageService';
import { PointsTransaction, Reward, RewardRedemption, LoyaltySummaryStats, LoyaltyPointTransactionType } from '../types';
import { INITIAL_POINTS_TRANSACTIONS, INITIAL_REWARDS, INITIAL_REDEMPTIONS } from '../constants/initialData';
import { customerService } from './customerService';

const POINTS_KEY = 'crm_loyalty_points';
const REWARDS_KEY = 'crm_rewards';
const REDEMPTIONS_KEY = 'crm_redemptions';

export class LoyaltyService {
  // --- Points Transactions ---
  getPointsHistory(): PointsTransaction[] {
    return storageService.getItem<PointsTransaction[]>(POINTS_KEY, INITIAL_POINTS_TRANSACTIONS);
  }

  getPointsByCustomer(customerId: string): PointsTransaction[] {
    return this.getPointsHistory().filter(p => p.customerId === customerId);
  }

  addPointsTransaction(
    customerId: string,
    pointsDelta: number, // positive for earn, negative for redeem
    type: LoyaltyPointTransactionType,
    description: string,
    referenceId?: string
  ): PointsTransaction | null {
    const customer = customerService.getById(customerId);
    if (!customer) return null;

    const currentHistory = this.getPointsHistory();
    const newBalance = Math.max(0, customer.loyaltyPoints + pointsDelta);

    const transaction: PointsTransaction = {
      id: `pt-${Date.now()}`,
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      type,
      points: pointsDelta,
      balanceAfter: newBalance,
      description,
      referenceId,
      createdAt: new Date().toISOString(),
    };

    currentHistory.unshift(transaction);
    storageService.setItem(POINTS_KEY, currentHistory);

    // Update customer entity points
    const updatedPointsEarned = pointsDelta > 0 ? customer.totalPointsEarned + pointsDelta : customer.totalPointsEarned;
    const updatedPointsRedeemed = pointsDelta < 0 ? customer.totalPointsRedeemed + Math.abs(pointsDelta) : customer.totalPointsRedeemed;

    customerService.update(customerId, {
      loyaltyPoints: newBalance,
      totalPointsEarned: updatedPointsEarned,
      totalPointsRedeemed: updatedPointsRedeemed,
    });

    return transaction;
  }

  // --- Rewards Catalog ---
  getRewards(): Reward[] {
    return storageService.getItem<Reward[]>(REWARDS_KEY, INITIAL_REWARDS);
  }

  getRewardById(id: string): Reward | null {
    return this.getRewards().find(r => r.id === id) || null;
  }

  createReward(rewardData: Omit<Reward, 'id' | 'timesRedeemed' | 'createdAt'>): Reward {
    const rewards = this.getRewards();
    const newReward: Reward = {
      ...rewardData,
      id: `rew-${Date.now()}`,
      timesRedeemed: 0,
      createdAt: new Date().toISOString(),
    };

    rewards.unshift(newReward);
    storageService.setItem(REWARDS_KEY, rewards);
    return newReward;
  }

  updateReward(id: string, updates: Partial<Reward>): Reward | null {
    const rewards = this.getRewards();
    const index = rewards.findIndex(r => r.id === id);
    if (index === -1) return null;

    const updated = { ...rewards[index], ...updates };
    rewards[index] = updated;
    storageService.setItem(REWARDS_KEY, rewards);
    return updated;
  }

  deleteReward(id: string): boolean {
    const rewards = this.getRewards();
    const filtered = rewards.filter(r => r.id !== id);
    if (filtered.length === rewards.length) return false;
    storageService.setItem(REWARDS_KEY, filtered);
    return true;
  }

  // --- Reward Redemptions ---
  getRedemptions(): RewardRedemption[] {
    return storageService.getItem<RewardRedemption[]>(REDEMPTIONS_KEY, INITIAL_REDEMPTIONS);
  }

  getRedemptionsByCustomer(customerId: string): RewardRedemption[] {
    return this.getRedemptions().filter(r => r.customerId === customerId);
  }

  /**
   * Execute Reward Redemption by Customer
   */
  redeemReward(customerId: string, rewardId: string): { success: boolean; redemption?: RewardRedemption; error?: string } {
    const customer = customerService.getById(customerId);
    if (!customer) return { success: false, error: 'Customer not found' };

    const reward = this.getRewardById(rewardId);
    if (!reward) return { success: false, error: 'Reward not found' };

    if (reward.status !== 'active') return { success: false, error: 'Reward is inactive' };

    if (reward.stockQuantity !== -1 && reward.stockQuantity <= 0) {
      return { success: false, error: 'Reward is out of stock' };
    }

    if (customer.loyaltyPoints < reward.pointsRequired) {
      return {
        success: false,
        error: `Insufficient points balance. Customer has ${customer.loyaltyPoints} points, but ${reward.pointsRequired} are required.`,
      };
    }

    // 1. Deduct points via transaction
    this.addPointsTransaction(
      customerId,
      -reward.pointsRequired,
      'reward_redemption',
      `Redeemed reward: ${reward.title}`,
      reward.id
    );

    // 2. Generate coupon code
    const randomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
    const couponCode = `${reward.category.toUpperCase().slice(0, 4)}-${randomCode}`;

    const now = new Date();
    const expiresAt = new Date(now.getTime() + reward.expiryDays * 24 * 60 * 60 * 1000).toISOString();

    const redemption: RewardRedemption = {
      id: `rdm-${Date.now()}`,
      rewardId: reward.id,
      rewardTitle: reward.title,
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      pointsSpent: reward.pointsRequired,
      couponCode,
      status: 'pending',
      redeemedAt: now.toISOString(),
      expiresAt,
    };

    const redemptions = this.getRedemptions();
    redemptions.unshift(redemption);
    storageService.setItem(REDEMPTIONS_KEY, redemptions);

    // 3. Increment reward timesRedeemed and decrement stock if limited
    this.updateReward(reward.id, {
      timesRedeemed: reward.timesRedeemed + 1,
      stockQuantity: reward.stockQuantity > 0 ? reward.stockQuantity - 1 : reward.stockQuantity,
    });

    return { success: true, redemption };
  }

  getSummaryStats(): LoyaltySummaryStats {
    const transactions = this.getPointsHistory();
    const rewards = this.getRewards();
    const redemptions = this.getRedemptions();
    const customers = customerService.getAll();

    const totalPointsIssued = transactions.filter(t => t.points > 0).reduce((sum, t) => sum + t.points, 0);
    const totalPointsRedeemed = Math.abs(transactions.filter(t => t.points < 0).reduce((sum, t) => sum + t.points, 0));
    const netActivePoints = customers.reduce((sum, c) => sum + c.loyaltyPoints, 0);

    const tierDistribution: Record<string, number> = { Bronze: 0, Silver: 0, Gold: 0, Platinum: 0, Diamond: 0 };
    customers.forEach(c => {
      if (tierDistribution[c.loyaltyTier] !== undefined) tierDistribution[c.loyaltyTier]++;
    });

    const rewardMap = new Map<string, { count: number; points: number }>();
    rewards.forEach(r => {
      rewardMap.set(r.title, { count: r.timesRedeemed, points: r.timesRedeemed * r.pointsRequired });
    });

    const topRedeemedRewards = Array.from(rewardMap.entries())
      .map(([rewardTitle, val]) => ({ rewardTitle, count: val.count, points: val.points }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      totalPointsIssued,
      totalPointsRedeemed,
      netActivePoints,
      totalRedemptionsCount: redemptions.length,
      tierDistribution,
      topRedeemedRewards,
    };
  }
}

export const loyaltyService = new LoyaltyService();
