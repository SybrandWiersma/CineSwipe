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

function sync_movies(){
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
          INSERT INTO title (
            imdb_id,
            title_name,
            title_averageRating,
            title_runtimeMin,
            title_ageRating,
            title_releaseDate,
            title_trailerUrl,
            title_imageUrl,
            title_discription
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            title_name = VALUES(title_name),
            title_averageRating = VALUES(title_averageRating),
            title_runtimeMin = VALUES(title_runtimeMin),
            title_ageRating = VALUES(title_ageRating),
            title_releaseDate = VALUES(title_releaseDate),
            title_trailerUrl = VALUES(title_trailerUrl),
            title_imageUrl = VALUES(title_imageUrl),
            title_discription = VALUES(title_discription)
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
    const conn = await pool.getConnection();
    const rows = await conn.query("SELECT * FROM title");
    await conn.release();
    res.json({ rows });
});

server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});