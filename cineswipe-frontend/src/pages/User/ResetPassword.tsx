import React, { useState } from 'react';
import './Register.css';
import { useNavigate } from 'react-router-dom';

const ResetPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleReset = async () => {
    setMessage(null);
    setError(null);

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    try {
      // Replace this with actual API call
      await new Promise((res) => setTimeout(res, 1000));

      setMessage('📧 If an account exists, a reset link has been sent.');
    } catch {
      setError('Something went wrong. Try again later.');
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Reset Password</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        {message && <p style={{ color: 'green' }}>{message}</p>}

        <input
          type="email"
          placeholder="Email address"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="button" onClick={handleReset}>
          SEND RESET LINK
        </button>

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

export default ResetPassword;
