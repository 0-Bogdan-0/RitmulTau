const db = require('../config/db');

const getAllPosts = async (req, res) => {
  try {
    const [posts] = await db.query(`
      SELECT 
        bp.id,
        bp.title,
        bp.content,
        bp.image_url,
        bp.video_url,
        bp.created_at,
        u.name as teacher_name,
        tp.instrument
      FROM blog_posts bp
      JOIN teacher_profiles tp ON bp.teacher_id = tp.id
      JOIN users u ON tp.user_id = u.id
      WHERE tp.status = 'approved'
      ORDER BY bp.created_at DESC
    `);
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getPostById = async (req, res) => {
  const { id } = req.params;
  try {
    const [posts] = await db.query(`
      SELECT 
        bp.id,
        bp.title,
        bp.content,
        bp.image_url,
        bp.video_url,
        bp.created_at,
        u.name as teacher_name,
        tp.instrument
      FROM blog_posts bp
      JOIN teacher_profiles tp ON bp.teacher_id = tp.id
      JOIN users u ON tp.user_id = u.id
      WHERE bp.id = ?
    `, [id]);

    if (posts.length === 0) {
      return res.status(404).json({ message: 'Articolul nu a fost găsit' });
    }

    res.json(posts[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getMyPosts = async (req, res) => {
  const userId = req.user.id;
  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    if (profile.length === 0) {
      return res.status(404).json({ message: 'Profil negăsit' });
    }

    const [posts] = await db.query(
      'SELECT * FROM blog_posts WHERE teacher_id = ? ORDER BY created_at DESC',
      [profile[0].id]
    );

    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const createPost = async (req, res) => {
  const { title, content, image_url, video_url } = req.body;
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
      'INSERT INTO blog_posts (teacher_id, title, content, image_url, video_url) VALUES (?, ?, ?, ?, ?)',
      [profile[0].id, title, content, image_url || null, video_url || null]
    );

    res.status(201).json({ message: 'Articol publicat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, content, image_url, video_url } = req.body;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    await db.query(`
      UPDATE blog_posts 
      SET title = ?, content = ?, image_url = ?, video_url = ?
      WHERE id = ? AND teacher_id = ?
    `, [title, content, image_url || null, video_url || null, id, profile[0].id]);

    res.json({ message: 'Articol actualizat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const deletePost = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    await db.query(
      'DELETE FROM blog_posts WHERE id = ? AND teacher_id = ?',
      [id, profile[0].id]
    );

    res.json({ message: 'Articol șters cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  getMyPosts,
  createPost,
  updatePost,
  deletePost,
};