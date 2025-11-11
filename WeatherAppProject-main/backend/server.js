const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { XMLParser } = require('fast-xml-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:3000", // allow requests from frontend
  methods: ["GET"],
}));
app.use(express.json());

// XML Parser configuration
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text'
});

// Weather API route
app.get('/api/weather', async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        error: 'City name is required',
        message: 'Please provide a city name in the query parameter'
      });
    }

    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'API key not configured',
        message: 'Please set OPENWEATHER_API_KEY in your .env file'
      });
    }

    // Fetch XML data from OpenWeatherMap API
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&mode=xml&appid=${apiKey}`;

    const response = await axios.get(apiUrl, {
      timeout: 10000,
      headers: { 'Accept': 'application/xml' }
    });

    // Parse XML to JSON
    const jsonData = parser.parse(response.data);
    const current = jsonData.current;

    if (!current) {
      return res.status(404).json({
        error: 'City not found',
        message: `Could not find weather data for "${city}". Please check the city name and try again.`
      });
    }

    // ✅ Extract city information safely
    const cityName = current.city?.["@_name"] || city;
    const country = current.city?.country?.["#text"] || '';

    // ✅ Extract temperature (convert from Kelvin to Celsius)
    const temperatureKelvin = parseFloat(current.temperature?.["@_value"] || 0);
    const temperatureCelsius = (temperatureKelvin - 273.15).toFixed(1);

    // ✅ Extract humidity
    const humidity = current.humidity?.["@_value"] || 0;
    const humidityUnit = current.humidity?.["@_unit"] || '%';

    // ✅ Extract pressure
    const pressure = current.pressure?.["@_value"] || 0;
    const pressureUnit = current.pressure?.["@_unit"] || 'hPa';

    // ✅ Extract wind information
    const windSpeed = parseFloat(current.wind?.speed?.["@_value"] || 0);
    const windSpeedUnit = current.wind?.speed?.["@_unit"] || 'm/s';
    const windDirection = current.wind?.direction?.["@_name"] || 'N/A';
    const windDirectionCode = current.wind?.direction?.["@_code"] || '';

    // ✅ Extract weather condition
    const weatherCondition = current.weather?.["@_value"] || 'Unknown';
    const weatherIcon = current.weather?.["@_icon"] || '';

    // ✅ Extract cloudiness
    const clouds = current.clouds?.["@_value"] || 0;
    const cloudsName = current.clouds?.["@_name"] || '';

    // ✅ Extract visibility
    const visibility = current.visibility?.["@_value"] || 0;

    // ✅ Extract sunrise and sunset
    const sunrise = current.city?.sun?.["@_rise"] || '';
    const sunset = current.city?.sun?.["@_set"] || '';

    // ✅ Extract last update time
    const lastUpdate = current.lastupdate?.["@_value"] || new Date().toISOString();

    // ✅ Prepare clean JSON response
    const weatherData = {
      city: cityName,
      country,
      temperature: {
        celsius: parseFloat(temperatureCelsius),
        kelvin: temperatureKelvin,
        unit: '°C'
      },
      humidity: {
        value: parseInt(humidity),
        unit: humidityUnit
      },
      pressure: {
        value: parseFloat(pressure),
        unit: pressureUnit
      },
      wind: {
        speed: windSpeed,
        speedUnit: windSpeedUnit,
        direction: windDirection,
        directionCode: windDirectionCode
      },
      weather: {
        condition: weatherCondition,
        icon: weatherIcon,
        clouds: { value: parseInt(clouds), name: cloudsName }
      },
      visibility: parseFloat(visibility),
      sunrise,
      sunset,
      lastUpdate,
      timestamp: new Date().toISOString()
    };

    res.json(weatherData);

  } catch (error) {
    console.error('Error fetching weather data:', error.message);

    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        return res.status(404).json({
          error: 'City not found',
          message: `Could not find weather data for "${req.query.city}". Please check the city name and try again.`
        });
      } else if (status === 401) {
        return res.status(401).json({
          error: 'Invalid API key',
          message: 'The OpenWeatherMap API key is invalid. Please check your .env file.'
        });
      } else {
        return res.status(status).json({
          error: 'API error',
          message: error.response.data?.message || 'Failed to fetch weather data from OpenWeatherMap API'
        });
      }
    } else if (error.request) {
      return res.status(503).json({
        error: 'Service unavailable',
        message: 'Unable to connect to the weather service. Please check your internet connection.'
      });
    } else {
      return res.status(500).json({
        error: 'Internal server error',
        message: 'An unexpected error occurred while processing your request.'
      });
    }
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Weather API server is running',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Weather API endpoint: http://localhost:${PORT}/api/weather`);
});
