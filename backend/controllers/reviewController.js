const db = require('../config/db');

const addReview = async (req, res) => {
  const { teacher_id, rating, comment } = req.body;
  const studentId = req.user.id;

  try {
    const [existing] = await db.query(
      'SELECT id FROM reviews WHERE student_id = ? AND teacher_id = ?',
      [studentId, teacher_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: 'Ai lăsat deja o recenzie pentru acest profesor.' });
    }

    await db.query(
      'INSERT INTO reviews (student_id, teacher_id, rating, comment) VALUES (?, ?, ?, ?)',
      [studentId, teacher_id, rating, comment]
    );

    res.status(201).json({ message: 'Recenzie adăugată cu succes!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getTeacherReviews = async (req, res) => {
  const { teacherId } = req.params;
  try {
    const [reviews] = await db.query(`
      SELECT r.rating, r.comment, r.created_at, u.name
      FROM reviews r
      JOIN users u ON r.student_id = u.id
      WHERE r.teacher_id = ?
      ORDER BY r.created_at DESC
    `, [teacherId]);
    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

module.exports = { addReview, getTeacherReviews };