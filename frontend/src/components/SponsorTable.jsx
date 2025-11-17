import React from 'react';
import { FiEdit2, FiTrash2, FiPhone, FiMail, FiMessageCircle, FiLinkedin, FiChevronUp, FiChevronDown } from 'react-icons/fi';

const getStatusColor = (status) => {
  const colors = {
    'Contacted': 'bg-[#0CB9C1] text-white',
    'Presented': 'bg-[#ffc845] text-[#52565E]',
    'Confirmed': 'bg-[#00c16e] text-white',
    'Rejected': 'bg-[#F85A40] text-white',
    'Signed': 'bg-[#7552CC] text-white'
  };
  return colors[status] || 'bg-gray-200 text-gray-800';
};

const getSponsorTypeColor = (type) => {
  const colors = {
    'Venue': 'bg-[#E3F2FD] text-[#037EF3] border-[#037EF3]',
    'Media': 'bg-[#E0F7F8] text-[#0CB9C1] border-[#0CB9C1]',
    'School': 'bg-[#F3E5F5] text-[#7552CC] border-[#7552CC]',
    'Cash': 'bg-[#E8F5E9] text-[#00c16e] border-[#00c16e]',
    'NGO': 'bg-[#FFF3E0] text-[#F48924] border-[#F48924]',
    'Corporate': 'bg-[#FCE4EC] text-[#F85A40] border-[#F85A40]',
    'Transportation': 'bg-[#FFF9C4] text-[#B8860B] border-[#B8860B]',
    'Booth': 'bg-[#F5F5F5] text-[#52565E] border-[#52565E]'
  };
  return colors[type] || 'bg-[#f5f5f5] text-[#52565E] border-[#e5e5e5]';
};

const SponsorTable = ({ sponsors, onEdit, onDelete, sortBy, sortOrder, onSort }) => {
  if (sponsors.length === 0) {
    return (
      <div className="card bg-base-100 shadow-md">
        <div className="card-body items-center text-center py-12">
          <p className="text-lg text-gray-500">No sponsors found</p>
          <p className="text-sm text-gray-400">Add your first sponsor to get started</p>
        </div>
      </div>
    );
  }

  const handleSort = (field) => {
    if (sortBy === field) {
      // Toggle order if clicking the same column
      onSort(field, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // Default to ascending when clicking a new column
      onSort(field, 'asc');
    }
  };

  const SortIcon = ({ field }) => {
    if (sortBy !== field) {
      return <FiChevronUp className="inline ml-1 opacity-30" />;
    }
    return sortOrder === 'asc' ? 
      <FiChevronUp className="inline ml-1 text-[#037EF3]" /> : 
      <FiChevronDown className="inline ml-1 text-[#037EF3]" />;
  };

  // Group sponsors by responsible person if sorting by responsible_by
  const isGroupedByResponsible = sortBy === 'responsible_by';
  const groupedSponsors = {};
  
  if (isGroupedByResponsible) {
    sponsors.forEach(sponsor => {
      const responsiblePerson = sponsor.responsible_by;
      if (!groupedSponsors[responsiblePerson]) {
        groupedSponsors[responsiblePerson] = [];
      }
      groupedSponsors[responsiblePerson].push(sponsor);
    });
  }

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead className="bg-base-200">
            <tr>
              <th 
                className="cursor-pointer hover:bg-base-300 select-none"
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center">
                  No.
                  <SortIcon field="id" />
                </div>
              </th>
              <th 
                className="cursor-pointer hover:bg-base-300 select-none"
                onClick={() => handleSort('company_name')}
              >
                <div className="flex items-center">
                  Company Name
                  <SortIcon field="company_name" />
                </div>
              </th>
              <th 
                className="cursor-pointer hover:bg-base-300 select-none"
                onClick={() => handleSort('sponsor_type')}
              >
                <div className="flex items-center">
                  Sponsor Type
                  <SortIcon field="sponsor_type" />
                </div>
              </th>
              <th 
                className="cursor-pointer hover:bg-base-300 select-none"
                onClick={() => handleSort('contact_person')}
              >
                <div className="flex items-center">
                  Contact Person
                  <SortIcon field="contact_person" />
                </div>
              </th>
              <th>Contact Methods</th>
              <th 
                className="cursor-pointer hover:bg-base-300 select-none"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center">
                  Status
                  <SortIcon field="status" />
                </div>
              </th>
              <th 
                className="cursor-pointer hover:bg-base-300 select-none"
                onClick={() => handleSort('responsible_by')}
              >
                <div className="flex items-center">
                  Responsible By
                  <SortIcon field="responsible_by" />
                </div>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isGroupedByResponsible ? (
              // Render grouped by responsible person
              Object.keys(groupedSponsors).sort((a, b) => {
                return sortOrder === 'asc' ? a.localeCompare(b) : b.localeCompare(a);
              }).map((responsiblePerson, groupIndex) => (
                <React.Fragment key={responsiblePerson}>
                  {/* Group Header Row */}
                  <tr className="bg-[#037EF3] bg-opacity-10">
                    <td colSpan="8" className="font-bold text-[#037EF3] py-3">
                      {responsiblePerson} ({groupedSponsors[responsiblePerson].length} sponsors)
                    </td>
                  </tr>
                  {/* Group Items */}
                  {groupedSponsors[responsiblePerson].map((sponsor, index) => (
                    <tr key={sponsor.id}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="font-semibold">{sponsor.company_name}</div>
                        {sponsor.remark && (
                          <div className="text-xs text-gray-500 truncate max-w-xs">
                            {sponsor.remark}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={`badge ${getSponsorTypeColor(sponsor.sponsor_type)}`}>{sponsor.sponsor_type}</span>
                      </td>
                      <td>
                        <div className="font-medium">{sponsor.contact_person}</div>
                        {sponsor.position && (
                          <div className="text-xs text-gray-500">{sponsor.position}</div>
                        )}
                      </td>
                      <td>
                        <div className="flex gap-2">
                          {sponsor.phone && (
                            <div className="tooltip" data-tip={sponsor.phone}>
                              <a
                                href={`tel:${sponsor.phone}`}
                                className="btn btn-ghost btn-xs"
                              >
                                <FiPhone />
                              </a>
                            </div>
                          )}
                          {sponsor.email && (
                            <div className="tooltip" data-tip={sponsor.email}>
                              <a
                                href={`mailto:${sponsor.email}`}
                                className="btn btn-ghost btn-xs"
                              >
                                <FiMail />
                              </a>
                            </div>
                          )}
                          {sponsor.telegram && (
                            <div className="tooltip" data-tip={sponsor.telegram}>
                              <a
                                href={`https://t.me/${sponsor.telegram.replace('@', '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost btn-xs"
                              >
                                <FiMessageCircle />
                              </a>
                            </div>
                          )}
                          {sponsor.linkedin && (
                            <div className="tooltip" data-tip="View LinkedIn Profile">
                              <a
                                href={sponsor.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost btn-xs"
                              >
                                <FiLinkedin />
                              </a>
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={`badge border-0 ${getStatusColor(sponsor.status)}`}>
                          {sponsor.status}
                        </span>
                      </td>
                      <td>{sponsor.responsible_by}</td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            className="btn btn-sm bg-[#037EF3] hover:bg-[#026AC9] text-white border-0"
                            onClick={() => onEdit(sponsor)}
                            title="Edit"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            className="btn btn-sm bg-[#F85A40] hover:bg-[#E04930] text-white border-0"
                            onClick={() => onDelete(sponsor)}
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))
            ) : (
              // Regular rendering without grouping
              sponsors.map((sponsor, index) => (
                <tr key={sponsor.id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="font-semibold">{sponsor.company_name}</div>
                    {sponsor.remark && (
                      <div className="text-xs text-gray-500 truncate max-w-xs">
                        {sponsor.remark}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className={`badge ${getSponsorTypeColor(sponsor.sponsor_type)}`}>{sponsor.sponsor_type}</span>
                  </td>
                  <td>
                    <div className="font-medium">{sponsor.contact_person}</div>
                    {sponsor.position && (
                      <div className="text-xs text-gray-500">{sponsor.position}</div>
                    )}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      {sponsor.phone && (
                        <div className="tooltip" data-tip={sponsor.phone}>
                          <a
                            href={`tel:${sponsor.phone}`}
                            className="btn btn-ghost btn-xs"
                          >
                            <FiPhone />
                          </a>
                        </div>
                      )}
                      {sponsor.email && (
                        <div className="tooltip" data-tip={sponsor.email}>
                          <a
                            href={`mailto:${sponsor.email}`}
                            className="btn btn-ghost btn-xs"
                          >
                            <FiMail />
                          </a>
                        </div>
                      )}
                      {sponsor.telegram && (
                        <div className="tooltip" data-tip={sponsor.telegram}>
                          <a
                            href={`https://t.me/${sponsor.telegram.replace('@', '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-xs"
                          >
                            <FiMessageCircle />
                          </a>
                        </div>
                      )}
                      {sponsor.linkedin && (
                        <div className="tooltip" data-tip="View LinkedIn Profile">
                          <a
                            href={sponsor.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-xs"
                          >
                            <FiLinkedin />
                          </a>
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`badge border-0 ${getStatusColor(sponsor.status)}`}>
                      {sponsor.status}
                    </span>
                  </td>
                  <td>{sponsor.responsible_by}</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-sm bg-[#037EF3] hover:bg-[#026AC9] text-white border-0"
                        onClick={() => onEdit(sponsor)}
                        title="Edit"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="btn btn-sm bg-[#F85A40] hover:bg-[#E04930] text-white border-0"
                        onClick={() => onDelete(sponsor)}
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SponsorTable;
