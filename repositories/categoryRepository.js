const pool = require('../db');

const CategoryRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM categories ORDER BY created_at DESC');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(category) {
    const { name, description, icon, created_at = new Date() } = category;
    const result = await pool.query(
      `INSERT INTO categories (name, description, icon, created_at) VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, description, icon, created_at]
    );
    return result.rows[0];
  },
  async update(id, category) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(category)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE categories SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = CategoryRepository;
