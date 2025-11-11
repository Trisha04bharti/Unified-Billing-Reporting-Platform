import api from './api.js';

export const billingService = {
  calculateVendorBilling: async (vendorId, startDate, endDate) => {
    const { data } = await api.post('/billing/calculate', {
      vendorId,
      startDate,
      endDate
    });
    return data;
  },

  getBillingHistory: async (vendorId, params = {}) => {
    const { data } = await api.get(`/billing/history/${vendorId}`, { params });
    return data;
  },

  getBillingSummary: async (clientId) => {
    const { data } = await api.get(`/billing/summary/${clientId}`);
    return data;
  }
};
