import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../Common/Card';

export default function IncentiveChart({ data = [] }) {
  if (!data || data.length === 0) {
    return <Card title="Incentive Chart">No data available</Card>;
  }

  return (
    <Card title="Incentive Distribution by Employee">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="incentives" fill="#4caf50" name="Incentives (₹)" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
