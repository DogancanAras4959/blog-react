const pool = require('../db');

const PostRepository = {
  async getAll() {
    const result = await pool.query('SELECT * FROM posts ORDER BY created_at DESC');
    return result.rows;
  },
  async getById(id) {
    const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
    return result.rows[0];
  },
  async create(post) {
    const {
      user_id,
      category_id,
      title,
      excerpt,
      content,
      image_path,
      views = 0,
      status = 'published',
      slug,
      meta_title = '',
      meta_description = '',
      meta_keywords = '',
      created_at = new Date(),
      updated_at = new Date()
    } = post;
    const result = await pool.query(
      `INSERT INTO posts (user_id, category_id, title, excerpt, content, image_path, views, status, slug, meta_title, meta_description, meta_keywords, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING *`,
      [user_id, category_id, title, excerpt, content, image_path, views, status, slug, meta_title, meta_description, meta_keywords, created_at, updated_at]
    );
    return result.rows[0];
  },
  async update(id, post) {
    const fields = [];
    const values = [];
    let idx = 1;
    for (const [key, value] of Object.entries(post)) {
      fields.push(`${key} = $${idx}`);
      values.push(value);
      idx++;
    }
    values.push(id);
    const result = await pool.query(
      `UPDATE posts SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );
    return result.rows[0];
  },
  async delete(id) {
    const result = await pool.query('DELETE FROM posts WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  },
};

module.exports = PostRepository;
