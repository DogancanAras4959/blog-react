const pool = require('../db');

const MediaRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM media ORDER BY uploaded_at DESC');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM media WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(media) {
    const { file_path, file_type, file_size, uploaded_by, uploaded_at = new Date() } = media;
    const result = await pool.query(
      `INSERT INTO media (file_path, file_type, file_size, uploaded_by, uploaded_at)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [file_path, file_type, file_size, uploaded_by, uploaded_at]
    );
    return result.rows[0];
  },
  async update(id, media) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(media)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE media SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM media WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = MediaRepository;
