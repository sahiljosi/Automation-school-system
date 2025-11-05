# School ERP System

A comprehensive School ERP (Enterprise Resource Planning) web application built with React.js, Node.js, Express.js, and MongoDB. This system automates school administration with full authentication and complete school management modules.

## Features

### Authentication
- Role-based authentication (Admin, Teacher, Student)
- JWT token-based security
- Secure password hashing with bcrypt

### Student Management
- Add, Update, Delete Students
- View Students with pagination and search
- Assign class & section

### Teacher Management
- Add, Update, Delete Teachers
- Assign subject & class

### Fees Management
- Fees entry with amount, due date, and status
- Paid/Pending status tracking
- Generate and download PDF receipt

### Attendance System
- Daily attendance marking (present/absent)
- Monthly attendance view
- Class-wise attendance tracking

### Exam & Result Module
- Add exam marks
- Update marks
- Generate report card (PDF)

### Class Timetable
- Add/Update timetable
- View timetable per class & teacher

### Notice/Announcement System
- Admin can post notices
- Teachers/Students can view notices
- Priority-based notices

## Tech Stack

### Frontend
- React.js (Functional Components + Hooks)
- TailwindCSS (Responsive, Mobile-first UI)
- React Router DOM
- React Icons
- react-hot-toast (Notifications)
- Fetch API

### Backend
- Node.js + Express.js (MVC Architecture)
- MongoDB + Mongoose
- bcrypt (Password Hashing)
- JWT Authentication
- CORS

## Project Structure

```
school-erp/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── teacherController.js
│   │   ├── attendanceController.js
│   │   ├── feeController.js
│   │   ├── examController.js
│   │   ├── timetableController.js
│   │   └── noticeController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Teacher.js
│   │   ├── Attendance.js
│   │   ├── Fee.js
│   │   ├── Exam.js
│   │   ├── Timetable.js
│   │   └── Notice.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── students.js
│   │   ├── teachers.js
│   │   ├── attendance.js
│   │   ├── fees.js
│   │   ├── exams.js
│   │   ├── timetable.js
│   │   └── notices.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── Teachers.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── Fees.jsx
│   │   │   ├── Exams.jsx
│   │   │   ├── Timetable.jsx
│   │   │   └── Notices.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school_erp
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Default Credentials

You need to create users through the registration API or directly in MongoDB. Here are example credentials (you'll need to register these first):

- **Admin**: admin@school.com / password123
- **Teacher**: teacher@school.com / password123
- **Student**: student@school.com / password123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Students
- `GET /api/students` - Get all students (with pagination & search)
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Create student (Admin only)
- `PUT /api/students/:id` - Update student (Admin only)
- `DELETE /api/students/:id` - Delete student (Admin only)

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get single teacher
- `POST /api/teachers` - Create teacher (Admin only)
- `PUT /api/teachers/:id` - Update teacher (Admin only)
- `DELETE /api/teachers/:id` - Delete teacher (Admin only)

### Attendance
- `POST /api/attendance` - Mark attendance (Admin/Teacher)
- `GET /api/attendance/date` - Get attendance by date
- `GET /api/attendance/student` - Get student attendance (Monthly)
- `GET /api/attendance/class` - Get class attendance

### Fees
- `GET /api/fees` - Get all fees
- `GET /api/fees/:id` - Get single fee
- `GET /api/fees/student/:studentId` - Get student fee summary
- `POST /api/fees` - Create fee entry (Admin)
- `PUT /api/fees/:id` - Update fee status (Admin)
- `DELETE /api/fees/:id` - Delete fee (Admin)

### Exams
- `GET /api/exams` - Get all exams
- `GET /api/exams/:id` - Get single exam
- `GET /api/exams/report-card` - Get report card
- `POST /api/exams` - Create exam entry (Admin/Teacher)
- `PUT /api/exams/:id` - Update exam (Admin/Teacher)
- `DELETE /api/exams/:id` - Delete exam (Admin)

### Timetable
- `GET /api/timetable` - Get timetable
- `GET /api/timetable/teacher` - Get teacher timetable
- `POST /api/timetable` - Create/Update timetable (Admin)
- `DELETE /api/timetable/:id` - Delete timetable (Admin)

### Notices
- `GET /api/notices` - Get all notices
- `GET /api/notices/:id` - Get single notice
- `POST /api/notices` - Create notice (Admin/Teacher)
- `PUT /api/notices/:id` - Update notice
- `DELETE /api/notices/:id` - Delete notice

## Usage

1. **Start MongoDB**: Make sure MongoDB is running on your system or use MongoDB Atlas connection string.

2. **Start Backend**: 
   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Start Frontend**: 
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access Application**: Open `http://localhost:3000` in your browser.

5. **Login**: Use the login page to authenticate with your credentials.

## Role-Based Access

- **Admin**: Full access to all modules
- **Teacher**: Can view students, mark attendance, add exams, post notices
- **Student**: Can view their own fees, exams, timetable, and notices

## Notes

- All API calls use Fetch API (no Axios)
- JWT tokens are stored in localStorage
- Passwords are hashed using bcrypt
- The application is fully responsive and mobile-friendly
- PDF generation for receipts and report cards is implemented using basic text file generation (can be enhanced with libraries like jsPDF)

## Future Enhancements

- Enhanced PDF generation with proper formatting
- Email notifications
- File upload for student documents
- SMS integration for attendance alerts
- Advanced reporting and analytics
- Mobile app integration

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.

