import api from './api.js';

export const employeeService = {
  getAllEmployees: async (params = {}) => {
    const { data } = await api.get('/employees', { params });
    return data;
  },

  getEmployeeById: async (id) => {
    const { data } = await api.get(`/employees/${id}`);
    return data;
  },

  createEmployee: async (employeeData) => {
    const { data } = await api.post('/employees', employeeData);
    return data;
  },

  updateEmployee: async (id, employeeData) => {
    const { data } = await api.put(`/employees/${id}`, employeeData);
    return data;
  },

  deleteEmployee: async (id) => {
    const { data } = await api.delete(`/employees/${id}`);
    return data;
  },

  getEmployeeIncentives: async (id) => {
    const { data } = await api.get(`/employees/${id}/incentives`);
    return data;
  }
};
