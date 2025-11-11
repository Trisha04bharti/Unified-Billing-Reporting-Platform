import { useEffect, useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { vendorService } from '../../services/vendorService';
import { clientService } from '../../services/clientService';
import { useNotification } from '../../hooks/useNotification';
import Input from '../Common/Input';
import Select from '../Common/Select';
import Button from '../Common/Button';
import '../../styles/forms.css';

export default function VendorForm({ vendor, onSuccess, onCancel }) {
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
    setFieldValue
  } = useForm(
    {
      name: vendor?.name || '',
      clientId: vendor?.clientId?._id || '',
      billingModel: vendor?.billingModel || 'package',
      packageRate: vendor?.packageRate || 0,
      tripsIncluded: vendor?.tripsIncluded || 0,
      extraTripRate: vendor?.extraTripRate || 0,
      perTripRate: vendor?.perTripRate || 0,
      perKmRate: vendor?.perKmRate || 0,
      baseAmount: vendor?.baseAmount || 0
    },
    async (data) => {
      try {
        if (vendor?._id) {
          await vendorService.updateVendor(vendor._id, data);
          success('Vendor updated successfully');
        } else {
          await vendorService.createVendor(data);
          success('Vendor created successfully');
        }
        onSuccess?.();
      } catch (err) {
        errorNotify(err.response?.data?.error || 'Error saving vendor');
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
    <form onSubmit={handleSubmit} className="vendor-form">
      <Input
        label="Vendor Name"
        name="name"
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.name}
        touched={touched.name}
        required
      />

      <Select
        label="Client"
        name="clientId"
        value={values.clientId}
        onChange={handleChange}
        options={clientOptions}
        required
      />

      <Select
        label="Billing Model"
        name="billingModel"
        value={values.billingModel}
        onChange={handleChange}
        options={[
          { value: 'package', label: 'Package Based' },
          { value: 'trip', label: 'Trip Based' },
          { value: 'hybrid', label: 'Hybrid' }
        ]}
      />

      {/* Package Model */}
      {values.billingModel === 'package' && (
        <div className="billing-section">
          <h4>Package Billing</h4>
          <Input
            label="Package Rate (₹)"
            name="packageRate"
            type="number"
            value={values.packageRate}
            onChange={handleChange}
          />
          <Input
            label="Trips Included"
            name="tripsIncluded"
            type="number"
            value={values.tripsIncluded}
            onChange={handleChange}
          />
          <Input
            label="Extra Trip Rate (₹)"
            name="extraTripRate"
            type="number"
            value={values.extraTripRate}
            onChange={handleChange}
          />
        </div>
      )}

      {/* Trip Based */}
      {values.billingModel === 'trip' && (
        <div className="billing-section">
          <h4>Trip-Based Billing</h4>
          <Input
            label="Per Trip Rate (₹)"
            name="perTripRate"
            type="number"
            value={values.perTripRate}
            onChange={handleChange}
          />
          <Input
            label="Per KM Rate (₹)"
            name="perKmRate"
            type="number"
            value={values.perKmRate}
            onChange={handleChange}
          />
        </div>
      )}

      {/* Hybrid */}
      {values.billingModel === 'hybrid' && (
        <div className="billing-section">
          <h4>Hybrid Billing</h4>
          <Input
            label="Base Amount (₹)"
            name="baseAmount"
            type="number"
            value={values.baseAmount}
            onChange={handleChange}
          />
          <Input
            label="Per Trip Rate (₹)"
            name="perTripRate"
            type="number"
            value={values.perTripRate}
            onChange={handleChange}
          />
          <Input
            label="Per KM Rate (₹)"
            name="perKmRate"
            type="number"
            value={values.perKmRate}
            onChange={handleChange}
          />
        </div>
      )}

      <div className="form-actions">
        <Button type="submit" loading={isSubmitting}>
          {vendor ? 'Update' : 'Create'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
