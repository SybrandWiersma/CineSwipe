import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkGuestRestore, restoreGuestSession } from '../services/authService';
import { useAuth } from '../AuthContext';

const GuestRestoreBanner: React.FC = () => {
  const [canRestore, setCanRestore] = useState(false);
  const [guestName, setGuestName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { checkAuth } = useAuth();

  useEffect(() => {
    const fetchCheckGuestRestore = async () => {
      try {
        const data = await checkGuestRestore();
        setCanRestore(data.valid);
        setGuestName(data.name || null);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
      }
    };
    fetchCheckGuestRestore();
  }, []);

  const handleRestore = async () => {
    setError(null);
    try {
      await restoreGuestSession();
      await checkAuth();
      navigate('/groups');
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    }
  };

  if (!canRestore) return null;

  return (
    <div className="register-card" style={{ marginTop: '2rem' }}>
      <h3 style={{ textAlign: 'center' }}>Vorige gast-sessie herstellen</h3>
      <p style={{ textAlign: 'center' }}>
        Wil je verder als gast{guestName ? `: ${guestName}` : ''}?
      </p>
      <button className="button guest-button" onClick={handleRestore} style={{ marginTop: '1rem' }}>
        Herstel sessie
      </button>
      {error && <p style={{ color: 'red', textAlign: 'center', marginTop: '1rem' }}>{error}</p>}
    </div>
  );
};

export default GuestRestoreBanner;
