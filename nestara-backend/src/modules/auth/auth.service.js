const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const { generateOTP, generateBookingCode, hashToken } = require('../../utils/crypto')
const prisma = new PrismaClient()

class AuthService {
  
  generateTokens(userId, email, role) {
    const accessToken = jwt.sign(
      { sub: userId, email, role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m' }
    )
    const refreshToken = jwt.sign(
      { sub: userId, jti: require('crypto').randomUUID() },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
    )
    return { accessToken, refreshToken }
  }

  async saveRefreshToken(userId, refreshToken) {
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    await prisma.refreshToken.create({
      data: { userId, token: hashToken(refreshToken), expiresAt }
    })
  }

  async register({ fullName, email, password, phone }) {
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) throw Object.assign(new Error('Email sudah terdaftar'), { statusCode: 409 })
    
    const passwordHash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS || 12))
    const user = await prisma.user.create({
      data: { fullName, email, passwordHash, phone }
    })
    
    const otp = generateOTP()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 menit
    await prisma.otpCode.create({
      data: { userId: user.id, code: otp, type: 'email_verification', expiresAt }
    })
    
    // TODO: Kirim OTP via email
    // await emailService.sendOTPEmail(user.email, otp)
    
    return { user: { id: user.id, email: user.email, fullName: user.fullName }, otpSent: true }
  }

  async verifyEmail({ email, otp }) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) throw Object.assign(new Error('User tidak ditemukan'), { statusCode: 404 })
    
    const otpRecord = await prisma.otpCode.findFirst({
      where: { userId: user.id, code: otp, type: 'email_verification', usedAt: null },
      orderBy: { createdAt: 'desc' }
    })
    
    if (!otpRecord || otpRecord.expiresAt < new Date()) {
      throw Object.assign(new Error('Kode OTP tidak valid atau sudah expired'), { statusCode: 400 })
    }
    
    await prisma.$transaction([
      prisma.user.update({ where: { id: user.id }, data: { emailVerified: true } }),
      prisma.otpCode.update({ where: { id: otpRecord.id }, data: { usedAt: new Date() } })
    ])
    
    const tokens = this.generateTokens(user.id, user.email, user.role)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    return { user, ...tokens }
  }

  async login({ email, password }) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user || !user.passwordHash) {
      throw Object.assign(new Error('Email atau password salah'), { statusCode: 401 })
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash)
    if (!isPasswordValid) {
      throw Object.assign(new Error('Email atau password salah'), { statusCode: 401 })
    }
    
    if (!user.isActive) throw Object.assign(new Error('Akun Anda telah dinonaktifkan'), { statusCode: 403 })
    
    const tokens = this.generateTokens(user.id, user.email, user.role)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    
    const { passwordHash, ...userData } = user
    return { user: userData, ...tokens }
  }

  async refreshToken(refreshToken) {
    let decoded
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
    } catch {
      throw Object.assign(new Error('Refresh token tidak valid'), { statusCode: 401 })
    }
    
    const tokenHash = hashToken(refreshToken)
    const storedToken = await prisma.refreshToken.findFirst({
      where: { userId: decoded.sub, token: tokenHash }
    })
    
    if (!storedToken || storedToken.expiresAt < new Date()) {
      throw Object.assign(new Error('Refresh token expired atau tidak valid'), { statusCode: 401 })
    }
    
    const user = await prisma.user.findUnique({ where: { id: decoded.sub } })
    if (!user) throw Object.assign(new Error('User tidak ditemukan'), { statusCode: 404 })
    
    // Rotate token: hapus lama, buat baru
    await prisma.refreshToken.delete({ where: { id: storedToken.id } })
    const tokens = this.generateTokens(user.id, user.email, user.role)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    
    return tokens
  }

  async logout(userId, refreshToken) {
    if (refreshToken) {
      const tokenHash = hashToken(refreshToken)
      await prisma.refreshToken.deleteMany({ where: { userId, token: tokenHash } })
    }
  }
}

module.exports = new AuthService()
