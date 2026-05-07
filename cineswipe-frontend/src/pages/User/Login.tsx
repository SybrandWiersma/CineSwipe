import React, { useState } from 'react';
import './Style.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { loginUser } from '../../services/authService';
import GuestRestoreBanner from '../../components/GuestRestoreBanner';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { checkAuth } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setIsSubmitting(true);
      await loginUser(email, password);
      const user = await checkAuth();

      if (!user?.is_verified) {
        navigate('/resend-verification', { replace: true });
      } else {
        navigate('/groups', { replace: true });
      }
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setIsSubmitting(false);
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

          <button type="submit" className="button" disabled={isSubmitting}>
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
      <GuestRestoreBanner />
    </div>
    
  );
};

export default Login;
