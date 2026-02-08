const PermissionRepository = require('../repositories/permissionRepository');

const PermissionService = {
  async getAllPermissions() {
    return await PermissionRepository.getAll();
  },
  async getPermissionById(id) {
    return await PermissionRepository.getById(id);
  },
  async createPermission(permissionData) {
    return await PermissionRepository.create(permissionData);
  },
};

module.exports = PermissionService;
