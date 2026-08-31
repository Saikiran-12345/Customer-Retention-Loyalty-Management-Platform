import React, { useState } from 'react';
import { Task } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { formatDate } from '../../../utils/formatters';
import { CheckSquare, Calendar, User, Tag, Plus } from 'lucide-react';

export interface TaskDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onUpdateStatus?: (taskId: string, status: any) => void;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  isOpen,
  onClose,
  task,
  onUpdateStatus,
}) => {
  const [subtasks, setSubtasks] = useState([
    { id: '1', title: 'Review customer profile notes', done: true },
    { id: '2', title: 'Prepare customized discount voucher offer', done: false },
    { id: '3', title: 'Log call result in CRM audit history', done: false },
  ]);
  const [newSubtaskInput, setNewSubtaskInput] = useState('');

  if (!task) return null;

  const handleToggleSubtask = (id: string) => {
    setSubtasks(subtasks.map(s => (s.id === id ? { ...s, done: !s.done } : s)));
  };

  const handleAddSubtask = () => {
    if (newSubtaskInput.trim()) {
      setSubtasks([...subtasks, { id: `${Date.now()}`, title: newSubtaskInput.trim(), done: false }]);
      setNewSubtaskInput('');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Task Details: ${task.title}`}
      maxWidth="md"
      footer={
        <Button variant="primary" onClick={onClose}>
          Done
        </Button>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="flex justify-between items-center pb-2 border-b">
          <Badge variant={task.status === 'completed' ? 'success' : 'warning'}>{task.status.toUpperCase()}</Badge>
          <span className="text-slate-400">Due: {formatDate(task.dueDate)}</span>
        </div>

        <p className="text-slate-700 dark:text-slate-300">{task.description}</p>

        <div>
          <h4 className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Checklist Sub-tasks</h4>
          <div className="space-y-1.5 mb-2">
            {subtasks.map(st => (
              <label key={st.id} className="flex items-center gap-2 cursor-pointer p-2 bg-slate-50 dark:bg-slate-800/40 rounded border">
                <input
                  type="checkbox"
                  checked={st.done}
                  onChange={() => handleToggleSubtask(st.id)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className={st.done ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200 font-medium'}>
                  {st.title}
                </span>
              </label>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add checklist subtask..."
              value={newSubtaskInput}
              onChange={e => setNewSubtaskInput(e.target.value)}
              className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
            />
            <Button variant="secondary" size="sm" onClick={handleAddSubtask} leftIcon={<Plus className="w-3.5 h-3.5" />}>
              Add
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
