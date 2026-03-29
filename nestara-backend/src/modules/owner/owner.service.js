const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

class OwnerService {

  generateSlug(name) {
    return name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim() + '-' + Date.now().toString(36)
  }

  async createProperty(userId, data) {
    // Upgrade user role to owner if still guest
    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (user.role === 'guest') {
      await prisma.user.update({ where: { id: userId }, data: { role: 'owner' } })
    }

    const slug = this.generateSlug(data.name)

    // Validate city and category exist
    const city = await prisma.city.findUnique({ where: { id: data.cityId } })
    if (!city) throw Object.assign(new Error('Kota tidak ditemukan'), { statusCode: 400 })

    const category = await prisma.propertyCategory.findUnique({ where: { id: data.categoryId } })
    if (!category) throw Object.assign(new Error('Kategori tidak ditemukan'), { statusCode: 400 })

    const property = await prisma.property.create({
      data: {
        ownerId: userId,
        categoryId: data.categoryId,
        cityId: data.cityId,
        name: data.name,
        slug,
        description: data.description || '',
        shortDescription: data.shortDescription || '',
        address: data.address,
        latitude: data.latitude || null,
        longitude: data.longitude || null,
        starRating: parseInt(data.starRating) || 0,
        checkInTime: data.checkInTime || '14:00',
        checkOutTime: data.checkOutTime || '12:00',
        cancellationPolicy: data.cancellationPolicy || 'moderate',
        petPolicy: data.petPolicy || 'not_allowed',
        smokingPolicy: data.smokingPolicy || 'not_allowed',
        basePrice: parseInt(data.basePrice) || 0,
        isActive: false, // needs admin approval / review
        isFeatured: false,
        isVerified: false,
        // Create images
        images: data.images?.length ? {
          create: data.images.map((img, i) => ({
            url: img.url || img,
            isPrimary: i === 0,
            sortOrder: i,
          }))
        } : undefined,
        // Connect amenities
        amenities: data.amenityIds?.length ? {
          create: data.amenityIds.map(amenityId => ({
            amenity: { connect: { id: amenityId } }
          }))
        } : undefined,
      },
      include: {
        city: true,
        category: true,
        images: true,
        amenities: { include: { amenity: true } },
      }
    })

    // Create rooms
    if (data.rooms?.length) {
      for (const roomData of data.rooms) {
        const room = await prisma.roomType.create({
          data: {
            propertyId: property.id,
            name: roomData.name,
            description: roomData.description || '',
            maxGuests: parseInt(roomData.maxGuests) || 2,
            maxAdults: parseInt(roomData.maxAdults) || 2,
            maxChildren: parseInt(roomData.maxChildren) || 0,
            bedType: roomData.bedType || 'Double Bed',
            roomSize: roomData.roomSize ? parseFloat(roomData.roomSize) : null,
            basePrice: parseInt(roomData.basePrice),
            totalUnits: parseInt(roomData.totalUnits) || 1,
            // Connect room amenities
            amenities: roomData.amenityIds?.length ? {
              create: roomData.amenityIds.map(amenityId => ({
                amenity: { connect: { id: amenityId } }
              }))
            } : undefined,
          }
        })

        // Generate 90 days of availability
        const today = new Date()
        const batchData = []
        for (let i = 0; i < 90; i++) {
          const date = new Date(today)
          date.setDate(today.getDate() + i)
          date.setHours(0, 0, 0, 0)
          batchData.push({
            roomId: room.id,
            date,
            availableUnits: parseInt(roomData.totalUnits) || 1,
          })
        }
        await prisma.roomAvailability.createMany({ data: batchData, skipDuplicates: true })
      }
    }

    // Update basePrice to minimum room price
    if (data.rooms?.length) {
      const minPrice = Math.min(...data.rooms.map(r => parseInt(r.basePrice)))
      await prisma.property.update({
        where: { id: property.id },
        data: { basePrice: minPrice, isActive: true }
      })
    }

    return property
  }

  async getMyProperties(userId) {
    return await prisma.property.findMany({
      where: { ownerId: userId },
      include: {
        city: true,
        category: true,
        images: { where: { isPrimary: true }, take: 1 },
        _count: { select: { bookings: true, reviews: true, rooms: true } }
      },
      orderBy: { createdAt: 'desc' }
    })
  }

  async getMyPropertyDetail(userId, propertyId) {
    const property = await prisma.property.findFirst({
      where: { id: propertyId, ownerId: userId },
      include: {
        city: true,
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
        amenities: { include: { amenity: true } },
        rooms: {
          include: {
            images: true,
            amenities: { include: { amenity: true } },
            _count: { select: { bookings: true } }
          }
        },
        _count: { select: { bookings: true, reviews: true } }
      }
    })
    if (!property) throw Object.assign(new Error('Properti tidak ditemukan'), { statusCode: 404 })
    return property
  }

  async getCities() {
    return await prisma.city.findMany({ orderBy: { name: 'asc' } })
  }

  async getCategories() {
    return await prisma.propertyCategory.findMany({ orderBy: { name: 'asc' } })
  }

  async getAmenities() {
    return await prisma.amenity.findMany({ orderBy: { category: 'asc' } })
  }
}

module.exports = new OwnerService()
