/**
 * Customer Address Book & Shipping Destination Service
 */

import { storageService } from './storageService';

export interface CustomerAddressBookItem {
  id: string;
  customerId: string;
  customerName: string;
  addressLabel: 'Home' | 'Office' | 'Warehouse' | 'Other';
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'crm_customer_addresses';

export const INITIAL_ADDRESSES: CustomerAddressBookItem[] = [
  {
    id: 'addr-1',
    customerId: 'cust-101',
    customerName: 'Alex Morgan',
    addressLabel: 'Home',
    streetAddress: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'OR',
    zipCode: '97477',
    country: 'USA',
    isDefault: true,
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'addr-2',
    customerId: 'cust-102',
    customerName: 'Samantha Reed',
    addressLabel: 'Office',
    streetAddress: '100 Innovation Way, Suite 400',
    city: 'Austin',
    state: 'TX',
    zipCode: '78701',
    country: 'USA',
    isDefault: true,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export class CustomerAddressBookService {
  getAll(): CustomerAddressBookItem[] {
    return storageService.getItem<CustomerAddressBookItem[]>(STORAGE_KEY, INITIAL_ADDRESSES);
  }

  getByCustomerId(customerId: string): CustomerAddressBookItem[] {
    return this.getAll().filter(a => a.customerId === customerId);
  }

  addAddress(address: Omit<CustomerAddressBookItem, 'id' | 'createdAt'>): CustomerAddressBookItem {
    const list = this.getAll();
    const item: CustomerAddressBookItem = {
      ...address,
      id: `addr-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    list.unshift(item);
    storageService.setItem(STORAGE_KEY, list);
    return item;
  }
}

export const customerAddressBookService = new CustomerAddressBookService();
