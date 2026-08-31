import { describe, it, expect, beforeEach } from 'vitest';
import { taskManagementService } from '../services/taskManagementService';

describe('Task Management Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded extended task items with subtask checklists', () => {
    const tasks = taskManagementService.getAll();
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].subtasks.length).toBeGreaterThan(0);
  });

  it('creates new task with checklist items', () => {
    const task = taskManagementService.createTask({
      title: 'Call At-Risk VIP Customer',
      description: 'Offer winback discount voucher',
      priority: 'high',
      status: 'todo',
      dueDate: new Date().toISOString(),
      assignedTo: 'Sarah Jenkins',
      relatedEntityId: 'cust-101',
      relatedEntityType: 'customer',
      tags: ['VIP'],
      subtasks: [
        { id: 'st-1', title: 'Prepare voucher code', isDone: false },
      ],
    });

    expect(task.id).toBeDefined();
    expect(task.subtasks.length).toBe(1);
  });
});
