const express = require('express');
const router = express.Router();
const AuthService = require('../services/authService');
// Refresh token ile yeni JWT üret
router.post('/refresh', async (req, res) => {
  try {
    const RefreshTokenService = require('../services/refreshTokenService');
    const AuthService = require('../services/authService');
    const refreshToken = req.cookies.refresh_token;
    if (!refreshToken) return res.status(401).json({ error: 'Refresh token yok' });
    const payload = RefreshTokenService.verifyRefreshToken(refreshToken);
    // Kullanıcıdan refresh token'ı kontrol et
    const dbToken = await RefreshTokenService.getRefreshToken(payload.id);
    if (dbToken !== refreshToken) return res.status(401).json({ error: 'Geçersiz refresh token' });
    // Yeni JWT üret
    const user = await AuthService.login({ email: null, password: null, id: payload.id, skipPassword: true });
    res.cookie('token', user.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000
    });
    res.json({ user: user.user });
  } catch (err) {
    res.status(401).json({ error: 'Refresh token geçersiz veya süresi dolmuş' });
  }
});
// Kullanıcı çıkışı (logout)
router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Çıkış başarılı' });
});

// Kullanıcı kaydı
router.post('/register', async (req, res) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Kullanıcı girişi
router.post('/login', async (req, res) => {
  try {
    const result = await AuthService.login(req.body);
    const RefreshTokenService = require('../services/refreshTokenService');
    const refreshToken = RefreshTokenService.generateRefreshToken(result.user.id);
    await RefreshTokenService.saveRefreshToken(result.user.id, refreshToken);
    // JWT'yi httpOnly cookie olarak gönder
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 // 1 gün
    });
    // Refresh token'ı da httpOnly cookie olarak gönder
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 gün
    });
    res.json({ user: result.user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
