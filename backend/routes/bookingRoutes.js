const express = require('express');
const router = express.Router();
const {
  getAvailabilities,
  addAvailability,
  deleteAvailability,
  createBooking,
  getMyBookings,
  updateBookingStatus,
} = require('../controllers/bookingController');
const { verifyToken, verifyTeacher } = require('../middleware/authMiddleware');

router.get('/availabilities/:teacherId', getAvailabilities);
router.post('/availabilities', verifyToken, verifyTeacher, addAvailability);
router.delete('/availabilities/:id', verifyToken, verifyTeacher, deleteAvailability);
router.post('/', verifyToken, createBooking);
router.get('/my', verifyToken, getMyBookings);
router.put('/:id/status', verifyToken, verifyTeacher, updateBookingStatus);

module.exports = router;