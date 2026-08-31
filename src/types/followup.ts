/**
 * Follow-up domain types
 */

export type FollowupChannel = 'email' | 'phone_call' | 'in_person' | 'sms' | 'chat';

export type FollowupPriority = 'low' | 'medium' | 'high' | 'urgent';

export type FollowupStatus = 'pending' | 'completed' | 'cancelled' | 'overdue';

export interface Followup {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  title: string;
  description: string;
  channel: FollowupChannel;
  priority: FollowupPriority;
  status: FollowupStatus;
  scheduledDate: string;
  completedDate?: string | null;
  assignedUser: string;
  notes?: string;
  createdAt: string;
}

export interface FollowupFilterState {
  searchQuery: string;
  status: FollowupStatus | 'all';
  priority: FollowupPriority | 'all';
  channel: FollowupChannel | 'all';
  assignedUser?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface FollowupSummaryStats {
  totalFollowups: number;
  pendingCount: number;
  completedCount: number;
  overdueCount: number;
  cancelledCount: number;
  completionRate: number;
}
