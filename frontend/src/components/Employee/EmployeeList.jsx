import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { employeeService } from '../../services/employeeService';
import { useNotification } from '../../hooks/useNotification';
import Card from '../Common/Card';
import Table from '../Common/Table';
import Modal from '../Common/Modal';
import ConfirmDialog from '../Common/ConfirmDialog';
import Button from '../Common/Button';
import SearchBar from '../Common/SearchBar';
import Pagination from '../Common/Pagination';
import EmployeeForm from './EmployeeForm';
import LoadingSpinner from '../Common/LoadingSpinner';
import '../../styles/list.css';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { success, error: errorNotify } = useNotification();

  useEffect(() => {
    loadEmployees();
  }, [searchTerm, currentPage]);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees({
        search: searchTerm,
        page: currentPage,
        limit: 10
      });
      setEmployees(data.employees || []);
      setTotalPages(data.pages || 1);
    } catch (err) {
      errorNotify(err.response?.data?.error || 'Error loading employees');
      console.error('Error loading employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedEmployee(null);
    setShowModal(true);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const handleDelete = (employee) => {
    setEmployeeToDelete(employee);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await employeeService.deleteEmployee(employeeToDelete._id);
      success('Employee deleted successfully');
      setEmployees(employees.filter(e => e._id !== employeeToDelete._id));
      setShowConfirm(false);
    } catch (err) {
      errorNotify('Error deleting employee');
      console.error('Error deleting:', err);
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'employeeCode', label: 'Employee Code' },
    { key: 'department', label: 'Department' },
    { key: 'totalTrips', label: 'Trips' },
    { key: 'incentivesEarned', label: 'Incentives (₹)' },
    {
      key: 'isActive',
      label: 'Status',
      render: (row) => (
        <span className={`badge ${row.isActive ? 'badge-success' : 'badge-danger'}`}>
          {row.isActive ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  return (
    <div className="list-container">
      <Card title="Employees Management">
        <div className="list-header">
          <SearchBar onSearch={setSearchTerm} placeholder="Search employees..." />
          <Button onClick={handleAdd} variant="primary">
            <Plus size={18} /> Add Employee
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <Table
              columns={columns}
              data={employees}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={selectedEmployee ? 'Edit Employee' : 'Add New Employee'}
      >
        <EmployeeForm
          employee={selectedEmployee}
          onSuccess={() => {
            setShowModal(false);
            loadEmployees();
          }}
          onCancel={() => setShowModal(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employeeToDelete?.name}?`}
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
        isDangerous
      />
    </div>
  );
}
