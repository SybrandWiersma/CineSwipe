import { Suspense } from 'react';
import './App.css'
import Movies from './Movies';
import GroupJoinPage from "./GroupJoinPage.tsx";
import GroupPage from "./GroupPage.tsx";
import ErrorBoundary from './ErrorBoundry';

function App() {
  return (
    <>
      <h1>CineSwipe</h1>
      <ErrorBoundary>
        <Suspense fallback={<div>Loading...</div>}>
          {/*<Movies />*/}
            <GroupJoinPage/>
            <GroupPage/>
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
