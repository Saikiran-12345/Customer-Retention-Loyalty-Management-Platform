import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { TaskDetailExtended, TaskChecklistItem } from '../../../services/taskManagementService';
import { CheckSquare, Plus, Trash2, Check } from 'lucide-react';

export interface TaskChecklistManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: TaskDetailExtended | null;
  onSaveChecklist?: (subtasks: TaskChecklistItem[]) => void;
}

export const TaskChecklistManagerModal: React.FC<TaskChecklistManagerModalProps> = ({
  isOpen,
  onClose,
  task,
  onSaveChecklist,
}) => {
  const [subtasks, setSubtasks] = useState<TaskChecklistItem[]>(task?.subtasks || []);
  const [newSubtaskInput, setNewSubtaskInput] = useState('');

  if (!task) return null;

  const handleToggle = (id: string) => {
    setSubtasks(subtasks.map(s => (s.id === id ? { ...s, isDone: !s.isDone } : s)));
  };

  const handleAdd = () => {
    if (newSubtaskInput.trim()) {
      setSubtasks([...subtasks, { id: `${Date.now()}`, title: newSubtaskInput.trim(), isDone: false }]);
      setNewSubtaskInput('');
    }
  };

  const handleSave = () => {
    if (onSaveChecklist) onSaveChecklist(subtasks);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Checklist Subtasks: ${task.title}`}
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} leftIcon={<Check className="w-4 h-4" />}>
            Save Checklist
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="space-y-1.5">
          {subtasks.map(s => (
            <label key={s.id} className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800/40 rounded border cursor-pointer">
              <input
                type="checkbox"
                checked={s.isDone}
                onChange={() => handleToggle(s.id)}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span className={s.isDone ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200 font-medium'}>
                {s.title}
              </span>
            </label>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Add new subtask item..."
            value={newSubtaskInput}
            onChange={e => setNewSubtaskInput(e.target.value)}
          />
          <Button variant="secondary" size="sm" onClick={handleAdd} leftIcon={<Plus className="w-3.5 h-3.5" />}>
            Add Item
          </Button>
        </div>
      </div>
    </Modal>
  );
};
