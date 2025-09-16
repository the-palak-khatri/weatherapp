// var format = require('date-format');
const Card = ({ weatherData, loading, error }) => {
  if (loading) {
    return (
      <div className="p-4 bg-gray-100 rounded-lg shadow-md animate-pulse">
        <p className="text-center text-gray-600">Loading weather data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 rounded-lg shadow-md border border-red-200">
        <p className="text-center text-red-500">Error: {error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg shadow-md border border-gray-200">
        <p className="text-center text-gray-500">No weather data available</p>
      </div>
    );
  }

  const { temperature, weatherCode, windspeed, humidity, time } = weatherData;

  const getWeatherIcon = (code) => {
    // Weather code to icon mapping remains the same
    switch (code) {
      case 0: return '☀️';
      case 1:
      case 2:
      case 3: return '🌤️';
      case 29: return "🌤️"; 
      case 45:
      case 48: return '🌫️';
      case 51:
      case 53:
      case 55: return '🌧️';
      case 61:
      case 63:
      case 65: return '🌧️';
      case 71:
      case 73:
      case 75: return '🌨️';
      case 95: return '⛈️';
      default: return '❓';
    }
  };

  return (
    <div className="max-w-max mx-auto bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-5">
        <div className="border-b border-gray-200 pb-3">
          <h2 className="text-xl font-semibold text-gray-800">Current Weather</h2>
          <span className="text-sm text-gray-500">
           {(time).toLocaleString}
          </span>
        </div>
        
        <div className="mt-4 flex flex-col items-center">
          <div className="text-6xl mb-4">
            {getWeatherIcon(weatherCode)}
          </div>
          <div className="text-4xl font-bold text-gray-800 mb-4">
            {Math.round(temperature)}°C
          </div>
          
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center px-2 py-1 bg-gray-50 rounded">
              <span className="text-gray-600">Wind Speed</span>
              <span className="font-medium text-gray-800">{windspeed} km/h</span>
            </div>
            <div className="flex justify-between items-center px-2 py-1 bg-gray-50 rounded">
              <span className="text-gray-600">Humidity</span>
              <span className="font-medium text-gray-800">{humidity}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;