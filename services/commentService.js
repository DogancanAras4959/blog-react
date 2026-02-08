const CommentRepository = require('../repositories/commentRepository');

const CommentService = {
  async getAllComments() {
    return await CommentRepository.getAll();
  },
  async getCommentById(id) {
    return await CommentRepository.getById(id);
  },
  async createComment(commentData) {
    return await CommentRepository.create(commentData);
  },
  async updateComment(id, commentData) {
    return await CommentRepository.update(id, commentData);
  },
  async deleteComment(id) {
    return await CommentRepository.delete(id);
  },
};

module.exports = CommentService;
