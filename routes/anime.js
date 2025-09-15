const express = require('express');
const Anime = require('../models/anime');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const userAnime = await Anime.find({ userId: req.session.userId });
    res.render('anime/index', {
      anime: userAnime,
      username: req.session.username
    });
  } catch (error) {
    res.render('anime/index', { 
      anime: [], 
      username: req.session.username 
    });
  }
});

router.get('/new', (req, res) => {
  res.render('anime/new');
});

router.post('/', async (req, res) => {
  try {
    const { title, genre, episodes, status } = req.body;
    const newAnime = new Anime({
      title,
      genre: Array.isArray(genre) ? genre : [genre],
      episodes: episodes || null,
      status: status || 'want-to-watch',
      userId: req.session.userId
    });
    await newAnime.save();
    res.redirect('/anime');
  } catch (error) {
    res.render('anime/new', { error: 'Failed to add anime' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const anime = await Anime.findOne({
      _id: req.params.id,
      userId: req.session.userId
    });
    if (!anime) {
      return res.redirect('/anime');
    }
    res.render('anime/show', { anime });
  } catch (error) {
    res.redirect('/anime');
  }
});

router.get('/:id/edit', async (req, res) => {
  try {
    const anime = await Anime.findOne({
      _id: req.params.id,
      userId: req.session.userId
    });
    if (!anime) {
      return res.redirect('/anime');
    }
    res.render('anime/edit', { anime });
  } catch (error) {
    res.redirect('/anime');
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { title, genre, episodes, status, rating, review } = req.body;
    
    await Anime.findOneAndUpdate(
      { _id: req.params.id, userId: req.session.userId },
      {
        title,
        genre: Array.isArray(genre) ? genre : [genre],
        episodes: episodes || null,
        status,
        rating: rating || null,
        review: review || ''
      }
    );
    res.redirect(`/anime/${req.params.id}`);
  } catch (error) {
    res.redirect(`/anime/${req.params.id}/edit`);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Anime.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId
    });
    res.redirect('/anime');
  } catch (error) {
    res.redirect('/anime');
  }
});

module.exports = router;