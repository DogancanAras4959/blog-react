const pool = require('../db');

const UserRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(user) {
    const {
      username,
      email,
      password_hash,
      avatar = null,
      bio = null,
      social_links = null,
      is_active = true,
      refresh_token = null,
      email_verified = false,
      email_verification_token = null,
      failed_login_attempts = 0,
      locked_until = null,
      created_at = new Date()
    } = user;
    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash, avatar, bio, social_links, is_active, refresh_token, email_verified, email_verification_token, failed_login_attempts, locked_until, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
      [username, email, password_hash, avatar, bio, social_links, is_active, refresh_token, email_verified, email_verification_token, failed_login_attempts, locked_until, created_at]
    );
    return result.rows[0];
  },
  async update(id, user) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(user)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = UserRepository;
