import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getTeacherById } from '../api/teachers';
import { useAuth } from '../context/AuthContext';
import { getAvailabilities, createBooking } from '../api/bookings';
import { addReview } from '../api/reviews';

function TeacherProfile() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [teacher, setTeacher] = useState(null);
  const [availabilities, setAvailabilities] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [meetLink, setMeetLink] = useState('');
  const [loading, setLoading] = useState(true);
  const [bookingMsg, setBookingMsg] = useState('');
  const [error, setError] = useState('');
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const teacherData = await getTeacherById(id);
        setTeacher(teacherData);
        const slots = await getAvailabilities(id);
        setAvailabilities(slots);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleBooking = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!selectedSlot) {
      setError('Te rugăm să selectezi un slot.');
      return;
    }
    try {
      await createBooking({ availability_id: selectedSlot, meet_link: meetLink }, token);
      setBookingMsg(t('booking.success'));
      setSelectedSlot('');
      setMeetLink('');
      const slots = await getAvailabilities(id);
      setAvailabilities(slots);
    } catch (err) {
      setError(err.response?.data?.message || t('common.error'));
    }
  };

  const handleReview = async () => {
    try {
      await addReview({ teacher_id: parseInt(id), ...review }, token);
      setReviewMsg('Recenzie adăugată cu succes!');
      const updated = await getTeacherById(id);
      setTeacher(updated);
    } catch (err) {
      setReviewMsg(err.response?.data?.message || 'Eroare la adăugare recenzie.');
    }
  };

  const getYoutubeId = (url) => {
    const match = url?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  if (loading) return <p style={styles.loading}>{t('common.loading')}</p>;
  if (!teacher) return <p style={styles.loading}>Profesorul nu a fost găsit.</p>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.avatarPlaceholder}>
          {teacher.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 style={styles.name}>{teacher.name}</h1>
          <p style={styles.instrument}>{teacher.instrument}</p>
          <p style={styles.price}>
            {teacher.price_per_hour ? `${teacher.price_per_hour} RON/oră` : 'Preț nespecificat'}
          </p>
          <p style={styles.rating}>
            ★ {teacher.average_rating || 'N/A'} ({teacher.review_count} recenzii)
          </p>
        </div>
      </div>

      {teacher.bio && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Despre profesor</h2>
          <p style={styles.bio}>{teacher.bio}</p>
        </div>
      )}

      {availabilities.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>{t('booking.title')}</h2>
          {bookingMsg && <p style={styles.success}>{bookingMsg}</p>}
          {error && <p style={styles.error}>{error}</p>}
          <select
            style={styles.input}
            value={selectedSlot}
            onChange={(e) => setSelectedSlot(e.target.value)}
          >
            <option value="">{t('booking.selectSlot')}</option>
            {availabilities.map(slot => (
              <option key={slot.id} value={slot.id}>
                {slot.slot_date} — {slot.slot_time}
              </option>
            ))}
          </select>
          <input
            style={styles.input}
            type="text"
            placeholder={t('booking.meetLink')}
            value={meetLink}
            onChange={(e) => setMeetLink(e.target.value)}
          />
          <button style={styles.btn} onClick={handleBooking}>
            {t('booking.confirm')}
          </button>
        </div>
      )}

      {teacher.tutorials?.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>{t('dashboard.myTutorials')}</h2>
          <div style={styles.tutorialsGrid}>
            {teacher.tutorials.map(tutorial => {
              const videoId = getYoutubeId(tutorial.youtube_url);
              return (
                <div key={tutorial.id} style={styles.tutorialCard}>
                  <h3 style={styles.tutorialTitle}>{tutorial.title}</h3>
                  <span style={styles.levelBadge}>{tutorial.level}</span>
                  {videoId && (
                    <iframe
                      style={styles.iframe}
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={tutorial.title}
                      allowFullScreen
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {teacher.reviews?.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Recenzii</h2>
          {teacher.reviews.map((rev, index) => (
            <div key={index} style={styles.reviewCard}>
              <div style={styles.reviewHeader}>
                <span style={styles.reviewName}>{rev.name}</span>
                <span style={styles.reviewRating}>{'★'.repeat(rev.rating)}</span>
              </div>
              <p style={styles.reviewComment}>{rev.comment}</p>
            </div>
          ))}
        </div>
      )}

      {user && user.role === 'student' && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Lasă o recenzie</h2>
          {reviewMsg && (
            <p style={reviewMsg.includes('succes') ? styles.success : styles.error}>
              {reviewMsg}
            </p>
          )}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '14px', color: '#555', display: 'block', marginBottom: '6px' }}>
              Rating
            </label>
            <select
              style={styles.input}
              value={review.rating}
              onChange={e => setReview({ ...review, rating: parseInt(e.target.value) })}
            >
              <option value={5}>★★★★★ — Excelent</option>
              <option value={4}>★★★★ — Foarte bun</option>
              <option value={3}>★★★ — Bun</option>
              <option value={2}>★★ — Acceptabil</option>
              <option value={1}>★ — Slab</option>
            </select>
          </div>
          <textarea
            style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
            placeholder="Scrie un comentariu..."
            value={review.comment}
            onChange={e => setReview({ ...review, comment: e.target.value })}
          />
          <button style={styles.btn} onClick={handleReview}>
            Trimite recenzia
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  header: {
    display: 'flex',
    gap: '24px',
    alignItems: 'flex-start',
    marginBottom: '24px',
    background: '#FFFFFF',
    padding: '24px',
    borderRadius: '8px',
    border: '1px solid #E8DFD3',
  },
  avatarPlaceholder: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    fontSize: '40px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    fontFamily: "'Fraunces', serif",
  },
  name: {
    fontSize: '22px',
    color: '#1A1512',
    marginBottom: '4px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  instrument: {
    color: '#A8431F',
    fontWeight: '500',
    marginBottom: '4px',
  },
  price: {
    color: '#1A1512',
    fontWeight: '500',
    marginBottom: '4px',
  },
  rating: {
    color: '#A8431F',
  },
  section: {
    background: '#FFFFFF',
    padding: '24px',
    borderRadius: '8px',
    border: '1px solid #E8DFD3',
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '17px',
    color: '#1A1512',
    marginBottom: '16px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  bio: {
    color: '#5C5247',
    lineHeight: '1.7',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid #C9BDA9',
    fontSize: '14px',
    marginBottom: '12px',
    boxSizing: 'border-box',
    backgroundColor: '#FFFFFF',
    color: '#1A1512',
  },
  btn: {
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    padding: '12px 24px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '15px',
    cursor: 'pointer',
    width: '100%',
  },
  tutorialsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px',
  },
  tutorialCard: {
    border: '1px solid #E8DFD3',
    borderRadius: '8px',
    padding: '16px',
  },
  tutorialTitle: {
    fontSize: '15px',
    color: '#1A1512',
    marginBottom: '8px',
  },
  levelBadge: {
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    padding: '2px 10px',
    borderRadius: '99px',
    fontSize: '12px',
    display: 'inline-block',
    marginBottom: '12px',
  },
  iframe: {
    width: '100%',
    height: '180px',
    borderRadius: '6px',
    border: 'none',
  },
  reviewCard: {
    borderBottom: '1px solid #E8DFD3',
    paddingBottom: '16px',
    marginBottom: '16px',
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  reviewName: {
    fontWeight: '500',
    color: '#1A1512',
  },
  reviewRating: {
    color: '#A8431F',
  },
  reviewComment: {
    color: '#5C5247',
    fontSize: '14px',
  },
  success: {
    color: '#1A1512',
    backgroundColor: '#EAF0E3',
    padding: '10px',
    borderRadius: '6px',
    marginBottom: '12px',
  },
  error: {
    color: '#A8431F',
    fontSize: '14px',
    marginBottom: '12px',
  },
  loading: {
    textAlign: 'center',
    padding: '60px',
    color: '#5C5247',
  },
};

export default TeacherProfile;