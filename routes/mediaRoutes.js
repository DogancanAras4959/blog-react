const express = require('express');
const router = express.Router();
const MediaService = require('../services/mediaService');

router.get('/', async (req, res) => {
  try {
    const media = await MediaService.getAllMedia();
    res.json(media);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const media = await MediaService.getMediaById(req.params.id);
    if (!media) return res.status(404).json({ error: 'Media not found' });
    res.json(media);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newMedia = await MediaService.createMedia(req.body);
    res.status(201).json(newMedia);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedMedia = await MediaService.updateMedia(req.params.id, req.body);
    if (!updatedMedia) return res.status(404).json({ error: 'Media not found' });
    res.json(updatedMedia);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedMedia = await MediaService.deleteMedia(req.params.id);
    if (!deletedMedia) return res.status(404).json({ error: 'Media not found' });
    res.json(deletedMedia);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
