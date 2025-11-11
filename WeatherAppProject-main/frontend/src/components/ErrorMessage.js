import React from 'react';

const ErrorMessage = ({ message, type, onRetry }) => {
  const getErrorIcon = () => {
    switch (type) {
      case 'connection':
        return '🔌';
      case 'City not found':
        return '🔍';
      default:
        return '⚠️';
    }
  };

  const getErrorColor = () => {
    switch (type) {
      case 'connection':
        return 'bg-yellow-50 border-yellow-200';
      case 'City not found':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-red-50 border-red-200';
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className={`weather-card rounded-2xl p-8 border-2 ${getErrorColor()}`}>
        <div className="text-center">
          <div className="text-6xl mb-4">{getErrorIcon()}</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {type === 'connection' ? 'Connection Error' : 
             type === 'City not found' ? 'City Not Found' : 
             'Error Occurred'}
          </h3>
          <p className="text-gray-600 text-lg mb-6">
            {message}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 font-semibold"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;

