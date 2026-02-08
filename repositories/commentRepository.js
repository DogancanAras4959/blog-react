const pool = require('../db');

const CommentRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM comments ORDER BY created_at DESC');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM comments WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(comment) {
    const { post_id, user_id, content, created_at = new Date() } = comment;
    const result = await pool.query(
      `INSERT INTO comments (post_id, user_id, content, created_at)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [post_id, user_id, content, created_at]
    );
    return result.rows[0];
  },
  async update(id, comment) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(comment)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE comments SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM comments WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = CommentRepository;
