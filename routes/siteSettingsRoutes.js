const express = require('express');
const router = express.Router();
const SiteSettingsService = require('../services/siteSettingsService');

router.get('/', async (req, res) => {
  try {
    const settings = await SiteSettingsService.getSettings();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await SiteSettingsService.updateSettings(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
