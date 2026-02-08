const MediaRepository = require('../repositories/mediaRepository');

const MediaService = {
  async getAllMedia() {
    return await MediaRepository.getAll();
  },
  async getMediaById(id) {
    return await MediaRepository.getById(id);
  },
  async createMedia(mediaData) {
    return await MediaRepository.create(mediaData);
  },
  async updateMedia(id, mediaData) {
    return await MediaRepository.update(id, mediaData);
  },
  async deleteMedia(id) {
    return await MediaRepository.delete(id);
  },
};

module.exports = MediaService;
