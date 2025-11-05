# Sign-In Page Fix Guide

## 🔍 Common Issues and Solutions

### Issue 1: JWT_SECRET Not Configured

**Error**: `JWT_SECRET is not configured` or `Server configuration error`

**Solution**:
1. Create or check `backend/.env` file
2. Add JWT_SECRET:
```env
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

### Issue 2: No Users in Database

**Error**: `Invalid credentials` even with correct password

**Solution**: Create a test user first:

**Option A: Using Test Script** (Recommended)
```bash
cd backend
node test-auth.js
```

**Option B: Using API** (Postman/Thunder Client)
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@school.com",
  "password": "password123",
  "role": "admin"
}
```

**Option C: Using MongoDB Shell**
```javascript
// Connect to MongoDB
use school_erp

// Hash password (use bcrypt in Node.js or online tool)
// Password: password123
// Hash: $2b$10$... (generated hash)

db.users.insertOne({
  name: "Admin User",
  email: "admin@school.com",
  password: "$2b$10$YourHashedPasswordHere",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### Issue 3: MongoDB Not Connected

**Error**: `MongoDB Connection Error` in backend console

**Solution**:
1. Start MongoDB:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac/Linux
   sudo systemctl start mongod
   ```

2. Check connection string in `.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/school_erp
   ```

### Issue 4: CORS Error

**Error**: `Access to fetch at 'http://localhost:5000/api/auth/login' has been blocked by CORS`

**Solution**: Already fixed in server.js, but verify:
- Backend CORS allows `http://localhost:3000` and `http://localhost:5173`
- Frontend proxy is configured in `vite.config.js`

### Issue 5: Network Error

**Error**: `Network error. Please check if backend is running.`

**Solution**:
1. Verify backend is running:
   ```bash
   cd backend
   npm start
   ```
   Should see: `🚀 Server running on port 5000`

2. Test backend health:
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return JSON with status "OK"

3. Check frontend proxy in `vite.config.js`:
   ```javascript
   proxy: {
     '/api': {
       target: 'http://localhost:5000',
       changeOrigin: true
     }
   }
   ```

## 🔧 Step-by-Step Fix

### Step 1: Verify Backend Setup
```bash
cd backend

# Check if .env exists
cat .env

# If not, create it:
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/school_erp" >> .env
echo "JWT_SECRET=your_super_secret_jwt_key_change_this" >> .env
echo "NODE_ENV=development" >> .env

# Install dependencies
npm install

# Test authentication setup
node test-auth.js

# Start server
npm start
```

### Step 2: Verify Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

### Step 3: Test Login

1. Open browser: `http://localhost:3000`
2. Open browser console (F12)
3. Try logging in with:
   - Email: `admin@school.com`
   - Password: `password123`

4. Check browser console for errors
5. Check backend console for errors

### Step 4: Debugging

**Check Browser Network Tab:**
1. Open DevTools (F12)
2. Go to Network tab
3. Try logging in
4. Check the `/api/auth/login` request:
   - Status code (should be 200)
   - Request payload
   - Response body

**Check Backend Console:**
- Look for error messages
- Verify MongoDB connection
- Check if JWT_SECRET is loaded

## ✅ Quick Test Commands

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Test Login API
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@school.com","password":"password123"}'
```

### Test from Browser Console
```javascript
fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 
    email: 'admin@school.com', 
    password: 'password123' 
  })
})
.then(res => res.json())
.then(data => console.log('Response:', data))
.catch(err => console.error('Error:', err));
```

## 📋 Checklist

Before testing sign-in, verify:

- [ ] Backend `.env` file exists with JWT_SECRET
- [ ] MongoDB is running
- [ ] Backend server is running on port 5000
- [ ] Frontend server is running on port 3000
- [ ] At least one user exists in database
- [ ] No CORS errors in browser console
- [ ] No network errors in browser console
- [ ] Backend console shows successful MongoDB connection

## 🎯 Expected Behavior

When everything works:
1. Backend shows: `✅ MongoDB Connected Successfully`
2. Backend shows: `🚀 Server running on port 5000`
3. Frontend loads at `http://localhost:3000`
4. Login form displays correctly
5. After submitting credentials:
   - Success: Redirects to dashboard
   - Error: Shows toast message with error

## 🔍 Still Not Working?

1. **Run test script**: `node backend/test-auth.js`
2. **Check backend logs** for specific errors
3. **Check browser console** for frontend errors
4. **Verify .env file** has all required variables
5. **Restart both servers** (backend and frontend)

