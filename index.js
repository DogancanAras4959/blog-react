require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const app = express();
app.use(cors());
app.use(express.json());
const cookieParser = require('cookie-parser');
app.use(cookieParser());
const emailVerificationRoutes = require('./routes/emailVerificationRoutes');
app.use('/email-verification', emailVerificationRoutes);
const passwordResetRoutes = require('./routes/passwordResetRoutes');
app.use('/password-reset', passwordResetRoutes);
const adminPanelRoutes = require('./routes/adminPanelRoutes');
app.use('/admin', adminPanelRoutes);
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);


// Artık db.js ile yönetiliyor


app.get('/', (req, res) => {
  res.send('Blog API is running');
});

// Post route'larını ekle
const postRoutes = require('./routes/postRoutes');
app.use('/posts', postRoutes);

// User, role, permission route'larını ekle
const userRoutes = require('./routes/userRoutes');
const roleRoutes = require('./routes/roleRoutes');
const permissionRoutes = require('./routes/permissionRoutes');
app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

// Kategori, etiket, medya, yorum, beğeni ve site ayarları route'larını ekle
const categoryRoutes = require('./routes/categoryRoutes');
const tagRoutes = require('./routes/tagRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const commentRoutes = require('./routes/commentRoutes');
const likeRoutes = require('./routes/likeRoutes');
const siteSettingsRoutes = require('./routes/siteSettingsRoutes');
app.use('/categories', categoryRoutes);
app.use('/tags', tagRoutes);
app.use('/media', mediaRoutes);
app.use('/comments', commentRoutes);
app.use('/likes', likeRoutes);
app.use('/site-settings', siteSettingsRoutes);

// Basit bir örnek: Tüm postları getir
app.get('/posts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM posts');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
