const RoleRepository = require('../repositories/roleRepository');

const RoleService = {
  async getAllRoles() {
    // Her role, permissions dizisiyle dönsün
    const roles = await RoleRepository.getAll();
    for (const role of roles) {
      role.permissions = await RoleRepository.getRolePermissions(role.id);
    }
    return roles;
  },
  async getRoleById(id) {
    const role = await RoleRepository.getById(id);
    if (role) {
      role.permissions = await RoleRepository.getRolePermissions(role.id);
    }
    return role;
  },
  async createRole(roleData) {
    return await RoleRepository.create(roleData);
  },
  async setRolePermissions(roleId, permissionIds) {
    return await RoleRepository.setRolePermissions(roleId, permissionIds);
  },
};

module.exports = RoleService;
