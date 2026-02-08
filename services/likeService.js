const LikeRepository = require('../repositories/likeRepository');

const LikeService = {
  async getAllLikes() {
    return await LikeRepository.getAll();
  },
  async getLikeById(id) {
    return await LikeRepository.getById(id);
  },
  async createLike(likeData) {
    return await LikeRepository.create(likeData);
  },
  async updateLike(id, likeData) {
    return await LikeRepository.update(id, likeData);
  },
  async deleteLike(id) {
    return await LikeRepository.delete(id);
  },
};

module.exports = LikeService;
