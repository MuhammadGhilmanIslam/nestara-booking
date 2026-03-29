const reviewService = require('./review.service')
const { success } = require('../../utils/response')

exports.createReview = async (req, res, next) => {
  try {
    const userId = req.user.id
    const result = await reviewService.createReview(userId, req.body)
    return success(res, result, 'Ulasan berhasil ditambahkan', 201)
  } catch (err) { next(err) }
}

exports.updateReview = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    const result = await reviewService.updateReview(id, userId, req.body)
    return success(res, result, 'Ulasan berhasil diperbarui')
  } catch (err) { next(err) }
}

exports.deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params
    const userId = req.user.id
    await reviewService.deleteReview(id, userId)
    return success(res, null, 'Ulasan berhasil dihapus')
  } catch (err) { next(err) }
}
