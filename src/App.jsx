import { useState } from "react";
import WeatherDetails from "./component/WeatherDetails";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Get latitude & longitude for city
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found!");
      }

      const { latitude, longitude } = geoData.results[0];

      // Fetch weather data
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`
      );
      const weatherData = await weatherRes.json();

      const currentDate = new Date();
      const hourIndex = currentDate.getHours();

      // Format the weather data with humidity
      const formattedWeather = {
        temperature: weatherData.current_weather.temperature,
        weatherCode: weatherData.current_weather.weathercode,
        windspeed: weatherData.current_weather.windspeed,
        humidity: weatherData.hourly.relativehumidity_2m[hourIndex],
        winddirection: weatherData.current_weather.winddirection,
        time: weatherData.current_weather.time,
      };

      setWeather(formattedWeather);
      console.log("API Response:", weatherData);
      console.log("Formatted Weather:", formattedWeather);
      // setWeather(weatherData.current_weather);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">Weather Now</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <form onSubmit={handleSearch} className="max-w-md mx-auto mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Search
            </button>
          </div>
        </form>

        <WeatherDetails weatherData={weather} loading={loading} error={error} />
      </main>
    </div>
  );
}

export default App;
