const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const ownerController = require('./owner.controller')

// Public lookup endpoints (used by the registration form)
router.get('/cities', ownerController.getCities)
router.get('/categories', ownerController.getCategories)
router.get('/amenities', ownerController.getAmenities)

// Protected owner endpoints
router.post('/properties', authenticate, ownerController.createProperty)
router.get('/properties', authenticate, ownerController.getMyProperties)
router.get('/properties/:id', authenticate, ownerController.getMyPropertyDetail)

module.exports = router
