const express = require('express');
const router = express.Router();
const PostService = require('../services/postService');

// Tüm postları getir
router.get('/', async (req, res) => {
  try {
    const posts = await PostService.getAllPosts();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Tek bir post getir
router.get('/:id', async (req, res) => {
  try {
    const post = await PostService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Yeni post oluştur
router.post('/', async (req, res) => {
  try {
    const newPost = await PostService.createPost(req.body);
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Post güncelle
router.put('/:id', async (req, res) => {
  try {
    const updated = await PostService.updatePost(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Post not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Post sil
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await PostService.deletePost(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Post not found' });
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
