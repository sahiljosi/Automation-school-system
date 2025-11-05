const express = require('express');
const router = express.Router();
const {
  markAttendance,
  getAttendanceByDate,
  getStudentAttendance,
  getClassAttendance
} = require('../controllers/attendanceController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth);

router.post('/', authorize('admin', 'teacher'), markAttendance);
router.get('/date', getAttendanceByDate);
router.get('/student', getStudentAttendance);
router.get('/class', getClassAttendance);

module.exports = router;

