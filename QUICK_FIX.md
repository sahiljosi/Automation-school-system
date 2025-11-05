# Quick Fix Guide - Frontend to Backend Connection

## ✅ Fixed Issues

### 1. CORS Configuration
- ✅ Updated CORS to allow both ports 3000 and 5173
- ✅ Added credentials support

### 2. Error Handling
- ✅ Added centralized error handler middleware
- ✅ Improved JSON parsing error handling in frontend
- ✅ Better error messages for debugging

### 3. Authentication
- ✅ Improved token validation
- ✅ Better error messages for JWT errors
- ✅ Added check for JWT_SECRET

## 🚀 Quick Start Steps

### Step 1: Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_erp
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

Start backend:
```bash
npm start
```

### Step 2: Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Step 3: Verify Connection

1. **Check Backend**: Should see:
   - `✅ MongoDB Connected Successfully`
   - `🚀 Server running on port 5000`

2. **Check Frontend**: Should open at `http://localhost:3000`

3. **Test Login**: Try logging in with credentials

## 🔧 Common Fixes Applied

1. **CORS Error**: Fixed by updating CORS configuration
2. **Network Error**: Improved error handling in fetch calls
3. **Token Error**: Better JWT validation and error messages
4. **JSON Parse Error**: Added try-catch for JSON parsing
5. **404 Errors**: Added 404 handler middleware

## 📝 Testing

### Test Backend Directly:
```bash
# Test login endpoint
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@school.com","password":"password123"}'
```

### Test from Browser Console:
```javascript
fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'admin@school.com', password: 'password123' })
})
.then(res => res.json())
.then(data => console.log('Success:', data))
.catch(err => console.error('Error:', err));
```

## ⚠️ Still Having Issues?

1. **Check Backend Console** - Look for error messages
2. **Check Browser Console** - Look for network errors
3. **Check Browser Network Tab** - See actual request/response
4. **Verify MongoDB is Running**
5. **Verify .env file exists and has JWT_SECRET**

## 🎯 Expected Behavior

When everything works:
- ✅ Backend starts without errors
- ✅ Frontend connects to backend
- ✅ Login works and redirects to dashboard
- ✅ API calls return data (not errors)
- ✅ No CORS errors in console
- ✅ No network errors in console

