const SearchBar = ({ value, onChange, placeholder = 'Search users...' }) => (
  <div className="relative w-full sm:max-w-xs">
    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
      <svg
        className="h-5 w-5 text-primary-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Search users"
      className="block w-full rounded-xl border border-primary-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-primary-300 shadow-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/25"
    />
  </div>
);

export default SearchBar;
