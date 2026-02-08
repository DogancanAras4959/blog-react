# Gelişmiş Blog Sistemi için tablo ve ilişkiler

-- Kullanıcılar tablosu
CREATE TABLE IF NOT EXISTS users (
    failed_login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP,
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar VARCHAR(255),
  bio TEXT,
  social_links JSONB,
  is_active BOOLEAN DEFAULT TRUE,
  refresh_token TEXT,
  email_verified BOOLEAN DEFAULT FALSE,
  email_verification_token TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Roller tablosu
CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT
);

-- Yetkiler tablosu
CREATE TABLE IF NOT EXISTS permissions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT
);

-- Kullanıcı-Rol çoktan çoğa ilişkisi
CREATE TABLE IF NOT EXISTS user_roles (
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  role_id INTEGER REFERENCES roles(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)
);

-- Rol-Yetki çoktan çoğa ilişkisi
CREATE TABLE IF NOT EXISTS role_permissions (
  role_id INTEGER REFERENCES roles(id) ON DELETE CASCADE,
  permission_id INTEGER REFERENCES permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);

-- Kullanıcı oturumları (login/logout takibi)
CREATE TABLE IF NOT EXISTS user_sessions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  login_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  logout_at TIMESTAMP
);

-- Kategoriler tablosu
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  icon VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Postlar tablosu (image_path eklendi)
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  image_path VARCHAR(255),
  views INTEGER DEFAULT 0,
  status VARCHAR(20) DEFAULT 'published',
  slug VARCHAR(255) UNIQUE,
  meta_title VARCHAR(255),
  meta_description TEXT,
  meta_keywords TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Medya dosyaları tablosu (görsel, video, dosya vs.)
CREATE TABLE IF NOT EXISTS media (
  id SERIAL PRIMARY KEY,
  file_path VARCHAR(255) NOT NULL,
  file_type VARCHAR(50),
  file_size INTEGER,
  uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Post-media çoktan çoğa ilişkisi (bir postta birden fazla medya olabilir, bir medya birden fazla postta olabilir)
CREATE TABLE IF NOT EXISTS post_media (
  post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
  media_id INTEGER REFERENCES media(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, media_id)
);

-- Etiketler tablosu
CREATE TABLE IF NOT EXISTS tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  color VARCHAR(20)
);

-- Post-Etiket çoktan çoğa ilişkisi
CREATE TABLE IF NOT EXISTS post_tags (
  post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
  tag_id INTEGER REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- Yorumlar tablosu
CREATE TABLE IF NOT EXISTS comments (
  id SERIAL PRIMARY KEY,
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Beğeniler tablosu (post veya yorum için)
CREATE TABLE IF NOT EXISTS likes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id INTEGER REFERENCES posts(id) ON DELETE CASCADE,
  comment_id INTEGER REFERENCES comments(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT only_one_target CHECK (
    (post_id IS NOT NULL AND comment_id IS NULL) OR
    (post_id IS NULL AND comment_id IS NOT NULL)
  )
);

-- Şifre sıfırlama talepleri
CREATE TABLE IF NOT EXISTS password_resets (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reset_token VARCHAR(255) UNIQUE NOT NULL,
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  used BOOLEAN DEFAULT FALSE
);

-- Post logları
CREATE TABLE IF NOT EXISTS post_logs (
  id SERIAL PRIMARY KEY,
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  log_message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trigger: Post eklendiğinde log tablosuna kayıt ekle
CREATE OR REPLACE FUNCTION log_new_post() RETURNS trigger AS $$
BEGIN
  INSERT INTO post_logs(post_id, log_message)
  VALUES (NEW.id, 'Yeni bir post eklendi: ' || NEW.title);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_log_new_post ON posts;
CREATE TRIGGER trg_log_new_post
AFTER INSERT ON posts
FOR EACH ROW EXECUTE FUNCTION log_new_post();

-- Trigger: Yorum silindiğinde log tablosuna kayıt ekle
CREATE OR REPLACE FUNCTION log_comment_delete() RETURNS trigger AS $$
BEGIN
  INSERT INTO post_logs(post_id, log_message)
  VALUES (OLD.post_id, 'Bir yorum silindi: ' || OLD.id);
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_log_comment_delete ON comments;
CREATE TRIGGER trg_log_comment_delete
AFTER DELETE ON comments
FOR EACH ROW EXECUTE FUNCTION log_comment_delete();

-- Trigger: Kullanıcı login olduğunda user_sessions tablosuna kayıt ekle (örnek, uygulama tarafından çağrılır)
-- (Gerçek login işlemi uygulama kodunda yapılır, burada örnek procedure var)
CREATE OR REPLACE PROCEDURE log_user_login(p_user_id INT, p_token VARCHAR, p_ip VARCHAR, p_agent TEXT)
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO user_sessions(user_id, session_token, ip_address, user_agent, login_at)
  VALUES (p_user_id, p_token, p_ip, p_agent, CURRENT_TIMESTAMP);
END;
$$;

-- Kullanıcıya ait tüm postları getiren örnek procedure
CREATE OR REPLACE PROCEDURE get_user_posts(IN p_user_id INT)
LANGUAGE plpgsql
AS $$
BEGIN
  -- Sonuçları döndürmek için bir SELECT
  -- (Uygulama tarafından CALL yerine SELECT ile kullanılmalı)
  SELECT * FROM posts WHERE user_id = p_user_id ORDER BY created_at DESC;
END;
$$;

-- Şifre sıfırlama isteği oluşturulduğunda log ekleyen örnek trigger
CREATE OR REPLACE FUNCTION log_password_reset() RETURNS trigger AS $$
BEGIN
  INSERT INTO post_logs(post_id, log_message)
  VALUES (NULL, 'Şifre sıfırlama talebi: user_id=' || NEW.user_id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_log_password_reset ON password_resets;
CREATE TRIGGER trg_log_password_reset
AFTER INSERT ON password_resets
FOR EACH ROW EXECUTE FUNCTION log_password_reset();

-- Site ayarları tablosu (tek satır, anahtar-değer)
CREATE TABLE IF NOT EXISTS site_settings (
  id SERIAL PRIMARY KEY,
  site_title VARCHAR(255),
  site_description TEXT,
  logo VARCHAR(255),
  favicon VARCHAR(255),
  primary_color VARCHAR(20),
  social_links JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
