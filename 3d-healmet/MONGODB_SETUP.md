# MongoDB Atlas Setup Guide

## Step 1: Create MongoDB Atlas Account (If Not Already Done)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a free cluster (M0 Sandbox is free forever)

## Step 2: Get Your Connection String

1. In MongoDB Atlas, click **"Connect"** on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string
4. Replace `<password>` with your actual database password
5. Add your database name: `helmet-showroom`

## Step 3: Configure Network Access

1. In Atlas, go to **Network Access**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development) or add your IP
4. Click **"Confirm"**

## Step 4: Setup Backend Server

### Install Dependencies

```bash
cd server
npm install
```

### Create Environment File

Create `server/.env` file:

```env
MONGODB_URI=mongodb+srv://new_user_25:new_user_25@cluster0.32owf8i.mongodb.net/helmet-showroom?retryWrites=true&w=majority
PORT=5000
```

### Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## Step 5: Update Frontend Configuration

Create `/.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Step 6: Start Both Servers

### Terminal 1 - Backend Server
```bash
cd server
npm run dev
```

### Terminal 2 - Frontend Server
```bash
npm run dev
```

## API Endpoints

### Helmets
- `GET /api/helmets` - Get all helmets
- `GET /api/helmets/:id` - Get single helmet
- `POST /api/helmets` - Create helmet
- `PUT /api/helmets/:id` - Update helmet
- `DELETE /api/helmets/:id` - Delete helmet

### Color Combinations
- `GET /api/color-combinations` - Get all combinations
- `GET /api/color-combinations/:id` - Get single combination
- `POST /api/color-combinations` - Create combination
- `PUT /api/color-combinations/:id` - Update combination
- `DELETE /api/color-combinations/:id` - Delete combination

## Troubleshooting

### Connection Failed
- Check your MongoDB Atlas IP whitelist
- Verify password in connection string
- Ensure cluster is running in Atlas

### CORS Errors
- Backend CORS is already configured
- Make sure frontend URL matches the allowed origin

### 404 Errors
- Ensure backend server is running
- Check API URL in frontend .env file
