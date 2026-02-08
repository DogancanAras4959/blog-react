const pool = require('../db');

const SiteSettingsRepository = {
  async get() {
    const result = await pool.query('SELECT * FROM site_settings LIMIT 1');
    return result.rows[0];
  },
  async update(id, settings) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(settings)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE site_settings SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
};

module.exports = SiteSettingsRepository;
