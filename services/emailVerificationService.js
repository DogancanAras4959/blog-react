const pool = require('../db');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const EmailVerificationService = {
  async generateAndSendToken(user) {
    const token = crypto.randomBytes(32).toString('hex');
    await pool.query('UPDATE users SET email_verification_token = $1 WHERE id = $2', [token, user.id]);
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
    const verifyUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/verify-email?token=${token}`;
    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'no-reply@blog.com',
      to: user.email,
      subject: 'E-posta Doğrulama',
      text: `E-posta adresinizi doğrulamak için şu linke tıklayın: ${verifyUrl}`,
      html: `<p>E-posta adresinizi doğrulamak için <a href="${verifyUrl}">buraya tıklayın</a>.</p>`
    });
  },
  async verifyToken(token) {
    const res = await pool.query('SELECT * FROM users WHERE email_verification_token = $1 AND email_verified = FALSE', [token]);
    return res.rows[0];
  },
  async markEmailVerified(userId) {
    await pool.query('UPDATE users SET email_verified = TRUE, email_verification_token = NULL WHERE id = $1', [userId]);
  }
};

module.exports = EmailVerificationService;
