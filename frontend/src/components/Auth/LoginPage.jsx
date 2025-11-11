import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/authService';
import Button from '../Common/Button';
import Input from '../Common/Input';
import ErrorMessage from '../Common/ErrorMessage';
import '../../styles/forms.css';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authService.login(formData);
      login(response.user, response.token);
      
      const dashboardRoutes = {
        admin: '/admin/dashboard',
        vendor: '/vendor/dashboard',
        employee: '/employee/dashboard'
      };
      navigate(dashboardRoutes[response.user.role] || '/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Unified Billing Platform</h1>
        <p>Multi-role Transportation Billing System</p>

        <ErrorMessage message={error} onClose={() => setError('')} />

        <form onSubmit={handleLogin}>
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="admin@moveinSync.com"
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••"
            required
          />

          <Button
            type="submit"
            loading={loading}
            className="btn-block"
          >
            Login
          </Button>
        </form>

        <div className="demo-credentials">
          <h3>Demo Credentials</h3>
          <div>
            <strong>Admin:</strong>
            <p>admin@moveinSync.com / admin123</p>
          </div>
          <div>
            <strong>Vendor:</strong>
            <p>vendor1@transport.com / vendor123</p>
          </div>
          <div>
            <strong>Employee:</strong>
            <p>employee1@client.com / emp123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
