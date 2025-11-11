import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { clientService } from '../../services/clientService';
import Card from '../Common/Card';
import Table from '../Common/Table';
import Modal from '../Common/Modal';
import ConfirmDialog from '../Common/ConfirmDialog';
import Button from '../Common/Button';
import SearchBar from '../Common/SearchBar';
import ClientForm from './ClientForm';
import '../../styles/list.css';

export default function ClientList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadClients();
  }, [searchTerm]);

  const loadClients = async () => {
    try {
      setLoading(true);
      const data = await clientService.getAllClients({
        search: searchTerm,
        limit: 100
      });
      setClients(data.clients || data);
    } catch (error) {
      console.error('Error loading clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedClient(null);
    setShowModal(true);
  };

  const handleEdit = (client) => {
    setSelectedClient(client);
    setShowModal(true);
  };

  const handleDelete = (client) => {
    setClientToDelete(client);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await clientService.deleteClient(clientToDelete._id);
      setClients(clients.filter(c => c._id !== clientToDelete._id));
      setShowConfirm(false);
    } catch (error) {
      console.error('Error deleting:', error);
    }
  };

  const columns = [
    { key: 'name', label: 'Client Name' },
    { key: 'contactEmail', label: 'Email' },
    { key: 'activeVendors', label: 'Vendors' },
    { key: 'totalEmployees', label: 'Employees' }
  ];

  return (
    <div className="list-container">
      <Card title="Clients Management">
        <div className="list-header">
          <SearchBar onSearch={setSearchTerm} placeholder="Search clients..." />
          <Button onClick={handleAdd} variant="primary">
            <Plus size={18} /> Add Client
          </Button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <Table
            columns={columns}
            data={clients}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Client Form">
        <ClientForm
          client={selectedClient}
          onSuccess={() => {
            setShowModal(false);
            loadClients();
          }}
          onCancel={() => setShowModal(false)}
        />
      </Modal>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Client"
        message={`Delete ${clientToDelete?.name}?`}
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
        isDangerous
      />
    </div>
  );
}
