const express = require('express');
const router = express.Router();
const CommentService = require('../services/commentService');

router.get('/', async (req, res) => {
  try {
    const comments = await CommentService.getAllComments();
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const comment = await CommentService.getCommentById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    res.json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newComment = await CommentService.createComment(req.body);
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedComment = await CommentService.updateComment(req.params.id, req.body);
    if (!updatedComment) return res.status(404).json({ error: 'Comment not found' });
    res.json(updatedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedComment = await CommentService.deleteComment(req.params.id);
    if (!deletedComment) return res.status(404).json({ error: 'Comment not found' });
    res.json(deletedComment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
