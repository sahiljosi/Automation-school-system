const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  class: {
    type: String,
    required: true
  },
  section: {
    type: String,
    required: true
  },
  rollNo: {
    type: Number,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  parentContact: {
    type: String,
    required: true
  },
  dateOfBirth: {
    type: Date,
    default: null
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    default: 'Male'
  }
}, {
  timestamps: true
});

// Compound index to ensure unique roll number per class-section
studentSchema.index({ class: 1, section: 1, rollNo: 1 }, { unique: true });

module.exports = mongoose.model('Student', studentSchema);

