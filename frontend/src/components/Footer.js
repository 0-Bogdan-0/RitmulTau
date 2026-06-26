import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.columns}>
          <div style={styles.column}>
            <h3 style={styles.brand}>RitmulTau</h3>
            <p style={styles.tagline}>
              Găsește-ți ritmul muzical și învață în propriul tău ritm.
            </p>
          </div>
          <div style={styles.column}>
            <h4 style={styles.colTitle}>Navigare</h4>
            <Link to="/" style={styles.link}>{t('nav.home')}</Link>
            <Link to="/teachers" style={styles.link}>{t('nav.teachers')}</Link>
            <Link to="/blog" style={styles.link}>{t('nav.blog')}</Link>
          </div>
          <div style={styles.column}>
            <h4 style={styles.colTitle}>Cont</h4>
            <Link to="/login" style={styles.link}>{t('nav.login')}</Link>
            <Link to="/register" style={styles.link}>{t('nav.register')}</Link>
          </div>
        </div>
        <div style={styles.bottom}>
          <p style={styles.copy}>© {new Date().getFullYear()} RitmulTau. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#1A1512',
    color: '#C9BDA9',
    marginTop: '60px',
    paddingTop: '40px',
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 20px',
  },
  columns: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '32px',
    paddingBottom: '32px',
    borderBottom: '1px solid #3D332B',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  brand: {
    color: '#A8431F',
    fontSize: '20px',
    fontWeight: '500',
    margin: 0,
    fontFamily: "'Fraunces', serif",
  },
  tagline: {
    fontSize: '13px',
    lineHeight: '1.6',
    color: '#9C9082',
    margin: 0,
  },
  colTitle: {
    color: '#FAF6F0',
    fontSize: '14px',
    fontWeight: '500',
    margin: '0 0 4px 0',
  },
  link: {
    color: '#C9BDA9',
    textDecoration: 'none',
    fontSize: '13px',
  },
  bottom: {
    padding: '20px 0',
    textAlign: 'center',
  },
  copy: {
    fontSize: '13px',
    color: '#9C9082',
    margin: 0,
  },
};

export default Footer;