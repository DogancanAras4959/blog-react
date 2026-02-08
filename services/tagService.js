const TagRepository = require('../repositories/tagRepository');

const TagService = {
  async getAllTags() {
    return await TagRepository.getAll();
  },
  async getTagById(id) {
    return await TagRepository.getById(id);
  },
  async createTag(data) {
    return await TagRepository.create(data);
  },
  async updateTag(id, data) {
    return await TagRepository.update(id, data);
  },
  async deleteTag(id) {
    return await TagRepository.delete(id);
  },
};

module.exports = TagService;
