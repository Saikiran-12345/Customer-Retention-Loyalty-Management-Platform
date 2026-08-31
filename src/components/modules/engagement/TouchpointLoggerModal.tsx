import React, { useState } from 'react';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Select } from '../../common/Select';
import { Input } from '../../common/Input';
import { customerService } from '../../../services/customerService';
import { useNotifications } from '../../../hooks';
import { TouchpointType } from '../../../types';
import { Zap, Plus } from 'lucide-react';

export interface TouchpointLoggerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TouchpointLoggerModal: React.FC<TouchpointLoggerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addToast } = useNotifications();
  const customers = customerService.getAll();

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [touchpointType, setTouchpointType] = useState<TouchpointType>('website_visit');
  const [channel, setChannel] = useState('Web Store');
  const [details, setDetails] = useState('Logged customer website activity touchpoint.');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customerService.getById(selectedCustomerId);
    if (customer) {
      customerService.update(customer.id, {
        engagementScore: Math.min(100, customer.engagementScore + 5),
        lastActivityDate: new Date().toISOString(),
      });
      addToast('success', 'Touchpoint Logged', `Logged touchpoint for ${customer.firstName}. Engagement index updated.`);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Log Customer Engagement Touchpoint"
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} leftIcon={<Plus className="w-4 h-4" />}>
            Record Touchpoint
          </Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-3 text-xs">
        <Select
          label="Target Customer"
          value={selectedCustomerId}
          onChange={e => setSelectedCustomerId(e.target.value)}
          options={customers.map(c => ({
            label: `${c.firstName} ${c.lastName}`,
            value: c.id,
          }))}
        />
        <Select
          label="Touchpoint Type"
          value={touchpointType}
          onChange={e => setTouchpointType(e.target.value as TouchpointType)}
          options={[
            { label: 'Website Visit', value: 'website_visit' },
            { label: 'Email Opened', value: 'email_opened' },
            { label: 'Email Clicked', value: 'email_clicked' },
            { label: 'Support Call', value: 'support_call' },
            { label: 'Campaign Click', value: 'campaign_click' },
          ]}
        />
        <Input label="Channel / Platform" value={channel} onChange={e => setChannel(e.target.value)} required />
        <Input label="Details / Notes" value={details} onChange={e => setDetails(e.target.value)} required />
      </form>
    </Modal>
  );
};
