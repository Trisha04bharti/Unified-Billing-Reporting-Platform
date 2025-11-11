import api from './api.js';

export const reportService = {
  getClientBillingReport: async (params = {}) => {
    const { data } = await api.get('/reports/client-billing', { params });
    return data;
  },

  getVendorBillingReport: async (vendorId, params = {}) => {
    const { data } = await api.get(`/reports/vendor-billing/${vendorId}`, { params });
    return data;
  },

  getEmployeeIncentiveReport: async (employeeId, params = {}) => {
    const { data } = await api.get(`/reports/employee-incentives/${employeeId}`, { params });
    return data;
  },

  getMonthlyAnalytics: async (params = {}) => {
    const { data } = await api.get('/reports/monthly-analytics', { params });
    return data;
  },

  exportReport: async (params = {}) => {
    const { data } = await api.get('/reports/export', { params });
    return data;
  }
};
