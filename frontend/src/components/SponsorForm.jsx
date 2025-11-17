import React, { useState, useEffect } from 'react';

const SPONSOR_TYPES = ['Venue', 'Media', 'School', 'Cash', 'NGO', 'Corporate', 'Transportation', 'Booth'];
const STATUSES = ['Contacted', 'Presented', 'Confirmed', 'Rejected', 'Signed'];

const SponsorForm = ({ sponsor, onSubmit, onCancel, isOpen }) => {
  const [formData, setFormData] = useState({
    company_name: '',
    sponsor_type: '',
    contact_person: '',
    position: '',
    phone: '',
    email: '',
    telegram: '',
    linkedin: '',
    status: '',
    responsible_by: '',
    remark: ''
  });

  useEffect(() => {
    if (sponsor) {
      setFormData(sponsor);
    } else {
      setFormData({
        company_name: '',
        sponsor_type: '',
        contact_person: '',
        position: '',
        phone: '',
        email: '',
        telegram: '',
        linkedin: '',
        status: '',
        responsible_by: '',
        remark: ''
      });
    }
  }, [sponsor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-4xl">
        <h3 className="font-bold text-2xl mb-6">
          {sponsor ? 'Edit Sponsor' : 'Add New Sponsor'}
        </h3>
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Company Name */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Company/Institution Name <span className="text-error">*</span></span>
              </label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {/* Sponsor Type */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Sponsor Type <span className="text-error">*</span></span>
              </label>
              <select
                name="sponsor_type"
                value={formData.sponsor_type}
                onChange={handleChange}
                className="select select-bordered"
                required
              >
                <option value="">Select Type</option>
                {SPONSOR_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Contact Person */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Key Contact Person <span className="text-error">*</span></span>
              </label>
              <input
                type="text"
                name="contact_person"
                value={formData.contact_person}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {/* Position */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Position</span>
              </label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="input input-bordered"
              />
            </div>

            {/* Phone */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Phone</span>
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input input-bordered"
              />
            </div>

            {/* Email */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input input-bordered"
              />
            </div>

            {/* Telegram */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Telegram</span>
              </label>
              <input
                type="text"
                name="telegram"
                value={formData.telegram}
                onChange={handleChange}
                className="input input-bordered"
                placeholder="@username"
              />
            </div>

            {/* LinkedIn */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">LinkedIn</span>
              </label>
              <input
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                className="input input-bordered"
                placeholder="https://linkedin.com/in/..."
              />
            </div>

            {/* Status */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Status <span className="text-error">*</span></span>
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="select select-bordered"
                required
              >
                <option value="">Select Status</option>
                {STATUSES.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Responsible By */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Responsible By <span className="text-error">*</span></span>
              </label>
              <input
                type="text"
                name="responsible_by"
                value={formData.responsible_by}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {/* Remark */}
            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text font-semibold">Remark</span>
              </label>
              <textarea
                name="remark"
                value={formData.remark}
                onChange={handleChange}
                className="textarea textarea-bordered h-24"
                placeholder="Additional notes or comments..."
              />
            </div>
          </div>

          <div className="modal-action">
            <button type="button" className="btn bg-[#52565E] hover:bg-[#3d4046] text-white border-0" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn bg-[#037EF3] hover:bg-[#026AC9] text-white border-0">
              {sponsor ? 'Update Sponsor' : 'Add Sponsor'}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onCancel}></div>
    </div>
  );
};

export default SponsorForm;
