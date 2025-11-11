import Table from '../Common/Table';

export default function EmployeeTable({ employees, onEdit, onDelete }) {
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'employeeCode', label: 'Code' },
    { key: 'department', label: 'Department' },
    { key: 'totalTrips', label: 'Trips' },
    {
      key: 'incentivesEarned',
      label: 'Incentives',
      render: (row) => `₹${(row.incentivesEarned || 0).toLocaleString()}`
    },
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
    <Table
      columns={columns}
      data={employees}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
