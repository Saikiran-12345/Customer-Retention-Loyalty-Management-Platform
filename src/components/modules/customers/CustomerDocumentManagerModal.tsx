import React, { useState } from 'react';
import { Customer } from '../../../types';
import { Modal } from '../../common/Modal';
import { Button } from '../../common/Button';
import { Input } from '../../common/Input';
import { Select } from '../../common/Select';
import { customerDocumentService } from '../../../services/customerDocumentService';
import { useNotifications } from '../../../hooks';
import { FileText, Plus, Upload, Check } from 'lucide-react';

export interface CustomerDocumentManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer;
  onUploaded?: () => void;
}

export const CustomerDocumentManagerModal: React.FC<CustomerDocumentManagerModalProps> = ({
  isOpen,
  onClose,
  customer,
  onUploaded,
}) => {
  const { addToast } = useNotifications();

  const [fileName, setFileName] = useState('Account_Summary_Note.pdf');
  const [fileType, setFileType] = useState<'pdf' | 'csv' | 'png' | 'docx'>('pdf');
  const [notes, setNotes] = useState('Uploaded document record.');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    customerDocumentService.addDocument(
      customer.id,
      `${customer.firstName} ${customer.lastName}`,
      fileName.trim(),
      fileType,
      350,
      notes.trim()
    );

    addToast('success', 'Document Uploaded', `Added document "${fileName}" to ${customer.firstName}'s profile.`);
    if (onUploaded) onUploaded();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Upload Profile Document: ${customer.firstName} ${customer.lastName}`}
      maxWidth="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} leftIcon={<Upload className="w-4 h-4" />}>
            Attach File
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <Input label="File Name Identifier" value={fileName} onChange={e => setFileName(e.target.value)} required />
        <Select
          label="File Format Type"
          value={fileType}
          onChange={e => setFileType(e.target.value as any)}
          options={[
            { label: 'PDF Document (.pdf)', value: 'pdf' },
            { label: 'CSV Spreadsheet (.csv)', value: 'csv' },
            { label: 'PNG Image (.png)', value: 'png' },
            { label: 'Word Document (.docx)', value: 'docx' },
          ]}
        />
        <Input label="Document Description & Purpose" value={notes} onChange={e => setNotes(e.target.value)} required />
      </form>
    </Modal>
  );
};
