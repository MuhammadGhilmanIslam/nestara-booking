const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const userController = require('./user.controller')

router.get('/profile', authenticate, userController.getProfile)
router.put('/profile', authenticate, userController.updateProfile)
router.get('/bookings', authenticate, userController.getUserBookings)
router.get('/wishlists', authenticate, userController.getWishlist)
router.post('/wishlists/:propertyId', authenticate, userController.toggleWishlist)

module.exports = router
