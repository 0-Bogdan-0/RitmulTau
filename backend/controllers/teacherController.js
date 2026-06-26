const db = require('../config/db');

const getAllTeachers = async (req, res) => {
  try {
    const [teachers] = await db.query(`
      SELECT 
        tp.id,
        tp.instrument,
        tp.bio,
        tp.price_per_hour,
        tp.status,
        u.name,
        u.profile_picture,
        ROUND(AVG(r.rating), 1) as average_rating,
        COUNT(r.id) as review_count
      FROM teacher_profiles tp
      JOIN users u ON tp.user_id = u.id
      LEFT JOIN reviews r ON tp.id = r.teacher_id
      WHERE tp.status = 'approved'
      GROUP BY tp.id
    `);
    res.json(teachers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getTeacherById = async (req, res) => {
  const { id } = req.params;
  try {
    const [teachers] = await db.query(`
      SELECT 
        tp.id,
        tp.instrument,
        tp.bio,
        tp.price_per_hour,
        tp.status,
        u.name,
        u.profile_picture,
        ROUND(AVG(r.rating), 1) as average_rating,
        COUNT(r.id) as review_count
      FROM teacher_profiles tp
      JOIN users u ON tp.user_id = u.id
      LEFT JOIN reviews r ON tp.id = r.teacher_id
      WHERE tp.id = ?
      GROUP BY tp.id
    `, [id]);

    if (teachers.length === 0) {
      return res.status(404).json({ message: 'Profesorul nu a fost găsit' });
    }

    const [reviews] = await db.query(`
      SELECT r.rating, r.comment, r.created_at, u.name
      FROM reviews r
      JOIN users u ON r.student_id = u.id
      WHERE r.teacher_id = ?
      ORDER BY r.created_at DESC
    `, [id]);

    const [tutorials] = await db.query(`
      SELECT * FROM tutorials WHERE teacher_id = ?
      ORDER BY created_at DESC
    `, [id]);

    res.json({ ...teachers[0], reviews, tutorials });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const updateTeacherProfile = async (req, res) => {
  const { instrument, bio, price_per_hour } = req.body;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    if (profile.length === 0) {
      return res.status(404).json({ message: 'Profil negăsit' });
    }

    await db.query(`
      UPDATE teacher_profiles 
      SET instrument = ?, bio = ?, price_per_hour = ?
      WHERE user_id = ?
    `, [instrument, bio, price_per_hour, userId]);

    res.json({ message: 'Profil actualizat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getPendingTeachers = async (req, res) => {
  try {
    const [teachers] = await db.query(`
      SELECT tp.id, tp.instrument, tp.status, u.name, u.email
      FROM teacher_profiles tp
      JOIN users u ON tp.user_id = u.id
      WHERE tp.status = 'pending'
    `);
    res.json(teachers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const approveTeacher = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query(
      'UPDATE teacher_profiles SET status = ? WHERE id = ?',
      ['approved', id]
    );
    res.json({ message: 'Profesor aprobat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const rejectTeacher = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query(
      'UPDATE teacher_profiles SET status = ? WHERE id = ?',
      ['rejected', id]
    );
    res.json({ message: 'Profesor respins' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getMyStatus = async (req, res) => {
  const userId = req.user.id;
  try {
    const [profile] = await db.query(
      'SELECT status FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );
    if (profile.length === 0) {
      return res.status(404).json({ message: 'Profil negăsit' });
    }
    res.json({ status: profile[0].status });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getStats = async (req, res) => {
  try {
    const [[users]] = await db.query('SELECT COUNT(*) as total FROM users');
    const [[students]] = await db.query("SELECT COUNT(*) as total FROM users WHERE role = 'student'");
    const [[teachers]] = await db.query("SELECT COUNT(*) as total FROM teacher_profiles WHERE status = 'approved'");
    const [[bookings]] = await db.query('SELECT COUNT(*) as total FROM bookings');
    const [[posts]] = await db.query('SELECT COUNT(*) as total FROM blog_posts');
    const [[tutorials]] = await db.query('SELECT COUNT(*) as total FROM tutorials');

    res.json({
      totalUsers: users.total,
      totalStudents: students.total,
      totalTeachers: teachers.total,
      totalBookings: bookings.total,
      totalPosts: posts.total,
      totalTutorials: tutorials.total,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

module.exports = {
  getAllTeachers,
  getTeacherById,
  updateTeacherProfile,
  getPendingTeachers,
  approveTeacher,
  rejectTeacher,
  getMyStatus,
  getStats
};