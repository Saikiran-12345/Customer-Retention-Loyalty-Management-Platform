/**
 * Customer Retention & Loyalty Management Platform - Omnichannel Campaign Master Dictionary
 * 
 * Provides template definitions, channel dispatch rules, copy dictionary entries, and automated A/B test parameters.
 */

export interface CampaignTemplateDefinition {
  templateCode: string;
  templateName: string;
  channelType: 'EMAIL' | 'SMS' | 'PUSH' | 'IN_APP';
  subjectLineDefault: string;
  bodyHeadlineDefault: string;
  callToActionLabel: string;
  ctaTargetUrl: string;
  incentiveDiscountCode: string;
  estimatedConversionRatePct: number;
}

export const MASTER_CAMPAIGN_TEMPLATES: CampaignTemplateDefinition[] = [
  {
    templateCode: 'TMPL_WELCOME_VIP_01',
    templateName: 'VIP Club Member Welcome Sequence',
    channelType: 'EMAIL',
    subjectLineDefault: 'Welcome to VIP Club! Your 500 Bonus Points are Ready 🎉',
    bodyHeadlineDefault: 'Exclusive Rewards Await You as a VIP Member',
    callToActionLabel: 'Explore VIP Benefits',
    ctaTargetUrl: 'https://store.brand.com/account/loyalty',
    incentiveDiscountCode: 'VIPWELCOME500',
    estimatedConversionRatePct: 42.5,
  },
  {
    templateCode: 'TMPL_WINBACK_DORMANT_02',
    templateName: '60-Day Dormant Account Win-Back Coupon',
    channelType: 'EMAIL',
    subjectLineDefault: 'We Miss You! Take 20% Off Your Next Order Today',
    bodyHeadlineDefault: 'Come Back & Enjoy 20% Off Plus Double Points',
    callToActionLabel: 'Shop With 20% Off',
    ctaTargetUrl: 'https://store.brand.com/collections/new-arrivals',
    incentiveDiscountCode: 'MISSYOU20',
    estimatedConversionRatePct: 28.4,
  },
  {
    templateCode: 'TMPL_SMS_FLASH_03',
    templateName: 'Double Points Weekend Flash SMS Broadcast',
    channelType: 'SMS',
    subjectLineDefault: '2.0x Points Flash Sale',
    bodyHeadlineDefault: 'FLASH SALE: Earn 2.0x Loyalty Points On All Orders This Weekend Only!',
    callToActionLabel: 'Shop Double Points Now',
    ctaTargetUrl: 'https://store.brand.com/flash-sale',
    incentiveDiscountCode: '2XWEEKEND',
    estimatedConversionRatePct: 35.8,
  },
  {
    templateCode: 'TMPL_PUSH_CART_ABANDON_04',
    templateName: 'High-Intent Cart Abandonment Push Notification',
    channelType: 'PUSH',
    subjectLineDefault: 'Items Saved In Your Cart!',
    bodyHeadlineDefault: 'Complete your checkout in the next 2 hours for Free Express Shipping!',
    callToActionLabel: 'Complete Order',
    ctaTargetUrl: 'https://store.brand.com/cart',
    incentiveDiscountCode: 'FREESHIPEXPRESS',
    estimatedConversionRatePct: 48.2,
  },
  {
    templateCode: 'TMPL_INAPP_SURPRISE_05',
    templateName: 'Milestone Anniversary Surprise Reward In-App Banner',
    channelType: 'IN_APP',
    subjectLineDefault: 'Happy Member Anniversary!',
    bodyHeadlineDefault: 'Thank you for being a valued member! We added a $25 Gift Voucher to your account.',
    callToActionLabel: 'Redeem $25 Voucher',
    ctaTargetUrl: 'https://store.brand.com/account/vouchers',
    incentiveDiscountCode: 'ANNIVERSARY25',
    estimatedConversionRatePct: 62.0,
  },
];

export interface ChannelPerformanceMetric {
  channelCode: string;
  channelName: string;
  averageOpenRatePct: number;
  averageClickRatePct: number;
  averageConversionRatePct: number;
  costPerMessageUsd: number;
  roiMultiple: number;
}

export const MASTER_CHANNEL_PERFORMANCE_METRICS: ChannelPerformanceMetric[] = [
  {
    channelCode: 'EMAIL',
    channelName: 'Automated Email Drip Sequences',
    averageOpenRatePct: 44.8,
    averageClickRatePct: 9.2,
    averageConversionRatePct: 4.5,
    costPerMessageUsd: 0.002,
    roiMultiple: 18.5,
  },
  {
    channelCode: 'SMS',
    channelName: 'SMS Direct Text Broadcasts',
    averageOpenRatePct: 95.2,
    averageClickRatePct: 19.4,
    averageConversionRatePct: 6.8,
    costPerMessageUsd: 0.015,
    roiMultiple: 12.4,
  },
  {
    channelCode: 'PUSH',
    channelName: 'Mobile App Push Notifications',
    averageOpenRatePct: 68.0,
    averageClickRatePct: 14.5,
    averageConversionRatePct: 5.2,
    costPerMessageUsd: 0.0005,
    roiMultiple: 24.0,
  },
  {
    channelCode: 'IN_APP',
    channelName: 'In-App Modal & Carousel Messages',
    averageOpenRatePct: 88.0,
    averageClickRatePct: 22.0,
    averageConversionRatePct: 8.4,
    costPerMessageUsd: 0.0,
    roiMultiple: 32.0,
  },
];
