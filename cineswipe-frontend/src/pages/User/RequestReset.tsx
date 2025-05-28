import React, { useState } from 'react';
import './Style.css';
import { useNavigate } from 'react-router-dom';

const RequestReset: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleRequest = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setMessage(null);
    setError(null);

    if (!email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }

    try {
      const res = await fetch('/api/user/request-password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');

      setMessage(data.message);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Forgot Password</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {message && <p style={{ color: 'green' }}>{message}</p>}

        <form onSubmit={handleRequest}>
          <input
            type="email"
            placeholder="Email address"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit" className="button">
            SEND RESET LINK
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem' }}>
          <span
            onClick={() => navigate('/login')}
            style={{ color: '#007bff', cursor: 'pointer' }}
          >
            Go back to login
          </span>
        </p>
      </div>
    </div>
  );
};

export default RequestReset;
