import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { vendorService } from '../../services/vendorService';
import { useNotification } from '../../hooks/useNotification';
import Card from '../Common/Card';
import Table from '../Common/Table';
import Modal from '../Common/Modal';
import ConfirmDialog from '../Common/ConfirmDialog';
import Button from '../Common/Button';
import SearchBar from '../Common/SearchBar';
import Pagination from '../Common/Pagination';
import VendorForm from './VendorForm';
import LoadingSpinner from '../Common/LoadingSpinner';
import '../../styles/list.css';

export default function VendorList() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [vendorToDelete, setVendorToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { success, error: errorNotify } = useNotification();

  useEffect(() => {
    loadVendors();
  }, [currentPage]);

  const loadVendors = async () => {
    try {
      setLoading(true);
      const data = await vendorService.getAllVendors({
        page: currentPage,
        limit: 10
      });
      setVendors(data.vendors || []);
      setTotalPages(data.pages || 1);
    } catch (err) {
      errorNotify(err.response?.data?.error || 'Error loading vendors');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedVendor(null);
    setShowModal(true);
  };

  const handleEdit = (vendor) => {
    setSelectedVendor(vendor);
    setShowModal(true);
  };

  const handleDelete = (vendor) => {
    setVendorToDelete(vendor);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await vendorService.deleteVendor(vendorToDelete._id);
      success('Vendor deleted successfully');
      setVendors(vendors.filter(v => v._id !== vendorToDelete._id));
      setShowConfirm(false);
    } catch (err) {
      errorNotify('Error deleting vendor');
    }
  };

  const columns = [
    { key: 'name', label: 'Vendor Name' },
    { key: 'billingModel', label: 'Billing Model' },
    { key: 'totalTrips', label: 'Trips' },
    {
      key: 'totalRevenue',
      label: 'Revenue',
      render: (row) => `₹${(row.totalRevenue || 0).toLocaleString()}`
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
    <div className="list-container">
      <Card title="Vendors Management">
        <div className="list-header">
          <Button onClick={handleAdd} variant="primary">
            <Plus size={18} /> Add Vendor
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <Table
              columns={columns}
              data={vendors}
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
        title={selectedVendor ? 'Edit Vendor' : 'Add New Vendor'}
      >
        <VendorForm
          vendor={selectedVendor}
          onSuccess={() => {
            setShowModal(false);
            loadVendors();
          }}
          onCancel={() => setShowModal(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Vendor"
        message={`Delete ${vendorToDelete?.name}?`}
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
        isDangerous
      />
    </div>
  );
}
