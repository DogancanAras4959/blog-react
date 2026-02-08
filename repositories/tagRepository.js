const pool = require('../db');

const TagRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM tags ORDER BY id');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM tags WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(tag) {
    const { name, color } = tag;
    const result = await pool.query(
      `INSERT INTO tags (name, color) VALUES ($1, $2) RETURNING *`,
      [name, color]
    );
    return result.rows[0];
  },
  async update(id, tag) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(tag)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE tags SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM tags WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = TagRepository;
