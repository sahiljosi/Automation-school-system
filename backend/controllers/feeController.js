const Fee = require('../models/Fee');
const Student = require('../models/Student');

// Create Fee Entry
exports.createFee = async (req, res) => {
  try {
    const fee = new Fee(req.body);
    await fee.save();
    await fee.populate('student', 'name class section rollNo');
    res.status(201).json({ message: 'Fee entry created successfully', fee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Fees with Filters
exports.getAllFees = async (req, res) => {
  try {
    const { studentId, status, month, year } = req.query;
    const query = {};

    if (studentId) query.student = studentId;
    if (status) query.status = status;
    if (month) query.month = month;
    if (year) query.year = parseInt(year);

    const fees = await Fee.find(query)
      .populate('student', 'name class section rollNo email')
      .sort({ createdAt: -1 });

    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Fee
exports.getFee = async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id)
      .populate('student', 'name class section rollNo email address parentContact');
    
    if (!fee) {
      return res.status(404).json({ message: 'Fee entry not found' });
    }
    res.json(fee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Fee Status (Mark as Paid)
exports.updateFee = async (req, res) => {
  try {
    const { status, paidDate, paymentMethod } = req.body;
    
    const fee = await Fee.findByIdAndUpdate(
      req.params.id,
      {
        status: status || 'paid',
        paidDate: paidDate || new Date(),
        paymentMethod: paymentMethod || ''
      },
      { new: true, runValidators: true }
    ).populate('student', 'name class section rollNo');

    if (!fee) {
      return res.status(404).json({ message: 'Fee entry not found' });
    }

    res.json({ message: 'Fee updated successfully', fee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Fee
exports.deleteFee = async (req, res) => {
  try {
    const fee = await Fee.findByIdAndDelete(req.params.id);
    if (!fee) {
      return res.status(404).json({ message: 'Fee entry not found' });
    }
    res.json({ message: 'Fee entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Student Fee Summary
exports.getStudentFeeSummary = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const fees = await Fee.find({ student: studentId })
      .sort({ year: -1, month: -1 });

    const totalAmount = fees.reduce((sum, fee) => sum + fee.amount, 0);
    const paidAmount = fees
      .filter(fee => fee.status === 'paid')
      .reduce((sum, fee) => sum + fee.amount, 0);
    const pendingAmount = totalAmount - paidAmount;

    res.json({
      summary: {
        totalAmount,
        paidAmount,
        pendingAmount,
        totalFees: fees.length,
        paidFees: fees.filter(f => f.status === 'paid').length,
        pendingFees: fees.filter(f => f.status === 'pending').length
      },
      fees
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

