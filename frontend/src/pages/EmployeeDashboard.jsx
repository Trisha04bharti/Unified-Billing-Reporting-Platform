import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Award, DollarSign, MapPin, TrendingUp } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { tripService } from '../services/tripService';
import Card from '../components/Common/Card';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import StatCard from '../components/Dashboard/StatCard';
import '../styles/dashboard.css';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalIncentives: 0,
    totalDistance: 0,
    averageIncentivePerTrip: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployeeData();
  }, [user?.employeeId]);

  const fetchEmployeeData = async () => {
    try {
      setLoading(true);

      if (!user?.employeeId) {
        setLoading(false);
        return;
      }

      // Get employee trips
      const tripsRes = await tripService.getAllTrips({
        employeeId: user.employeeId,
        limit: 1000
      });

      const trips = tripsRes.trips || [];
      const totalTrips = trips.length;
      const totalIncentives = trips.reduce((sum, t) => sum + (t.incentive || 0), 0);
      const totalDistance = trips.reduce((sum, t) => sum + t.distance, 0);

      setStats({
        totalTrips,
        totalIncentives,
        totalDistance,
        averageIncentivePerTrip: totalTrips > 0 ? totalIncentives / totalTrips : 0
      });

      // Create monthly data
      const monthlyMap = {};
      trips.forEach(trip => {
        const month = trip.date.substring(0, 7);
        if (!monthlyMap[month]) {
          monthlyMap[month] = { month, trips: 0, incentives: 0, distance: 0 };
        }
        monthlyMap[month].trips++;
        monthlyMap[month].incentives += trip.incentive || 0;
        monthlyMap[month].distance += trip.distance;
      });

      setMonthlyData(Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month)));
    } catch (error) {
      console.error('Error fetching employee data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="dashboard">
      <h1>Employee Dashboard - {user?.name}</h1>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <StatCard
          icon={<MapPin size={24} />}
          label="Total Trips"
          value={stats.totalTrips}
          color="blue"
        />
        <StatCard
          icon={<Award size={24} />}
          label="Total Incentives"
          value={`₹${(stats.totalIncentives || 0).toLocaleString()}`}
          color="green"
        />
        <StatCard
          icon={<TrendingUp size={24} />}
          label="Total Distance"
          value={`${(stats.totalDistance || 0).toLocaleString()} km`}
          color="purple"
        />
        <StatCard
          icon={<DollarSign size={24} />}
          label="Avg Incentive/Trip"
          value={`₹${(stats.averageIncentivePerTrip || 0).toFixed(2)}`}
          color="orange"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <Card title="Monthly Incentives Trend" className="chart-card">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="incentives" stroke="#82ca9d" name="Incentives (₹)" />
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
