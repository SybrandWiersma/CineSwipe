import React, { useState } from 'react';
import './Style.css';
import { resendVerification } from '../../services/authService';

const ResendVerification: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    
    try {
      const data = await resendVerification(email);
      setMessage(data.message);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 style={{ textAlign: 'center' }}>Resend Verification Email</h2>

        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleResend}>
          <input
            type="email"
            placeholder="Email address"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit" className="button">
            RESEND EMAIL
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResendVerification;
