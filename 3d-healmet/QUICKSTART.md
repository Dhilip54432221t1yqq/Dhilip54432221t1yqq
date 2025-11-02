# Quick Start Guide - MongoDB Atlas Integration

## ✅ Your MongoDB Atlas Connection is Configured!

Your connection string has been saved to `server/.env`:
```
mongodb+srv://new_user_25:new_user_25@cluster0.32owf8i.mongodb.net/helmet-showroom
```

## 🚀 Steps to Run the Application

### 1. Setup Backend Server

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Start the server (it will connect to MongoDB Atlas automatically)
npm run dev
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 Server running on http://localhost:5000
```

### 2. Setup Frontend

Open a **new terminal window**:

```bash
# Navigate to project root
cd 3d-healmet

# Install dependencies (if not already done)
npm install

# Create .env file for frontend
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start frontend development server
npm run dev
```

The frontend will run on `http://localhost:5173` (or similar)

## 📝 Important: MongoDB Atlas Network Access

Before the app works, you need to allow network access in MongoDB Atlas:

1. Go to https://cloud.mongodb.com
2. Click on your cluster → **"Network Access"**
3. Click **"Add IP Address"**
4. Click **"Allow Access from Anywhere"** (for development) OR add `0.0.0.0/0`
5. Click **"Confirm"**

**Without this step, the connection will fail!**

## 🎯 Test the Connection

1. Start the backend server (Terminal 1)
2. Start the frontend server (Terminal 2)
3. Open browser: `http://localhost:5173`
4. Try creating a helmet - it should save to MongoDB Atlas!

## 🔍 Verify Data in MongoDB Atlas

1. Go to MongoDB Atlas → **"Collections"**
2. You should see:
   - `helmets` collection
   - `colorcombinations` collection
3. Click on collections to see your data!

## 🐛 Troubleshooting

### Backend won't connect
- Check MongoDB Atlas Network Access (see above)
- Verify password in `server/.env` matches your Atlas password
- Check cluster is running in Atlas dashboard

### Frontend shows errors
- Make sure backend is running on port 5000
- Check `.env` file exists with `VITE_API_URL=http://localhost:5000/api`
- Restart frontend server after creating `.env`

### CORS errors
- Backend CORS is already configured
- Make sure both servers are running

## 📦 Project Structure

```
3d-healmet/
├── server/              # Backend with MongoDB
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Main server file
│   └── .env            # MongoDB connection (already configured!)
├── src/                 # Frontend React app
│   └── services/       # API service (uses MongoDB via backend)
└── package.json        # Frontend dependencies
```

## 🎉 You're All Set!

Your app now uses MongoDB Atlas instead of localStorage. All data persists in the cloud!

