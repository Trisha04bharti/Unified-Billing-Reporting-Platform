export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(value || 0);
};

export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-IN');
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleString('en-IN');
};

export const formatDistance = (km) => {
  return `${(km || 0).toFixed(2)} km`;
};

export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => word)
    .join('')
    .toUpperCase();
};

export const getRoleColor = (role) => {
  const colors = {
    admin: '#f44336',
    vendor: '#2196f3',
    employee: '#4caf50'
  };
  return colors[role] || '#999';
};

export const getStatusColor = (status) => {
  const colors = {
    pending: '#ff9800',
    completed: '#4caf50',
    cancelled: '#f44336',
    approved: '#2196f3',
    paid: '#4caf50'
  };
  return colors[status] || '#999';
};

export const truncate = (text, length = 50) => {
  if (!text || text.length <= length) return text;
  return text.substring(0, length) + '...';
};

export const capitalizeFirstLetter = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};
