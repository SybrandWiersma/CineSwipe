import { useState, useEffect } from 'react';
import { Movie } from '../../types/Movie';
import SwipeableCard from '../../components/SwipeableCard';
import './Movies.css';

const BASE_URL = 'api/movie/';

export default function Movies() {
  const [movies, setMovies] = useState<Movie[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async (): Promise<Movie[]> => {
    const response = await fetch(`${BASE_URL}movies`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch movies');
    }

    const data = await response.json();
    return data.slice(0, 10);
  };

  useEffect(() => {
    fetchMovies()
      .then(setMovies)
      .catch((err) => setError(err.message));
  }, []);

  const handleSwipe = async (direction: string, movie: Movie) => {
    console.log(`Swiped ${direction} on ${movie.title}`);

    await fetch(`${BASE_URL}swipes`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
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
