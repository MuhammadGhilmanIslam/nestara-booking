const authService = require('./auth.service')
const { success } = require('../../utils/response')

exports.register = async (req, res, next) => {
  try {
    const result = await authService.register(req.validated.body)
    return success(res, result, 'Registrasi berhasil, OTP telah dikirim', 201)
  } catch (err) { next(err) }
}

exports.verifyEmail = async (req, res, next) => {
  try {
    const result = await authService.verifyEmail(req.validated.body)
    return success(res, result, 'Email berhasil diverifikasi', 200)
  } catch (err) { next(err) }
}

exports.login = async (req, res, next) => {
  try {
    const result = await authService.login(req.validated.body)
    return success(res, result, 'Login berhasil', 200)
  } catch (err) { next(err) }
}

exports.refresh = async (req, res, next) => {
  try {
    const refreshToken = req.body.refreshToken || req.headers['x-refresh-token']
    if (!refreshToken) throw Object.assign(new Error('Refresh token diperlukan'), { statusCode: 400 })
    const result = await authService.refreshToken(refreshToken)
    return success(res, result, 'Token berhasil di-refresh', 200)
  } catch (err) { next(err) }
}

exports.logout = async (req, res, next) => {
  try {
    const refreshToken = req.body.refreshToken || req.headers['x-refresh-token']
    await authService.logout(req.user.id, refreshToken)
    return success(res, null, 'Logout berhasil', 200)
  } catch (err) { next(err) }
}

exports.resendOtp = async (req, res, next) => {
  // Mock implementation
  return success(res, { otpSent: true }, 'OTP berhasil dikirim ulang', 200)
}

exports.forgotPassword = async (req, res, next) => {
  // Mock implementation
  return success(res, { linkSent: true }, 'Link reset password telah dikirim', 200)
}

exports.resetPassword = async (req, res, next) => {
  // Mock implementation
  return success(res, null, 'Password berhasil direset', 200)
}

exports.changePassword = async (req, res, next) => {
  // Mock implementation
  return success(res, null, 'Password berhasil diubah', 200)
}
