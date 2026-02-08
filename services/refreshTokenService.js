const jwt = require('jsonwebtoken');
const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'refreshsecretkey';

const RefreshTokenService = {
  generateRefreshToken(userId) {
    return jwt.sign({ id: userId }, REFRESH_SECRET, { expiresIn: '7d' });
  },
  verifyRefreshToken(token) {
    return jwt.verify(token, REFRESH_SECRET);
  },
  async saveRefreshToken(userId, token) {
    await pool.query(
      `UPDATE users SET refresh_token = $1 WHERE id = $2`,
      [token, userId]
    );
  },
  async getRefreshToken(userId) {
    const result = await pool.query('SELECT refresh_token FROM users WHERE id = $1', [userId]);
    return result.rows[0]?.refresh_token;
  }
};

module.exports = RefreshTokenService;
