import { useEffect, useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { employeeService } from '../../services/employeeService';
import { clientService } from '../../services/clientService';
import { useNotification } from '../../hooks/useNotification';
import { validateEmployeeForm } from '../../utils/validators';
import Input from '../Common/Input';
import Select from '../Common/Select';
import Button from '../Common/Button';
import '../../styles/forms.css';

export default function EmployeeForm({ employee, onSuccess, onCancel }) {
  const [clients, setClients] = useState([]);
  const { success, error: errorNotify } = useNotification();

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setFieldError
  } = useForm(
    {
      name: employee?.name || '',
      employeeCode: employee?.employeeCode || '',
      department: employee?.department || '',
      clientId: employee?.clientId?._id || ''
    },
    async (data) => {
      const formErrors = validateEmployeeForm(data);
      if (Object.keys(formErrors).length > 0) {
        Object.entries(formErrors).forEach(([key, msg]) => {
          setFieldError(key, msg);
        });
        return;
      }

      try {
        if (employee?._id) {
          await employeeService.updateEmployee(employee._id, data);
          success('Employee updated successfully');
        } else {
          await employeeService.createEmployee(data);
          success('Employee created successfully');
        }
        onSuccess?.();
      } catch (err) {
        errorNotify(err.response?.data?.error || 'Error saving employee');
      }
    }
  );

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const data = await clientService.getAllClients({ limit: 100 });
      setClients(data.clients || []);
    } catch (err) {
      console.error('Error loading clients:', err);
    }
  };

  const clientOptions = clients.map(c => ({
    value: c._id,
    label: c.name
  }));

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <Input
        label="Employee Name"
        name="name"
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.name}
        touched={touched.name}
        placeholder="John Doe"
        required
      />

      <Input
        label="Employee Code"
        name="employeeCode"
        value={values.employeeCode}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.employeeCode}
        touched={touched.employeeCode}
        placeholder="EMP001"
        required
      />

      <Input
        label="Department"
        name="department"
        value={values.department}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder="Operations"
      />

      <Select
        label="Client"
        name="clientId"
        value={values.clientId}
        onChange={handleChange}
        onBlur={handleBlur}
        options={clientOptions}
        error={errors.clientId}
        touched={touched.clientId}
        required
      />

      <div className="form-actions">
        <Button type="submit" loading={isSubmitting} variant="primary">
          {employee ? 'Update Employee' : 'Create Employee'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
