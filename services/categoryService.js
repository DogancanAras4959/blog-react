const CategoryRepository = require('../repositories/categoryRepository');

const CategoryService = {
  async getAllCategories() {
    return await CategoryRepository.getAll();
  },
  async getCategoryById(id) {
    return await CategoryRepository.getById(id);
  },
  async createCategory(data) {
    return await CategoryRepository.create(data);
  },
  async updateCategory(id, data) {
    return await CategoryRepository.update(id, data);
  },
  async deleteCategory(id) {
    return await CategoryRepository.delete(id);
  },
};

module.exports = CategoryService;
