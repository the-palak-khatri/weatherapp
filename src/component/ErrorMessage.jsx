import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="max-w-md mx-auto p-6 bg-red-50 rounded-lg shadow-sm border border-red-200">
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0">
          {/* Error Icon */}
          <svg
            className="h-6 w-6 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-medium text-red-800">
            Something went wrong
          </h3>
          <p className="mt-1 text-sm text-red-600">{message}</p>
        </div>
      </div>
      
      {onRetry && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-md 
                     hover:bg-red-200 transition-colors duration-200 
                     focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default ErrorMessage;