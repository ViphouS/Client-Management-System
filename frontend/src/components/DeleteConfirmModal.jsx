import React from 'react';

const DeleteConfirmModal = ({ sponsor, onConfirm, onCancel, isOpen }) => {
  if (!isOpen || !sponsor) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-4">Confirm Delete</h3>
        <p className="py-4">
          Are you sure you want to delete the sponsor <strong>{sponsor.company_name}</strong>?
        </p>
        <p className="text-sm text-gray-500">This action cannot be undone.</p>
        
        <div className="modal-action">
          <button className="btn bg-[#52565E] hover:bg-[#3d4046] text-white border-0" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn bg-[#F85A40] hover:bg-[#E04930] text-white border-0" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onCancel}></div>
    </div>
  );
};

export default DeleteConfirmModal;
