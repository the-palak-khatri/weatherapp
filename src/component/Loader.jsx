import React from 'react';

const Loader = ({ size = 'default' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    default: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  return (
    <div className="flex justify-center items-center p-4">
      <div className="relative">
        {/* Outer spinner */}
        <div
          className={`${sizeClasses[size]} border-4 border-gray-200 rounded-full animate-spin`}
          style={{ borderTopColor: '#60A5FA' }}
        ></div>
        
        {/* Inner spinner */}
        <div
          className={`absolute top-0 left-0 ${sizeClasses[size]} border-4 border-transparent rounded-full animate-pulse`}
          style={{ borderTopColor: '#3B82F6', animationDuration: '1s' }}
        ></div>
      </div>
      
      {/* Loading text */}
      <span className="ml-3 text-gray-600 font-medium">Loading...</span>
    </div>
  );
};

export default Loader;