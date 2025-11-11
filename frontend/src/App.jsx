import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { NotificationProvider } from './context/NotificationContext';

// Pages
import LoginPage from './components/Auth/LoginPage';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import MainLayout from './components/Layout/MainLayout';

// Dashboard Pages
import AdminDashboard from './components/Dashboard/AdminDashboard';
import VendorDashboard from './pages/VendorDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';

// CRUD Pages
import ClientList from './components/Client/ClientList';
import VendorList from './components/Vendor/VendorList';
import EmployeeList from './components/Employee/EmployeeList';
import TripList from './components/Trip/TripList';

// Other Pages
import NotFoundPage from './pages/NotFound';
import './styles/index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <NotificationProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginPage />} />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute requiredRole={['admin']}>
                    <MainLayout>
                      <AdminDashboard />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/clients"
                element={
                  <ProtectedRoute requiredRole={['admin']}>
                    <MainLayout>
                      <ClientList />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/vendors"
                element={
                  <ProtectedRoute requiredRole={['admin']}>
                    <MainLayout>
                      <VendorList />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/employees"
                element={
                  <ProtectedRoute requiredRole={['admin']}>
                    <MainLayout>
                      <EmployeeList />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              <Route
                path="/trips"
                element={
                  <ProtectedRoute requiredRole={['admin']}>
                    <MainLayout>
                      <TripList />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              {/* Vendor Routes */}
              <Route
                path="/vendor/dashboard"
                element={
                  <ProtectedRoute requiredRole={['vendor']}>
                    <MainLayout>
                      <VendorDashboard />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              {/* Employee Routes */}
              <Route
                path="/employee/dashboard"
                element={
                  <ProtectedRoute requiredRole={['employee']}>
                    <MainLayout>
                      <EmployeeDashboard />
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              {/* Redirect root to appropriate dashboard */}
              <Route path="/" element={<Navigate to="/login" />} />

              {/* 404 Page */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </NotificationProvider>
        </DataProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
