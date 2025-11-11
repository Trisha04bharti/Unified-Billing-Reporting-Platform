import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { tripService } from '../../services/tripService';
import { useNotification } from '../../hooks/useNotification';
import Card from '../Common/Card';
import Table from '../Common/Table';
import Modal from '../Common/Modal';
import ConfirmDialog from '../Common/ConfirmDialog';
import Button from '../Common/Button';
import SearchBar from '../Common/SearchBar';
import Pagination from '../Common/Pagination';
import TripForm from './TripForm';
import LoadingSpinner from '../Common/LoadingSpinner';
import '../../styles/list.css';

export default function TripList() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [tripToDelete, setTripToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { success, error: errorNotify } = useNotification();

  useEffect(() => {
    loadTrips();
  }, [currentPage]);

  const loadTrips = async () => {
    try {
      setLoading(true);
      const data = await tripService.getAllTrips({
        page: currentPage,
        limit: 10
      });
      setTrips(data.trips || []);
      setTotalPages(data.pages || 1);
    } catch (err) {
      errorNotify(err.response?.data?.error || 'Error loading trips');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedTrip(null);
    setShowModal(true);
  };

  const handleEdit = (trip) => {
    setSelectedTrip(trip);
    setShowModal(true);
  };

  const handleDelete = (trip) => {
    setTripToDelete(trip);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await tripService.deleteTrip(tripToDelete._id);
      success('Trip deleted successfully');
      setTrips(trips.filter(t => t._id !== tripToDelete._id));
      setShowConfirm(false);
    } catch (err) {
      errorNotify('Error deleting trip');
    }
  };

  const columns = [
    {
      key: 'date',
      label: 'Date',
      render: (row) => new Date(row.date).toLocaleDateString('en-IN')
    },
    { key: 'distance', label: 'Distance (km)' },
    {
      key: 'cost',
      label: 'Cost',
      render: (row) => `₹${(row.cost || 0).toLocaleString()}`
    },
    {
      key: 'incentive',
      label: 'Incentive',
      render: (row) => `₹${(row.incentive || 0).toLocaleString()}`
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span className={`badge badge-${row.status}`}>
          {row.status}
        </span>
      )
    }
  ];

  return (
    <div className="list-container">
      <Card title="Trips Management">
        <div className="list-header">
          <Button onClick={handleAdd} variant="primary">
            <Plus size={18} /> Add Trip
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <Table
              columns={columns}
              data={trips}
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
        title={selectedTrip ? 'Edit Trip' : 'Add New Trip'}
      >
        <TripForm
          trip={selectedTrip}
          onSuccess={() => {
            setShowModal(false);
            loadTrips();
          }}
          onCancel={() => setShowModal(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Trip"
        message="Delete this trip?"
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
        isDangerous
      />
    </div>
  );
}
