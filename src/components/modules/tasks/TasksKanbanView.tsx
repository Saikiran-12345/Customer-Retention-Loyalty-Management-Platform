import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Button, Badge, Modal, Input, Select } from '../../common';
import { taskService } from '../../../services/taskService';
import { Task, TaskStatus, TaskPriority } from '../../../types';
import { useNotifications, useModal } from '../../../hooks';
import { formatDate } from '../../../utils/formatters';
import { Plus, CheckSquare, Clock, AlertCircle } from 'lucide-react';

export const TasksKanbanView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const tasksByStatus = useMemo(() => taskService.getTasksByStatus(), [refreshTrigger]);
  const addModal = useModal();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    taskService.create({
      title,
      description,
      status: 'todo',
      priority,
      dueDate,
      assignedTo: 'Sarah Jenkins',
      tags: ['CRM', 'Retention'],
    });

    addToast('success', 'Task Created', `Created task "${title}"`);
    addModal.close();
    setTitle('');
    setDescription('');
    setRefreshTrigger(prev => prev + 1);
  };

  const handleMoveStatus = (taskId: string, newStatus: TaskStatus) => {
    taskService.updateStatus(taskId, newStatus);
    setRefreshTrigger(prev => prev + 1);
  };

  const columns: Array<{ key: TaskStatus; label: string; bg: string }> = [
    { key: 'todo', label: 'TO DO', bg: 'bg-slate-100 dark:bg-slate-800' },
    { key: 'in_progress', label: 'IN PROGRESS', bg: 'bg-indigo-50 dark:bg-indigo-950/30' },
    { key: 'completed', label: 'COMPLETED', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
    { key: 'blocked', label: 'BLOCKED', bg: 'bg-rose-50 dark:bg-rose-950/30' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks Kanban Board"
        subtitle="Manage customer retention task workflows across stage pipelines."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Task
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {columns.map(col => {
          const list = tasksByStatus[col.key] || [];
          return (
            <div key={col.key} className={`p-4 rounded-xl border border-slate-200 dark:border-slate-800 ${col.bg}`}>
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-xs text-slate-700 dark:text-slate-300">{col.label}</span>
                <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-xs font-bold shadow-xs">
                  {list.length}
                </span>
              </div>

              <div className="space-y-3">
                {list.map(task => (
                  <Card key={task.id} className="p-3 space-y-2 text-xs">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-900 dark:text-white">{task.title}</h4>
                      <Badge variant={task.priority === 'high' ? 'danger' : 'default'} size="sm">
                        {task.priority}
                      </Badge>
                    </div>

                    <p className="text-slate-500">{task.description}</p>

                    <div className="flex justify-between items-center pt-2 border-t text-[10px] text-slate-400">
                      <span>Due: {formatDate(task.dueDate)}</span>
                      <select
                        value={task.status}
                        onChange={e => handleMoveStatus(task.id, e.target.value as TaskStatus)}
                        className="bg-slate-100 dark:bg-slate-800 border-none rounded px-1 py-0.5 font-semibold text-indigo-600 focus:outline-none"
                      >
                        <option value="todo">Move to ToDo</option>
                        <option value="in_progress">Move to In Progress</option>
                        <option value="completed">Move to Completed</option>
                        <option value="blocked">Move to Blocked</option>
                      </select>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create New Task"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Save Task
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-3 text-xs">
          <Input label="Task Title" value={title} onChange={e => setTitle(e.target.value)} required />
          <Input label="Description" value={description} onChange={e => setDescription(e.target.value)} required />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Priority"
              value={priority}
              onChange={e => setPriority(e.target.value as TaskPriority)}
              options={[
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' },
                { label: 'Urgent', value: 'urgent' },
              ]}
            />
            <Input label="Due Date" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
          </div>
        </form>
      </Modal>
    </div>
  );
};
