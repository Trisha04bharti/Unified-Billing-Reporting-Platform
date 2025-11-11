import { useEffect, useState } from 'react';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Truck, DollarSign, Users, TrendingUp } from 'lucide-react';
import { tripService } from '../../services/tripService';
import { reportService } from '../../services/reportService';
import Card from '../Common/Card';
import LoadingSpinner from '../Common/LoadingSpinner';
import StatCard from './StatCard';
import '../../styles/dashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalRevenue: 0,
    totalDistance: 0,
    activeVendors: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, analyticsRes] = await Promise.all([
        tripService.getTripStats(),
        reportService.getMonthlyAnalytics()
      ]);
      setStats(statsRes);
      setMonthlyData(analyticsRes);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      <div className="stats-grid">
        <StatCard
          icon={<Truck size={24} />}
          label="Total Trips"
          value={stats.totalTrips}
          color="blue"
        />
        <StatCard
          icon={<DollarSign size={24} />}
          label="Total Revenue"
          value={`₹${(stats.totalRevenue || 0).toLocaleString()}`}
          color="green"
        />
        <StatCard
          icon={<TrendingUp size={24} />}
          label="Total Distance"
          value={`${(stats.totalDistance || 0).toLocaleString()} km`}
          color="purple"
        />
        <StatCard
          icon={<Users size={24} />}
          label="Active Vendors"
          value={stats.activeVendors}
          color="orange"
        />
      </div>

      <Card title="Monthly Trends">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="trips" stroke="#8884d8" name="Trips" />
            <Line type="monotone" dataKey="revenue" stroke="#82ca9d" name="Revenue" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
