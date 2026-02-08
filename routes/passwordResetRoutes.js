const express = require('express');
const router = express.Router();
const PasswordResetService = require('../services/passwordResetService');

// Şifre sıfırlama isteği
router.post('/request', async (req, res) => {
  try {
    const { email } = req.body;
    const { token } = await PasswordResetService.createResetRequest(email);
    await PasswordResetService.sendResetEmail(email, token);
    res.json({ message: 'Şifre sıfırlama e-postası gönderildi.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Şifre sıfırlama (token ile yeni şifre belirleme)
router.post('/reset', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    await PasswordResetService.resetPassword(token, newPassword);
    res.json({ message: 'Şifre başarıyla sıfırlandı.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
