const ownerService = require('./owner.service')
const { success } = require('../../utils/response')

exports.createProperty = async (req, res, next) => {
  try {
    const result = await ownerService.createProperty(req.user.id, req.body)
    return success(res, result, 'Properti berhasil didaftarkan', 201)
  } catch (err) { next(err) }
}

exports.getMyProperties = async (req, res, next) => {
  try {
    const result = await ownerService.getMyProperties(req.user.id)
    return success(res, result, 'Daftar properti berhasil diambil')
  } catch (err) { next(err) }
}

exports.getMyPropertyDetail = async (req, res, next) => {
  try {
    const result = await ownerService.getMyPropertyDetail(req.user.id, req.params.id)
    return success(res, result, 'Detail properti berhasil diambil')
  } catch (err) { next(err) }
}

exports.getCities = async (req, res, next) => {
  try {
    const result = await ownerService.getCities()
    return success(res, result, 'Daftar kota berhasil diambil')
  } catch (err) { next(err) }
}

exports.getCategories = async (req, res, next) => {
  try {
    const result = await ownerService.getCategories()
    return success(res, result, 'Daftar kategori berhasil diambil')
  } catch (err) { next(err) }
}

exports.getAmenities = async (req, res, next) => {
  try {
    const result = await ownerService.getAmenities()
    return success(res, result, 'Daftar amenitas berhasil diambil')
  } catch (err) { next(err) }
}
