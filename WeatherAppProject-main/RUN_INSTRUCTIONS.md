# 🚀 How to Run the Project

## Quick Start Guide

### Prerequisites
- ✅ Node.js installed (v14 or higher)
- ✅ OpenWeatherMap API key added to `backend/.env`

---

## Step 1: Verify API Key is Set

Make sure you have created `backend/.env` file with your API key:
```
OPENWEATHER_API_KEY=your_actual_api_key_here
PORT=5000
```

---

## Step 2: Install Dependencies (if not already done)

### Install Backend Dependencies
```bash
cd backend
npm install
```

### Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

---

## Step 3: Start the Backend Server

Open **Terminal/Command Prompt 1**:

```bash
cd backend
npm start
```

You should see:
```
🚀 Server is running on http://localhost:5000
📡 Weather API endpoint: http://localhost:5000/api/weather
```

**Keep this terminal open!** The backend server must keep running.

---

## Step 4: Start the Frontend Server

Open **Terminal/Command Prompt 2** (new window):

```bash
cd frontend
npm start
```

The frontend will:
- Automatically open in your browser at `http://localhost:3000`
- Or you can manually navigate to `http://localhost:3000`

---

## Step 5: Use the Application

1. **Open your browser** and go to `http://localhost:3000`
2. **Enter a city name** in the search bar (e.g., "Chandigarh", "London", "New York")
3. **Click "Search"** or press Enter
4. **View the weather information!**

---

## 📋 Quick Command Summary

### Terminal 1 - Backend:
```bash
cd "C:\Users\ankit\OneDrive\Desktop\My Java Folder\WeatherAppProject\backend"
npm start
```

### Terminal 2 - Frontend:
```bash
cd "C:\Users\ankit\OneDrive\Desktop\My Java Folder\WeatherAppProject\frontend"
npm start
```

---

## 🔧 Troubleshooting

### Backend won't start?
- ✅ Check if port 5000 is available
- ✅ Verify `backend/.env` file exists and has your API key
- ✅ Make sure dependencies are installed: `npm install` in backend folder
- ✅ Check if Node.js is installed: `node --version`

### Frontend won't start?
- ✅ Check if port 3000 is available
- ✅ Make sure dependencies are installed: `npm install` in frontend folder
- ✅ Verify the backend server is running first

### "City not found" error?
- ✅ Check the spelling of the city name
- ✅ Try using full city name with country (e.g., "London, UK")
- ✅ Verify your API key is correct and active

### Connection errors?
- ✅ Make sure backend server is running on port 5000
- ✅ Check your internet connection
- ✅ Verify the API key is valid

### API key errors?
- ✅ Make sure `backend/.env` file exists
- ✅ Verify your API key is correct (no extra spaces)
- ✅ Check if your OpenWeatherMap API key is activated
- ✅ Ensure you haven't exceeded the API rate limit

---

## 🎯 Development Mode

For development with auto-reload:

**Backend (with nodemon):**
```bash
cd backend
npm run dev
```

**Frontend (already has hot-reload):**
```bash
cd frontend
npm start
```

---

## 📍 Important Notes

1. **Both servers must run simultaneously:**
   - Backend on `http://localhost:5000`
   - Frontend on `http://localhost:3000`

2. **Keep both terminals open** while using the app

3. **The backend server must start first** before the frontend

4. **API key is only needed in backend** - the frontend communicates with your backend, which then fetches data from OpenWeatherMap

---

## ✅ Success Indicators

You'll know everything is working when:
- ✅ Backend shows: "Server is running on http://localhost:5000"
- ✅ Frontend opens in browser at http://localhost:3000
- ✅ You can search for a city and see weather data
- ✅ No error messages in the console

---

## 🎉 You're All Set!

Once both servers are running, you can:
- Search for any city worldwide
- View real-time weather data
- Enable auto-refresh (every 5 minutes)
- Enjoy the beautiful weather interface!

---

**Need Help?** Check the main `README.md` file for more detailed information.

