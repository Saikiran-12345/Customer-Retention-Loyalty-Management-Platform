import React, { useState, useMemo } from 'react';
import { PageHeader, Card, Table, Button, Badge, Modal, Input, Select } from '../../common';
import { customFieldService, CustomFieldDefinition } from '../../../services/customFieldService';
import { useNotifications, useModal } from '../../../hooks';
import { Plus, Sliders, Check } from 'lucide-react';

export const CustomFieldsManagerView: React.FC = () => {
  const { addToast } = useNotifications();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fields = useMemo(() => customFieldService.getAll(), [refreshTrigger]);
  const addModal = useModal();

  const [fieldLabel, setFieldLabel] = useState('');
  const [fieldKey, setFieldKey] = useState('');
  const [fieldType, setFieldType] = useState<CustomFieldDefinition['fieldType']>('text');

  const handleCreateField = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldLabel.trim() || !fieldKey.trim()) return;

    customFieldService.createField({
      fieldLabel: fieldLabel.trim(),
      fieldKey: fieldKey.trim(),
      fieldType,
      isRequired: false,
      isFilterable: true,
    });

    addToast('success', 'Custom Field Created', `Saved custom attribute field "${fieldLabel}".`);
    addModal.close();
    setFieldLabel('');
    setFieldKey('');
    setRefreshTrigger(prev => prev + 1);
  };

  const columns = [
    {
      key: 'fieldLabel',
      header: 'Field Label',
      sortable: true,
      cell: (row: CustomFieldDefinition) => <span className="font-bold text-slate-900 dark:text-white">{row.fieldLabel}</span>,
    },
    {
      key: 'fieldKey',
      header: 'Attribute Key',
      cell: (row: CustomFieldDefinition) => <span className="font-mono text-xs text-indigo-600">{row.fieldKey}</span>,
    },
    {
      key: 'fieldType',
      header: 'Data Type',
      cell: (row: CustomFieldDefinition) => (
        <Badge variant="primary" size="sm">
          {row.fieldType.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'isFilterable',
      header: 'Filterable',
      align: 'right' as const,
      cell: (row: CustomFieldDefinition) => (
        <Badge variant={row.isFilterable ? 'success' : 'default'} size="sm">
          {row.isFilterable ? 'YES' : 'NO'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Custom Customer Profile Attributes & Meta Fields"
        subtitle="Define custom fields for customer profiles (e.g. Account Manager, Industry Sector, Contract Value)."
        actions={
          <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={addModal.open}>
            New Custom Field
          </Button>
        }
      />

      <Card title="Active Custom Profile Attributes Table">
        <Table columns={columns} data={fields} keyExtractor={r => r.id} />
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Create Custom Profile Field"
        maxWidth="md"
        footer={
          <>
            <Button variant="outline" onClick={addModal.close}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateField}>
              Save Attribute Field
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateField} className="space-y-3 text-xs">
          <Input label="Display Field Label" value={fieldLabel} onChange={e => setFieldLabel(e.target.value)} required />
          <Input label="System Attribute Key (e.g. companySize)" value={fieldKey} onChange={e => setFieldKey(e.target.value)} required />
          <Select
            label="Field Data Type"
            value={fieldType}
            onChange={e => setFieldType(e.target.value as any)}
            options={[
              { label: 'Text String', value: 'text' },
              { label: 'Numeric Value', value: 'number' },
              { label: 'Dropdown Options Select', value: 'select' },
              { label: 'Boolean Toggle (Yes/No)', value: 'boolean' },
              { label: 'Date Picker', value: 'date' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
