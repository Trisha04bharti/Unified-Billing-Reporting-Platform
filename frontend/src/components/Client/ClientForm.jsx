import { useEffect } from 'react';
import { useForm } from '../../hooks/useForm';
import { clientService } from '../../services/clientService';
import Input from '../Common/Input';
import Button from '../Common/Button';
import '../../styles/forms.css';

export default function ClientForm({ client, onSuccess, onCancel }) {
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    resetForm
  } = useForm(
    {
      name: client?.name || '',
      contactEmail: client?.contactEmail || '',
      contactPhone: client?.contactPhone || '',
      address: client?.address || ''
    },
    async (data) => {
      if (client?._id) {
        await clientService.updateClient(client._id, data);
      } else {
        await clientService.createClient(data);
      }
      onSuccess?.();
    }
  );

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Client Name"
        name="name"
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.name}
        touched={touched.name}
        required
      />

      <Input
        label="Email"
        name="contactEmail"
        type="email"
        value={values.contactEmail}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.contactEmail}
        touched={touched.contactEmail}
        required
      />

      <Input
        label="Phone"
        name="contactPhone"
        value={values.contactPhone}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <Input
        label="Address"
        name="address"
        value={values.address}
        onChange={handleChange}
        onBlur={handleBlur}
      />

      <div className="form-actions">
        <Button type="submit" loading={isSubmitting}>
          Save
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
