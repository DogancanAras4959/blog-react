const express = require('express');
const router = express.Router();
const adminIpGuard = require('../middleware/adminIpGuard');

// Tüm admin panel endpointlerinde IP kontrolü uygula
router.use(adminIpGuard);

router.get('/', (req, res) => {
  res.json({ message: 'Admin paneline hoş geldiniz!' });
});

// Buraya admin paneline özel diğer endpointleri ekleyebilirsin

module.exports = router;
