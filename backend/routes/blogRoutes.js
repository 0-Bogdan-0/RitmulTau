const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  getMyPosts,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/blogController');
const { verifyToken, verifyTeacher } = require('../middleware/authMiddleware');

router.get('/', getAllPosts);
router.get('/my', verifyToken, verifyTeacher, getMyPosts);
router.get('/:id', getPostById);
router.post('/', verifyToken, verifyTeacher, createPost);
router.put('/:id', verifyToken, verifyTeacher, updatePost);
router.delete('/:id', verifyToken, verifyTeacher, deletePost);

module.exports = router;