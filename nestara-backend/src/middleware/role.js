const { error } = require('../utils/response')

exports.requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return error(res, 'Autentikasi diperlukan', 401, 'UNAUTHORIZED')
  if (!roles.includes(req.user.role)) {
    return error(res, 'Anda tidak memiliki akses ke resource ini', 403, 'FORBIDDEN')
  }
  next()
}
