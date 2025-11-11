import { Award, MapPin, TrendingUp, Users } from 'lucide-react';
import StatCard from '../Dashboard/StatCard';

export default function EmployeeStats({ employees = [] }) {
  const totalEmployees = employees.length;
  const totalTrips = employees.reduce((sum, e) => sum + (e.totalTrips || 0), 0);
  const totalIncentives = employees.reduce((sum, e) => sum + (e.incentivesEarned || 0), 0);
  const totalDistance = employees.reduce((sum, e) => sum + (e.totalDistance || 0), 0);

  return (
    <div className="stats-grid">
      <StatCard
        icon={<Users size={24} />}
        label="Total Employees"
        value={totalEmployees}
        color="blue"
      />
      <StatCard
        icon={<MapPin size={24} />}
        label="Total Trips"
        value={totalTrips}
        color="green"
      />
      <StatCard
        icon={<Award size={24} />}
        label="Total Incentives"
        value={`₹${totalIncentives.toLocaleString()}`}
        color="purple"
      />
      <StatCard
        icon={<TrendingUp size={24} />}
        label="Total Distance"
        value={`${totalDistance.toLocaleString()} km`}
        color="orange"
      />
    </div>
  );
}
