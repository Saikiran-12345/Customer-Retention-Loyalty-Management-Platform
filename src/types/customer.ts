/**
 * Customer domain types and interfaces
 */

export type CustomerStatus = 'active' | 'inactive' | 'at_risk' | 'vip' | 'new' | 'churned';

export type CustomerSegmentType = 'new' | 'regular' | 'loyal' | 'vip' | 'inactive' | 'at_risk';

export type LoyaltyTierName = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface CustomerAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CustomerPreferences {
  preferredChannel: 'email' | 'sms' | 'phone' | 'app';
  marketingOptIn: boolean;
  productCategories: string[];
  loyaltyNotifications: boolean;
}

export interface CustomerNote {
  id: string;
  customerId: string;
  authorName: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  isImportant?: boolean;
}

export interface Customer {
  id: string;
  customerCode: string; // e.g. CUST-1001
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: CustomerStatus;
  segment: CustomerSegmentType;
  loyaltyTier: LoyaltyTierName;
  loyaltyPoints: number;
  totalPointsEarned: number;
  totalPointsRedeemed: number;
  totalPurchases: number;
  totalSpend: number;
  averageOrderValue: number;
  lastPurchaseDate: string | null;
  registrationDate: string;
  lastActivityDate: string;
  avatarUrl?: string;
  address: CustomerAddress;
  preferences: CustomerPreferences;
  tags: string[];
  notesCount: number;
  churnRiskScore: number; // 0 to 100
  engagementScore: number; // 0 to 100
  satisfactionRating?: number; // 1 to 5
}

export interface CustomerFilterState {
  searchQuery: string;
  status: CustomerStatus | 'all';
  segment: CustomerSegmentType | 'all';
  loyaltyTier: LoyaltyTierName | 'all';
  minSpend?: number;
  maxSpend?: number;
  minPoints?: number;
  maxPoints?: number;
  minChurnRisk?: number;
  tags: string[];
  registeredDateFrom?: string;
  registeredDateTo?: string;
}

export interface CustomerSortOption {
  field: 'name' | 'totalSpend' | 'loyaltyPoints' | 'lastPurchaseDate' | 'registrationDate' | 'churnRiskScore' | 'engagementScore';
  order: 'asc' | 'desc';
}

export interface CustomerStatsSummary {
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
  atRiskCustomers: number;
  vipCustomers: number;
  newCustomersThisMonth: number;
  averageSpendPerCustomer: number;
  averageLoyaltyBalance: number;
  averageRetentionRate: number;
}
