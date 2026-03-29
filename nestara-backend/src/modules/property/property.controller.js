const propertyService = require('./property.service')
const { success } = require('../../utils/response')

exports.getProperties = async (req, res, next) => {
  try {
    const result = await propertyService.getProperties(req.query)
    return success(res, result.properties, 'Daftar properti berhasil diambil', 200)
    // Actually we could use paginated response but for this we'll stick to a standard wrapper
  } catch (err) { next(err) }
}

exports.getPropertyBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params
    const result = await propertyService.getPropertyBySlug(slug, req.query)
    return success(res, result, 'Detail properti berhasil diambil', 200)
  } catch (err) { next(err) }
}
