import React, { useState } from 'react';
import './Style.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import { loginGuest } from '../../services/authService';
import GuestRestoreBanner from '../../components/GuestRestoreBanner';

const GuestLogin: React.FC = () => {
  const [name, setName] = useState('');
  const [groupCode, setGroupCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { checkAuth } = useAuth();

  const handleGuestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);
    try {
      setIsSubmitting(true);
      await loginGuest(name, groupCode);
      await checkAuth();
      navigate('/group-page?groepscode=' + encodeURIComponent(groupCode));
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 style={{ textAlign: 'center' }}>Guest Login</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleGuestLogin}>
          <input
            type="text"
            placeholder="Your name"
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Group code"
            className="input-field"
            value={groupCode}
            onChange={(e) => setGroupCode(e.target.value)}
            required
          />
          <button type="submit" className="button" disabled={isSubmitting}>
            LOGIN AS GUEST
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem' }}>
          <span onClick={() => navigate('/login')} style={{ color: '#007bff', cursor: 'pointer' }}>
            Go back to login
          </span>
        </p>
      </div>
      <GuestRestoreBanner />
    </div>
  );
};

export default GuestLogin;
