import { useState } from 'react';
import Modal from '../Common/Modal';
import EmployeeForm from './EmployeeForm';

export default function EmployeeModal({ isOpen, employee, onClose, onSuccess }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={employee ? 'Edit Employee' : 'Add New Employee'}
      size="md"
    >
      <EmployeeForm
        employee={employee}
        onSuccess={() => {
          onClose();
          onSuccess?.();
        }}
        onCancel={onClose}
      />
    </Modal>
  );
}
