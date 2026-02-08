const express = require('express');
const router = express.Router();
const PermissionService = require('../services/permissionService');

router.get('/', async (req, res) => {
  try {
    const permissions = await PermissionService.getAllPermissions();
    res.json(permissions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const permission = await PermissionService.getPermissionById(req.params.id);
    if (!permission) return res.status(404).json({ error: 'Permission not found' });
    res.json(permission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newPermission = await PermissionService.createPermission(req.body);
    res.status(201).json(newPermission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
