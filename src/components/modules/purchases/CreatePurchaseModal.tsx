import React, { useState } from 'react';
import { Customer, PaymentMethod } from '../../../types';
import { Modal, Input, Select, Button } from '../../common';
import { customerService } from '../../../services/customerService';
import { Plus, Trash2 } from 'lucide-react';

interface CreatePurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export const CreatePurchaseModal: React.FC<CreatePurchaseModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const customers = customerService.getAll();
  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [storeLocation, setStoreLocation] = useState('Online Store');
  const [items, setItems] = useState([
    { id: '1', productName: 'Wireless Headphones', category: 'Electronics', unitPrice: 150, quantity: 1, discountAmount: 0 },
  ]);

  const handleAddItem = () => {
    setItems([
      ...items,
      { id: `${Date.now()}`, productName: 'New Item', category: 'General', unitPrice: 50, quantity: 1, discountAmount: 0 },
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, idx) => idx !== index));
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalDiscount = items.reduce((sum, item) => sum + item.discountAmount, 0);
  const taxAmount = Math.round((subtotal - totalDiscount) * 0.08 * 100) / 100;
  const totalAmount = Math.max(0, subtotal - totalDiscount + taxAmount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = customerService.getById(selectedCustomerId);
    if (!customer) return;

    const payload = {
      customerId: customer.id,
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerEmail: customer.email,
      orderDate: new Date().toISOString(),
      status: 'completed',
      subtotal,
      taxAmount,
      discountAmount: totalDiscount,
      shippingAmount: 0,
      totalAmount,
      paymentMethod,
      storeLocation,
      items: items.map(item => ({
        id: `pi-${Math.random().toString(36).substr(2, 5)}`,
        productId: `p-${Math.random().toString(36).substr(2, 5)}`,
        productName: item.productName,
        sku: item.productName.toUpperCase().slice(0, 5) + '-01',
        category: item.category,
        unitPrice: Number(item.unitPrice),
        quantity: Number(item.quantity),
        discountAmount: Number(item.discountAmount),
        totalPrice: item.unitPrice * item.quantity - item.discountAmount,
      })),
    };

    onSubmit(payload);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record New Customer Order"
      maxWidth="2xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Create Order & Award Points
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label="Customer"
            value={selectedCustomerId}
            onChange={e => setSelectedCustomerId(e.target.value)}
            options={customers.map(c => ({
              label: `${c.firstName} ${c.lastName} (${c.customerCode})`,
              value: c.id,
            }))}
          />
          <Select
            label="Payment Method"
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value as PaymentMethod)}
            options={[
              { label: 'Credit Card', value: 'credit_card' },
              { label: 'Apple Pay', value: 'apple_pay' },
              { label: 'PayPal', value: 'paypal' },
              { label: 'Store Credit', value: 'store_credit' },
            ]}
          />
          <Input
            label="Store Location"
            value={storeLocation}
            onChange={e => setStoreLocation(e.target.value)}
          />
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase">Order Line Items</h4>
            <Button variant="ghost" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={handleAddItem}>
              Add Item
            </Button>
          </div>

          <div className="space-y-2">
            {items.map((item, idx) => (
              <div key={item.id} className="grid grid-cols-12 gap-2 items-center text-xs">
                <div className="col-span-5">
                  <Input
                    placeholder="Product Name"
                    value={item.productName}
                    onChange={e => {
                      const updated = [...items];
                      updated[idx].productName = e.target.value;
                      setItems(updated);
                    }}
                  />
                </div>
                <div className="col-span-3">
                  <Input
                    type="number"
                    placeholder="Price"
                    value={item.unitPrice}
                    onChange={e => {
                      const updated = [...items];
                      updated[idx].unitPrice = Number(e.target.value);
                      setItems(updated);
                    }}
                  />
                </div>
                <div className="col-span-2">
                  <Input
                    type="number"
                    placeholder="Qty"
                    value={item.quantity}
                    onChange={e => {
                      const updated = [...items];
                      updated[idx].quantity = Number(e.target.value);
                      setItems(updated);
                    }}
                  />
                </div>
                <div className="col-span-2 flex justify-end">
                  <Button variant="ghost" size="sm" onClick={() => handleRemoveItem(idx)}>
                    <Trash2 className="w-4 h-4 text-rose-500" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-xs space-y-1">
          <div className="flex justify-between text-slate-600 dark:text-slate-400">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-400">
            <span>Tax (8%):</span>
            <span>${taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-slate-900 dark:text-white pt-1 border-t border-slate-200 dark:border-slate-700">
            <span>Total Order Amount:</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </form>
    </Modal>
  );
};
