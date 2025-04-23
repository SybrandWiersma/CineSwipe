import { Suspense } from 'react';
import './App.css'
import Movies from './Movies';
import ErrorBoundary from './ErrorBoundry';

function App() {
  return (
    <>
      <h1>CineSwipe</h1>
      <ErrorBoundary>
        <Suspense fallback={<div>Loading...</div>}>
          <Movies />
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
