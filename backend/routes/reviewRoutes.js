const express = require('express');
const router = express.Router();
const { addReview, getTeacherReviews } = require('../controllers/reviewController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/', verifyToken, addReview);
router.get('/:teacherId', getTeacherReviews);

module.exports = router;