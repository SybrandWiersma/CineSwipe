import React, { useState } from 'react';
import './Style.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { checkAuth, isVerified } = useAuth();

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      const res = await fetch('/api/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      await checkAuth();

      if (!isVerified) {
        navigate('/resend-verification', { replace: true });
      } else {
        navigate('/groups', { replace: true });
      }
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Log in</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="button">
            LOGIN
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '0.5rem' }}>
          <span
            onClick={() => navigate('/request-reset')}
            style={{ color: '#555', cursor: 'pointer', fontSize: '0.9rem' }}
          >
            Forgot password?
          </span>
        </p>

        <p style={{ textAlign: 'center', marginTop: '2rem' }}>
          Don't have an account?{' '}
          <span
            onClick={() => navigate('/register')}
            style={{ color: '#007bff', cursor: 'pointer' }}
          >
            Register here
          </span>
        </p>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Don't want to make an account?{' '}
          <span
            onClick={() => navigate('/guest-login')}
            style={{ color: '#007bff', cursor: 'pointer' }}
          >
            Login as Guest
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
