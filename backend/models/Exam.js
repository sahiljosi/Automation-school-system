const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  examType: {
    type: String,
    required: true,
    enum: ['Mid-Term', 'Final', 'Quiz', 'Assignment']
  },
  subject: {
    type: String,
    required: true
  },
  marksObtained: {
    type: Number,
    required: true,
    min: 0
  },
  totalMarks: {
    type: Number,
    required: true,
    min: 1
  },
  class: {
    type: String,
    required: true
  },
  section: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  remarks: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

examSchema.index({ student: 1, examType: 1, subject: 1 });

module.exports = mongoose.model('Exam', examSchema);

