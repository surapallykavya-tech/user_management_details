const ErrorMessage = ({
  message,
  onRetry,
  onDismiss,
  title = 'Something went wrong',
}) => (
  <div
    className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
    role="alert"
  >
    <div className="flex items-start gap-3">
      <svg
        className="mt-0.5 h-5 w-5 shrink-0"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clipRule="evenodd"
        />
      </svg>
      <div className="flex-1">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-sm">{message}</p>
        {(onRetry || onDismiss) && (
          <button
            type="button"
            onClick={onRetry || onDismiss}
            className="mt-3 rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            {onRetry ? 'Try again' : 'Dismiss'}
          </button>
        )}
      </div>
    </div>
  </div>
);

export default ErrorMessage;
