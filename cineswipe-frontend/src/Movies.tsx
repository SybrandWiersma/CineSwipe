import { useState, useEffect } from 'react';
import SwipeableCard from './SwipeableCard';
import './Movies.css'

type Movie = {
  imdb_id: number;
  title: string;
  average_rating: number;
  release_date: string;
  description: string;
  poster_url: string;
  trailer_url: string;
};

const BASE_URL = 'apiv1/';

async function fetchMovies(): Promise<Movie[]> {
  const response = await fetch(`${BASE_URL}movies`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  const data = await response.json();
  return data.rows.slice(0, 10);
}

export default function Movies() {
  const [movies, setMovies] = useState<Movie[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMovies()
      .then(setMovies)
      .catch((err) => setError(err.message));
  }, []);

  const handleSwipe = async (direction: string, movie: Movie) => {
    console.log(`Swiped ${direction} on ${movie.title}`);

    // OPTIONAL: send swipe action to backend
    await fetch(`${BASE_URL}swipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        imdb_id: movie.imdb_id,
        direction,
      }),
    });

    setCurrentIndex((prev) => prev + 1);
  };

  if (error) return <div>Error: {error}</div>;
  if (!movies) return <div>Loading...</div>;

  const visibleMovies = movies.slice(currentIndex);

  return (
    <div className="swipe-container">
      {visibleMovies.map((movie, i) => (
        <SwipeableCard
          key={movie.imdb_id}
          movie={movie}
          onSwipe={(dir) => handleSwipe(dir, movie)}
          index={i}
        />
      ))}
    </div>
  );
}