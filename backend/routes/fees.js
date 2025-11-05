const express = require('express');
const router = express.Router();
const {
  createFee,
  getAllFees,
  getFee,
  updateFee,
  deleteFee,
  getStudentFeeSummary
} = require('../controllers/feeController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth);

router.get('/', getAllFees);
router.get('/student/:studentId', getStudentFeeSummary);
router.get('/:id', getFee);
router.post('/', authorize('admin'), createFee);
router.put('/:id', authorize('admin'), updateFee);
router.delete('/:id', authorize('admin'), deleteFee);

module.exports = router;

