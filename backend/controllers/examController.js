const Exam = require('../models/Exam');
const Student = require('../models/Student');

// Create Exam Entry
exports.createExam = async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    await exam.populate('student', 'name class section rollNo');
    res.status(201).json({ message: 'Exam entry created successfully', exam });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Exams
exports.getAllExams = async (req, res) => {
  try {
    const { studentId, examType, subject, class: className } = req.query;
    const query = {};

    if (studentId) query.student = studentId;
    if (examType) query.examType = examType;
    if (subject) query.subject = subject;
    if (className) query.class = className;

    const exams = await Exam.find(query)
      .populate('student', 'name class section rollNo')
      .sort({ date: -1 });

    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Exam
exports.getExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id)
      .populate('student', 'name class section rollNo');
    
    if (!exam) {
      return res.status(404).json({ message: 'Exam entry not found' });
    }
    res.json(exam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Exam
exports.updateExam = async (req, res) => {
  try {
    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('student', 'name class section rollNo');

    if (!exam) {
      return res.status(404).json({ message: 'Exam entry not found' });
    }

    res.json({ message: 'Exam updated successfully', exam });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Exam
exports.deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);
    if (!exam) {
      return res.status(404).json({ message: 'Exam entry not found' });
    }
    res.json({ message: 'Exam entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Student Report Card
exports.getReportCard = async (req, res) => {
  try {
    const { studentId, examType } = req.query;
    
    const query = { student: studentId };
    if (examType) query.examType = examType;

    const exams = await Exam.find(query)
      .populate('student', 'name class section rollNo')
      .sort({ subject: 1 });

    if (exams.length === 0) {
      return res.status(404).json({ message: 'No exam records found' });
    }

    const totalMarks = exams.reduce((sum, exam) => sum + exam.totalMarks, 0);
    const obtainedMarks = exams.reduce((sum, exam) => sum + exam.marksObtained, 0);
    const percentage = ((obtainedMarks / totalMarks) * 100).toFixed(2);

    res.json({
      student: exams[0].student,
      examType: examType || 'All',
      exams,
      summary: {
        totalMarks,
        obtainedMarks,
        percentage,
        totalSubjects: exams.length
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

