const bookingService = require('./booking.service')
const { success } = require('../../utils/response')

exports.checkAvailability = async (req, res, next) => {
  try {
    const result = await bookingService.checkAvailability(req.body)
    return success(res, result, 'Cek ketersediaan berhasil')
  } catch (err) { next(err) }
}

exports.applyPromo = async (req, res, next) => {
  try {
    const userId = req.user.id
    const result = await bookingService.applyPromo({ ...req.body, userId })
    return success(res, result, 'Promo berhasil diaplikasikan')
  } catch (err) { next(err) }
}

exports.createBooking = async (req, res, next) => {
  try {
    const userId = req.user.id
    const result = await bookingService.createBooking(userId, req.body)
    return success(res, result, 'Booking berhasil dibuat', 201)
  } catch (err) { next(err) }
}

exports.initiatePayment = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    const { paymentMethod } = req.body
    const result = await bookingService.initiatePayment(id, userId, paymentMethod)
    return success(res, result, 'Instruksi pembayaran berhasil dibuat')
  } catch (err) { next(err) }
}

exports.paymentWebhook = async (req, res, next) => {
  try {
    const { order_id, transaction_status } = req.body
    await bookingService.confirmPayment(order_id, transaction_status)
    return success(res, null, 'Webhook diterima')
  } catch (err) { next(err) }
}

exports.cancelBooking = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    const { reason } = req.body
    const result = await bookingService.cancelBooking(id, userId, reason)
    return success(res, result, 'Booking berhasil dibatalkan')
  } catch (err) { next(err) }
}

exports.getBookingByCode = async (req, res, next) => {
    try {
        const userId = req.user.id
        const { bookingCode } = req.params
        const result = await bookingService.getBookingByCode(bookingCode, userId)
        return success(res, result, 'Detail booking berhasil diambil')
    } catch(err) { next(err) }
}
