import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customerAddressBookService, CustomerAddressBookItem } from '../../../services/customerAddressBookService';
import { customerService } from '../../../services/customerService';
import { useNotifications, useModal } from '../../../hooks';
import { MapPin, Plus, Home } from 'lucide-react';

export const CustomerAddressBookView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const addresses = useMemo(() => customerAddressBookService.getAll(), [refreshTrigger]);
  const customers = useMemo(() => customerService.getAll(), []);

  const addModal = useModal();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [addressLabel, setAddressLabel] = useState<CustomerAddressBookItem['addressLabel']>('Home');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetAddress.trim() || !city.trim()) return;

    const customer = customerService.getById(selectedCustomerId);
    customerAddressBookService.addAddress({
      customerId: selectedCustomerId,
      customerName: customer ? `${customer.firstName} ${customer.lastName}` : 'Customer Account',
      addressLabel,
      streetAddress: streetAddress.trim(),
      city: city.trim(),
      state: state.trim().toUpperCase(),
      zipCode: zipCode.trim(),
      country: 'USA',
      isDefault: true,
    });

    addToast('success', 'Address Saved', 'Added shipping destination to customer profile.');
    addModal.close();
    setStreetAddress('');
    setCity('');
    setState('');
    setZipCode('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'customerName',
      header: 'Customer Account',
      sortable: true,
      cell: (row: CustomerAddressBookItem) => <span className="font-bold text-slate-900 dark:text-white">{row.customerName}</span>,
    },
    {
      key: 'addressLabel',
      header: 'Label',
      cell: (row: CustomerAddressBookItem) => <Badge variant="primary" size="sm">{row.addressLabel}</Badge>,
    },
    {
      key: 'streetAddress',
      header: 'Street Address',
      cell: (row: CustomerAddressBookItem) => <span className="text-xs text-slate-700 dark:text-slate-200">{row.streetAddress}</span>,
    },
    {
      key: 'city',
      header: 'City, State Zip',
      cell: (row: CustomerAddressBookItem) => <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{row.city}, {row.state} {row.zipCode}</span>,
    },
    {
      key: 'isDefault',
      header: 'Default Shipping',
      align: 'right' as const,
      cell: (row: CustomerAddressBookItem) => (
        <Badge variant={row.isDefault ? 'success' : 'default'} size="sm">
          {row.isDefault ? 'PRIMARY' : 'SECONDARY'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Shipping & Address Book Manager"
        subtitle="Manage primary shipping addresses, billing destinations, and delivery locations per customer profile."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Address Entry
          </Button>
        }
      />

      <Card title="Customer Address Book Audit Log">
        <Table columns={columns} data={addresses} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Add Customer Shipping Address"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddAddress}>
              Save Address
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddAddress} className="space-y-3 text-xs">
          <Select
            label="Target Customer Profile"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName} (${c.email})`,
              value: c.id,
            }))}
          />
          <Select
            label="Address Type Label"
            value={addressLabel}
            onChange={e => setAddressLabel(e.target.value as any)}
            options={[
              { label: 'Home Residence', value: 'Home' },
              { label: 'Corporate Office', value: 'Office' },
              { label: 'Fulfillment Warehouse', value: 'Warehouse' },
              { label: 'Other Destination', value: 'Other' },
            ]}
          />
          <Input label="Street Address" value={streetAddress} onChange={e => setStreetAddress(e.target.value)} required />
          <div className="grid grid-cols-3 gap-2">
            <Input label="City" value={city} onChange={e => setCity(e.target.value)} required />
            <Input label="State (e.g. CA)" value={state} onChange={e => setState(e.target.value)} required />
            <Input label="Zip Code" value={zipCode} onChange={e => setZipCode(e.target.value)} required />
          </div>
        </form>
      </Modal>
    </div>
  );
};
