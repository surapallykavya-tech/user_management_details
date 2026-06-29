import { SORT_FIELDS, SORT_DIRECTIONS } from '../utils/sorting.js';

const SORT_OPTIONS = [
  { label: 'First Name', value: SORT_FIELDS.FIRST_NAME },
  { label: 'Last Name', value: SORT_FIELDS.LAST_NAME },
  { label: 'Email', value: SORT_FIELDS.EMAIL },
  { label: 'Department', value: SORT_FIELDS.DEPARTMENT },
];

const SortDropdown = ({ sortField, sortDirection, onSort }) => {
  const handleFieldChange = (e) => {
    const field = e.target.value;
    if (field) {
      onSort(field, sortDirection);
    }
  };

  const toggleDirection = () => {
    if (sortField) {
      const newDirection =
        sortDirection === SORT_DIRECTIONS.ASC
          ? SORT_DIRECTIONS.DESC
          : SORT_DIRECTIONS.ASC;
      onSort(sortField, newDirection);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={sortField || ''}
        onChange={handleFieldChange}
        aria-label="Sort by field"
        className="rounded-xl border border-primary-200 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/25"
      >
        <option value="">Sort by...</option>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={toggleDirection}
        disabled={!sortField}
        aria-label={`Sort ${sortDirection === SORT_DIRECTIONS.ASC ? 'ascending' : 'descending'}`}
        className="rounded-xl border border-primary-200 bg-primary-50 p-2.5 text-primary-600 shadow-sm transition-colors hover:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-primary-500/25 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {sortDirection === SORT_DIRECTIONS.ASC ? (
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
          </svg>
        ) : (
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default SortDropdown;
