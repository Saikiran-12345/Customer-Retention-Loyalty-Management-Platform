/**
 * Task domain types (Kanban & List views)
 */

export type TaskStatus = 'todo' | 'in_progress' | 'completed' | 'blocked';

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assignedTo: string;
  relatedEntityId?: string; // customerId, campaignId, orderId
  relatedEntityType?: 'customer' | 'campaign' | 'order' | 'general';
  relatedEntityName?: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
  completedAt?: string | null;
}

export interface TaskFilterState {
  searchQuery: string;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  assignedTo?: string;
  tag?: string;
}
