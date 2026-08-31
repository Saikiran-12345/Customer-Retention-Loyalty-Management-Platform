import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Badge } from '../../common/Badge';
import { Tag, Plus, X, Check } from 'lucide-react';

export interface CustomerTagsManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTags: string[];
  onSaveTags: (tags: string[]) => void;
}

export const CustomerTagsManagerModal: React.FC<CustomerTagsManagerModalProps> = ({
  isOpen,
  onClose,
  currentTags,
  onSaveTags,
}) => {
  const [tags, setTags] = useState<string[]>(currentTags);
  const [newTagInput, setNewTagInput] = useState('');

  const handleAddTag = () => {
    if (newTagInput.trim() && !tags.includes(newTagInput.trim())) {
      setTags([...tags, newTagInput.trim()]);
      setNewTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSave = () => {
    onSaveTags(tags);
    onClose();
  };

  const presetTags = ['High Spender', 'VIP', 'Early Adopter', 'App User', 'Discount Buyer', 'Needs Outreach', 'At Risk'];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Manage Customer Tags"
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} leftIcon={<Check className="w-4 h-4" />}>
            Save Tags
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Add Custom Tag</label>
          <div className="flex gap-2">
            <Input
              placeholder="Enter tag name..."
              value={newTagInput}
              onChange={e => setNewTagInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
            />
            <Button variant="secondary" size="sm" onClick={handleAddTag} leftIcon={<Plus className="w-4 h-4" />}>
              Add
            </Button>
          </div>
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-2">Active Assigned Tags</label>
          <div className="flex flex-wrap gap-2 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800 min-h-16">
            {tags.length === 0 ? (
              <span className="text-slate-400">No tags assigned</span>
            ) : (
              tags.map(tag => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-semibold text-xs"
                >
                  <Tag className="w-3 h-3" />
                  <span>{tag}</span>
                  <button onClick={() => handleRemoveTag(tag)} className="hover:text-rose-500">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))
            )}
          </div>
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-2">Quick Add Presets</label>
          <div className="flex flex-wrap gap-1.5">
            {presetTags.map(preset => {
              const isAdded = tags.includes(preset);
              return (
                <button
                  key={preset}
                  onClick={() => (isAdded ? handleRemoveTag(preset) : setTags([...tags, preset]))}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                    isAdded
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {isAdded ? `✓ ${preset}` : `+ ${preset}`}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
};
