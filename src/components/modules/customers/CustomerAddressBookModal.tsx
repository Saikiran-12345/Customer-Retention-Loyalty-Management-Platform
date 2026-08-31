import React, { useState } from 'react';
import { CustomerAddress } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { MapPin, Check, Plus, Edit2 } from 'lucide-react';

export interface CustomerAddressBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAddress: CustomerAddress;
  onSaveAddress: (address: CustomerAddress) => void;
}

export const CustomerAddressBookModal: React.FC<CustomerAddressBookModalProps> = ({
  isOpen,
  onClose,
  initialAddress,
  onSaveAddress,
}) => {
  const [address, setAddress] = useState<CustomerAddress>(initialAddress || {
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'IL',
    postalCode: '62701',
    country: 'USA',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAddress(address);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Manage Customer Address Book"
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} leftIcon={<Check className="w-4 h-4" />}>
            Save Address
          </Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-3 text-xs">
        <Input
          label="Street Address"
          value={address.street}
          onChange={e => setAddress({ ...address, street: e.target.value })}
          required
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="City"
            value={address.city}
            onChange={e => setAddress({ ...address, city: e.target.value })}
            required
          />
          <Input
            label="State / Province"
            value={address.state}
            onChange={e => setAddress({ ...address, state: e.target.value })}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Postal / Zip Code"
            value={address.postalCode}
            onChange={e => setAddress({ ...address, postalCode: e.target.value })}
            required
          />
          <Input
            label="Country"
            value={address.country}
            onChange={e => setAddress({ ...address, country: e.target.value })}
            required
          />
        </div>
      </form>
    </Modal>
  );
};
