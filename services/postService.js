const PostRepository = require('../repositories/postRepository');

const PostService = {
  async getAllPosts() {
    return await PostRepository.getAll();
  },
  async getPostById(id) {
    return await PostRepository.getById(id);
  },
  async createPost(postData) {
    // Burada iş mantığı, validasyon vs. eklenebilir
    return await PostRepository.create(postData);
  },
  async updatePost(id, postData) {
    return await PostRepository.update(id, postData);
  },
  async deletePost(id) {
    return await PostRepository.delete(id);
  },
};

module.exports = PostService;
