const db = require('../config/db');

const getAvailabilities = async (req, res) => {
  const { teacherId } = req.params;
  try {
    const [slots] = await db.query(`
      SELECT * FROM availabilities 
      WHERE teacher_id = ? AND is_booked = FALSE AND slot_date >= CURDATE()
      ORDER BY slot_date, slot_time
    `, [teacherId]);
    res.json(slots);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const addAvailability = async (req, res) => {
  const { slot_date, slot_time } = req.body;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    if (profile.length === 0) {
      return res.status(404).json({ message: 'Profil profesor negăsit' });
    }

    await db.query(
      'INSERT INTO availabilities (teacher_id, slot_date, slot_time) VALUES (?, ?, ?)',
      [profile[0].id, slot_date, slot_time]
    );

    res.status(201).json({ message: 'Slot adăugat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const deleteAvailability = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const [profile] = await db.query(
      'SELECT id FROM teacher_profiles WHERE user_id = ?',
      [userId]
    );

    await db.query(
      'DELETE FROM availabilities WHERE id = ? AND teacher_id = ?',
      [id, profile[0].id]
    );

    res.json({ message: 'Slot șters cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const createBooking = async (req, res) => {
  const { availability_id, meet_link } = req.body;
  const studentId = req.user.id;

  try {
    const [slots] = await db.query(
      'SELECT * FROM availabilities WHERE id = ? AND is_booked = FALSE',
      [availability_id]
    );

    if (slots.length === 0) {
      return res.status(400).json({ message: 'Slotul nu este disponibil' });
    }

    await db.query(
      'INSERT INTO bookings (student_id, availability_id, meet_link) VALUES (?, ?, ?)',
      [studentId, availability_id, meet_link]
    );

    await db.query(
      'UPDATE availabilities SET is_booked = TRUE WHERE id = ?',
      [availability_id]
    );

    res.status(201).json({ message: 'Rezervare creată cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const getMyBookings = async (req, res) => {
  const userId = req.user.id;
  const role = req.user.role;

  try {
    let bookings;

    if (role === 'student') {
      [bookings] = await db.query(`
        SELECT 
          b.id,
          b.meet_link,
          b.status,
          b.created_at,
          a.slot_date,
          a.slot_time,
          u.name as teacher_name,
          tp.instrument
        FROM bookings b
        JOIN availabilities a ON b.availability_id = a.id
        JOIN teacher_profiles tp ON a.teacher_id = tp.id
        JOIN users u ON tp.user_id = u.id
        WHERE b.student_id = ?
        ORDER BY a.slot_date DESC
      `, [userId]);
    } else if (role === 'teacher') {
      const [profile] = await db.query(
        'SELECT id FROM teacher_profiles WHERE user_id = ?',
        [userId]
      );

      [bookings] = await db.query(`
        SELECT 
          b.id,
          b.meet_link,
          b.status,
          b.created_at,
          a.slot_date,
          a.slot_time,
          u.name as student_name
        FROM bookings b
        JOIN availabilities a ON b.availability_id = a.id
        JOIN users u ON b.student_id = u.id
        WHERE a.teacher_id = ?
        ORDER BY a.slot_date DESC
      `, [profile[0].id]);
    }

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

const updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    await db.query(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, id]
    );
    res.json({ message: 'Status actualizat cu succes' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Eroare la server' });
  }
};

module.exports = {
  getAvailabilities,
  addAvailability,
  deleteAvailability,
  createBooking,
  getMyBookings,
  updateBookingStatus,
};