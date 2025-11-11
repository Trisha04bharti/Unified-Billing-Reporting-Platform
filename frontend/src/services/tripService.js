import api from './api.js';

export const tripService = {
  getAllTrips: async (params = {}) => {
    const { data } = await api.get('/trips', { params });
    return data;
  },

  getTripById: async (id) => {
    const { data } = await api.get(`/trips/${id}`);
    return data;
  },

  createTrip: async (tripData) => {
    const { data } = await api.post('/trips', tripData);
    return data;
  },

  updateTrip: async (id, tripData) => {
    const { data } = await api.put(`/trips/${id}`, tripData);
    return data;
  },

  deleteTrip: async (id) => {
    const { data } = await api.delete(`/trips/${id}`);
    return data;
  },

  getTripStats: async (params = {}) => {
    const { data } = await api.get('/trips/stats', { params });
    return data;
  }
};
