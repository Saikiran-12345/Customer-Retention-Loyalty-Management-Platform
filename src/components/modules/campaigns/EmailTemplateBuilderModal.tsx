import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { emailTemplateService, EmailTemplate } from '../../../services/emailTemplateService';
import { useNotifications } from '../../../hooks';
import { Mail, Plus, Eye } from 'lucide-react';

export interface EmailTemplateBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved?: () => void;
}

export const EmailTemplateBuilderModal: React.FC<EmailTemplateBuilderModalProps> = ({
  isOpen,
  onClose,
  onSaved,
}) => {
  const { addToast } = useNotifications();

  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<EmailTemplate['category']>('win_back');
  const [bodyHtml, setBodyHtml] = useState('<p>Hi {{firstName}}, check out our new reward perks!</p>');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !subject.trim()) return;

    emailTemplateService.createTemplate({
      name: name.trim(),
      subject: subject.trim(),
      category,
      bodyHtml: bodyHtml.trim(),
      isActive: true,
    });

    addToast('success', 'Template Created', `Saved email template "${name}".`);
    if (onSaved) onSaved();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Email Campaign Template"
      maxWidth="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} leftIcon={<Plus className="w-4 h-4" />}>
            Save Template
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <Input label="Template Name" value={name} onChange={e => setName(e.target.value)} required />
        <Input label="Email Subject Line" value={subject} onChange={e => setSubject(e.target.value)} required />
        <Select
          label="Campaign Purpose Category"
          value={category}
          onChange={e => setCategory(e.target.value as any)}
          options={[
            { label: 'Win-Back Re-engagement', value: 'win_back' },
            { label: 'Welcome Onboarding', value: 'welcome' },
            { label: 'Points Expiration Warning', value: 'points_expiration' },
            { label: 'Tier Upgrade Celebration', value: 'tier_upgrade' },
            { label: 'CSAT Survey Invitation', value: 'csat_survey' },
          ]}
        />
        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Email HTML / Body Template</label>
          <textarea
            value={bodyHtml}
            onChange={e => setBodyHtml(e.target.value)}
            rows={5}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
          />
        </div>
      </form>
    </Modal>
  );
};
