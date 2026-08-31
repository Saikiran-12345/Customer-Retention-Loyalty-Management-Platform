import React, { useState, useEffect } from 'react';
import { Customer, CustomerStatus, CustomerSegmentType, LoyaltyTierName } from '../../../types';
import { Modal, Input, Select, Button } from '../../common';
import { validateCustomerFormData } from '../../../utils/validators';

interface CustomerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: Customer | null;
  isLoading?: boolean;
}

export const CustomerFormModal: React.FC<CustomerFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    status: 'active' as CustomerStatus,
    segment: 'regular' as CustomerSegmentType,
    loyaltyTier: 'Bronze' as LoyaltyTierName,
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'USA',
    preferredChannel: 'email' as 'email' | 'sms' | 'phone' | 'app',
    tagsInput: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        status: initialData.status || 'active',
        segment: initialData.segment || 'regular',
        loyaltyTier: initialData.loyaltyTier || 'Bronze',
        street: initialData.address?.street || '',
        city: initialData.address?.city || '',
        state: initialData.address?.state || '',
        postalCode: initialData.address?.postalCode || '',
        country: initialData.address?.country || 'USA',
        preferredChannel: initialData.preferences?.preferredChannel || 'email',
        tagsInput: initialData.tags?.join(', ') || '',
      });
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        status: 'active',
        segment: 'regular',
        loyaltyTier: 'Bronze',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'USA',
        preferredChannel: 'email',
        tagsInput: 'New Customer',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCustomerFormData(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const tags = formData.tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      status: formData.status,
      segment: formData.segment,
      loyaltyTier: formData.loyaltyTier,
      address: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country,
      },
      preferences: {
        preferredChannel: formData.preferredChannel,
        marketingOptIn: true,
        productCategories: ['General'],
        loyaltyNotifications: true,
      },
      tags,
      loyaltyPoints: initialData?.loyaltyPoints || 100,
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? `Edit Customer: ${initialData.customerCode}` : 'Create New Customer Profile'}
      maxWidth="xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} isLoading={isLoading}>
            {initialData ? 'Save Changes' : 'Create Customer'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="First Name"
            value={formData.firstName}
            onChange={e => setFormData({ ...formData, firstName: e.target.value })}
            error={errors.firstName}
            required
          />
          <Input
            label="Last Name"
            value={formData.lastName}
            onChange={e => setFormData({ ...formData, lastName: e.target.value })}
            error={errors.lastName}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            error={errors.email}
            required
          />
          <Input
            label="Phone Number"
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
            error={errors.phone}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select
            label="Status"
            value={formData.status}
            onChange={e => setFormData({ ...formData, status: e.target.value as CustomerStatus })}
            options={[
              { label: 'Active', value: 'active' },
              { label: 'New', value: 'new' },
              { label: 'VIP', value: 'vip' },
              { label: 'At Risk', value: 'at_risk' },
              { label: 'Inactive', value: 'inactive' },
            ]}
          />
          <Select
            label="Segment"
            value={formData.segment}
            onChange={e => setFormData({ ...formData, segment: e.target.value as CustomerSegmentType })}
            options={[
              { label: 'Regular', value: 'regular' },
              { label: 'New Buyer', value: 'new' },
              { label: 'Loyal', value: 'loyal' },
              { label: 'VIP Spender', value: 'vip' },
              { label: 'At Risk', value: 'at_risk' },
              { label: 'Inactive', value: 'inactive' },
            ]}
          />
          <Select
            label="Loyalty Tier"
            value={formData.loyaltyTier}
            onChange={e => setFormData({ ...formData, loyaltyTier: e.target.value as LoyaltyTierName })}
            options={[
              { label: 'Bronze', value: 'Bronze' },
              { label: 'Silver', value: 'Silver' },
              { label: 'Gold', value: 'Gold' },
              { label: 'Platinum', value: 'Platinum' },
              { label: 'Diamond', value: 'Diamond' },
            ]}
          />
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Address & Preferences</h4>
          <div className="space-y-3">
            <Input
              label="Street Address"
              value={formData.street}
              onChange={e => setFormData({ ...formData, street: e.target.value })}
            />
            <div className="grid grid-cols-3 gap-3">
              <Input
                label="City"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
              />
              <Input
                label="State"
                value={formData.state}
                onChange={e => setFormData({ ...formData, state: e.target.value })}
              />
              <Input
                label="Postal Code"
                value={formData.postalCode}
                onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
              />
            </div>
            <Input
              label="Customer Tags (comma separated)"
              value={formData.tagsInput}
              onChange={e => setFormData({ ...formData, tagsInput: e.target.value })}
              placeholder="e.g. VIP, High Spender, Local"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
};
