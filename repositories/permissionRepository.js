const pool = require('../db');

const PermissionRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM permissions ORDER BY id');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM permissions WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(permission) {
    const { name, description } = permission;
    const result = await pool.query(
      `INSERT INTO permissions (name, description) VALUES ($1, $2) RETURNING *`,
      [name, description]
    );
    return result.rows[0];
  },
};

module.exports = PermissionRepository;
