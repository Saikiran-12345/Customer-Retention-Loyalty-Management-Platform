/**
 * Customer Document & Attachment Notes Service
 */

import { storageService } from './storageService';

export interface CustomerDocumentAttachment {
  id: string;
  customerId: string;
  customerName: string;
  fileName: string;
  fileType: 'pdf' | 'csv' | 'png' | 'docx';
  fileSizeKb: number;
  uploadedBy: string;
  uploadedAt: string;
  notes: string;
}

const STORAGE_KEY = 'crm_customer_documents';

export const INITIAL_DOCUMENTS: CustomerDocumentAttachment[] = [
  {
    id: 'doc-1',
    customerId: 'cust-101',
    customerName: 'Alex Morgan',
    fileName: 'VIP_Contract_Agreement.pdf',
    fileType: 'pdf',
    fileSizeKb: 1240,
    uploadedBy: 'Sarah Jenkins',
    uploadedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Signed VIP membership perk agreement document.',
  },
  {
    id: 'doc-2',
    customerId: 'cust-102',
    customerName: 'Samantha Reed',
    fileName: 'CSAT_Survey_Response.pdf',
    fileType: 'pdf',
    fileSizeKb: 450,
    uploadedBy: 'Sarah Jenkins',
    uploadedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Exported survey feedback responses.',
  },
];

export class CustomerDocumentService {
  getAll(): CustomerDocumentAttachment[] {
    return storageService.getItem<CustomerDocumentAttachment[]>(STORAGE_KEY, INITIAL_DOCUMENTS);
  }

  getByCustomerId(customerId: string): CustomerDocumentAttachment[] {
    return this.getAll().filter(d => d.customerId === customerId);
  }

  addDocument(
    customerId: string,
    customerName: string,
    fileName: string,
    fileType: CustomerDocumentAttachment['fileType'],
    fileSizeKb: number,
    notes: string,
    uploadedBy: string = 'Sarah Jenkins'
  ): CustomerDocumentAttachment {
    const docs = this.getAll();
    const doc: CustomerDocumentAttachment = {
      id: `doc-${Date.now()}`,
      customerId,
      customerName,
      fileName,
      fileType,
      fileSizeKb,
      uploadedBy,
      uploadedAt: new Date().toISOString(),
      notes,
    };

    docs.unshift(doc);
    storageService.setItem(STORAGE_KEY, docs);
    return doc;
  }
}

export const customerDocumentService = new CustomerDocumentService();
