import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="card bg-base-100 shadow-md mb-6">
      <div className="card-body py-4">
        <div className="form-control">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by company name..."
              className="input input-bordered w-full pl-10"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
