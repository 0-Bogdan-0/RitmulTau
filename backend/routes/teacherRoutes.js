const express = require('express');
const router = express.Router();
const {
  getAllTeachers,
  getTeacherById,
  updateTeacherProfile,
  getPendingTeachers,
  approveTeacher,
  rejectTeacher,
  getMyStatus,
  getStats
} = require('../controllers/teacherController');
const { verifyToken, verifyAdmin, verifyTeacher } = require('../middleware/authMiddleware');

router.get('/stats', verifyToken, verifyAdmin, getStats);
router.get('/my-status', verifyToken, verifyTeacher, getMyStatus);
router.get('/pending', verifyToken, verifyAdmin, getPendingTeachers);
router.get('/', getAllTeachers);
router.get('/:id', getTeacherById);
router.put('/profile', verifyToken, verifyTeacher, updateTeacherProfile);
router.put('/:id/approve', verifyToken, verifyAdmin, approveTeacher);
router.put('/:id/reject', verifyToken, verifyAdmin, rejectTeacher);

module.exports = router;


