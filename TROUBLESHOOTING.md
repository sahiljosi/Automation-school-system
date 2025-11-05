# Troubleshooting Guide - Frontend to Backend Connection

## Common Issues and Solutions

### 1. CORS Errors

**Error**: `Access to fetch at 'http://localhost:5000/api/...' from origin 'http://localhost:3000' has been blocked by CORS policy`

**Solution**: 
- Backend CORS is configured in `backend/server.js`
- Make sure frontend port matches CORS origin (3000 or 5173 for Vite)
- If using different port, update CORS configuration:

```javascript
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000'],
  credentials: true
}));
```

### 2. Network/Connection Errors

**Error**: `Network error. Please check if backend is running.`

**Solutions**:
1. **Check if backend is running**:
   ```bash
   cd backend
   npm start
   ```
   Should see: `🚀 Server running on port 5000`

2. **Check MongoDB connection**:
   - Make sure MongoDB is running
   - Check `.env` file has correct `MONGODB_URI`
   - Should see: `✅ MongoDB Connected Successfully`

3. **Check port conflicts**:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   
   # Mac/Linux
   lsof -i :5000
   ```

4. **Verify proxy configuration** in `frontend/vite.config.js`:
   ```javascript
   server: {
     port: 3000,
     proxy: {
       '/api': {
         target: 'http://localhost:5000',
         changeOrigin: true
       }
     }
   }
   ```

### 3. Authentication/Token Errors

**Error**: `401 Unauthorized` or `Token is not valid`

**Solutions**:
1. **Check JWT_SECRET in backend `.env`**:
   ```env
   JWT_SECRET=your_super_secret_jwt_key_change_this
   ```

2. **Clear localStorage and re-login**:
   ```javascript
   // In browser console
   localStorage.clear();
   // Then login again
   ```

3. **Check token format in requests**:
   - Should be: `Authorization: Bearer <token>`
   - Token stored in localStorage as 'token'

### 4. 404 Route Not Found

**Error**: `Route not found` or `404`

**Solutions**:
1. **Check API endpoint URLs**:
   - Frontend uses: `/api/students`
   - Backend route: `/api/students` (defined in `server.js`)

2. **Verify route files exist**:
   - `backend/routes/students.js`
   - `backend/routes/teachers.js`
   - etc.

3. **Check route registration in `server.js`**:
   ```javascript
   app.use('/api/students', require('./routes/students'));
   ```

### 5. JSON Parsing Errors

**Error**: `Unexpected token < in JSON` or `Invalid JSON response`

**Solutions**:
1. **Backend should always return JSON**:
   ```javascript
   res.json({ message: 'Success', data: ... });
   ```

2. **Check Content-Type headers**:
   ```javascript
   headers: {
     'Content-Type': 'application/json',
     'Authorization': `Bearer ${token}`
   }
   ```

3. **Handle errors properly**:
   ```javascript
   try {
     const data = await response.json();
   } catch (error) {
     console.error('JSON parse error:', error);
   }
   ```

### 6. Database Connection Errors

**Error**: `MongoDB Connection Error` or `Mongoose connection error`

**Solutions**:
1. **Check MongoDB is running**:
   ```bash
   # Windows
   net start MongoDB
   
   # Mac/Linux
   sudo systemctl start mongod
   ```

2. **Verify connection string in `.env`**:
   ```env
   MONGODB_URI=mongodb://localhost:27017/school_erp
   ```

3. **For MongoDB Atlas**:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_erp
   ```

### 7. Environment Variables Not Loading

**Error**: `JWT_SECRET is not defined` or `Cannot read property`

**Solutions**:
1. **Create `.env` file in backend folder**:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/school_erp
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

2. **Install dotenv** (should already be installed):
   ```bash
   npm install dotenv
   ```

3. **Load dotenv at top of `server.js`**:
   ```javascript
   require('dotenv').config();
   ```

### 8. Module Not Found Errors

**Error**: `Cannot find module` or `require is not defined`

**Solutions**:
1. **Install all dependencies**:
   ```bash
   cd backend
   npm install
   
   cd ../frontend
   npm install
   ```

2. **Check file paths**:
   - Use relative paths: `require('./routes/auth')`
   - Not absolute: `require('/routes/auth')`

### 9. Port Already in Use

**Error**: `Port 5000 is already in use` or `EADDRINUSE`

**Solutions**:
1. **Find and kill process**:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:5000 | xargs kill -9
   ```

2. **Or change port in `.env`**:
   ```env
   PORT=5001
   ```
   And update frontend proxy in `vite.config.js`

### 10. Response Status Errors

**Error**: `Failed to fetch` or `Response status: 500`

**Solutions**:
1. **Check backend console for errors**
2. **Verify request body format**:
   ```javascript
   body: JSON.stringify({ email, password })
   ```

3. **Check backend route handlers**:
   - All async functions should have try-catch
   - Return proper JSON responses
   - Handle errors with status codes

## Quick Checklist

Before reporting issues, verify:

- [ ] Backend server is running on port 5000
- [ ] MongoDB is running and connected
- [ ] `.env` file exists in backend with all required variables
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Backend dependencies installed (`npm install`)
- [ ] No port conflicts (5000, 3000)
- [ ] Browser console shows actual error
- [ ] Backend console shows requests received
- [ ] CORS configuration includes frontend URL
- [ ] JWT_SECRET is set in backend `.env`

## Testing Connection

1. **Test backend directly**:
   ```bash
   curl http://localhost:5000/api/auth/login -X POST -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"test"}'
   ```

2. **Test from frontend**:
   ```javascript
   fetch('/api/auth/login', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ email: 'test@test.com', password: 'test' })
   })
   .then(res => res.json())
   .then(data => console.log(data))
   .catch(err => console.error('Error:', err));
   ```

## Still Having Issues?

1. Check browser Network tab in DevTools
2. Check backend console for errors
3. Verify all file paths are correct
4. Make sure all packages are installed
5. Restart both frontend and backend servers

