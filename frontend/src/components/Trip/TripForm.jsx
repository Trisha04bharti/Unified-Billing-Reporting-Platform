import { useEffect, useState } from 'react';
import { useForm } from '../../hooks/useForm';
import { tripService } from '../../services/tripService';
import { clientService } from '../../services/clientService';
import { vendorService } from '../../services/vendorService';
import { employeeService } from '../../services/employeeService';
import { useNotification } from '../../hooks/useNotification';
import { validateTripForm } from '../../utils/validators';
import Input from '../Common/Input';
import Select from '../Common/Select';
import Button from '../Common/Button';
import '../../styles/forms.css';

export default function TripForm({ trip, onSuccess, onCancel }) {
  const [clients, setClients] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [employees, setEmployees] = useState([]);
  const { success, error: errorNotify } = useNotification();

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldError
  } = useForm(
    {
      clientId: trip?.clientId?._id || '',
      vendorId: trip?.vendorId?._id || '',
      employeeId: trip?.employeeId?._id || '',
      date: trip?.date?.split('T') || '',
      distance: trip?.distance || 0,
      duration: trip?.duration || 0,
      cost: trip?.cost || 0,
      incentive: trip?.incentive || 0,
      remarks: trip?.remarks || ''
    },
    async (data) => {
      const formErrors = validateTripForm(data);
      if (Object.keys(formErrors).length > 0) {
        Object.entries(formErrors).forEach(([key, msg]) => {
          setFieldError(key, msg);
        });
        return;
      }

      try {
        if (trip?._id) {
          await tripService.updateTrip(trip._id, data);
          success('Trip updated successfully');
        } else {
          await tripService.createTrip(data);
          success('Trip created successfully');
        }
        onSuccess?.();
      } catch (err) {
        errorNotify(err.response?.data?.error || 'Error saving trip');
      }
    }
  );

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [c, v, e] = await Promise.all([
        clientService.getAllClients({ limit: 100 }),
        vendorService.getAllVendors({ limit: 100 }),
        employeeService.getAllEmployees({ limit: 100 })
      ]);
      setClients(c.clients || []);
      setVendors(v.vendors || []);
      setEmployees(e.employees || []);
    } catch (err) {
      console.error('Error loading data:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="trip-form">
      <Select
        label="Client"
        name="clientId"
        value={values.clientId}
        onChange={handleChange}
        options={clients.map(c => ({ value: c._id, label: c.name }))}
        required
      />

      <Select
        label="Vendor"
        name="vendorId"
        value={values.vendorId}
        onChange={handleChange}
        options={vendors.map(v => ({ value: v._id, label: v.name }))}
        required
      />

      <Select
        label="Employee"
        name="employeeId"
        value={values.employeeId}
        onChange={handleChange}
        options={employees.map(e => ({ value: e._id, label: e.name }))}
        required
      />

      <Input
        label="Date"
        name="date"
        type="date"
        value={values.date}
        onChange={handleChange}
        required
      />

      <Input
        label="Distance (km)"
        name="distance"
        type="number"
        value={values.distance}
        onChange={handleChange}
        required
      />

      <Input
        label="Duration (minutes)"
        name="duration"
        type="number"
        value={values.duration}
        onChange={handleChange}
      />

      <Input
        label="Cost (₹)"
        name="cost"
        type="number"
        value={values.cost}
        onChange={handleChange}
      />

      <Input
        label="Incentive (₹)"
        name="incentive"
        type="number"
        value={values.incentive}
        onChange={handleChange}
      />

      <Input
        label="Remarks"
        name="remarks"
        value={values.remarks}
        onChange={handleChange}
      />

      <div className="form-actions">
        <Button type="submit" loading={isSubmitting}>
          {trip ? 'Update Trip' : 'Create Trip'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
