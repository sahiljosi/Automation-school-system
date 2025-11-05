const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// Mark Attendance
exports.markAttendance = async (req, res) => {
  try {
    const { studentId, date, status, class: className, section, remarks } = req.body;

    // Check if attendance already marked for this date
    const existing = await Attendance.findOne({
      student: studentId,
      date: new Date(date)
    });

    if (existing) {
      existing.status = status;
      existing.remarks = remarks || '';
      await existing.save();
      return res.json({ message: 'Attendance updated successfully', attendance: existing });
    }

    const attendance = new Attendance({
      student: studentId,
      date: new Date(date),
      status,
      class: className,
      section,
      remarks: remarks || ''
    });

    await attendance.save();
    await attendance.populate('student', 'name rollNo class section');

    res.status(201).json({ message: 'Attendance marked successfully', attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Attendance by Date
exports.getAttendanceByDate = async (req, res) => {
  try {
    const { date, class: className, section } = req.query;
    
    const query = { date: new Date(date) };
    if (className) query.class = className;
    if (section) query.section = section;

    const attendance = await Attendance.find(query)
      .populate('student', 'name rollNo class section')
      .sort({ 'student.rollNo': 1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Student Attendance (Monthly)
exports.getStudentAttendance = async (req, res) => {
  try {
    const { studentId, month, year } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const attendance = await Attendance.find({
      student: studentId,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });

    const totalDays = new Date(year, month, 0).getDate();
    const presentDays = attendance.filter(a => a.status === 'present').length;
    const absentDays = attendance.filter(a => a.status === 'absent').length;

    res.json({
      attendance,
      summary: {
        totalDays,
        presentDays,
        absentDays,
        attendancePercentage: ((presentDays / totalDays) * 100).toFixed(2)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Class Attendance
exports.getClassAttendance = async (req, res) => {
  try {
    const { class: className, section, date } = req.query;
    
    const query = {
      class: className,
      date: new Date(date)
    };
    if (section) query.section = section;

    const attendance = await Attendance.find(query)
      .populate('student', 'name rollNo')
      .sort({ 'student.rollNo': 1 });

    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

