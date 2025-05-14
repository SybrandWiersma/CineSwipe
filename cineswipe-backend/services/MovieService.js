const { Movie } = require('../models');

function sync_movies_tmdb() {
    const url = 'https://api.themoviedb.org/3/trending/movie/day?language=nl';

    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
        }
    };

    fetch(url, options)
        .then(res => res.json())
        .then(json => insert_tmdb_movies(json.results))
        .catch(err => console.error(err));
}

async function insert_tmdb_movies(tmdbMovies){
    console.log(tmdbMovies);
try {
    for (const movie of tmdbMovies) {
      const imdbId = `tmdb-${movie.id}`;

      await Movie.upsert({
        imdb_id: imdbId,
        title: movie.title || movie.original_title || null,
        average_rating: movie.vote_average ? Math.round(movie.vote_average) : null,
        runtime_min: null, // TMDb /discover geeft dit meestal niet mee – optioneel ophalen uit /movie/{id}
        age_rating: movie.adult ? '18+' : 'AL',
        release_date: movie.release_date || null,
        trailer_url: null, // apart ophalen uit /movie/{id}/videos als nodig
        poster_url: movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : null,
        description: movie.overview || null
      });
    }
    console.log(`✅ ${tmdbMovies.length} TMDb-films ingevoerd/geüpdatet.`);
  } catch (err) {
    console.error('❌ Fout bij TMDb import:', err.message);
  }
}

function sync_movies() {
  const http = require('https');

  const options = {
    method: 'GET',
    hostname: 'imdb236.p.rapidapi.com',
    port: null,
    path: '/imdb/search?type=movie&averageRatingFrom=8&numVotesFrom=10000&rows=100&startYearFrom=2000&sortOrder=DESC&sortField=averageRating',
    headers: {
      'x-rapidapi-key': process.env.X_RAPIDAPI_KEY,
      'x-rapidapi-host': process.env.X_RAPIDAPI_HOST_IMDB
    }
  };

  const req = http.request(options, function (res) {
    const chunks = [];

    res.on('data', function (chunk) {
      chunks.push(chunk);
    });

    res.on('end', function () {
      const body = Buffer.concat(chunks);
      insert_movies(JSON.parse(body.toString()).results);
    });
  });
  req.end();
}

async function insert_movies(movies) {
  try {
    for (const movie of movies) {
      await Movie.upsert({
        imdb_id: movie.id,
        title: movie.primaryTitle,
        average_rating: movie.averageRating,
        runtime_min: movie.runtimeMinutes,
        age_rating: movie.contentRating,
        release_date: movie.releaseDate,
        trailer_url: movie.trailer,
        poster_url: movie.primaryImage,
        description: movie.description
      });
    }
  } catch (err) {
    console.error('Sync failed:', err.message);
  }
}


module.exports = {
  sync_movies, 
  sync_movies_tmdb,
};