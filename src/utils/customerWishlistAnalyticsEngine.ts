/**
 * Wishlist Price Drop Alert & Intent Analytics Engine
 */

import { CustomerWishlistItem } from '../services/customerProductWishlistService';

export interface WishlistTargetingAlert {
  wishlistId: string;
  customerName: string;
  productName: string;
  discountTriggerText: string;
  recommendedChannel: 'email' | 'push';
}

/**
 * Identifies high-intent wishlist items eligible for automated price drop alerts
 */
export function evaluateWishlistTargeting(items: CustomerWishlistItem[]): WishlistTargetingAlert[] {
  return items.map(item => {
    let discountTriggerText = 'Standard wishlist save.';
    let recommendedChannel: WishlistTargetingAlert['recommendedChannel'] = 'email';

    if (item.isPriceDropped) {
      discountTriggerText = `15% Price Drop Alert! Item dropped to $${item.priceUsd - 30}.`;
      recommendedChannel = 'push';
    }

    return {
      wishlistId: item.id,
      customerName: item.customerName,
      productName: item.productName,
      discountTriggerText,
      recommendedChannel,
    };
  });
}
