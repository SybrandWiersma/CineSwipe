const express = require('express')
const server = express()
const port = 3000

const mariadb = require('mariadb');
const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  initializationTimeout: 9000,
  acquireTimeout: 10000
});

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
      insert_movies_db(JSON.parse(body.toString()).results);
    });
  });
  req.end();
}

async function insert_movies_db(movies) {
  let connection;
  try {
    connection = await pool.getConnection();

    for (const movie of movies) {
      await connection.query(`
          INSERT INTO Movie (
            imdb_id,
            title,
            average_rating,
            runtime_min,
            age_rating,
            release_date,
            trailer_url,
            poster_url,
            description
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            title = VALUES(title),
            average_rating = VALUES(average_rating),
            runtime_min = VALUES(runtime_min),
            age_rating = VALUES(age_rating),
            release_date = VALUES(release_date),
            trailer_url = VALUES(trailer_url),
            poster_url = VALUES(poster_url),
            description = VALUES(description)
        `, [
        movie.id,
        movie.primaryTitle,
        movie.averageRating,
        movie.runtimeMinutes,
        movie.contentRating,
        movie.releaseDate,
        movie.trailer,
        movie.primaryImage,
        movie.description,
      ]);
    }
  } catch (err) {
    console.error('Sync failed:', err.message);
  } finally {
    if (connection) connection.release();
  }
}

server.get('/', (req, res) => {
  res.send('Hello Steve!');
});

server.get('/apiv1/update_movies', (req, res) => {
  sync_movies();
})

server.get('/apiv1/actors', async (req, res) => {
  conn = await pool.getConnection();
  const rows = await conn.query("SELECT * FROM actor");
  conn.release();
  res.json({ rows });
});

server.get('/apiv1/movies', async (req, res) => {
  conn = await pool.getConnection();
  const rows = await conn.query("SELECT * FROM Movie");
  conn.release();
  res.json({ rows });
});

server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});