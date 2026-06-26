import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Home from './Home';
import '../i18n/index.js';

const renderHome = () => {
  return render(
    <BrowserRouter>
      <AuthContext.Provider value={{ user: null }}>
        <Home />
      </AuthContext.Provider>
    </BrowserRouter>
  );
};

describe('Home', () => {
  test('afișează titlul și subtitlul principal', () => {
    renderHome();
    expect(screen.getByText('Găsește-ți ritmul muzical')).toBeInTheDocument();
    expect(screen.getByText(/Învață un instrument în ritmul tău/i)).toBeInTheDocument();
  });

  test('afișează secțiunile principale ale paginii', () => {
    renderHome();
    expect(screen.getByText('Orice instrument')).toBeInTheDocument();
    expect(screen.getByText('100% online')).toBeInTheDocument();
    expect(screen.getByText('Cum funcționează')).toBeInTheDocument();
  });
});