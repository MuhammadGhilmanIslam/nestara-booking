const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const { validate } = require('../../middleware/validate')
const { authSchemas } = require('./auth.schema')
const authController = require('./auth.controller')

router.post('/register', validate(authSchemas.register), authController.register)
router.post('/login', validate(authSchemas.login), authController.login)
router.post('/logout', authenticate, authController.logout)
router.post('/refresh', authController.refresh)
router.post('/verify-email', validate(authSchemas.verifyOtp), authController.verifyEmail)
router.post('/resend-otp', validate(authSchemas.resendOtp), authController.resendOtp)
router.post('/forgot-password', validate(authSchemas.forgotPassword), authController.forgotPassword)
router.post('/reset-password', validate(authSchemas.resetPassword), authController.resetPassword)
router.post('/change-password', authenticate, validate(authSchemas.changePassword), authController.changePassword)

module.exports = router
