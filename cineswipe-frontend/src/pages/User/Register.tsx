import React, { useState } from 'react';
import './Register.css';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleLogin = async () => {
    setError(null);
    setSuccess(false);
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      const res = await fetch('/api/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('token', data.token);
      console.log('✅ Logged in:', data.token);
      // TODO: redirect, update auth context, etc.
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
        console.error('❌ Login error:', err.message);
      } else {
        setError('An unknown error occurred');
      }
    }
  };

  const handleRegister = async () => {
    setError(null);
    setSuccess(false);
    const name="testname";
    // Basic validation
    if (!name || !email || !password) {
      setError('Please fill out all fields.');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    try {
      const res = await fetch('/api/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed.');
      }

      localStorage.setItem('token', data.token); // if token is returned
      setSuccess(true);
      console.log('✅ Registered user:', data);

      // Optional: redirect or update app state
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
        console.error('❌ Registration error:', err.message);
      } else {
        setError('An unknown error occurred.');
      }
    }
  };

  const handleGuestLogin = () => {
    console.log('Inloggen als gast');
  };

  return (
    <div className="register-container">
      <div className="register-card">
        
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {success && <p style={{ color: 'green' }}>🎉 Registration successful!</p>}
        <input
          type="email"
          placeholder="email@domain.com"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="button" onClick={handleLogin}>Inloggen</button>
        <button className="button" onClick={handleRegister}>Registreren</button>

        <div className="guest-login">
          <p>Wil je niet een account aanmaken?</p>
          <button className="button guest-button" onClick={handleGuestLogin}>Inloggen als Gast</button>
        </div>
      </div>
    </div>
  );
};

export default Register;
