const UserRepository = require('../repositories/userRepository');

const UserService = {
  async getAllUsers() {
    return await UserRepository.getAll();
  },
  async getUserById(id) {
    return await UserRepository.getById(id);
  },
  async createUser(userData) {
    // Validasyon ve iş mantığı eklenebilir
    return await UserRepository.create(userData);
  },
  async updateUser(id, userData) {
    return await UserRepository.update(id, userData);
  },
  async deleteUser(id) {
    return await UserRepository.delete(id);
  },
};

module.exports = UserService;
