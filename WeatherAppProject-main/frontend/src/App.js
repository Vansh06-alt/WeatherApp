import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastCity, setLastCity] = useState("");

  // ✅ Fetch weather data from backend
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `http://localhost:5000/api/weather?city=${encodeURIComponent(city)}`
      );

      if (!response.ok) {
        if (response.status === 404) throw new Error("City not found");
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      setWeatherData(data);
      setLastCity(city);
    } catch (err) {
      setError("City not found or unable to fetch data.");
      setWeatherData(null);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Refresh handler
  const handleRefresh = () => {
    if (lastCity) fetchWeather(lastCity);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-700 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
          🌦️ Real-Time Weather App
        </h1>

        <SearchBar onSearch={fetchWeather} loading={loading} />

        <div className="mt-8 w-full">
          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {weatherData && (
            <WeatherCard data={weatherData} onRefresh={handleRefresh} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
