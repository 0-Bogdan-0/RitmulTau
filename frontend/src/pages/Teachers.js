import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getTeachers } from '../api/teachers';

function Teachers() {
  const { t } = useTranslation();
  const [teachers, setTeachers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [instrument, setInstrument] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await getTeachers();
        setTeachers(data);
        setFiltered(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  useEffect(() => {
    let result = teachers;

    if (search) {
      result = result.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.instrument?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (instrument) {
      result = result.filter(t =>
        t.instrument?.toLowerCase() === instrument.toLowerCase()
      );
    }

    if (maxPrice) {
      result = result.filter(t => t.price_per_hour <= parseFloat(maxPrice));
    }

    setFiltered(result);
  }, [search, instrument, maxPrice, teachers]);

  const instruments = [...new Set(teachers.map(t => t.instrument).filter(Boolean))];

  if (loading) return <p style={styles.loading}>{t('common.loading')}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{t('teachers.title')}</h1>

      <div style={styles.filters}>
        <input
          style={styles.input}
          type="text"
          placeholder="Caută după nume sau instrument..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          style={styles.input}
          value={instrument}
          onChange={(e) => setInstrument(e.target.value)}
        >
          <option value="">Toate instrumentele</option>
          {instruments.map(i => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
        <input
          style={styles.input}
          type="number"
          placeholder="Preț maxim/oră (RON)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p style={styles.noResults}>Nu am găsit profesori.</p>
      ) : (
        <div style={styles.grid}>
          {filtered.map(teacher => (
            <div key={teacher.id} style={styles.card}>
              <div style={styles.avatar}>
                {teacher.profile_picture ? (
                  <img src={teacher.profile_picture} alt={teacher.name} style={styles.avatarImg} />
                ) : (
                  <div style={styles.avatarPlaceholder}>
                    {teacher.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <h3 style={styles.name}>{teacher.name}</h3>
              <p style={styles.instrument}>{teacher.instrument || 'Instrument nespecificat'}</p>
              <p style={styles.bio}>
                {teacher.bio ? teacher.bio.substring(0, 100) + '...' : 'Fără descriere'}
              </p>
              <div style={styles.meta}>
                <span style={styles.price}>
                  {teacher.price_per_hour ? `${teacher.price_per_hour} RON/oră` : 'Preț nespecificat'}
                </span>
                <span style={styles.rating}>
                  ★ {teacher.average_rating || 'N/A'} ({teacher.review_count} recenzii)
                </span>
              </div>
              <Link to={`/teachers/${teacher.id}`} style={styles.btn}>
                {t('teachers.viewProfile')}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  title: {
    fontSize: '26px',
    color: '#1A1512',
    marginBottom: '24px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  filters: {
    display: 'flex',
    gap: '12px',
    marginBottom: '32px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid #C9BDA9',
    fontSize: '14px',
    flex: '1',
    minWidth: '180px',
    backgroundColor: '#FFFFFF',
    color: '#1A1512',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
  },
  card: {
    background: '#FFFFFF',
    borderRadius: '8px',
    border: '1px solid #E8DFD3',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  avatar: {
    marginBottom: '16px',
  },
  avatarImg: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  avatarPlaceholder: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    fontSize: '32px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Fraunces', serif",
  },
  name: {
    fontSize: '18px',
    fontWeight: '500',
    color: '#1A1512',
    marginBottom: '4px',
    fontFamily: "'Fraunces', serif",
  },
  instrument: {
    fontSize: '14px',
    color: '#A8431F',
    fontWeight: '500',
    marginBottom: '8px',
  },
  bio: {
    fontSize: '13px',
    color: '#5C5247',
    marginBottom: '12px',
    lineHeight: '1.5',
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: '16px',
    fontSize: '13px',
  },
  price: {
    color: '#1A1512',
    fontWeight: '500',
  },
  rating: {
    color: '#A8431F',
    fontWeight: '500',
  },
  btn: {
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    padding: '10px 20px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
    width: '100%',
    textAlign: 'center',
    boxSizing: 'border-box',
  },
  loading: {
    textAlign: 'center',
    padding: '60px',
    color: '#5C5247',
  },
  noResults: {
    textAlign: 'center',
    color: '#5C5247',
    fontSize: '16px',
  },
};

export default Teachers;