# Environment Variables Setup

## Quick Fix for "Server configuration error"

The error occurs because the `.env` file is missing or `JWT_SECRET` is not set.

## Solution

### Step 1: Create `.env` file in `backend` folder

Create a file named `.env` in the `backend` directory with this content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_erp
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_123456789
NODE_ENV=development
```

### Step 2: Restart Backend Server

After creating the `.env` file, restart your backend server:

```bash
# Stop the current server (Ctrl+C)
# Then start again
cd backend
npm start
```

### Step 3: Verify

Check the backend console. You should see:
- `✅ MongoDB Connected Successfully`
- `🚀 Server running on port 5000`

No error about JWT_SECRET.

## Important Notes

1. **Never commit `.env` to git** - It's already in `.gitignore`

2. **Change JWT_SECRET in production** - Use a strong, random secret

3. **MongoDB URI** - If using MongoDB Atlas, replace with your connection string

## File Location

The `.env` file should be in:
```
backend/
  .env          ← Create this file here
  server.js
  package.json
  ...
```

## Testing

After setup, test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "OK",
  "mongodb": "Connected",
  "jwtSecret": "Configured"
}
```

## Still Getting Error?

1. Make sure `.env` file is in `backend` folder (not root)
2. Make sure file is named exactly `.env` (not `.env.txt`)
3. Restart backend server after creating file
4. Check backend console for any error messages
5. Verify `dotenv` package is installed: `npm install dotenv`

