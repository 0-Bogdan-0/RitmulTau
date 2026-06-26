import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { getPendingTeachers, approveTeacher, rejectTeacher, updateTeacherProfile, getStats } from '../api/teachers';
import { getMyBookings, addAvailability, updateBookingStatus } from '../api/bookings';
import { getMyPosts, createPost, deletePost } from '../api/blog';
import { getMyTutorials, createTutorial, deleteTutorial } from '../api/tutorials';

function Dashboard() {
  const { t } = useTranslation();
  const { user, token } = useAuth();

  if (!user) return <p style={styles.loading}>Te rugăm să te autentifici.</p>;

  if (user.role === 'admin') return <AdminDashboard token={token} t={t} />;
  if (user.role === 'teacher') return <TeacherDashboard token={token} t={t} user={user} />;
  return <StudentDashboard token={token} t={t} user={user} />;
}

function AdminDashboard({ token, t }) {
  const [pending, setPending] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getPendingTeachers(token);
        setPending(data);
        const statsData = await getStats(token);
        setStats(statsData);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [token]);

  const handleApprove = async (id) => {
    await approveTeacher(id, token);
    setPending(pending.filter(t => t.id !== id));
  };

  const handleReject = async (id) => {
    await rejectTeacher(id, token);
    setPending(pending.filter(t => t.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{t('dashboard.welcome')} — Admin</h1>

      {stats && (
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{stats.totalUsers}</p>
            <p style={styles.statLabel}>Utilizatori total</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{stats.totalTeachers}</p>
            <p style={styles.statLabel}>Profesori aprobați</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{stats.totalStudents}</p>
            <p style={styles.statLabel}>Elevi</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{stats.totalBookings}</p>
            <p style={styles.statLabel}>Rezervări</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{stats.totalTutorials}</p>
            <p style={styles.statLabel}>Tutoriale</p>
          </div>
          <div style={styles.statCard}>
            <p style={styles.statNumber}>{stats.totalPosts}</p>
            <p style={styles.statLabel}>Articole blog</p>
          </div>
        </div>
      )}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('dashboard.pendingTeachers')}</h2>
        {pending.length === 0 ? (
          <p style={styles.empty}>Nu există profesori în așteptare.</p>
        ) : (
          pending.map(teacher => (
            <div key={teacher.id} style={styles.row}>
              <div>
                <p style={styles.rowName}>{teacher.name}</p>
                <p style={styles.rowSub}>{teacher.email} — {teacher.instrument || 'Instrument nespecificat'}</p>
              </div>
              <div style={styles.rowActions}>
                <button style={styles.approveBtn} onClick={() => handleApprove(teacher.id)}>
                  {t('dashboard.approve')}
                </button>
                <button style={styles.rejectBtn} onClick={() => handleReject(teacher.id)}>
                  {t('dashboard.reject')}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function TeacherDashboard({ token, t, user }) {
  const [bookings, setBookings] = useState([]);
  const [tutorials, setTutorials] = useState([]);
  const [posts, setPosts] = useState([]);
  const [slotDate, setSlotDate] = useState('');
  const [slotTime, setSlotTime] = useState('');
  const [newTutorial, setNewTutorial] = useState({ title: '', youtube_url: '', level: 'incepator' });
  const [newPost, setNewPost] = useState({ title: '', content: '', image_url: '', video_url: '' });
  const [profile, setProfile] = useState({ instrument: '', bio: '', price_per_hour: '' });
  const [msg, setMsg] = useState('');
  const [teacherStatus, setTeacherStatus] = useState(null);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const [b, tu, po] = await Promise.all([
        getMyBookings(token),
        getMyTutorials(token),
        getMyPosts(token),
      ]);
      setBookings(b);
      setTutorials(tu);
      setPosts(po);
    } catch (err) {
      console.error(err);
    }
  };
  fetchData();

  const checkStatus = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/teachers/my-status', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setTeacherStatus(data.status);
    } catch (err) {
      console.error(err);
    }
  };
  checkStatus();
}, [token]);

  const handleAddSlot = async () => {
    if (!slotDate || !slotTime) return;
    try {
      await addAvailability({ slot_date: slotDate, slot_time: slotTime }, token);
      setMsg('Slot adăugat cu succes!');
      setSlotDate('');
      setSlotTime('');
    } catch (err) {
      setMsg('Eroare la adăugare slot.');
    }
  };

  const handleAddTutorial = async () => {
    if (!newTutorial.title || !newTutorial.youtube_url) return;
    try {
      await createTutorial(newTutorial, token);
      const data = await getMyTutorials(token);
      setTutorials(data);
      setNewTutorial({ title: '', youtube_url: '', level: 'incepator' });
      setMsg('Tutorial adăugat!');
    } catch (err) {
      setMsg('Eroare la adăugare tutorial.');
    }
  };

  const handleDeleteTutorial = async (id) => {
    await deleteTutorial(id, token);
    setTutorials(tutorials.filter(t => t.id !== id));
  };

  const handleAddPost = async () => {
    if (!newPost.title || !newPost.content) return;
    try {
      await createPost(newPost, token);
      const data = await getMyPosts(token);
      setPosts(data);
      setNewPost({ title: '', content: '', image_url: '', video_url: '' });
      setMsg('Articol publicat!');
    } catch (err) {
      setMsg('Eroare la publicare articol.');
    }
  };

  const handleDeletePost = async (id) => {
    await deletePost(id, token);
    setPosts(posts.filter(p => p.id !== id));
  };

  const handleUpdateProfile = async () => {
    try {
      await updateTeacherProfile(profile, token);
      setMsg('Profil actualizat!');
    } catch (err) {
      setMsg('Eroare la actualizare profil.');
    }
  };

  const handleBookingStatus = async (id, status) => {
    await updateBookingStatus(id, status, token);
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{t('dashboard.welcome')}, {user.name}</h1>
      {msg && <p style={styles.msg}>{msg}</p>}

      {teacherStatus === 'pending' && (
  <div style={styles.statusWarning}>
    ⏳ Contul tău este în așteptarea aprobării de către admin. Vei putea publica conținut după aprobare.
  </div>
)}
{teacherStatus === 'rejected' && (
  <div style={styles.statusDanger}>
    ❌ Contul tău a fost respins. Te rugăm să contactezi administratorul pentru mai multe detalii.
  </div>
)}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Profilul meu</h2>
        <input style={styles.input} placeholder="Instrument" value={profile.instrument}
          onChange={e => setProfile({ ...profile, instrument: e.target.value })} />
        <textarea style={styles.textarea} placeholder="Bio" value={profile.bio}
          onChange={e => setProfile({ ...profile, bio: e.target.value })} />
        <input style={styles.input} placeholder="Preț/oră (RON)" type="number" value={profile.price_per_hour}
          onChange={e => setProfile({ ...profile, price_per_hour: e.target.value })} />
        <button style={styles.btn} onClick={handleUpdateProfile}>{t('common.save')}</button>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Adaugă slot disponibil</h2>
        <div style={styles.row}>
          <input style={styles.input} type="date" value={slotDate}
            onChange={e => setSlotDate(e.target.value)} />
          <input style={styles.input} type="time" value={slotTime}
            onChange={e => setSlotTime(e.target.value)} />
          <button style={styles.btn} onClick={handleAddSlot}>Adaugă</button>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('dashboard.myBookings')}</h2>
        {bookings.length === 0 ? (
          <p style={styles.empty}>Nu ai rezervări momentan.</p>
        ) : (
          bookings.map(b => (
            <div key={b.id} style={styles.bookingRow}>
              <div>
                <p style={styles.rowName}>{b.student_name}</p>
                <p style={styles.rowSub}>{b.slot_date} — {b.slot_time}</p>
                {b.meet_link && <a href={b.meet_link} target="_blank" rel="noreferrer" style={styles.meetLink}>Link lecție</a>}
              </div>
              <div style={styles.rowActions}>
                <span style={{
                  ...styles.statusBadge,
                  backgroundColor: b.status === 'confirmed' ? '#d8f3dc' : b.status === 'cancelled' ? '#ffe0e0' : '#fff3cd',
                  color: b.status === 'confirmed' ? '#2d6a4f' : b.status === 'cancelled' ? '#e63946' : '#856404',
                }}>{b.status}</span>
                {b.status === 'pending' && (
                  <>
                    <button style={styles.approveBtn} onClick={() => handleBookingStatus(b.id, 'confirmed')}>Confirmă</button>
                    <button style={styles.rejectBtn} onClick={() => handleBookingStatus(b.id, 'cancelled')}>Anulează</button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('dashboard.myTutorials')}</h2>
        <input style={styles.input} placeholder="Titlu tutorial" value={newTutorial.title}
          onChange={e => setNewTutorial({ ...newTutorial, title: e.target.value })} />
        <input style={styles.input} placeholder="URL YouTube" value={newTutorial.youtube_url}
          onChange={e => setNewTutorial({ ...newTutorial, youtube_url: e.target.value })} />
        <select style={styles.input} value={newTutorial.level}
          onChange={e => setNewTutorial({ ...newTutorial, level: e.target.value })}>
          <option value="incepator">Începător</option>
          <option value="intermediar">Intermediar</option>
          <option value="avansat">Avansat</option>
        </select>
        <button style={styles.btn} onClick={handleAddTutorial}>Adaugă tutorial</button>
        <div style={{ marginTop: '16px' }}>
          {tutorials.map(tu => (
            <div key={tu.id} style={styles.listRow}>
              <span>{tu.title} — <em>{tu.level}</em></span>
              <button style={styles.deleteBtn} onClick={() => handleDeleteTutorial(tu.id)}>
                {t('common.delete')}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('dashboard.myPosts')}</h2>
        <input style={styles.input} placeholder="Titlu articol" value={newPost.title}
          onChange={e => setNewPost({ ...newPost, title: e.target.value })} />
        <textarea style={styles.textarea} placeholder="Conținut articol" value={newPost.content}
          onChange={e => setNewPost({ ...newPost, content: e.target.value })} />
        <input style={styles.input} placeholder="URL poză (opțional)" value={newPost.image_url}
          onChange={e => setNewPost({ ...newPost, image_url: e.target.value })} />
        <input style={styles.input} placeholder="URL video YouTube (opțional)" value={newPost.video_url}
          onChange={e => setNewPost({ ...newPost, video_url: e.target.value })} />
        <button style={styles.btn} onClick={handleAddPost}>Publică articol</button>
        <div style={{ marginTop: '16px' }}>
          {posts.map(p => (
            <div key={p.id} style={styles.listRow}>
              <span>{p.title}</span>
              <button style={styles.deleteBtn} onClick={() => handleDeletePost(p.id)}>
                {t('common.delete')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentDashboard({ token, t, user }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMyBookings(token);
        setBookings(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [token]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{t('dashboard.welcome')}, {user.name}</h1>
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{t('dashboard.myBookings')}</h2>
        {bookings.length === 0 ? (
          <p style={styles.empty}>Nu ai rezervări momentan.</p>
        ) : (
          bookings.map(b => (
            <div key={b.id} style={styles.bookingRow}>
              <div>
                <p style={styles.rowName}>{b.teacher_name}</p>
                <p style={styles.rowSub}>{b.instrument} — {b.slot_date} la {b.slot_time}</p>
                {b.meet_link && (
                  <a href={b.meet_link} target="_blank" rel="noreferrer" style={styles.meetLink}>
                    Intră în lecție
                  </a>
                )}
              </div>
              <span style={{
                ...styles.statusBadge,
                backgroundColor: b.status === 'confirmed' ? '#d8f3dc' : b.status === 'cancelled' ? '#ffe0e0' : '#fff3cd',
                color: b.status === 'confirmed' ? '#2d6a4f' : b.status === 'cancelled' ? '#e63946' : '#856404',
              }}>{b.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '40px 20px' },
  title: { fontSize: '24px', color: '#1A1512', marginBottom: '24px', fontFamily: "'Fraunces', serif", fontWeight: '500' },
  section: { background: '#FFFFFF', padding: '24px', borderRadius: '8px', border: '1px solid #E8DFD3', marginBottom: '20px' },
  sectionTitle: { fontSize: '17px', color: '#1A1512', marginBottom: '16px', fontFamily: "'Fraunces', serif", fontWeight: '500' },
  input: { width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #C9BDA9', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box', backgroundColor: '#FFFFFF', color: '#1A1512' },
  textarea: { width: '100%', padding: '10px 14px', borderRadius: '6px', border: '1px solid #C9BDA9', fontSize: '14px', marginBottom: '12px', boxSizing: 'border-box', minHeight: '100px', resize: 'vertical', backgroundColor: '#FFFFFF', color: '#1A1512' },
  btn: { backgroundColor: '#A8431F', color: '#FFFFFF', padding: '10px 20px', borderRadius: '6px', border: 'none', fontSize: '14px', cursor: 'pointer' },
  approveBtn: { backgroundColor: '#3B6D34', color: '#FFFFFF', padding: '6px 14px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px' },
  rejectBtn: { backgroundColor: '#A8431F', color: '#FFFFFF', padding: '6px 14px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px' },
  deleteBtn: { backgroundColor: 'transparent', color: '#A8431F', border: '1px solid #A8431F', padding: '4px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  row: { display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' },
  rowActions: { display: 'flex', gap: '8px', alignItems: 'center' },
  bookingRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #E8DFD3', flexWrap: 'wrap', gap: '8px' },
  rowName: { fontWeight: '500', color: '#1A1512', margin: 0 },
  rowSub: { fontSize: '13px', color: '#5C5247', margin: '4px 0 0' },
  listRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #E8DFD3' },
  statusBadge: { padding: '4px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: '500' },
  meetLink: { color: '#A8431F', fontSize: '13px', display: 'block', marginTop: '4px' },
  msg: { backgroundColor: '#EAF0E3', color: '#1A1512', padding: '10px 16px', borderRadius: '6px', marginBottom: '16px' },
  empty: { color: '#9C9082', fontSize: '14px' },
  loading: { textAlign: 'center', padding: '60px', color: '#5C5247' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '20px' },
  statCard: { backgroundColor: '#FFFFFF', padding: '20px', borderRadius: '8px', border: '1px solid #E8DFD3', textAlign: 'center' },
  statNumber: { fontSize: '26px', fontWeight: '500', color: '#A8431F', margin: 0, fontFamily: "'Fraunces', serif" },
  statLabel: { fontSize: '13px', color: '#5C5247', margin: '4px 0 0' },
  statusWarning: { backgroundColor: '#F7EFD9', color: '#6B4E12', padding: '14px 16px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  statusDanger: { backgroundColor: '#F5E0DA', color: '#A8431F', padding: '14px 16px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
};

export default Dashboard;