const pool = require('../db');

const LikeRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM likes ORDER BY created_at DESC');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM likes WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(like) {
    const { user_id, post_id = null, comment_id = null, created_at = new Date() } = like;
    const result = await pool.query(
      `INSERT INTO likes (user_id, post_id, comment_id, created_at)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [user_id, post_id, comment_id, created_at]
    );
    return result.rows[0];
  },
  async update(id, like) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(like)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE likes SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM likes WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = LikeRepository;
