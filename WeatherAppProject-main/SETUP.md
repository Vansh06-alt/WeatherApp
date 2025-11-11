# 🚀 Quick Setup Guide

## Prerequisites Checklist

- [ ] Node.js (v14 or higher) installed
- [ ] npm or yarn installed
- [ ] OpenWeatherMap API key (get it from [openweathermap.org](https://openweathermap.org/api))

## Step-by-Step Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Backend Environment

Create a `.env` file in the `backend` directory:

```bash
# Windows
copy env.example backend\.env

# Linux/Mac
cp env.example backend/.env
```

Edit `backend/.env` and add your API key:
```
OPENWEATHER_API_KEY=your_actual_api_key_here
PORT=5000
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Start the Backend Server

```bash
cd backend
npm start
```

The server should start on `http://localhost:5000`

### 5. Start the Frontend (in a new terminal)

```bash
cd frontend
npm start
```

The app should open automatically in your browser at `http://localhost:3000`

## Testing

1. Open your browser and go to `http://localhost:3000`
2. Enter a city name (e.g., "Chandigarh", "London", "New York")
3. Click "Search" or press Enter
4. View the weather information!

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Verify that `.env` file exists in the `backend` directory
- Make sure all dependencies are installed: `npm install`

### Frontend won't start
- Check if port 3000 is already in use
- Verify that all dependencies are installed: `npm install`
- Make sure the backend server is running

### "City not found" error
- Check the spelling of the city name
- Try using the full city name with country (e.g., "London, UK")

### API key errors
- Verify your API key is correct in `backend/.env`
- Make sure you've activated your OpenWeatherMap API key
- Check if you've exceeded the API rate limit

## Development Mode

For development with auto-reload:

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm start
```
(The frontend already has hot-reload enabled)

## Production Build

### Build Frontend
```bash
cd frontend
npm run build
```

The build folder will contain the production-ready static files.

### Run Backend in Production
```bash
cd backend
npm start
```

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Verify all dependencies are installed
- Check that your API key is valid
- Ensure both servers are running

