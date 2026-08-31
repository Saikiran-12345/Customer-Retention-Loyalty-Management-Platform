/**
 * Task & Kanban Board Management Service
 */

import { storageService } from './storageService';
import { Task, TaskFilterState, TaskStatus } from '../types';
import { INITIAL_TASKS } from '../constants/initialData';
import { filterBySearchQuery, sortItems } from '../utils/filterEngine';

const STORAGE_KEY = 'crm_tasks';

export class TaskService {
  getAll(): Task[] {
    return storageService.getItem<Task[]>(STORAGE_KEY, INITIAL_TASKS);
  }

  getById(id: string): Task | null {
    return this.getAll().find(t => t.id === id) || null;
  }

  create(data: Omit<Task, 'id' | 'createdAt'>): Task {
    const tasks = this.getAll();
    const task: Task = {
      ...data,
      id: `tsk-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    tasks.unshift(task);
    storageService.setItem(STORAGE_KEY, tasks);
    return task;
  }

  update(id: string, updates: Partial<Task>): Task | null {
    const tasks = this.getAll();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    const existing = tasks[index];
    const updated: Task = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    if (updates.status === 'completed' && !existing.completedAt) {
      updated.completedAt = new Date().toISOString();
    }

    tasks[index] = updated;
    storageService.setItem(STORAGE_KEY, tasks);
    return updated;
  }

  updateStatus(id: string, newStatus: TaskStatus): Task | null {
    return this.update(id, { status: newStatus });
  }

  delete(id: string): boolean {
    const tasks = this.getAll();
    const filtered = tasks.filter(t => t.id !== id);
    if (filtered.length === tasks.length) return false;
    storageService.setItem(STORAGE_KEY, filtered);
    return true;
  }

  query(filters: TaskFilterState): Task[] {
    let result = this.getAll();

    if (filters.searchQuery) {
      result = filterBySearchQuery(result, filters.searchQuery, ['title', 'description', 'assignedTo']);
    }

    if (filters.status && filters.status !== 'all') {
      result = result.filter(t => t.status === filters.status);
    }

    if (filters.priority && filters.priority !== 'all') {
      result = result.filter(t => t.priority === filters.priority);
    }

    if (filters.tag) {
      result = result.filter(t => t.tags.includes(filters.tag!));
    }

    return sortItems(result, 'dueDate', 'asc');
  }

  getTasksByStatus(): Record<TaskStatus, Task[]> {
    const tasks = this.getAll();
    return {
      todo: tasks.filter(t => t.status === 'todo'),
      in_progress: tasks.filter(t => t.status === 'in_progress'),
      completed: tasks.filter(t => t.status === 'completed'),
      blocked: tasks.filter(t => t.status === 'blocked'),
    };
  }
}

export const taskService = new TaskService();
