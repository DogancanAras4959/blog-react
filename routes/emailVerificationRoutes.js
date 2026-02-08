const express = require('express');
const router = express.Router();
const EmailVerificationService = require('../services/emailVerificationService');
const UserRepository = require('../repositories/userRepository');

// Kayıt sonrası e-posta doğrulama linki gönder
router.post('/send', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await UserRepository.getByEmail(email);
    if (!user) return res.status(404).json({ error: 'Kullanıcı bulunamadı' });
    await EmailVerificationService.generateAndSendToken(user);
    res.json({ message: 'Doğrulama e-postası gönderildi.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// E-posta doğrulama
router.get('/verify', async (req, res) => {
  try {
    const { token } = req.query;
    const user = await EmailVerificationService.verifyToken(token);
    if (!user) return res.status(400).json({ error: 'Geçersiz veya kullanılmış token' });
    await EmailVerificationService.markEmailVerified(user.id);
    res.json({ message: 'E-posta başarıyla doğrulandı.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
