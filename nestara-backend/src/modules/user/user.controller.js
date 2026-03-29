const userService = require('./user.service')
const { success } = require('../../utils/response')

exports.getProfile = async (req, res, next) => {
  try {
    const user = await userService.getProfile(req.user.id)
    return success(res, user, 'Profil berhasil diambil')
  } catch (err) { next(err) }
}

exports.updateProfile = async (req, res, next) => {
  try {
    const result = await userService.updateProfile(req.user.id, req.body)
    return success(res, result, 'Profil berhasil diperbarui')
  } catch (err) { next(err) }
}

exports.getUserBookings = async (req, res, next) => {
  try {
    const bookings = await userService.getUserBookings(req.user.id)
    return success(res, bookings, 'Daftar booking berhasil diambil')
  } catch (err) { next(err) }
}

exports.getWishlist = async (req, res, next) => {
  try {
    const wishlists = await userService.getUserWishlists(req.user.id)
    return success(res, wishlists, 'Daftar wishlist berhasil diambil')
  } catch (err) { next(err) }
}

exports.toggleWishlist = async (req, res, next) => {
  try {
    const { propertyId } = req.params
    const result = await userService.toggleWishlist(req.user.id, propertyId)
    return success(res, result, 'Wishlist berhasil diubah')
  } catch (err) { next(err) }
}
