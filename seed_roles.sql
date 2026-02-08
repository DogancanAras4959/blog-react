-- Varsayılan rollerin eklenmesi
INSERT INTO roles (name, description) VALUES
  ('Admin', 'Tüm yetkilere sahip yönetici'),
  ('Moderator', 'İçerik ve kullanıcı yönetimi yapabilir'),
  ('Editor', 'İçerik ekleyip düzenleyebilir'),
  ('Guest', 'Sadece görüntüleyici, kısıtlı erişim');
