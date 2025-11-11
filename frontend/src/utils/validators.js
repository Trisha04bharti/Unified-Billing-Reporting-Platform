export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone) => {
  const regex = /^[0-9]{10}$/;
  return regex.test(phone);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateRequired = (value) => {
  return value && value.trim() !== '';
};

export const validateNumber = (value) => {
  return !isNaN(value) && value >= 0;
};

export const validateClientForm = (data) => {
  const errors = {};

  if (!validateRequired(data.name)) {
    errors.name = 'Client name is required';
  }

  if (!validateEmail(data.contactEmail)) {
    errors.contactEmail = 'Valid email is required';
  }

  return errors;
};

export const validateVendorForm = (data) => {
  const errors = {};

  if (!validateRequired(data.name)) {
    errors.name = 'Vendor name is required';
  }

  if (!validateRequired(data.clientId)) {
    errors.clientId = 'Client is required';
  }

  if (!validateRequired(data.billingModel)) {
    errors.billingModel = 'Billing model is required';
  }

  return errors;
};

export const validateEmployeeForm = (data) => {
  const errors = {};

  if (!validateRequired(data.name)) {
    errors.name = 'Employee name is required';
  }

  if (!validateRequired(data.employeeCode)) {
    errors.employeeCode = 'Employee code is required';
  }

  if (!validateRequired(data.clientId)) {
    errors.clientId = 'Client is required';
  }

  return errors;
};

export const validateTripForm = (data) => {
  const errors = {};

  if (!validateRequired(data.clientId)) {
    errors.clientId = 'Client is required';
  }

  if (!validateRequired(data.vendorId)) {
    errors.vendorId = 'Vendor is required';
  }

  if (!validateRequired(data.employeeId)) {
    errors.employeeId = 'Employee is required';
  }

  if (!validateRequired(data.date)) {
    errors.date = 'Date is required';
  }

  if (!validateNumber(data.distance)) {
    errors.distance = 'Distance must be a positive number';
  }

  return errors;
};
