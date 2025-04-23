import { use } from 'react'

const BASE_URL = 'https://localhost:3000/apiv1/';

interface Movie {
    imdb_id: number;
    title_averageRating: number;
    title_name: string;
    title_releaseDate: string;
    title_discription: string;
    title_imageUrl: string;
    trainerUrl: string;
}

async function fetchMovies(): Promise<Movie[]> {
    const response = await fetch(`${BASE_URL}movies`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    
    return JSON.parse(await response.json()) as Movie[];
}

function Movies() {
    let movies: Movie[];

    try {
        movies = use(fetchMovies())
    } catch (err) {
        throw new Error("Failed to fetch movies: " + (err as Error).message);
    }
    
    return (
    <>
        <div className="movie">
            <h3>{movies[0].title_name}</h3>
            <p>{movies[0].title_discription}</p>
            <p>Release Date: {movies[0].title_releaseDate}</p>
            <p>Average Rating: {movies[0].title_averageRating}</p>
            <img src={movies[0].title_imageUrl} alt={movies[0].title_name} />
        </div>
    </>
    );
}

export default Movies;