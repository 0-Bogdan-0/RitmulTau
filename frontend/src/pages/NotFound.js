import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.code}>404</h1>
      <p style={styles.message}>Pagina nu a fost găsită.</p>
      <Link to="/" style={styles.btn}>Înapoi acasă</Link>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '80vh',
    textAlign: 'center',
  },
  code: {
    fontSize: '72px',
    fontWeight: '500',
    color: '#A8431F',
    margin: 0,
    fontFamily: "'Fraunces', serif",
  },
  message: {
    fontSize: '18px',
    color: '#5C5247',
    marginBottom: '24px',
  },
  btn: {
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    padding: '12px 24px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '15px',
  },
};

export default NotFound;