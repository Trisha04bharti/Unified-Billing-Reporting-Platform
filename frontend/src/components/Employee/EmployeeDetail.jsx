import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useNotification } from '../../hooks/useNotification';
import Card from '../Common/Card';
import LoadingSpinner from '../Common/LoadingSpinner';
import Button from '../Common/Button';
import ConfirmDialog from '../Common/ConfirmDialog';
import StatCard from '../Dashboard/StatCard';
import '../../styles/detail.css';

export default function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const { success, error: errorNotify } = useNotification();

  useEffect(() => {
    loadEmployee();
  }, [id]);

  const loadEmployee = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getEmployeeById(id);
      setEmployee(data);
    } catch (err) {
      errorNotify('Error loading employee details');
      navigate('/employees');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await employeeService.deleteEmployee(id);
      success('Employee deleted successfully');
      navigate('/employees');
    } catch (err) {
      errorNotify('Error deleting employee');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!employee) return <div>Employee not found</div>;

  return (
    <div className="detail-container">
      <div className="detail-header">
        <button onClick={() => navigate('/employees')} className="back-btn">
          <ArrowLeft size={20} /> Back
        </button>
        <h1>Employee Details</h1>
        <div className="detail-actions">
          <Button
            onClick={() => navigate(`/employees/${id}/edit`)}
            variant="primary"
          >
            <Edit size={18} /> Edit
          </Button>
          <Button
            onClick={() => setShowConfirm(true)}
            variant="danger"
          >
            <Trash2 size={18} /> Delete
          </Button>
        </div>
      </div>

      <div className="detail-grid">
        <Card title="Basic Information">
          <div className="info-group">
            <label>Name:</label>
            <p>{employee.name}</p>
          </div>
          <div className="info-group">
            <label>Employee Code:</label>
            <p>{employee.employeeCode}</p>
          </div>
          <div className="info-group">
            <label>Department:</label>
            <p>{employee.department || 'N/A'}</p>
          </div>
          <div className="info-group">
            <label>Status:</label>
            <p>
              <span className={`badge ${employee.isActive ? 'badge-success' : 'badge-danger'}`}>
                {employee.isActive ? 'Active' : 'Inactive'}
              </span>
            </p>
          </div>
        </Card>

        <Card title="Performance">
          <div className="stats-grid">
            <StatCard
              label="Total Trips"
              value={employee.totalTrips}
              color="blue"
            />
            <StatCard
              label="Incentives Earned"
              value={`₹${(employee.incentivesEarned || 0).toLocaleString()}`}
              color="green"
            />
            <StatCard
              label="Total Distance"
              value={`${(employee.totalDistance || 0).toLocaleString()} km`}
              color="purple"
            />
          </div>
        </Card>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employee.name}?`}
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
        isDangerous
      />
    </div>
  );
}
