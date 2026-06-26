import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div>
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>{t('home.title')}</h1>
          <p style={styles.heroSubtitle}>{t('home.subtitle')}</p>
          <div style={styles.heroBtns}>
            <Link to="/teachers" style={styles.btnPrimary}>
              {t('home.cta')}
            </Link>
            {!user && (
              <Link to="/register" style={styles.btnSecondary}>
                {t('nav.register')}
              </Link>
            )}
          </div>
        </div>
      </section>

      <section style={styles.features}>
        <h2 style={styles.featuresTitle}>De ce RitmulTau?</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎵</div>
            <h3 style={styles.featureTitle}>Profesori pasionați</h3>
            <p style={styles.featureText}>
              Conectează-te cu profesori verificați, pasionați de muzică și dedicați elevilor lor.
            </p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🕐</div>
            <h3 style={styles.featureTitle}>În ritmul tău</h3>
            <p style={styles.featureText}>
              Alege orele care ți se potrivesc și învață în propriul ritm, fără presiune.
            </p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>💻</div>
            <h3 style={styles.featureTitle}>100% online</h3>
            <p style={styles.featureText}>
              Lecții prin video call, tutoriale și articole — totul accesibil de oriunde.
            </p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🥁</div>
            <h3 style={styles.featureTitle}>Orice instrument</h3>
            <p style={styles.featureText}>
              Tobe, chitară, pian, vioară — găsești profesori pentru orice instrument îți dorești.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.howItWorks}>
        <h2 style={styles.featuresTitle}>Cum funcționează</h2>
        <div style={styles.stepsGrid}>
          <div style={styles.step}>
            <div style={styles.stepNumber}>1</div>
            <h3 style={styles.stepTitle}>Creează un cont</h3>
            <p style={styles.stepText}>Înregistrează-te ca elev în câteva secunde.</p>
          </div>
          <div style={styles.stepArrow}>→</div>
          <div style={styles.step}>
            <div style={styles.stepNumber}>2</div>
            <h3 style={styles.stepTitle}>Găsește un profesor</h3>
            <p style={styles.stepText}>Caută după instrument, preț sau rating.</p>
          </div>
          <div style={styles.stepArrow}>→</div>
          <div style={styles.step}>
            <div style={styles.stepNumber}>3</div>
            <h3 style={styles.stepTitle}>Rezervă o lecție</h3>
            <p style={styles.stepText}>Alege un slot disponibil și confirmă rezervarea.</p>
          </div>
          <div style={styles.stepArrow}>→</div>
          <div style={styles.step}>
            <div style={styles.stepNumber}>4</div>
            <h3 style={styles.stepTitle}>Învață online</h3>
            <p style={styles.stepText}>Intră în lecție prin linkul primit și începe să înveți.</p>
          </div>
        </div>
      </section>

      <section style={styles.cta}>
        <h2 style={styles.ctaTitle}>Gata să începi?</h2>
        <p style={styles.ctaSubtitle}>
          Alătură-te comunității RitmulTau și găsește-ți ritmul muzical.
        </p>
        <Link to="/register" style={styles.btnPrimary}>
          Începe gratuit
        </Link>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    backgroundColor: '#FAF6F0',
    padding: '80px 20px',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '700px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '42px',
    fontWeight: '500',
    color: '#1A1512',
    marginBottom: '16px',
    lineHeight: '1.2',
    fontFamily: "'Fraunces', serif",
  },
  heroSubtitle: {
    fontSize: '16px',
    color: '#5C5247',
    marginBottom: '32px',
    lineHeight: '1.6',
  },
  heroBtns: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    padding: '14px 28px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: '500',
  },
  btnSecondary: {
    backgroundColor: 'transparent',
    color: '#1A1512',
    padding: '14px 28px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '15px',
    border: '1px solid #C9BDA9',
  },
  features: {
    padding: '60px 20px',
    backgroundColor: '#F1EAE0',
    textAlign: 'center',
  },
  featuresTitle: {
    fontSize: '26px',
    color: '#1A1512',
    marginBottom: '40px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    padding: '28px 22px',
    borderRadius: '8px',
    border: '1px solid #E8DFD3',
  },
  featureIcon: {
    fontSize: '32px',
    marginBottom: '14px',
  },
  featureTitle: {
    fontSize: '16px',
    fontWeight: '500',
    color: '#1A1512',
    marginBottom: '8px',
    fontFamily: "'Fraunces', serif",
  },
  featureText: {
    fontSize: '14px',
    color: '#5C5247',
    lineHeight: '1.6',
  },
  howItWorks: {
    padding: '60px 20px',
    textAlign: 'center',
    backgroundColor: '#FAF6F0',
  },
  stepsGrid: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    maxWidth: '1000px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },
  step: {
    padding: '24px',
    maxWidth: '180px',
    textAlign: 'center',
  },
  stepNumber: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: '#A8431F',
    color: '#FFFFFF',
    fontSize: '18px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
    fontFamily: "'Fraunces', serif",
  },
  stepTitle: {
    fontSize: '15px',
    fontWeight: '500',
    color: '#1A1512',
    marginBottom: '8px',
  },
  stepText: {
    fontSize: '13px',
    color: '#5C5247',
    lineHeight: '1.5',
  },
  stepArrow: {
    fontSize: '20px',
    color: '#A8431F',
  },
  cta: {
    backgroundColor: '#1A1512',
    padding: '60px 20px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '26px',
    color: '#FAF6F0',
    marginBottom: '12px',
    fontFamily: "'Fraunces', serif",
    fontWeight: '500',
  },
  ctaSubtitle: {
    fontSize: '15px',
    color: '#C9BDA9',
    marginBottom: '32px',
  },
};

export default Home;