import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatNumber,
  formatPercentage,
  getNameInitials,
  truncateText,
  formatPhoneNumber,
} from '../utils/formatters';

describe('Formatter Utilities Unit Tests', () => {
  it('formats currency correctly', () => {
    expect(formatCurrency(1250.5)).toBe('$1,250.50');
    expect(formatCurrency(0)).toBe('$0.00');
  });

  it('formats thousands numbers correctly', () => {
    expect(formatNumber(15000)).toBe('15,000');
  });

  it('formats percentage correctly', () => {
    expect(formatPercentage(84.56, 1)).toBe('84.6%');
  });

  it('extracts name initials', () => {
    expect(getNameInitials('Alex Morgan')).toBe('AM');
    expect(getNameInitials('Sarah')).toBe('SA');
  });

  it('truncates long text with ellipsis', () => {
    expect(truncateText('Hello World long string', 10)).toBe('Hello Worl...');
    expect(truncateText('Short', 10)).toBe('Short');
  });

  it('formats standard 10 digit phone number', () => {
    expect(formatPhoneNumber('5552345678')).toBe('(555) 234-5678');
  });
});
