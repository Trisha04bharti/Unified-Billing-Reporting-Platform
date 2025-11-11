import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { employeeService } from '../../services/employeeService';
import { useNotification } from '../../hooks/useNotification';
import Card from '../Common/Card';
import LoadingSpinner from '../Common/LoadingSpinner';
import '../../styles/chart.css';

export default function IncentiveTracker({ employeeId }) {
  const [data, setData] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { error: errorNotify } = useNotification();

  useEffect(() => {
    loadIncentiveData();
  }, [employeeId]);

  const loadIncentiveData = async () => {
    try {
      setLoading(true);
      const response = await employeeService.getEmployeeIncentives(employeeId);
      setData(response);

      // Create mock monthly data
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const mockData = months.map(month => ({
        month,
        incentives: Math.floor(Math.random() * 5000),
        trips: Math.floor(Math.random() * 20)
      }));
      setMonthlyData(mockData);
    } catch (err) {
      errorNotify('Error loading incentive data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="incentive-tracker">
      <div className="incentive-summary">
        <Card title="Incentive Summary">
          <div className="summary-grid">
            <div className="summary-item">
              <label>Total Incentives</label>
              <p className="value">₹{(data?.incentivesEarned || 0).toLocaleString()}</p>
            </div>
            <div className="summary-item">
              <label>Total Trips</label>
              <p className="value">{data?.totalTrips || 0}</p>
            </div>
            <div className="summary-item">
              <label>Average per Trip</label>
              <p className="value">
                ₹{data?.totalTrips > 0 ? (data?.incentivesEarned / data?.totalTrips).toFixed(2) : 0}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Incentive Trend">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="incentives"
              stroke="#4caf50"
              name="Incentives (₹)"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
