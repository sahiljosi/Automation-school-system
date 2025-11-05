# Login 401 Error - Fixed! ✅

## Problem
Getting `401 (Unauthorized)` error when trying to login.

## Solution Applied

### ✅ Created Admin User
I've created a test admin user in your database. You can now login with:

**Email:** `admin@school.com`  
**Password:** `password123`

## How to Use

### Step 1: Restart Backend Server
Make sure your backend server is running:
```bash
cd backend
npm start
```

### Step 2: Login
1. Open your frontend: `http://localhost:3000`
2. Enter credentials:
   - Email: `admin@school.com`
   - Password: `password123`
3. Click "Sign In"

## If You Still Get 401 Error

### Option 1: Create User Again
Run the create user script:
```bash
cd backend
node create-user.js
```

### Option 2: Create User via API
Use Postman or curl:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@school.com",
    "password": "password123",
    "role": "admin"
  }'
```

### Option 3: Check Database
Verify user exists:
```bash
cd backend
node -e "require('dotenv').config(); const mongoose = require('mongoose'); const User = require('./models/User'); mongoose.connect(process.env.MONGODB_URI).then(async () => { const users = await User.find(); console.log('Users:', users.map(u => ({email: u.email, role: u.role}))); process.exit(0); });"
```

## Common Issues

### Issue 1: User Doesn't Exist
**Solution:** Run `node backend/create-user.js`

### Issue 2: Wrong Password
**Solution:** Use `password123` (exactly as shown)

### Issue 3: Email Case Sensitivity
**Solution:** Email is automatically lowercased, use: `admin@school.com`

### Issue 4: MongoDB Not Connected
**Solution:** 
1. Start MongoDB: `net start MongoDB` (Windows)
2. Check `.env` file has correct `MONGODB_URI`

## Creating Additional Users

### Create Teacher User:
```bash
node -e "require('dotenv').config(); const mongoose = require('mongoose'); const User = require('./models/User'); mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_erp').then(async () => { const user = new User({name: 'Teacher User', email: 'teacher@school.com', password: 'password123', role: 'teacher'}); await user.save(); console.log('Teacher created!'); process.exit(0); });"
```

### Create Student User:
```bash
node -e "require('dotenv').config(); const mongoose = require('mongoose'); const User = require('./models/User'); mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_erp').then(async () => { const user = new User({name: 'Student User', email: 'student@school.com', password: 'password123', role: 'student'}); await user.save(); console.log('Student created!'); process.exit(0); });"
```

## Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | password123 |
| Teacher | teacher@school.com | password123 |
| Student | student@school.com | password123 |

## Verification

After creating user, test login:
1. Backend shows: `✅ MongoDB Connected Successfully`
2. Frontend loads without errors
3. Login form accepts credentials
4. Redirects to dashboard after successful login

## Still Having Issues?

1. **Check backend console** for error messages
2. **Check browser console** for network errors
3. **Verify .env file** exists with JWT_SECRET
4. **Verify MongoDB** is running
5. **Restart both servers** (backend and frontend)

