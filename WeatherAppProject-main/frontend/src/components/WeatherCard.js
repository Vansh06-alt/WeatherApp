import React from 'react';

const WeatherCard = ({ data, onRefresh }) => {
  // Format time
  const formatTime = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  // Format date
  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get weather icon emoji
  const getWeatherIcon = (condition) => {
    const cond = condition.toLowerCase();
    if (cond.includes('clear')) return '☀️';
    if (cond.includes('cloud')) return '☁️';
    if (cond.includes('rain') || cond.includes('drizzle')) return '🌧️';
    if (cond.includes('snow')) return '❄️';
    if (cond.includes('storm') || cond.includes('thunder')) return '⛈️';
    if (cond.includes('mist') || cond.includes('fog')) return '🌫️';
    return '🌤️';
  };

  // Get wind direction arrow
  const getWindDirection = (directionCode) => {
    const directions = {
      'N': '⬆️',
      'NE': '↗️',
      'E': '➡️',
      'SE': '↘️',
      'S': '⬇️',
      'SW': '↙️',
      'W': '⬅️',
      'NW': '↖️',
      'NNE': '↗️',
      'ENE': '➡️',
      'ESE': '➡️',
      'SSE': '↘️',
      'SSW': '↙️',
      'WSW': '⬅️',
      'WNW': '↖️',
      'NNW': '↖️'
    };
    return directions[directionCode] || '🌬️';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="weather-card rounded-2xl p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-1">
              {data.city} {getWeatherIcon(data.weather.condition)}
            </h2>
            <p className="text-gray-600 text-lg">
              {data.country && `${data.country} • `}
              {formatDate(data.lastUpdate)}
            </p>
          </div>
          <button
            onClick={onRefresh}
            className="mt-4 md:mt-0 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh</span>
          </button>
        </div>

        {/* Main Temperature Display */}
        <div className="text-center mb-8 py-6 border-b-2 border-gray-200">
          <div className="text-6xl md:text-7xl font-bold text-gray-800 mb-2">
            {data.temperature.celsius}°C
          </div>
          <div className="text-2xl md:text-3xl text-gray-600 font-semibold">
            {data.weather.condition}
          </div>
        </div>

        {/* Weather Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Humidity */}
          <div className="stat-card bg-blue-50 rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">💧</div>
            <div className="text-sm text-gray-600 mb-1">Humidity</div>
            <div className="text-2xl font-bold text-gray-800">
              {data.humidity.value}{data.humidity.unit}
            </div>
          </div>

          {/* Pressure */}
          <div className="stat-card bg-purple-50 rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-sm text-gray-600 mb-1">Pressure</div>
            <div className="text-2xl font-bold text-gray-800">
              {data.pressure.value} {data.pressure.unit}
            </div>
          </div>

          {/* Wind Speed */}
          <div className="stat-card bg-green-50 rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">🌬️</div>
            <div className="text-sm text-gray-600 mb-1">Wind Speed</div>
            <div className="text-2xl font-bold text-gray-800">
              {data.wind.speed.toFixed(2)} {data.wind.speedUnit}
            </div>
          </div>

          {/* Wind Direction */}
          <div className="stat-card bg-yellow-50 rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">{getWindDirection(data.wind.directionCode)}</div>
            <div className="text-sm text-gray-600 mb-1">Wind Direction</div>
            <div className="text-xl font-bold text-gray-800">
              {data.wind.direction}
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {/* Clouds */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-sm text-gray-600 mb-1">Cloudiness</div>
            <div className="text-xl font-semibold text-gray-800">
              {data.weather.clouds.value}% - {data.weather.clouds.name}
            </div>
          </div>

          {/* Visibility */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-sm text-gray-600 mb-1">Visibility</div>
            <div className="text-xl font-semibold text-gray-800">
              {data.visibility ? `${(data.visibility / 1000).toFixed(1)} km` : 'N/A'}
            </div>
          </div>

          {/* Last Update */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-sm text-gray-600 mb-1">Last Updated</div>
            <div className="text-xl font-semibold text-gray-800">
              {formatTime(data.lastUpdate)}
            </div>
          </div>
        </div>

        {/* Sunrise and Sunset */}
        {(data.sunrise || data.sunset) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {data.sunrise && (
              <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
                <div className="text-3xl">🌅</div>
                <div>
                  <div className="text-sm text-gray-600">Sunrise</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {formatTime(data.sunrise)}
                  </div>
                </div>
              </div>
            )}
            {data.sunset && (
              <div className="bg-red-50 rounded-xl p-4 flex items-center gap-3">
                <div className="text-3xl">🌇</div>
                <div>
                  <div className="text-sm text-gray-600">Sunset</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {formatTime(data.sunset)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;

