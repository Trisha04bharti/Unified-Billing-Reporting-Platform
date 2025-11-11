import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Truck, DollarSign, MapPin, TrendingUp } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { tripService } from '../services/tripService';
import { billingService } from '../services/billingService';
import Card from '../components/Common/Card';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import StatCard from '../components/Dashboard/StatCard';
import '../styles/dashboard.css';

export default function VendorDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalRevenue: 0,
    totalDistance: 0,
    upcomingBilling: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendorData();
  }, [user?.vendorId]);

  const fetchVendorData = async () => {
    try {
      setLoading(true);

      if (!user?.vendorId) {
        setLoading(false);
        return;
      }

      // Get vendor trips
      const tripsRes = await tripService.getAllTrips({
        vendorId: user.vendorId,
        limit: 1000
      });

      const trips = tripsRes.trips || [];
      const totalTrips = trips.length;
      const totalRevenue = trips.reduce((sum, t) => sum + (t.cost || 0), 0);
      const totalDistance = trips.reduce((sum, t) => sum + t.distance, 0);

      setStats({
        totalTrips,
        totalRevenue,
        totalDistance,
        upcomingBilling: totalRevenue * 0.1 // 10% of revenue
      });

      // Create monthly data
      const monthlyMap = {};
      trips.forEach(trip => {
        const month = trip.date.substring(0, 7);
        if (!monthlyMap[month]) {
          monthlyMap[month] = { month, trips: 0, revenue: 0, distance: 0 };
        }
        monthlyMap[month].trips++;
        monthlyMap[month].revenue += trip.cost || 0;
        monthlyMap[month].distance += trip.distance;
      });

      setMonthlyData(Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month)));
    } catch (error) {
      console.error('Error fetching vendor data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="dashboard">
      <h1>Vendor Dashboard - {user?.name}</h1>

      {/* Statistics Cards */}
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
          icon={<MapPin size={24} />}
          label="Total Distance"
          value={`${(stats.totalDistance || 0).toLocaleString()} km`}
          color="purple"
        />
        <StatCard
          icon={<TrendingUp size={24} />}
          label="Upcoming Billing"
          value={`₹${(stats.upcomingBilling || 0).toLocaleString()}`}
          color="orange"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <Card title="Monthly Revenue Trend" className="chart-card">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#82ca9d" name="Revenue (₹)" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Trips & Distance by Month" className="chart-card">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="trips" fill="#8884d8" name="Trips" />
              <Bar dataKey="distance" fill="#82ca9d" name="Distance (km)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
