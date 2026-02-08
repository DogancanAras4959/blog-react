// Belirli IP adreslerinden admin paneline erişim izni veren middleware
const allowedIps = [
  '127.0.0.1', // local
  // 'X.X.X.X', // buraya izin verilen diğer IP'leri ekleyin
];

module.exports = function adminIpGuard(req, res, next) {
  const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.connection.remoteAddress;
  if (!allowedIps.includes(ip)) {
    return res.status(403).json({ error: 'Bu IP adresinden admin paneline erişim izniniz yok.' });
  }
  next();
};
