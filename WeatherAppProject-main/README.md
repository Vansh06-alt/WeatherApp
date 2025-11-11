# 🌤️ Real-Time Weather Information System

A complete web-based weather application that fetches live weather data from the OpenWeatherMap XML-based API and displays it in a beautiful, responsive web interface.

## ✨ Features

- 🔍 **City Search**: Search for any city worldwide and get real-time weather information
- 📊 **Comprehensive Data**: Display temperature, humidity, pressure, wind speed, and weather conditions
- 🎨 **Beautiful UI**: Modern, responsive design with TailwindCSS
- ⚡ **Real-Time Updates**: Auto-refresh every 5 minutes (optional)
   **Dynamic Backgrounds**: Background changes based on weather conditions
- 🔄 **Error Handling**: Graceful error handling with user-friendly messages
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎯 **Loading States**: Visual feedback during data fetching
- 🌍 **Global Coverage**: Access weather data for cities worldwide

## 🏗️ Project Structure

```
WeatherAppProject/
├── backend/
│   ├── server.js          # Express.js server
│   ├── package.json       # Backend dependencies
│   └── .gitignore         # Git ignore file
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── WeatherCard.js
│   │   │   ├── SearchBar.js
│   │   │   ├── LoadingSpinner.js
│   │   │   └── ErrorMessage.js
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Custom styles
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   ├── tailwind.config.js # TailwindCSS configuration
│   └── postcss.config.js  # PostCSS configuration
├── env.example            # Environment variables template
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **OpenWeatherMap API Key** - [Get it free](https://openweathermap.org/api)

### Installation

1. **Clone or download this repository**
   ```bash
   cd WeatherAppProject
   ```

2. **Set up the Backend**

   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**

   Create a `.env` file in the `backend` directory:
   ```bash
   cp env.example backend/.env
   ```

   Edit `backend/.env` and add your OpenWeatherMap API key:
   ```
   OPENWEATHER_API_KEY=your_actual_api_key_here
   PORT=5000
   ```

4. **Set up the Frontend**

   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**

   ```bash
   cd backend
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The backend server will run on `http://localhost:5000`

2. **Start the Frontend Development Server**

   Open a new terminal window:
   ```bash
   cd frontend
   npm start
   ```

   The frontend will automatically open in your browser at `http://localhost:3000`

## 📡 API Endpoints

### GET /api/weather

Fetches weather data for a specified city.

**Query Parameters:**
- `city` (required): Name of the city

**Example:**
```
GET http://localhost:5000/api/weather?city=Chandigarh
```

**Response:**
```json
{
  "city": "Chandigarh",
  "country": "IN",
  "temperature": {
    "celsius": 19.9,
    "kelvin": 293.05,
    "unit": "°C"
  },
  "humidity": {
    "value": 37,
    "unit": "%"
  },
  "pressure": {
    "value": 1012,
    "unit": "hPa"
  },
  "wind": {
    "speed": 2.67,
    "speedUnit": "m/s",
    "direction": "north-west",
    "directionCode": "NW"
  },
  "weather": {
    "condition": "Clear Sky",
    "icon": "01d",
    "clouds": {
      "value": 0,
      "name": "clear sky"
    }
  },
  "visibility": 10000,
  "sunrise": "2024-01-15T06:30:00",
  "sunset": "2024-01-15T17:45:00",
  "lastUpdate": "2024-01-15T11:54:00",
  "timestamp": "2024-01-15T11:54:00.000Z"
}
```

### GET /api/health

Health check endpoint to verify the server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "Weather API server is running",
  "timestamp": "2024-01-15T11:54:00.000Z"
}
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Axios** - HTTP client
- **fast-xml-parser** - XML parsing library
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **React.js** - JavaScript library for building user interfaces
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **React Scripts** - Create React App scripts

## 🎨 Features Breakdown

### Weather Information Displayed
- ✅ City name and country
- ✅ Temperature in Celsius (converted from Kelvin)
- ✅ Humidity percentage
- ✅ Atmospheric pressure
- ✅ Wind speed and direction
- ✅ Weather condition (clear, cloudy, rainy, etc.)
- ✅ Cloudiness percentage
- ✅ Visibility
- ✅ Sunrise and sunset times
- ✅ Last update timestamp

### UI Features
- ✅ Responsive card-based layout
- ✅ Dynamic background colors based on weather
- ✅ Weather condition icons
- ✅ Loading spinner during data fetch
- ✅ Error messages with retry functionality
- ✅ Auto-refresh toggle (5-minute interval)
- ✅ Smooth animations and transitions
- ✅ Mobile-friendly design

## 🔧 Configuration

### Backend Configuration

Edit `backend/.env`:
```env
OPENWEATHER_API_KEY=your_api_key_here
PORT=5000
```

### Frontend Configuration

The frontend is configured to connect to `http://localhost:5000` by default. To change this, create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

## 🚢 Deployment

### Backend Deployment (Render/Heroku)

1. Push your code to GitHub
2. Connect your repository to Render/Heroku
3. Set environment variables:
   - `OPENWEATHER_API_KEY`
   - `PORT` (usually set automatically)
4. Deploy!

### Frontend Deployment (Netlify/Vercel)

1. Build the React app:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `build` folder to Netlify or Vercel
3. Set environment variable:
   - `REACT_APP_API_URL` (your backend URL)

## 📝 Usage

1. **Start both servers** (backend and frontend)
2. **Open your browser** and navigate to `http://localhost:3000`
3. **Enter a city name** in the search bar (e.g., "Chandigarh", "London", "New York")
4. **Click "Search"** or press Enter
5. **View the weather information** displayed in a beautiful card layout
6. **Enable auto-refresh** to get updates every 5 minutes
7. **Click "Refresh"** to manually update the data

## 🐛 Troubleshooting

### Common Issues

1. **"City not found" error**
   - Check the spelling of the city name
   - Try using the full city name with country (e.g., "London, UK")

2. **"API key not configured" error**
   - Make sure you have created a `.env` file in the `backend` directory
   - Verify that your API key is correct
   - Check that the `.env` file is in the correct location

3. **Connection errors**
   - Ensure the backend server is running on port 5000
   - Check that your internet connection is working
   - Verify that the OpenWeatherMap API is accessible

4. **CORS errors**
   - Make sure the backend CORS middleware is enabled
   - Check that the frontend is pointing to the correct backend URL

## 🔐 API Key Setup

1. **Sign up** for a free account at [OpenWeatherMap](https://openweathermap.org/api)
2. **Navigate** to the API keys section in your account
3. **Copy** your API key
4. **Paste** it in the `backend/.env` file:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```

**Note:** Free tier API keys have rate limits. For production use, consider upgrading to a paid plan.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

## 🎯 Future Enhancements

- [ ] 5-day weather forecast
- [ ] "Use My Location" feature using Geolocation API
- [ ] Dark/Light mode toggle
- [ ] Export data as XML or Excel
- [ ] Weather alerts and notifications
- [ ] Multiple city comparison
- [ ] Weather history and trends
- [ ] Interactive weather maps

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing the weather API
- [TailwindCSS](https://tailwindcss.com/) for the beautiful styling framework
- [React](https://reactjs.org/) for the amazing UI library

---

**Enjoy your Real-Time Weather Information System! 🌤️**

