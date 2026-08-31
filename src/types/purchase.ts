/**
 * Purchase and Order domain types
 */

export type PaymentMethod = 'credit_card' | 'debit_card' | 'paypal' | 'apple_pay' | 'store_credit' | 'gift_card';

export type OrderStatus = 'completed' | 'pending' | 'processing' | 'refunded' | 'cancelled';

export interface PurchaseItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  category: string;
  unitPrice: number;
  quantity: number;
  discountAmount: number;
  totalPrice: number;
}

export interface PurchaseRecord {
  id: string;
  orderNumber: string; // e.g. ORD-89402
  customerId: string;
  customerName: string;
  customerEmail: string;
  orderDate: string;
  status: OrderStatus;
  items: PurchaseItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  shippingAmount: number;
  totalAmount: number;
  pointsEarned: number;
  pointsRedeemed?: number;
  rewardRedeemedId?: string;
  paymentMethod: PaymentMethod;
  storeLocation: string;
  notes?: string;
}

export interface PurchaseFilterState {
  searchQuery: string;
  customerId?: string;
  status: OrderStatus | 'all';
  paymentMethod: PaymentMethod | 'all';
  minAmount?: number;
  maxAmount?: number;
  startDate?: string;
  endDate?: string;
  category?: string;
}

export interface PurchaseSummaryStats {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  totalDiscountsGiven: number;
  totalPointsIssued: number;
  ordersByStatus: Record<OrderStatus, number>;
  ordersByPaymentMethod: Record<PaymentMethod, number>;
}
