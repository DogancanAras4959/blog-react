const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserRepository = require('../repositories/userRepository');
const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

const AuthService = {
  async register(userData) {
    const { username, email, password } = userData;
    const password_hash = await bcrypt.hash(password, 10);
    // Kullanıcıyı oluştur
    const user = await UserRepository.create({ ...userData, password_hash });
    // E-posta doğrulama tokenı gönder
    const EmailVerificationService = require('./emailVerificationService');
    await EmailVerificationService.generateAndSendToken(user);
    return user;
  },
  async login({ email, password, id, skipPassword }) {
    let user;
    if (id) {
      const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
      user = result.rows[0];
    } else {
      const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
      user = result.rows[0];
    }
    if (!user) throw new Error('Kullanıcı bulunamadı');
    // Hesap kilitli mi kontrolü
    if (user.locked_until && new Date(user.locked_until) > new Date()) {
      throw new Error('Hesabınız geçici olarak kilitli. Lütfen daha sonra tekrar deneyin.');
    }
    if (!skipPassword) {
      const valid = await bcrypt.compare(password, user.password_hash);
      if (!valid) {
        // Hatalı giriş sayacını artır
        const failed = (user.failed_login_attempts || 0) + 1;
        let locked_until = null;
        if (failed >= 5) {
          // 5 hatalı girişte 15 dakika kilitle
          locked_until = new Date(Date.now() + 15 * 60 * 1000);
        }
        await pool.query('UPDATE users SET failed_login_attempts = $1, locked_until = $2 WHERE id = $3', [failed, locked_until, user.id]);
        if (locked_until) {
          throw new Error('Çok fazla hatalı giriş! Hesabınız 15 dakika kilitlendi.');
        }
        throw new Error('Şifre hatalı');
      } else {
        // Başarılı girişte sayaçları sıfırla
        await pool.query('UPDATE users SET failed_login_attempts = 0, locked_until = NULL WHERE id = $1', [user.id]);
      }
    }
    // Kullanıcı rollerini çek
    const rolesRes = await pool.query(
      `SELECT r.name FROM user_roles ur JOIN roles r ON ur.role_id = r.id WHERE ur.user_id = $1`,
      [user.id]
    );
    const roles = rolesRes.rows.map(r => r.name);
    const token = jwt.sign({ id: user.id, roles }, JWT_SECRET, { expiresIn: '1d' });
    return { token, user: { ...user, roles } };
  },
  verifyToken(token) {
    return jwt.verify(token, JWT_SECRET);
  }
};

module.exports = AuthService;
