import React from 'react';
import Card from './Card';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';


const WeatherDetails = ({ weatherData, loading, error }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {loading ? (
          <Loader size="large" />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : weatherData ? (
          <div className="grid gap-6">
            <Card weatherData={weatherData} />
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Detailed Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Weather Code</p>
                  <p className="text-lg font-medium">{weatherData.weatherCode}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Wind Direction</p>
                  <p className="text-lg font-medium">{weatherData.winddirection}°</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">Please search for a location</p>
        )}
      </div>
    </div>
  );
};

export default WeatherDetails;