import { Edit, Trash2, Award } from 'lucide-react';
import Button from '../Common/Button';
import Badge from '../Common/Badge';
import '../../styles/cards.css';

export default function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <div className="employee-card card">
      <div className="card-header">
        <h3>{employee.name}</h3>
        <Badge variant={employee.isActive ? 'success' : 'danger'}>
          {employee.isActive ? 'Active' : 'Inactive'}
        </Badge>
      </div>

      <div className="card-body">
        <div className="info-row">
          <span className="label">Code:</span>
          <span className="value">{employee.employeeCode}</span>
        </div>
        <div className="info-row">
          <span className="label">Department:</span>
          <span className="value">{employee.department || 'N/A'}</span>
        </div>
        <div className="info-row">
          <span className="label">Trips:</span>
          <span className="value">{employee.totalTrips}</span>
        </div>
        <div className="info-row">
          <span className="label">Incentives:</span>
          <span className="value">₹{(employee.incentivesEarned || 0).toLocaleString()}</span>
        </div>
      </div>

      <div className="card-footer">
        <Button
          size="sm"
          variant="primary"
          onClick={() => onEdit(employee)}
        >
          <Edit size={16} /> Edit
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() => onDelete(employee)}
        >
          <Trash2 size={16} /> Delete
        </Button>
      </div>
    </div>
  );
}
