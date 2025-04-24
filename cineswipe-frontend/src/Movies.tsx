import { useEffect, useState } from 'react'

const BASE_URL = 'apiv1/';

type Movie = {
    imdb_id: number;
    title_name: string;
    title_averageRating: number;

    title_releaseDate: string;
    title_discription: string;
    title_imageUrl: string;
    title_trainerUrl: string;
}

async function fetchMovies(): Promise<Movie[]> {
    const response = await fetch(`${BASE_URL}movies`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data.rows;
}

export default function Movies() {
    const [movies, setMovies] = useState<Movie[] | null>(null);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        fetchMovies()
        .then(setMovies)
        .catch((err) => setError(err.message));
    }, []);

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!movies) {
        return <div>Loading...</div>;
    }

    return (
        <div className="movie">
        <h3>{movies[0].title_name}</h3>
        <p>{movies[0].title_discription}</p>
        <p>Release Date: {movies[0].title_releaseDate}</p>
        <p>Average Rating: {movies[0].title_averageRating}</p>
        <img src={movies[6].title_imageUrl} alt={movies[1].title_name} />
        </div>
    );
}

