const express = require('express');
const router = express.Router();
const {
  getAllTutorials,
  getMyTutorials,
  createTutorial,
  deleteTutorial,
} = require('../controllers/tutorialController');
const { verifyToken, verifyTeacher } = require('../middleware/authMiddleware');

router.get('/', getAllTutorials);
router.get('/my', verifyToken, verifyTeacher, getMyTutorials);
router.post('/', verifyToken, verifyTeacher, createTutorial);
router.delete('/:id', verifyToken, verifyTeacher, deleteTutorial);

module.exports = router;