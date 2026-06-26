import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from './Navbar';
import '../i18n/index.js';

const renderNavbar = (user = null) => {
  return render(
    <BrowserRouter>
      <AuthContext.Provider value={{ user, logout: jest.fn() }}>
        <Navbar />
      </AuthContext.Provider>
    </BrowserRouter>
  );
};

describe('Navbar', () => {
  test('afișează butoanele de login și register când nu e logat', () => {
    renderNavbar(null);
    expect(screen.getByText('Autentificare')).toBeInTheDocument();
    expect(screen.getByText('Înregistrare')).toBeInTheDocument();
  });

  test('afișează dashboard și logout când userul e logat', () => {
    const user = { id: 1, name: 'Test User', role: 'student' };
    renderNavbar(user);
    expect(screen.getByText('Panou de control')).toBeInTheDocument();
    expect(screen.getByText('Ieșire')).toBeInTheDocument();
  });
});