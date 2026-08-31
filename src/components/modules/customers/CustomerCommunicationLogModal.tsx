import React, { useState } from 'react';
import { Customer } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { communicationLogService, CommunicationLogEntry } from '../../../services/communicationLogService';
import { useNotifications } from '../../../hooks';
import { PhoneCall, Mail, MessageSquare, Check } from 'lucide-react';

export interface CustomerCommunicationLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer;
  onLogged?: () => void;
}

export const CustomerCommunicationLogModal: React.FC<CustomerCommunicationLogModalProps> = ({
  isOpen,
  onClose,
  customer,
  onLogged,
}) => {
  const { addToast } = useNotifications();

  const [channel, setChannel] = useState<CommunicationLogEntry['channel']>('phone');
  const [direction, setDirection] = useState<CommunicationLogEntry['direction']>('outbound');
  const [subject, setSubject] = useState('Quarterly Loyalty Account Review');
  const [notes, setNotes] = useState('');
  const [followupRequired, setFollowupRequired] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) return;

    communicationLogService.logCommunication(
      customer.id,
      `${customer.firstName} ${customer.lastName}`,
      channel,
      direction,
      subject,
      notes.trim(),
      'Sarah Jenkins',
      followupRequired
    );

    addToast('success', 'Communication Logged', `Recorded contact history for ${customer.firstName}.`);
    if (onLogged) onLogged();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Log Contact History: ${customer.firstName} ${customer.lastName}`}
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} leftIcon={<Check className="w-4 h-4" />}>
            Save Log Entry
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Channel"
            value={channel}
            onChange={e => setChannel(e.target.value as any)}
            options={[
              { label: 'Phone Call', value: 'phone' },
              { label: 'Email Interaction', value: 'email' },
              { label: 'SMS Text Message', value: 'sms' },
              { label: 'In-Person Meeting', value: 'in_person' },
            ]}
          />
          <Select
            label="Direction"
            value={direction}
            onChange={e => setDirection(e.target.value as any)}
            options={[
              { label: 'Outbound Agent Initiated', value: 'outbound' },
              { label: 'Inbound Customer Call/Email', value: 'inbound' },
            ]}
          />
        </div>

        <Input label="Interaction Subject" value={subject} onChange={e => setSubject(e.target.value)} required />

        <Input
          label="Detailed Interaction Notes"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          required
          placeholder="Type notes detailing call conversation or email thread..."
        />

        <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={followupRequired}
            onChange={e => setFollowupRequired(e.target.checked)}
            className="rounded text-indigo-600 focus:ring-indigo-500"
          />
          <span>Schedule follow-up reminder for agent outreach</span>
        </label>
      </form>
    </Modal>
  );
};
