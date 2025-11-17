import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SponsorTable from './components/SponsorTable';
import SponsorForm from './components/SponsorForm';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Toast from './components/Toast';
import { sponsorsAPI } from './services/api';
import { FiPlus, FiDownload, FiSearch } from 'react-icons/fi';

function App() {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedSponsor, setSelectedSponsor] = useState(null);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'info' });

  // Fetch sponsors
  const fetchSponsors = async () => {
    try {
      setLoading(true);
      const response = await sponsorsAPI.getAll({
        search: searchTerm,
        sortBy,
        order: sortOrder
      });
      setSponsors(response.data.data);
    } catch (error) {
      console.error('Error fetching sponsors:', error);
      showToast('Error fetching sponsors', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSponsors();
  }, [searchTerm, sortBy, sortOrder]);

  // Show toast notification
  const showToast = (message, type = 'info') => {
    setToast({ isVisible: true, message, type });
  };

  // Handle sorting
  const handleSort = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  // Handle add new sponsor
  const handleAddNew = () => {
    setSelectedSponsor(null);
    setIsFormOpen(true);
  };

  // Handle edit sponsor
  const handleEdit = (sponsor) => {
    setSelectedSponsor(sponsor);
    setIsFormOpen(true);
  };

  // Handle delete sponsor
  const handleDelete = (sponsor) => {
    setSelectedSponsor(sponsor);
    setIsDeleteModalOpen(true);
  };

  // Handle form submit
  const handleFormSubmit = async (formData) => {
    try {
      if (selectedSponsor) {
        // Update existing sponsor
        await sponsorsAPI.update(selectedSponsor.id, formData);
        showToast('Sponsor updated successfully', 'success');
      } else {
        // Create new sponsor
        await sponsorsAPI.create(formData);
        showToast('Sponsor added successfully', 'success');
      }
      setIsFormOpen(false);
      fetchSponsors();
    } catch (error) {
      console.error('Error saving sponsor:', error);
      showToast('Error saving sponsor', 'error');
    }
  };

  // Handle delete confirm
  const handleDeleteConfirm = async () => {
    try {
      await sponsorsAPI.delete(selectedSponsor.id);
      showToast('Sponsor deleted successfully', 'success');
      setIsDeleteModalOpen(false);
      fetchSponsors();
    } catch (error) {
      console.error('Error deleting sponsor:', error);
      showToast('Error deleting sponsor', 'error');
    }
  };

  // Handle export to Excel
  const handleExport = async () => {
    try {
      const response = await sponsorsAPI.export();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
      link.setAttribute('download', `sponsors_export_${date}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Sponsors exported successfully', 'success');
    } catch (error) {
      console.error('Error exporting sponsors:', error);
      showToast('Error exporting sponsors', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header Row with Search and Actions */}
        <div className="flex items-center justify-between gap-4 mb-6">
          {/* Left: Title and Total */}
          <div className="flex-shrink-0">
            <h2 className="text-2xl font-bold">Sponsor Management</h2>
            <p className="text-sm text-gray-500">Total Sponsors: {sponsors.length}</p>
          </div>
          
          {/* Center: Search Bar */}
          <div className="flex-grow max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by company name..."
                className="input input-bordered w-full pl-10 input-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          
          {/* Right: Action Buttons */}
          <div className="flex gap-3 flex-shrink-0">
            <button className="btn btn-sm bg-[#037EF3] hover:bg-[#026AC9] text-white border-0 gap-2" onClick={handleAddNew}>
              <FiPlus /> Add New Sponsor
            </button>
            <button className="btn btn-sm bg-[#00c16e] hover:bg-[#00a85d] text-white border-0 gap-2" onClick={handleExport}>
              <FiDownload /> Export to Excel
            </button>
          </div>
        </div>

        {/* Sponsors Table */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <SponsorTable
            sponsors={sponsors}
            onEdit={handleEdit}
            onDelete={handleDelete}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
          />
        )}
      </main>

      {/* Sponsor Form Modal */}
      <SponsorForm
        sponsor={selectedSponsor}
        onSubmit={handleFormSubmit}
        onCancel={() => setIsFormOpen(false)}
        isOpen={isFormOpen}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        sponsor={selectedSponsor}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
        isOpen={isDeleteModalOpen}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
}

export default App;
