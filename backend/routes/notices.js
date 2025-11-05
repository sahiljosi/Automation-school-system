const express = require('express');
const router = express.Router();
const {
  createNotice,
  getAllNotices,
  getNotice,
  updateNotice,
  deleteNotice
} = require('../controllers/noticeController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth);

router.get('/', getAllNotices);
router.get('/:id', getNotice);
router.post('/', authorize('admin', 'teacher'), createNotice);
router.put('/:id', updateNotice);
router.delete('/:id', deleteNotice);

module.exports = router;

