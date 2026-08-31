/**
 * Promotional Campaigns & Discount Rule Models
 */

export type PromotionType = 'percentage_discount' | 'fixed_amount' | 'double_points' | 'flat_bonus_points' | 'free_shipping';

export interface PromotionRuleCondition {
  id: string;
  minSubtotal?: number;
  requiredTier?: string;
  requiredSegment?: string;
  validDaysOfWeek?: number[]; // 0 = Sun, 6 = Sat
}

export interface PromotionCampaignDefinition {
  id: string;
  title: string;
  code: string;
  type: PromotionType;
  value: number;
  conditions: PromotionRuleCondition;
  maxDiscountCap?: number;
  totalTimesRedeemed: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}
