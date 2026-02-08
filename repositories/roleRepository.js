const pool = require('../db');

const RoleRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM roles ORDER BY id');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM roles WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(role) {
    const { name, description } = role;
    const result = await pool.query(
      `INSERT INTO roles (name, description) VALUES ($1, $2) RETURNING *`,
      [name, description]
    );
    return result.rows[0];
  },

  // Role-permission ilişkileri
  async getRolePermissions(roleId) {
    const result = await pool.query(
      `SELECT permission_id FROM role_permissions WHERE role_id = $1`, [roleId]
    );
    return result.rows.map(r => r.permission_id);
  },
  async setRolePermissions(roleId, permissionIds) {
    // Önce mevcut ilişkileri sil
    await pool.query('DELETE FROM role_permissions WHERE role_id = $1', [roleId]);
    // Sonra yeni ilişkileri ekle
    if (permissionIds && permissionIds.length > 0) {
      const values = permissionIds.map((pid, i) => `($1, $${i + 2})`).join(',');
      await pool.query(
        `INSERT INTO role_permissions (role_id, permission_id) VALUES ${values}`,
        [roleId, ...permissionIds]
      );
    }
    return this.getRolePermissions(roleId);
  },
};

module.exports = RoleRepository;
