import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validatePhone,
  validateRequired,
  validateDateRange,
  validateCustomerFormData,
} from '../utils/validators';

describe('Validation Engine Unit Tests', () => {
  it('validates correct email addresses', () => {
    expect(validateEmail('alex@example.com').isValid).toBe(true);
    expect(validateEmail('invalid-email').isValid).toBe(false);
    expect(validateEmail('').isValid).toBe(false);
  });

  it('validates phone numbers', () => {
    expect(validatePhone('(555) 234-5678').isValid).toBe(true);
    expect(validatePhone('123').isValid).toBe(false);
  });

  it('validates required fields', () => {
    expect(validateRequired('John', 'First Name').isValid).toBe(true);
    expect(validateRequired('', 'First Name').isValid).toBe(false);
  });

  it('validates date ranges', () => {
    expect(validateDateRange('2024-01-01', '2024-01-31').isValid).toBe(true);
    expect(validateDateRange('2024-02-01', '2024-01-01').isValid).toBe(false);
  });

  it('validates customer form schema data', () => {
    const valid = validateCustomerFormData({
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane.doe@example.com',
      phone: '555-901-2345',
    });
    expect(Object.keys(valid).length).toBe(0);

    const invalid = validateCustomerFormData({
      firstName: '',
      lastName: 'Doe',
      email: 'bad-email',
      phone: '12',
    });
    expect(invalid.firstName).toBeDefined();
    expect(invalid.email).toBeDefined();
    expect(invalid.phone).toBeDefined();
  });
});
