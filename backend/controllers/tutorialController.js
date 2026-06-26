const db = require('../config/db');

const getAllTutorials = async (req, res) => {
  try {
    const [tutorials] = await db.query(`
      SELECT 
        t.id,
        t.title,
        t.youtube_url,
        t.level,
        t.created_at,
        u.name as teacher_name,
        tp.instrument
      FROM tutorials t
      JOIN teacher_profiles tp ON t.teacher_id = tp.id
      JOIN users u ON tp.user_id = u.id
      WHERE tp.status = 'approved'
      ORDER BY t.created_at DESC
    `);
    res.json(tutorials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getMyTutorials = async (req, res) => {
  const userId = req.user.id;
  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    if (profile.length === 0) {
      return res.status(404).json({ message: 'Profil negăsit' });
    }

    const [tutorials] = await db.query(
      'SELECT * FROM tutorials WHERE teacher_id = ? ORDER BY created_at DESC',
      [profile[0].id]
    );

    res.json(tutorials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const createTutorial = async (req, res) => {
  const { title, youtube_url, level } = req.body;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    if (profile.length === 0) {
      return res.status(404).json({ message: 'Profil negăsit' });
    }

    await db.query(
      'INSERT INTO tutorials (teacher_id, title, youtube_url, level) VALUES (?, ?, ?, ?)',
      [profile[0].id, title, youtube_url, level]
    );

    res.status(201).json({ message: 'Tutorial adăugat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const deleteTutorial = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    await db.query(
      'DELETE FROM tutorials WHERE id = ? AND teacher_id = ?',
      [id, profile[0].id]
    );

    res.json({ message: 'Tutorial șters cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

module.exports = {
  getAllTutorials,
  getMyTutorials,
  createTutorial,
  deleteTutorial,
};