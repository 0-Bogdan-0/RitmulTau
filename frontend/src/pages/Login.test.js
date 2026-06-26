import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from './Login';
import '../i18n/index.js';
import * as authApi from '../api/auth';
import { AuthContext } from '../context/AuthContext';

jest.mock('../api/auth');

const renderLogin = () => {
  return render(
    <BrowserRouter>
      <AuthContext.Provider value={{ login: jest.fn() }}>
        <Login />
      </AuthContext.Provider>
    </BrowserRouter>
  );
};

describe('Login', () => {
  test('formularul conține câmpurile email, parolă și butonul de submit', () => {
    renderLogin();
    expect(document.querySelector('input[name="email"]')).toBeInTheDocument();
    expect(document.querySelector('input[name="password"]')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /intră în cont/i })).toBeInTheDocument();
  });

  test('scrierea în câmpuri actualizează valorile', () => {
    renderLogin();
    const emailInput = document.querySelector('input[name="email"]');
    fireEvent.change(emailInput, { target: { value: 'test@test.com' } });
    expect(emailInput.value).toBe('test@test.com');
  });

  test('afișează mesaj de eroare când login-ul eșuează', async () => {
    authApi.loginUser.mockRejectedValue({
      response: { data: { message: 'Email sau parola incorecta' } }
    });

    renderLogin();
    const emailInput = document.querySelector('input[name="email"]');
    const passwordInput = document.querySelector('input[name="password"]');

    fireEvent.change(emailInput, { target: { value: 'test@test.com' } });
    fireEvent.change(passwordInput, { target: { value: 'gresita' } });
    fireEvent.click(screen.getByRole('button', { name: /intră în cont/i }));

    await waitFor(() => {
      expect(screen.getByText('Email sau parola incorecta')).toBeInTheDocument();
    });
  });
});