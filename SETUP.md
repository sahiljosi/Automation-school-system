# Setup Instructions

## Quick Start Guide

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_erp
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
# or
mongod
```

Start the backend server:
```bash
npm start
# or for development
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Create Initial Users

You need to create users to login. You can do this by:

#### Option 1: Using API (Postman/Thunder Client)

1. Register an Admin user:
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

2. Register a Teacher:
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Teacher User",
  "email": "teacher@school.com",
  "password": "password123",
  "role": "teacher"
}
```

3. First, create a Student record:
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json
Authorization: Bearer <admin_token>

{
  "name": "John Doe",
  "email": "john@student.com",
  "class": "10",
  "section": "A",
  "rollNo": 1,
  "address": "123 Main St",
  "parentContact": "1234567890"
}
```

Then create a Student user linked to that student:
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Student User",
  "email": "student@school.com",
  "password": "password123",
  "role": "student",
  "studentId": "<student_id_from_above>"
}
```

#### Option 2: Using MongoDB Shell

```javascript
// Connect to MongoDB
use school_erp

// Create a User (password will be hashed automatically)
db.users.insertOne({
  name: "Admin User",
  email: "admin@school.com",
  password: "$2b$10$YourHashedPasswordHere", // Use bcrypt to hash "password123"
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Note**: For production, always hash passwords properly using bcrypt.

### 4. Access the Application

1. Open `http://localhost:3000`
2. Login with your credentials
3. Start managing your school!

## MongoDB Atlas Setup (Cloud Database)

If you want to use MongoDB Atlas instead of local MongoDB:

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `.env` file:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_erp
```

## Troubleshooting

### Backend Issues

- **MongoDB Connection Error**: Make sure MongoDB is running
- **Port Already in Use**: Change PORT in `.env` file
- **JWT Secret Error**: Make sure JWT_SECRET is set in `.env`

### Frontend Issues

- **API Connection Error**: Make sure backend is running on port 5000
- **CORS Error**: Check backend CORS configuration
- **Build Errors**: Delete `node_modules` and reinstall

### Common Solutions

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check if ports are available
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :5000
lsof -i :3000
```

## Development Tips

1. Use `npm run dev` for auto-reload during development
2. Check browser console for frontend errors
3. Check terminal for backend errors
4. Use Postman or similar tools to test API endpoints

