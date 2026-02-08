const pool = require('../db');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const PasswordResetService = {
  async createResetRequest(email) {
    const userRes = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (!userRes.rows[0]) throw new Error('Kullanıcı bulunamadı');
    const user = userRes.rows[0];
    const token = crypto.randomBytes(32).toString('hex');
    await pool.query(
      'INSERT INTO password_resets (user_id, reset_token) VALUES ($1, $2)',
      [user.id, token]
    );
    return { user, token };
  },
  async sendResetEmail(email, token) {
    // SMTP ayarlarını .env dosyasından al
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${token}`;
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'no-reply@blog.com',
      to: email,
      subject: 'Şifre Sıfırlama',
      text: `Şifrenizi sıfırlamak için şu linke tıklayın: ${resetUrl}`,
      html: `<p>Şifrenizi sıfırlamak için <a href="${resetUrl}">buraya tıklayın</a>.</p>`
    });
  },
  async verifyToken(token) {
    const res = await pool.query('SELECT * FROM password_resets WHERE reset_token = $1 AND used = FALSE', [token]);
    return res.rows[0];
  },
  async resetPassword(token, newPassword) {
    const resetReq = await this.verifyToken(token);
    if (!resetReq) throw new Error('Geçersiz veya kullanılmış token');
    const password_hash = await require('bcrypt').hash(newPassword, 10);
    await pool.query('UPDATE users SET password_hash = $1 WHERE id = $2', [password_hash, resetReq.user_id]);
    await pool.query('UPDATE password_resets SET used = TRUE WHERE id = $1', [resetReq.id]);
  }
};

module.exports = PasswordResetService;
