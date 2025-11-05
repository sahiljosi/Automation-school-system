import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import { FiUsers, FiUser, FiCalendar, FiDollarSign, FiBook, FiBell } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    attendanceToday: 0,
    pendingFees: 0,
    exams: 0,
    notices: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch students count
      const studentsRes = await fetch('/api/students?limit=1', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (studentsRes.ok) {
        const studentsData = await studentsRes.json();
        setStats(prev => ({ ...prev, students: studentsData.pagination?.total || 0 }));
      }

      // Fetch teachers count
      const teachersRes = await fetch('/api/teachers', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (teachersRes.ok) {
        const teachersData = await teachersRes.json();
        setStats(prev => ({ ...prev, teachers: teachersData.length || 0 }));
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
    }
  };

  const statCards = [
    { label: 'Total Students', value: stats.students, icon: FiUsers, color: 'bg-blue-500' },
    { label: 'Total Teachers', value: stats.teachers, icon: FiUser, color: 'bg-green-500' },
    { label: 'Today\'s Attendance', value: stats.attendanceToday, icon: FiCalendar, color: 'bg-yellow-500' },
    { label: 'Pending Fees', value: stats.pendingFees, icon: FiDollarSign, color: 'bg-red-500' },
    { label: 'Exams', value: stats.exams, icon: FiBook, color: 'bg-purple-500' },
    { label: 'Notices', value: stats.notices, icon: FiBell, color: 'bg-indigo-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Welcome back, {user?.name}!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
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

      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button 
            onClick={() => window.location.href = '/students'}
            className="p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors text-left"
          >
            <FiUsers className="w-6 h-6 text-primary-600 mb-2" />
            <p className="font-medium text-gray-900">Add Student</p>
          </button>
          <button 
            onClick={() => window.location.href = '/teachers'}
            className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
          >
            <FiUser className="w-6 h-6 text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Add Teacher</p>
          </button>
          <button 
            onClick={() => window.location.href = '/attendance'}
            className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors text-left"
          >
            <FiCalendar className="w-6 h-6 text-yellow-600 mb-2" />
            <p className="font-medium text-gray-900">Mark Attendance</p>
          </button>
          <button 
            onClick={() => window.location.href = '/exams'}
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

