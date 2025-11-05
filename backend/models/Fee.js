const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  dueDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['paid', 'pending'],
    default: 'pending'
  },
  paidDate: {
    type: Date,
    default: null
  },
  paymentMethod: {
    type: String,
    default: ''
  },
  remarks: {
    type: String,
    default: ''
  },
  month: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

feeSchema.index({ student: 1, month: 1, year: 1 });

module.exports = mongoose.model('Fee', feeSchema);

