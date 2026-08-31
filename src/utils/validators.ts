/**
 * Validation utilities for form inputs and business data integrity.
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate email address format
 */
export function validateEmail(email: string): ValidationResult {
  if (!email || !email.trim()) {
    return { isValid: false, error: 'Email address is required' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }
  return { isValid: true };
}

/**
 * Validate phone number format
 */
export function validatePhone(phone: string): ValidationResult {
  if (!phone || !phone.trim()) {
    return { isValid: false, error: 'Phone number is required' };
  }
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  if (cleaned.length < 7 || cleaned.length > 15 || !/^\d+$/.test(cleaned)) {
    return { isValid: false, error: 'Please enter a valid phone number (7-15 digits)' };
  }
  return { isValid: true };
}

/**
 * Validate required text field
 */
export function validateRequired(value: string | number | null | undefined, fieldName: string = 'Field'): ValidationResult {
  if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) {
    return { isValid: false, error: `${fieldName} is required` };
  }
  return { isValid: true };
}

/**
 * Validate numeric range
 */
export function validateNumberRange(
  value: number,
  min: number,
  max: number,
  fieldName: string = 'Value'
): ValidationResult {
  if (isNaN(value) || value < min || value > max) {
    return { isValid: false, error: `${fieldName} must be between ${min} and ${max}` };
  }
  return { isValid: true };
}

/**
 * Validate date range
 */
export function validateDateRange(startDate: string, endDate: string): ValidationResult {
  if (!startDate || !endDate) {
    return { isValid: false, error: 'Both start and end dates are required' };
  }
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  if (isNaN(start) || isNaN(end)) {
    return { isValid: false, error: 'Invalid date format' };
  }
  if (start > end) {
    return { isValid: false, error: 'Start date cannot be after end date' };
  }
  return { isValid: true };
}

/**
 * Validate Customer Form Data
 */
export function validateCustomerFormData(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};

  const firstNameCheck = validateRequired(data.firstName, 'First name');
  if (!firstNameCheck.isValid && firstNameCheck.error) errors.firstName = firstNameCheck.error;

  const lastNameCheck = validateRequired(data.lastName, 'Last name');
  if (!lastNameCheck.isValid && lastNameCheck.error) errors.lastName = lastNameCheck.error;

  const emailCheck = validateEmail(data.email);
  if (!emailCheck.isValid && emailCheck.error) errors.email = emailCheck.error;

  const phoneCheck = validatePhone(data.phone);
  if (!phoneCheck.isValid && phoneCheck.error) errors.phone = phoneCheck.error;

  return errors;
}
