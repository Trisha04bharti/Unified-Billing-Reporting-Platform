import { useEffect, useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Truck, DollarSign, Users, TrendingUp, Package } from 'lucide-react';
import { tripService } from '../services/tripService';
import { reportService } from '../services/reportService';
import { clientService } from '../services/clientService';
import { vendorService } from '../services/vendorService';
import Card from '../components/Common/Card';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import StatCard from '../components/Dashboard/StatCard';
import '../styles/dashboard.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalRevenue: 0,
    totalDistance: 0,
    totalIncentives: 0,
    activeVendors: 0,
    activeClients: 0,
    activeEmployees: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [vendorData, setVendorData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 30)),
    endDate: new Date()
  });

  useEffect(() => {
    fetchDashboardData();
  }, [dateRange]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Get trip statistics
      const statsRes = await tripService.getTripStats({
        startDate: dateRange.startDate.toISOString().split('T'),
        endDate: dateRange.endDate.toISOString().split('T')
      });

      // Get monthly analytics
      const analyticsRes = await reportService.getMonthlyAnalytics({
        startDate: dateRange.startDate.toISOString().split('T'),
        endDate: dateRange.endDate.toISOString().split('T')
      });

      // Get clients
      const clientsRes = await clientService.getAllClients({ limit: 1 });

      // Get vendors
      const vendorsRes = await vendorService.getAllVendors({ limit: 1 });

      setStats({
        ...statsRes,
        activeVendors: vendorsRes.total || 0,
        activeClients: clientsRes.total || 0
      });

      setMonthlyData(analyticsRes || []);

      // Simulate vendor performance data
      setVendorData((vendorsRes.vendors || []).slice(0, 5).map((v, idx) => ({
        name: v.name,
        trips: Math.floor(Math.random() * 50),
        revenue: Math.floor(Math.random() * 50000)
      })));
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (type, date) => {
    setDateRange(prev => ({
      ...prev,
      [type]: new Date(date)
    }));
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="date-filters">
          <input
            type="date"
            value={dateRange.startDate.toISOString().split('T')}
            onChange={(e) => handleDateChange('startDate', e.target.value)}
            className="date-input"
          />
          <span>to</span>
          <input
            type="date"
            value={dateRange.endDate.toISOString().split('T')}
            onChange={(e) => handleDateChange('endDate', e.target.value)}
            className="date-input"
          />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          icon={<Truck size={24} />}
          label="Total Trips"
          value={stats.totalTrips}
          color="blue"
          trend="+12%"
        />
        <StatCard
          icon={<DollarSign size={24} />}
          label="Total Revenue"
          value={`₹${(stats.totalRevenue || 0).toLocaleString()}`}
          color="green"
          trend="+8%"
        />
        <StatCard
          icon={<TrendingUp size={24} />}
          label="Total Distance"
          value={`${(stats.totalDistance || 0).toLocaleString()} km`}
          color="purple"
          trend="+5%"
        />
        <StatCard
          icon={<Package size={24} />}
          label="Total Incentives"
          value={`₹${(stats.totalIncentives || 0).toLocaleString()}`}
          color="orange"
          trend="+3%"
        />
      </div>

      {/* Additional Stats */}
      <div className="stats-grid">
        <StatCard
          icon={<Users size={24} />}
          label="Active Clients"
          value={stats.activeClients}
          color="blue"
        />
        <StatCard
          icon={<Truck size={24} />}
          label="Active Vendors"
          value={stats.activeVendors}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Monthly Trends */}
        <Card title="Monthly Trends" className="chart-card">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="trips"
                stroke="#8884d8"
                name="Trips"
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#82ca9d"
                name="Revenue (₹)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Vendor Performance */}
        <Card title="Vendor Performance" className="chart-card">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vendorData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="trips" fill="#8884d8" name="Trips" />
              <Bar dataKey="revenue" fill="#82ca9d" name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Revenue Distribution */}
        <Card title="Revenue by Category" className="chart-card">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Package Billing', value: 40 },
                  { name: 'Trip-Based', value: 35 },
                  { name: 'Hybrid', value: 25 }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                <Cell fill="#8884d8" />
                <Cell fill="#82ca9d" />
                <Cell fill="#ffc658" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
