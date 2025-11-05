import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Timetable = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    class: '',
    section: '',
    day: 'Monday',
    periods: [{ period: 1, subject: '', teacher: '', startTime: '', endTime: '' }]
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    fetchTimetable();
    if (user?.role === 'admin') {
      fetchTeachers();
    }
  }, []);

  const fetchTimetable = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const queryParams = new URLSearchParams();
      if (formData.class) queryParams.append('class', formData.class);
      if (formData.section) queryParams.append('section', formData.section);
      
      const response = await fetch(
        `/api/timetable?${queryParams.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.ok) {
        const data = await response.json();
        setTimetable(data);
      }
    } catch (error) {
      toast.error('Failed to fetch timetable');
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/teachers', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setTeachers(data);
      }
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('/api/timetable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast.success('Timetable saved!');
        setIsModalOpen(false);
        fetchTimetable();
      } else {
        const data = await response.json();
        toast.error(data.message || 'Failed to save timetable');
      }
    } catch (error) {
      toast.error('Network error');
    }
  };

  const addPeriod = () => {
    setFormData({
      ...formData,
      periods: [
        ...formData.periods,
        { period: formData.periods.length + 1, subject: '', teacher: '', startTime: '', endTime: '' }
      ]
    });
  };

  const removePeriod = (index) => {
    setFormData({
      ...formData,
      periods: formData.periods.filter((_, i) => i !== index)
    });
  };

  const updatePeriod = (index, field, value) => {
    const updatedPeriods = [...formData.periods];
    updatedPeriods[index] = { ...updatedPeriods[index], [field]: value };
    setFormData({ ...formData, periods: updatedPeriods });
  };

  const groupedTimetable = timetable.reduce((acc, item) => {
    if (!acc[item.day]) acc[item.day] = [];
    acc[item.day].push(item);
    return acc;
  }, {});

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Class Timetable</h1>
        {user?.role === 'admin' && (
          <button
            onClick={() => {
              setFormData({
                class: '',
                section: '',
                day: 'Monday',
                periods: [{ period: 1, subject: '', teacher: '', startTime: '', endTime: '' }]
              });
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
          >
            <FiPlus className="w-5 h-5" />
            Add Timetable
          </button>
        )}
      </div>

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <input
              type="text"
              value={formData.class}
              onChange={(e) => {
                setFormData({ ...formData, class: e.target.value });
                setTimeout(fetchTimetable, 500);
              }}
              placeholder="e.g., 10"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
            <input
              type="text"
              value={formData.section}
              onChange={(e) => {
                setFormData({ ...formData, section: e.target.value });
                setTimeout(fetchTimetable, 500);
              }}
              placeholder="e.g., A"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : timetable.length > 0 ? (
          <div className="overflow-x-auto">
            {days.map((day) => {
              const dayTimetable = groupedTimetable[day] || [];
              if (dayTimetable.length === 0) return null;
              
              return (
                <div key={day} className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{day}</h3>
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teacher</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {dayTimetable[0].periods
                        .sort((a, b) => a.period - b.period)
                        .map((period, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm text-gray-900">{period.period}</td>
                            <td className="px-4 py-3 text-sm text-gray-900">{period.subject}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {period.teacher?.name || 'N/A'}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600">
                              {period.startTime} - {period.endTime}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No timetable found. Please select class and section.
          </div>
        )}
      </Card>

      {user?.role === 'admin' && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Add Timetable"
          size="xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <input
                  type="text"
                  required
                  value={formData.class}
                  onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                <input
                  type="text"
                  required
                  value={formData.section}
                  onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
                <select
                  required
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  {days.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">Periods</label>
                <button
                  type="button"
                  onClick={addPeriod}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  + Add Period
                </button>
              </div>
              {formData.periods.map((period, index) => (
                <div key={index} className="grid grid-cols-5 gap-2 mb-2">
                  <input
                    type="number"
                    value={period.period}
                    onChange={(e) => updatePeriod(index, 'period', parseInt(e.target.value))}
                    placeholder="Period"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                  <input
                    type="text"
                    value={period.subject}
                    onChange={(e) => updatePeriod(index, 'subject', e.target.value)}
                    placeholder="Subject"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                  <select
                    value={period.teacher}
                    onChange={(e) => updatePeriod(index, 'teacher', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Teacher</option>
                    {teachers.map((teacher) => (
                      <option key={teacher._id} value={teacher._id}>
                        {teacher.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="time"
                    value={period.startTime}
                    onChange={(e) => updatePeriod(index, 'startTime', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                  <div className="flex gap-2">
                    <input
                      type="time"
                      value={period.endTime}
                      onChange={(e) => updatePeriod(index, 'endTime', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      required
                    />
                    {formData.periods.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePeriod(index)}
                        className="px-2 py-1 text-red-600 hover:text-red-800"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Save Timetable
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default Timetable;

