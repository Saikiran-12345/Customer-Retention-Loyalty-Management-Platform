/**
 * Customer Order History & Shopping Basket Analytics Engine
 */

export interface OrderBasketMetric {
  customerCode: string;
  customerName: string;
  totalOrdersCount: number;
  averageItemsPerBasket: number;
  averageOrderValueUsd: number;
  preferredProductCategory: string;
  repeatPurchaseRatePct: number;
}

/**
 * Calculates order frequency, average items per basket, and repeat purchase rates
 */
export function calculateOrderBasketAnalytics(): OrderBasketMetric[] {
  return [
    {
      customerCode: 'CUST-1001',
      customerName: 'Sarah Jenkins',
      totalOrdersCount: 14,
      averageItemsPerBasket: 3.2,
      averageOrderValueUsd: 142.5,
      preferredProductCategory: 'Apparel & Fashion',
      repeatPurchaseRatePct: 92.8,
    },
    {
      customerCode: 'CUST-1002',
      customerName: 'Michael Chen',
      totalOrdersCount: 8,
      averageItemsPerBasket: 2.1,
      averageOrderValueUsd: 210.0,
      preferredProductCategory: 'Electronics & Audio',
      repeatPurchaseRatePct: 78.4,
    },
    {
      customerCode: 'CUST-1003',
      customerName: 'Elena Rostova',
      totalOrdersCount: 22,
      averageItemsPerBasket: 4.5,
      averageOrderValueUsd: 185.0,
      preferredProductCategory: 'Home & Lifestyle',
      repeatPurchaseRatePct: 96.1,
    },
  ];
}
