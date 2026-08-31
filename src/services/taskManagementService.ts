/**
 * Extended Task Management & Subtask Checklist Service
 */

import { storageService } from './storageService';
import { Task, TaskPriority, TaskStatus } from '../types';

export interface TaskChecklistItem {
  id: string;
  title: string;
  isDone: boolean;
}

export interface TaskDetailExtended extends Task {
  subtasks: TaskChecklistItem[];
  relatedCustomerName?: string;
  tags: string[];
}

const STORAGE_KEY = 'crm_tasks_extended';

export const INITIAL_EXTENDED_TASKS: TaskDetailExtended[] = [
  {
    id: 'task-ext-1',
    title: 'Call At-Risk VIP Customer Alex Morgan',
    description: 'Perform urgent win-back phone outreach and offer 15% discount voucher code.',
    priority: 'high',
    status: 'in_progress',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'Sarah Jenkins',
    relatedEntityId: 'cust-101',
    relatedEntityType: 'customer',
    relatedCustomerName: 'Alex Morgan',
    tags: ['At Risk', 'VIP', 'Win-Back'],
    createdAt: new Date().toISOString(),
    subtasks: [
      { id: 'st-1', title: 'Review customer purchase history and average spend', isDone: true },
      { id: 'st-2', title: 'Generate 15% win-back coupon code', isDone: true },
      { id: 'st-3', title: 'Execute phone call outreach', isDone: false },
      { id: 'st-4', title: 'Log call result in CRM audit log', isDone: false },
    ],
  },
];

export class TaskManagementService {
  getAll(): TaskDetailExtended[] {
    return storageService.getItem<TaskDetailExtended[]>(STORAGE_KEY, INITIAL_EXTENDED_TASKS);
  }

  createTask(task: Omit<TaskDetailExtended, 'id' | 'createdAt'>): TaskDetailExtended {
    const tasks = this.getAll();
    const newTask: TaskDetailExtended = {
      ...task,
      id: `task-ext-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    tasks.unshift(newTask);
    storageService.setItem(STORAGE_KEY, tasks);
    return newTask;
  }
}

export const taskManagementService = new TaskManagementService();
