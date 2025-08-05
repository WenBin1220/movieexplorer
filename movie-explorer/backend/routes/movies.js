const express = require('express');
const router = express.Router();
const axios = require('axios');
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');

router.get('/search', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Missing query' });
  try {
    const resp = await axios.get('https://www.omdbapi.com/', {
      params: { s: q, apikey: process.env.OMDB_API_KEY }
    });
    res.json(resp.data);
  } catch (e) {
    res.status(500).json({ error: 'OMDb error', detail: e.message });
  }
});

router.post('/', auth, async (req, res) => {
  const { imdbID, title, year, poster, notes } = req.body;
  const movie = await Movie.create({
    userId: req.userId,
    imdbID, title, year, poster, notes
  });
  res.json(movie);
});

router.get('/', auth, async (req, res) => {
  const movies = await Movie.find({ userId: req.userId });
  res.json(movies);
});

router.put('/:id', auth, async (req, res) => {
  const updated = await Movie.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete('/:id', auth, async (req, res) => {
  await Movie.deleteOne({ _id: req.params.id, userId: req.userId });
  res.json({ message: 'Deleted' });
});

module.exports = router;
