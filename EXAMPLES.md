# Code Examples - Login Form & Dashboard

## 1. Enhanced Login Form with Additional Input Fields

Here's an example of how to add more input fields to the sign-in form:

```jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi';

const Login = () => {
  // State for form data - Add more fields here
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '',
    role: 'student', // New field: Role selection
    rememberMe: false // New field: Remember me checkbox
  });
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Handle checkbox differently
    if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // You can use formData.role if needed for API
    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      // Save to localStorage if remember me is checked
      if (formData.rememberMe) {
        localStorage.setItem('rememberEmail', formData.email);
      }
      navigate('/');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-primary-700 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">School ERP</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Role Selection Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Login As
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Demo Credentials:</p>
          <p className="mt-2">Admin: admin@school.com / password123</p>
          <p>Teacher: teacher@school.com / password123</p>
          <p>Student: student@school.com / password123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
```

## 2. How Dashboard (Home Page) Works

The Dashboard fetches and displays statistics. Here's how it works:

### Key Components:

1. **State Management**: Uses `useState` to store statistics
2. **Data Fetching**: `useEffect` fetches data when component mounts
3. **Display**: Shows cards with statistics and quick action buttons

### Enhanced Dashboard Example:

```jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import { FiUsers, FiUser, FiCalendar, FiDollarSign, FiBook, FiBell } from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    attendanceToday: 0,
    pendingFees: 0,
    exams: 0,
    notices: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      // Fetch students count
      const studentsRes = await fetch('/api/students?limit=1', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (studentsRes.ok) {
        const studentsData = await studentsRes.json();
        setStats(prev => ({ 
          ...prev, 
          students: studentsData.pagination?.total || 0 
        }));
      }

      // Fetch teachers count
      const teachersRes = await fetch('/api/teachers', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (teachersRes.ok) {
        const teachersData = await teachersRes.json();
        setStats(prev => ({ ...prev, teachers: teachersData.length || 0 }));
      }

      // Fetch pending fees
      const feesRes = await fetch('/api/fees?status=pending', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (feesRes.ok) {
        const feesData = await feesRes.json();
        const totalPending = feesData.reduce((sum, fee) => sum + fee.amount, 0);
        setStats(prev => ({ 
          ...prev, 
          pendingFees: feesData.length,
          pendingFeesAmount: totalPending 
        }));
      }

      // Fetch notices count
      const noticesRes = await fetch('/api/notices', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (noticesRes.ok) {
        const noticesData = await noticesRes.json();
        setStats(prev => ({ ...prev, notices: noticesData.length || 0 }));
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Quick action handlers
  const handleQuickAction = (action) => {
    switch(action) {
      case 'students':
        navigate('/students');
        break;
      case 'teachers':
        navigate('/teachers');
        break;
      case 'attendance':
        navigate('/attendance');
        break;
      case 'exams':
        navigate('/exams');
        break;
      default:
        break;
    }
  };

  const statCards = [
    { 
      label: 'Total Students', 
      value: stats.students, 
      icon: FiUsers, 
      color: 'bg-blue-500',
      action: () => handleQuickAction('students')
    },
    { 
      label: 'Total Teachers', 
      value: stats.teachers, 
      icon: FiUser, 
      color: 'bg-green-500',
      action: () => handleQuickAction('teachers')
    },
    { 
      label: 'Today\'s Attendance', 
      value: stats.attendanceToday, 
      icon: FiCalendar, 
      color: 'bg-yellow-500',
      action: () => handleQuickAction('attendance')
    },
    { 
      label: 'Pending Fees', 
      value: stats.pendingFees, 
      icon: FiDollarSign, 
      color: 'bg-red-500',
      action: () => navigate('/fees')
    },
    { 
      label: 'Exams', 
      value: stats.exams, 
      icon: FiBook, 
      color: 'bg-purple-500',
      action: () => handleQuickAction('exams')
    },
    { 
      label: 'Notices', 
      value: stats.notices, 
      icon: FiBell, 
      color: 'bg-indigo-500',
      action: () => navigate('/notices')
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-1">
          {user?.role === 'admin' && 'Manage your school efficiently'}
          {user?.role === 'teacher' && 'Track your classes and students'}
          {user?.role === 'student' && 'View your academic progress'}
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow" onClick={stat.action}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button 
            onClick={() => handleQuickAction('students')}
            className="p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors text-left"
          >
            <FiUsers className="w-6 h-6 text-primary-600 mb-2" />
            <p className="font-medium text-gray-900">Add Student</p>
          </button>
          <button 
            onClick={() => handleQuickAction('teachers')}
            className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
          >
            <FiUser className="w-6 h-6 text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Add Teacher</p>
          </button>
          <button 
            onClick={() => handleQuickAction('attendance')}
            className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors text-left"
          >
            <FiCalendar className="w-6 h-6 text-yellow-600 mb-2" />
            <p className="font-medium text-gray-900">Mark Attendance</p>
          </button>
          <button 
            onClick={() => handleQuickAction('exams')}
            className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-left"
          >
            <FiBook className="w-6 h-6 text-purple-600 mb-2" />
            <p className="font-medium text-gray-900">Add Exam</p>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
```

## 3. Common Input Field Patterns

### Text Input with Icon:
```jsx
<div className="relative">
  <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleChange}
    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
    placeholder="Enter email"
  />
</div>
```

### Dropdown Select:
```jsx
<select
  name="role"
  value={formData.role}
  onChange={handleChange}
  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
>
  <option value="student">Student</option>
  <option value="teacher">Teacher</option>
  <option value="admin">Admin</option>
</select>
```

### Checkbox:
```jsx
<div className="flex items-center">
  <input
    type="checkbox"
    name="rememberMe"
    checked={formData.rememberMe}
    onChange={handleChange}
    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
  />
  <label className="ml-2 block text-sm text-gray-700">
    Remember me
  </label>
</div>
```

### Textarea:
```jsx
<textarea
  name="remarks"
  value={formData.remarks}
  onChange={handleChange}
  rows="3"
  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
  placeholder="Enter remarks"
/>
```

## 4. Form Validation Example

```jsx
const [errors, setErrors] = useState({});

const validateForm = () => {
  const newErrors = {};
  
  if (!formData.email) {
    newErrors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = 'Email is invalid';
  }
  
  if (!formData.password) {
    newErrors.password = 'Password is required';
  } else if (formData.password.length < 6) {
    newErrors.password = 'Password must be at least 6 characters';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!validateForm()) {
    return;
  }
  
  // Submit form...
};
```

## 5. Complete Form Example with All Input Types

```jsx
const [formData, setFormData] = useState({
  // Text inputs
  name: '',
  email: '',
  phone: '',
  
  // Select dropdown
  role: 'student',
  class: '',
  
  // Number input
  rollNo: '',
  age: '',
  
  // Date input
  dateOfBirth: '',
  
  // Checkbox
  termsAccepted: false,
  
  // Radio buttons
  gender: 'male',
  
  // Textarea
  address: '',
  remarks: ''
});

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  
  setFormData(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }));
};

return (
  <form onSubmit={handleSubmit} className="space-y-4">
    {/* Text Input */}
    <input
      type="text"
      name="name"
      value={formData.name}
      onChange={handleChange}
      placeholder="Enter name"
    />
    
    {/* Number Input */}
    <input
      type="number"
      name="rollNo"
      value={formData.rollNo}
      onChange={handleChange}
      placeholder="Roll Number"
    />
    
    {/* Date Input */}
    <input
      type="date"
      name="dateOfBirth"
      value={formData.dateOfBirth}
      onChange={handleChange}
    />
    
    {/* Radio Buttons */}
    <div>
      <label>
        <input
          type="radio"
          name="gender"
          value="male"
          checked={formData.gender === 'male'}
          onChange={handleChange}
        />
        Male
      </label>
      <label>
        <input
          type="radio"
          name="gender"
          value="female"
          checked={formData.gender === 'female'}
          onChange={handleChange}
        />
        Female
      </label>
    </div>
  </form>
);
```

