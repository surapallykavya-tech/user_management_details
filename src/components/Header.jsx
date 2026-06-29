const Header = ({ onAddUser, totalUsers }) => (
  <header className="mb-6 overflow-hidden rounded-2xl bg-header-gradient p-6 shadow-glow sm:p-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          Live Dashboard
        </div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          User Management
        </h1>
        <p className="mt-1 text-sm text-indigo-100">
          Manage your team members ·{' '}
          <span className="font-semibold text-white">{totalUsers} total users</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onAddUser}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 shadow-md transition-all hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
      >
        <svg
          className="h-5 w-5 text-primary-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        Add User
      </button>
    </div>
  </header>
);

export default Header;
