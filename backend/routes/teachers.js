const express = require('express');
const router = express.Router();
const {
  getAllTeachers,
  getTeacher,
  createTeacher,
  updateTeacher,
  deleteTeacher
} = require('../controllers/teacherController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth);

router.get('/', getAllTeachers);
router.get('/:id', getTeacher);
router.post('/', authorize('admin'), createTeacher);
router.put('/:id', authorize('admin'), updateTeacher);
router.delete('/:id', authorize('admin'), deleteTeacher);

module.exports = router;

