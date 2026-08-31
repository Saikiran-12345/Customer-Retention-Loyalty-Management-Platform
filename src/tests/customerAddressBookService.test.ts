import { describe, it, expect, beforeEach } from 'vitest';
import { customerAddressBookService } from '../services/customerAddressBookService';

describe('Customer Address Book Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded address book items', () => {
    const list = customerAddressBookService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('adds new customer shipping address', () => {
    const addr = customerAddressBookService.addAddress({
      customerId: 'cust-101',
      customerName: 'Alex Morgan',
      addressLabel: 'Home',
      streetAddress: '123 Main St',
      city: 'Seattle',
      state: 'WA',
      zipCode: '98101',
      country: 'USA',
      isDefault: true,
    });

    expect(addr.id).toBeDefined();
    expect(addr.city).toBe('Seattle');
  });
});
