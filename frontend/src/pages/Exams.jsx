import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import { FiPlus, FiDownload, FiEdit, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Exams = () => {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState(null);
  const [formData, setFormData] = useState({
    student: '',
    examType: 'Mid-Term',
    subject: '',
    marksObtained: '',
    totalMarks: '',
    class: '',
    section: '',
    remarks: ''
  });

  useEffect(() => {
    fetchExams();
    if (user?.role === 'admin' || user?.role === 'teacher') {
      fetchStudents();
    }
  }, []);

  const fetchExams = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const url = user?.role === 'student'
        ? `/api/exams?studentId=${user.studentId}`
        : '/api/exams';
      
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setExams(data);
      }
    } catch (error) {
      toast.error('Failed to fetch exams');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/students?limit=1000', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setStudents(data.students || []);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const url = editingExam
        ? `/api/exams/${editingExam._id}`
        : '/api/exams';
      const method = editingExam ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          marksObtained: parseFloat(formData.marksObtained),
          totalMarks: parseFloat(formData.totalMarks)
        })
      });

      if (response.ok) {
        toast.success(editingExam ? 'Exam updated!' : 'Exam entry created!');
        setIsModalOpen(false);
        setEditingExam(null);
        setFormData({
          student: '',
          examType: 'Mid-Term',
          subject: '',
          marksObtained: '',
          totalMarks: '',
          class: '',
          section: '',
          remarks: ''
        });
        fetchExams();
      } else {
        const data = await response.json();
        toast.error(data.message || 'Failed to save exam');
      }
    } catch (error) {
      toast.error('Network error');
    }
  };

  const handleEdit = (exam) => {
    setEditingExam(exam);
    setFormData({
      student: exam.student._id || exam.student,
      examType: exam.examType,
      subject: exam.subject,
      marksObtained: exam.marksObtained.toString(),
      totalMarks: exam.totalMarks.toString(),
      class: exam.class,
      section: exam.section,
      remarks: exam.remarks || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this exam entry?')) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/exams/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        toast.success('Exam entry deleted!');
        fetchExams();
      } else {
        toast.error('Failed to delete exam');
      }
    } catch (error) {
      toast.error('Network error');
    }
  };

  const downloadReportCard = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `/api/exams/report-card?studentId=${user.studentId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.ok) {
        const data = await response.json();
        const reportCard = `
          REPORT CARD
          ===========
          Student: ${data.student.name}
          Class: ${data.student.class} - ${data.student.section}
          Roll No: ${data.student.rollNo}
          Exam Type: ${data.examType}
          
          SUBJECTS:
          ${data.exams.map(exam => `
          ${exam.subject}: ${exam.marksObtained}/${exam.totalMarks} (${((exam.marksObtained / exam.totalMarks) * 100).toFixed(2)}%)
          `).join('')}
          
          SUMMARY:
          Total Marks: ${data.summary.obtainedMarks}/${data.summary.totalMarks}
          Percentage: ${data.summary.percentage}%
          Total Subjects: ${data.summary.totalSubjects}
        `;

        const blob = new Blob([reportCard], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report-card-${data.student.name}.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }
    } catch (error) {
      toast.error('Failed to generate report card');
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Exams & Results</h1>
        <div className="flex gap-2">
          {user?.role === 'student' && (
            <button
              onClick={downloadReportCard}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              <FiDownload className="w-5 h-5" />
              Download Report Card
            </button>
          )}
          {(user?.role === 'admin' || user?.role === 'teacher') && (
            <button
              onClick={() => {
                setEditingExam(null);
                setFormData({
                  student: '',
                  examType: 'Mid-Term',
                  subject: '',
                  marksObtained: '',
                  totalMarks: '',
                  class: '',
                  section: '',
                  remarks: ''
                });
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
            >
              <FiPlus className="w-5 h-5" />
              Add Exam Entry
            </button>
          )}
        </div>
      </div>

      <Card>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exam Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                  {(user?.role === 'admin' || user?.role === 'teacher') && (
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {exams.map((exam) => {
                  const percentage = ((exam.marksObtained / exam.totalMarks) * 100).toFixed(2);
                  return (
                    <tr key={exam._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {exam.student?.name || 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{exam.examType}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{exam.subject}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        {exam.marksObtained}/{exam.totalMarks}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            percentage >= 80
                              ? 'bg-green-100 text-green-800'
                              : percentage >= 60
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {percentage}%
                        </span>
                      </td>
                      {(user?.role === 'admin' || user?.role === 'teacher') && (
                        <td className="px-4 py-3 text-sm">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(exam)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <FiEdit className="w-4 h-4" />
                            </button>
                            {user?.role === 'admin' && (
                              <button
                                onClick={() => handleDelete(exam._id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <FiTrash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {(user?.role === 'admin' || user?.role === 'teacher') && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingExam(null);
          }}
          title={editingExam ? 'Edit Exam Entry' : 'Add Exam Entry'}
          size="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
              <select
                required
                value={formData.student}
                onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select Student</option>
                {students.map((student) => (
                  <option key={student._id} value={student._id}>
                    {student.name} - {student.class} {student.section}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Exam Type</label>
                <select
                  required
                  value={formData.examType}
                  onChange={(e) => setFormData({ ...formData, examType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Mid-Term">Mid-Term</option>
                  <option value="Final">Final</option>
                  <option value="Quiz">Quiz</option>
                  <option value="Assignment">Assignment</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Marks Obtained</label>
                <input
                  type="number"
                  required
                  value={formData.marksObtained}
                  onChange={(e) => setFormData({ ...formData, marksObtained: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Marks</label>
                <input
                  type="number"
                  required
                  value={formData.totalMarks}
                  onChange={(e) => setFormData({ ...formData, totalMarks: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
              <textarea
                value={formData.remarks}
                onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                rows="3"
              />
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
                {editingExam ? 'Update' : 'Add'} Exam
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default Exams;

