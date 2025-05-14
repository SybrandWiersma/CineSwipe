const express = require('express');
const router = express.Router();
const { Movie } = require('../models');
const { sync_movies, sync_movies_tmdb } = require('../services/MovieService.js')

router.get('/movies', async (req, res) => {
  try {
    const movies = await Movie.findAll(); 
    res.json(movies);  

  } catch (error) {
    console.error('Error fetching movies:', error);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

router.get('/update_movies', (req, res) => {
  sync_movies();
  res.send('updated_movies');
})

router.get('/update_movies_tmdb', (req, res) => {
  sync_movies_tmdb();
  res.send('updated_movies_tmdb');
})


router.get('/actors', async (req, res) => {
  conn = await pool.getConnection();
  const rows = await conn.query("SELECT * FROM actor");
  conn.release();
  res.json({ rows });
});

module.exports = router;
