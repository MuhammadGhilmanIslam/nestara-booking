const { PrismaClient } = require('@prisma/client')
const { success } = require('../../utils/response')
const prisma = new PrismaClient()

exports.getCities = async (req, res, next) => {
  try {
    const { popular } = req.query
    const where = popular === 'true' ? { isPopular: true } : {}
    const cities = await prisma.city.findMany({
      where,
      orderBy: { name: 'asc' }
    })
    return success(res, cities, 'Daftar kota berhasil diambil')
  } catch (err) { next(err) }
}

exports.autocomplete = async (req, res, next) => {
  try {
    const { q } = req.query
    if (!q) return success(res, [], 'Query tidak boleh kosong')
    
    // Using property autocomplete logic
    const propertyService = require('../property/property.service')
    const result = await propertyService.searchAutocomplete(q)
    return success(res, result, 'Hasil pencarian')
  } catch (err) { next(err) }
}
