import { describe, it, expect, beforeEach } from 'vitest';
import { customerNoteThreadService } from '../services/customerNoteThreadService';

describe('Customer Note Thread Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded internal note threads', () => {
    const list = customerNoteThreadService.getAll();
    expect(list.length).toBeGreaterThan(0);
  });

  it('adds new internal support note', () => {
    const note = customerNoteThreadService.addNote(
      'cust-101',
      'Alex Morgan',
      'Customer requested VIP perk status',
      'vip_request',
      true
    );

    expect(note.id).toBeDefined();
    expect(note.isPinned).toBe(true);
  });
});
