const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware.js');
const verifiedMiddleware = require('../middlewares/verifiedMiddleware.js');

const { Movie } = require('../models/index.js');
const { syncMoviesImdb, syncMoviesTmdb } = require('../services/movieService.js')

router.get('/movies', authMiddleware, verifiedMiddleware, async (req, res) => {
  try {
    const movies = await Movie.findAll(); 
    res.json(movies);  
  } catch (error) {
    console.error('Error fetching movies:', error);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

router.get('/update-from-imdb-api', (req, res) => {
  syncMoviesImdb();
  res.send('Updated movies from Rapidapi IMDB api');
})

router.get('/update-from-tmdb-api', (req, res) => {
  syncMoviesTmdb();
  res.send('updated movies from TMDB api');
})

module.exports = router;
