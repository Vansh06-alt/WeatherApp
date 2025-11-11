# ⚡ Quick Start - Run the Project

## 🚀 Step-by-Step Instructions

### Step 1: Start the Backend Server

Open **Terminal/Command Prompt** and run:

```bash
cd "C:\Users\ankit\OneDrive\Desktop\My Java Folder\WeatherAppProject\backend"
npm start
```

**Expected Output:**
```
🚀 Server is running on http://localhost:5000
📡 Weather API endpoint: http://localhost:5000/api/weather
```

✅ **Keep this terminal open!** The backend must keep running.

---

### Step 2: Start the Frontend Server

Open a **NEW Terminal/Command Prompt** (keep the first one running!) and run:

```bash
cd "C:\Users\ankit\OneDrive\Desktop\My Java Folder\WeatherAppProject\frontend"
npm start
```

**Expected Output:**
- The React app will compile
- Your browser will automatically open to `http://localhost:3000`
- If it doesn't open automatically, go to `http://localhost:3000` manually

✅ **Keep this terminal open too!**

---

### Step 3: Use the Application

1. Your browser should be open at `http://localhost:3000`
2. Enter a city name in the search bar (e.g., "Chandigarh", "London", "New York")
3. Click "Search" or press Enter
4. View the weather information!

---

## 📋 Summary

**You need TWO terminal windows:**

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Then open:** `http://localhost:3000` in your browser

---

## ✅ Verify Everything Works

- ✅ Backend shows: "Server is running on http://localhost:5000"
- ✅ Frontend opens in browser at http://localhost:3000
- ✅ You can search for a city and see weather data
- ✅ No error messages

---

## 🔧 Troubleshooting

**Backend won't start?**
- Make sure you have `backend/.env` file with your API key
- Check if port 5000 is available
- Run `npm install` in the backend folder

**Frontend won't start?**
- Make sure backend is running first
- Check if port 3000 is available
- Run `npm install` in the frontend folder

**Can't see weather data?**
- Verify your API key is correct in `backend/.env`
- Check the backend terminal for error messages
- Make sure both servers are running

---

## 🎉 You're Ready!

Once both servers are running, you can search for any city and view real-time weather data!

