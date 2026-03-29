const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const { error } = require('../utils/response')
const prisma = new PrismaClient()

exports.authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      return error(res, 'Token autentikasi diperlukan', 401, 'UNAUTHORIZED')
    }
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
    const user = await prisma.user.findUnique({ where: { id: decoded.sub } })
    if (!user || !user.isActive) {
      return error(res, 'Akun tidak ditemukan atau tidak aktif', 401, 'UNAUTHORIZED')
    }
    req.user = user
    next()
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Token telah expired', 401, 'TOKEN_EXPIRED')
    }
    return error(res, 'Token tidak valid', 401, 'INVALID_TOKEN')
  }
}

exports.optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) return next()
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
    req.user = await prisma.user.findUnique({ where: { id: decoded.sub } })
  } catch { /* ignore */ }
  next()
}
