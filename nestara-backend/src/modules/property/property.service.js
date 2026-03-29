const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

class PropertyService {

  // Buat filter WHERE clause untuk Prisma dari query params
  buildWhereClause(query) {
    const where = { isActive: true }
    
    if (query.city_slug) {
      where.city = { slug: query.city_slug }
    }
    if (query.city_id) where.cityId = query.city_id
    if (query.category_id) where.categoryId = query.category_id
    if (query.category_slug) where.category = { slug: query.category_slug }
    
    if (query.min_price || query.max_price) {
      where.basePrice = {}
      if (query.min_price) where.basePrice.gte = parseInt(query.min_price)
      if (query.max_price) where.basePrice.lte = parseInt(query.max_price)
    }
    
    if (query.star_rating) {
      const ratings = query.star_rating.split(',').map(Number)
      where.starRating = { in: ratings }
    }
    
    if (query.min_rating) {
      where.avgRating = { gte: parseFloat(query.min_rating) }
    }
    
    if (query.amenities) {
      const amenitySlugs = query.amenities.split(',')
      where.amenities = {
        some: { amenity: { slug: { in: amenitySlugs } } }
      }
    }
    
    return where
  }

  buildOrderBy(sortBy) {
    const sortMap = {
      price_asc: { basePrice: 'asc' },
      price_desc: { basePrice: 'desc' },
      rating_desc: { avgRating: 'desc' },
      newest: { createdAt: 'desc' },
      popular: { totalReviews: 'desc' },
    }
    return sortMap[sortBy] || { isFeatured: 'desc' }
  }

  async getProperties(query) {
    const page = parseInt(query.page) || 1
    const limit = Math.min(parseInt(query.limit) || 12, 50)
    const skip = (page - 1) * limit
    
    const where = this.buildWhereClause(query)
    const orderBy = this.buildOrderBy(query.sort)
    
    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where, orderBy, skip, take: limit,
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          city: { select: { name: true, slug: true } },
          category: { select: { name: true, slug: true } },
          amenities: { include: { amenity: { select: { name: true, slug: true, icon: true } } }, take: 5 },
          _count: { select: { reviews: true } }
        }
      }),
      prisma.property.count({ where })
    ])
    
    // Format response
    const formatted = properties.map(p => ({
      id: p.id, slug: p.slug, name: p.name,
      category: p.category, city: p.city,
      starRating: p.starRating, avgRating: p.avgRating,
      totalReviews: p.totalReviews, basePrice: p.basePrice,
      coverImage: p.images[0]?.url || null,
      amenities: p.amenities.map(pa => pa.amenity),
      isFeatured: p.isFeatured,
      cancellationPolicy: p.cancellationPolicy,
    }))
    
    return { properties: formatted, total, page, limit }
  }

  async getPropertyBySlug(slug, query) {
    const property = await prisma.property.findUnique({
      where: { slug, isActive: true },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        city: true,
        category: true,
        owner: { select: { id: true, fullName: true, avatarUrl: true } },
        amenities: { include: { amenity: true }, orderBy: { amenity: { category: 'asc' } } },
        rooms: {
          where: { isActive: true },
          include: {
            images: { orderBy: { sortOrder: 'asc' } },
            amenities: { include: { amenity: true } },
          }
        },
      }
    })
    
    if (!property) throw Object.assign(new Error('Properti tidak ditemukan'), { statusCode: 404 })
    
    // Jika ada tanggal, cek availability setiap kamar
    if (query.check_in && query.check_out) {
      const checkIn = new Date(query.check_in)
      const checkOut = new Date(query.check_out)
      const dates = []
      const current = new Date(checkIn)
      while (current < checkOut) {
        dates.push(new Date(current))
        current.setDate(current.getDate() + 1)
      }
      
      for (const room of property.rooms) {
        const availability = await prisma.roomAvailability.findMany({
          where: { roomId: room.id, date: { in: dates } }
        })
        room.availableUnits = availability.length === dates.length
          ? Math.min(...availability.map(a => a.availableUnits))
          : 0
        room.priceForDates = dates.map(d => {
          const dayAvail = availability.find(a => a.date.toISOString().slice(0,10) === d.toISOString().slice(0,10))
          return dayAvail?.priceOverride || room.basePrice
        })
        room.pricePerNight = room.basePrice
      }
    }
    
    // Group amenities by category
    const groupedAmenities = {}
    for (const pa of property.amenities) {
      const cat = pa.amenity.category || 'Lainnya'
      if (!groupedAmenities[cat]) groupedAmenities[cat] = []
      groupedAmenities[cat].push(pa.amenity)
    }
    
    return { ...property, groupedAmenities }
  }

  async searchAutocomplete(q) {
    const [cities, properties] = await Promise.all([
      prisma.city.findMany({
        where: { name: { contains: q, mode: 'insensitive' } },
        take: 5,
        include: { _count: { select: { properties: { where: { isActive: true } } } } }
      }),
      prisma.property.findMany({
        where: { name: { contains: q, mode: 'insensitive' }, isActive: true },
        take: 5,
        include: { city: { select: { name: true } }, images: { where: { isPrimary: true }, take: 1 } }
      })
    ])
    
    return {
      cities: cities.map(c => ({ type: 'city', id: c.id, name: c.name, slug: c.slug, propertyCount: c._count.properties })),
      properties: properties.map(p => ({ type: 'property', id: p.id, name: p.name, slug: p.slug, city: p.city.name, image: p.images[0]?.url }))
    }
  }
}

module.exports = new PropertyService()
