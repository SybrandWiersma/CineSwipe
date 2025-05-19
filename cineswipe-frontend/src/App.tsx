import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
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
          {/*  <GroupJoinPage/>*/}
            <Routes>
                <Route path="/" element={<GroupJoinPage/>}/>
                <Route path="/grouppage" element={<GroupPage />} />
            </Routes>
        </Suspense>
      </ErrorBoundary>
    </>
  )
}

export default App
