import { Suspense } from 'react';
import './AppLayout.css'
import {Outlet} from 'react-router-dom';
import ErrorBoundary from '../components/ErrorBoundry';

function App() {
  return (
    <>
      <h1>CineSwipe</h1>
      <ErrorBoundary>
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
