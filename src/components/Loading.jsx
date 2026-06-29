const Loading = () => (
  <div
    className="flex flex-col items-center justify-center py-16"
    role="status"
    aria-label="Loading users"
  >
    <div className="relative">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
      <div className="absolute inset-0 h-14 w-14 animate-ping rounded-full border-2 border-primary-300 opacity-20" />
    </div>
    <p className="mt-5 text-sm font-medium text-primary-600">Loading users...</p>
  </div>
);

export default Loading;
