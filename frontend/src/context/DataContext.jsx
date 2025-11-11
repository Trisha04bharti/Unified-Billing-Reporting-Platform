import { createContext, useState, useCallback } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [clients, setClients] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateClients = useCallback((newClients) => {
    setClients(newClients);
  }, []);

  const updateVendors = useCallback((newVendors) => {
    setVendors(newVendors);
  }, []);

  const updateEmployees = useCallback((newEmployees) => {
    setEmployees(newEmployees);
  }, []);

  const updateTrips = useCallback((newTrips) => {
    setTrips(newTrips);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    clients,
    vendors,
    employees,
    trips,
    loading,
    error,
    setLoading,
    setError,
    updateClients,
    updateVendors,
    updateEmployees,
    updateTrips,
    clearError
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export default DataContext;
