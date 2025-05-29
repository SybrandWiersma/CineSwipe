import { Suspense } from 'react';
import './AppLayout.css';
import { Outlet } from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundry';
import { useAuth } from '../AuthContext';

function App() {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <>
      <div style={{ textAlign: 'center', padding: '1rem' }}>
        <h1>CineSwipe</h1>

        {isAuthenticated && user && (
          <div style={{ marginTop: '0.5rem' }}>
            <div style={{ fontWeight: 'bold' }}>{user.name}</div>
            <div style={{ fontSize: '0.85rem', color: '#ccc' }}>{user.email}</div>
            <button
              onClick={logout}
              style={{
                marginTop: '0.5rem',
                padding: '0.4rem 0.8rem',
                borderRadius: '4px',
                backgroundColor: '#555',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      <ErrorBoundary>
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

export default App;
