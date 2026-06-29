const EmptyState = ({ message = 'No users found' }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="rounded-full bg-gradient-to-br from-primary-100 to-violet-100 p-5">
      <svg
        className="h-10 w-10 text-primary-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    </div>
    <p className="mt-4 text-lg font-semibold text-gray-900">{message}</p>
    <p className="mt-1 text-sm text-primary-500">
      Try adjusting your search or filter criteria
    </p>
  </div>
);

export default EmptyState;
