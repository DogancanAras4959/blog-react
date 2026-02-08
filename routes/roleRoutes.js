const express = require('express');
const router = express.Router();
const RoleService = require('../services/roleService');

router.get('/', async (req, res) => {
  try {
    const roles = await RoleService.getAllRoles();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const role = await RoleService.getRoleById(req.params.id);
    if (!role) return res.status(404).json({ error: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newRole = await RoleService.createRole(req.body);
    res.status(201).json(newRole);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Role-permission ilişkisi güncelle
router.put('/:id/permissions', async (req, res) => {
  try {
    const { permissions } = req.body;
    const updated = await RoleService.setRolePermissions(req.params.id, permissions);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
