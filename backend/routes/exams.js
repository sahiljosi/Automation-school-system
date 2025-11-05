const express = require('express');
const router = express.Router();
const {
  createExam,
  getAllExams,
  getExam,
  updateExam,
  deleteExam,
  getReportCard
} = require('../controllers/examController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth);

router.get('/', getAllExams);
router.get('/report-card', getReportCard);
router.get('/:id', getExam);
router.post('/', authorize('admin', 'teacher'), createExam);
router.put('/:id', authorize('admin', 'teacher'), updateExam);
router.delete('/:id', authorize('admin'), deleteExam);

module.exports = router;

