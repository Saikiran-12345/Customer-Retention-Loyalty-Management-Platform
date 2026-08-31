import { describe, it, expect, beforeEach } from 'vitest';
import { customerDocumentService } from '../services/customerDocumentService';

describe('Customer Document Service Unit Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('fetches seeded document attachments', () => {
    const docs = customerDocumentService.getAll();
    expect(docs.length).toBeGreaterThan(0);
  });

  it('attaches new profile document', () => {
    const doc = customerDocumentService.addDocument(
      'cust-101',
      'Alex Morgan',
      'VIP_Terms.pdf',
      'pdf',
      850,
      'Signed agreement document'
    );

    expect(doc.id).toBeDefined();
    expect(doc.fileName).toBe('VIP_Terms.pdf');
  });
});
