# Troubleshooting MongoDB Atlas 404 Error

## Error: 404 NOT_FOUND

This error usually means:
1. **Database doesn't exist** - MongoDB Atlas creates it automatically, but connection string must be correct
2. **Network Access not configured** - Your IP is not whitelisted
3. **Wrong connection string format** - Missing database name or wrong password

## ✅ Fix Steps

### Step 1: Check Connection String Format

Your connection string should look like this:
```
mongodb+srv://username:password@cluster.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

**Important:** Make sure to include the database name after `.net/`

✅ Correct: `mongodb+srv://user:pass@cluster.net/helmet-showroom?...`
❌ Wrong: `mongodb+srv://user:pass@cluster.net/?...` (missing database name)

### Step 2: Verify MongoDB Atlas Network Access

1. Go to https://cloud.mongodb.com
2. Select your cluster
3. Click **"Network Access"** (left sidebar)
4. Check if your IP is listed
5. If not, click **"Add IP Address"**
6. Click **"Allow Access from Anywhere"** for development
7. Click **"Confirm"**
8. Wait 1-2 minutes for changes to apply

### Step 3: Verify Database User

1. In MongoDB Atlas, go to **"Database Access"**
2. Make sure your user (`new_user_25`) exists
3. User should have **"Read and write to any database"** permission
4. If password was changed, update `server/.env`

### Step 4: Test Connection String

Your current connection string should be:
```
mongodb+srv://new_user_25:new_user_25@cluster0.32owf8i.mongodb.net/helmet-showroom?retryWrites=true&w=majority
```

### Step 5: Check server/.env File

Make sure `server/.env` exists and contains:
```env
MONGODB_URI=mongodb+srv://new_user_25:new_user_25@cluster0.32owf8i.mongodb.net/helmet-showroom?retryWrites=true&w=majority
PORT=5000
```

### Step 6: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 7: Start Server and Check Logs

```bash
cd server
npm run dev
```

You should see:
- ✅ `Connected to MongoDB Atlas`
- ✅ `Database: helmet-showroom`
- ✅ `Server running on http://localhost:5000`

If you see errors, check:
- Connection string format
- Password is correct
- Network Access is configured

## 🔍 Common Issues

### Issue: "Authentication failed"
- **Solution**: Check username and password in connection string
- Update password in MongoDB Atlas if needed

### Issue: "Timeout"
- **Solution**: Check Network Access - your IP must be whitelisted
- Try "Allow Access from Anywhere" temporarily

### Issue: "Database not found"
- **Solution**: MongoDB creates database automatically on first write
- Make sure connection string includes database name: `/helmet-showroom`

### Issue: Server starts but can't connect
- **Solution**: 
  1. Check `server/.env` file exists
  2. Verify connection string has no extra spaces
  3. Restart server after changing `.env`

## 🧪 Test Connection Manually

You can test the connection by starting the server:

```bash
cd server
node server.js
```

Watch the console output for specific error messages.

