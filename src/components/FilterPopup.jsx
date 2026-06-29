import { useEffect, useRef } from 'react';
import { DEPARTMENTS } from '../api/userService.js';

const FILTER_FIELDS = [
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
];

const FilterPopup = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onApply,
  onReset,
}) => {
  const popupRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-start justify-center bg-primary-900/30 p-4 pt-20 backdrop-blur-sm sm:items-center sm:pt-4">
      <div
        ref={popupRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-title"
        className="w-full max-w-md rounded-2xl border border-violet-100 bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="filter-title" className="text-lg font-semibold text-violet-900">
            Filter Users
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filter popup"
            className="rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          {FILTER_FIELDS.map(({ key, label }) => (
            <div key={key}>
              <label
                htmlFor={`filter-${key}`}
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                {label}
              </label>
              {key === 'department' ? (
                <select
                  id={`filter-${key}`}
                  value={filters[key]}
                  onChange={(e) => onFilterChange(key, e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="">All departments</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={`filter-${key}`}
                  type="text"
                  value={filters[key]}
                  onChange={(e) => onFilterChange(key, e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => {
              onApply(filters);
              onClose();
            }}
            className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterPopup;
