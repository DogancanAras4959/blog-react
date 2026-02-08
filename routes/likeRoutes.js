const express = require('express');
const router = express.Router();
const LikeService = require('../services/likeService');

router.get('/', async (req, res) => {
  try {
    const likes = await LikeService.getAllLikes();
    res.json(likes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const like = await LikeService.getLikeById(req.params.id);
    if (!like) return res.status(404).json({ error: 'Like not found' });
    res.json(like);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newLike = await LikeService.createLike(req.body);
    res.status(201).json(newLike);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedLike = await LikeService.updateLike(req.params.id, req.body);
    if (!updatedLike) return res.status(404).json({ error: 'Like not found' });
    res.json(updatedLike);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedLike = await LikeService.deleteLike(req.params.id);
    if (!deletedLike) return res.status(404).json({ error: 'Like not found' });
    res.json(deletedLike);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
