import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ro' ? 'en' : 'ro');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>RitmulTau</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>{t('nav.home')}</Link>
        <Link to="/teachers" style={styles.link}>{t('nav.teachers')}</Link>
        <Link to="/blog" style={styles.link}>{t('nav.blog')}</Link>
        {user ? (
          <>
            <Link to="/dashboard" style={styles.link}>{t('nav.dashboard')}</Link>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              {t('nav.logout')}
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>{t('nav.login')}</Link>
            <Link to="/register" style={styles.registerBtn}>
              {t('nav.register')}
            </Link>
          </>
        )}
        <button onClick={toggleLanguage} style={styles.langBtn}>
          {i18n.language === 'ro' ? 'EN' : 'RO'}
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 40px',
    height: '64px',
    backgroundColor: '#FAF6F0',
    borderBottom: '1px solid #E8DFD3',
  },
  brand: {
    color: '#A8431F',
    fontSize: '20px',
    fontWeight: '500',
    textDecoration: 'none',
    fontFamily: "'Fraunces', serif",
    letterSpacing: '0.3px',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  link: {
    color: '#5C5247',
    textDecoration: 'none',
    fontSize: '14px',
  },
  registerBtn: {
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    padding: '8px 16px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
  },
  logoutBtn: {
    backgroundColor: 'transparent',
    color: '#5C5247',
    border: '1px solid #C9BDA9',
    padding: '6px 14px',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
  },
  langBtn: {
    backgroundColor: 'transparent',
    color: '#A8431F',
    border: '1px solid #A8431F',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: '500',
  },
};

export default Navbar;