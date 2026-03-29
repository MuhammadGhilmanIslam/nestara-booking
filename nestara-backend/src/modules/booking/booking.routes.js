const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const bookingController = require('./booking.controller')

router.post('/check-availability', bookingController.checkAvailability)
router.post('/apply-promo', authenticate, bookingController.applyPromo)
router.post('/', authenticate, bookingController.createBooking)
router.post('/:id/pay', authenticate, bookingController.initiatePayment)
router.post('/payment-webhook', bookingController.paymentWebhook)
router.get('/:bookingCode', authenticate, bookingController.getBookingByCode)
router.post('/:id/cancel', authenticate, bookingController.cancelBooking)

module.exports = router
