/**
 * Loyalty domain types: points, tiers, rewards, redemptions
 */

export type LoyaltyPointTransactionType = 
  | 'purchase_earn'
  | 'reward_redemption'
  | 'tier_bonus'
  | 'campaign_bonus'
  | 'referral_bonus'
  | 'feedback_bonus'
  | 'manual_adjustment'
  | 'expiration';

export interface PointsTransaction {
  id: string;
  customerId: string;
  customerName: string;
  type: LoyaltyPointTransactionType;
  points: number; // positive for earn, negative for redeem/expiration
  balanceAfter: number;
  description: string;
  referenceId?: string; // Order ID or Reward ID
  createdAt: string;
  expiryDate?: string | null;
}

export interface LoyaltyTierRule {
  name: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  minSpend: number;
  minPoints: number;
  pointsMultiplier: number; // e.g. 1.0, 1.25, 1.5, 2.0
  colorHex: string;
  benefits: string[];
  discountPercentage: number;
}

export type RewardCategory = 'discount' | 'free_product' | 'gift_card' | 'shipping' | 'vip_access' | 'custom';

export type RewardStatus = 'active' | 'inactive' | 'archived';

export interface Reward {
  id: string;
  title: string;
  description: string;
  category: RewardCategory;
  pointsRequired: number;
  discountValue: number; // percentage or fixed monetary value
  discountType: 'fixed' | 'percentage';
  minOrderValue?: number;
  stockQuantity: number; // -1 for unlimited
  timesRedeemed: number;
  status: RewardStatus;
  expiryDays: number; // coupon validity days after redemption
  imageUrl?: string;
  createdAt: string;
}

export type RedemptionStatus = 'pending' | 'used' | 'expired' | 'cancelled';

export interface RewardRedemption {
  id: string;
  rewardId: string;
  rewardTitle: string;
  customerId: string;
  customerName: string;
  pointsSpent: number;
  couponCode: string;
  status: RedemptionStatus;
  redeemedAt: string;
  expiresAt: string;
  usedAt?: string | null;
  orderId?: string | null;
}

export interface LoyaltySummaryStats {
  totalPointsIssued: number;
  totalPointsRedeemed: number;
  netActivePoints: number;
  totalRedemptionsCount: number;
  tierDistribution: Record<string, number>;
  topRedeemedRewards: Array<{ rewardTitle: string; count: number; points: number }>;
}
