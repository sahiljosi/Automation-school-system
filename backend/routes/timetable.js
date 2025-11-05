const express = require('express');
const router = express.Router();
const {
  createTimetable,
  getTimetable,
  getTeacherTimetable,
  deleteTimetable
} = require('../controllers/timetableController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth);

router.get('/', getTimetable);
router.get('/teacher', getTeacherTimetable);
router.post('/', authorize('admin'), createTimetable);
router.delete('/:id', authorize('admin'), deleteTimetable);

module.exports = router;

