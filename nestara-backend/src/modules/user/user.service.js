const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, fullName: true, email: true, phone: true,
      avatarUrl: true, role: true, nestaraPoints: true,
      membershipLevel: true, createdAt: true,
    }
  })
  if (!user) throw Object.assign(new Error('User tidak ditemukan'), { statusCode: 404 })
  return user
}

exports.updateProfile = async (userId, data) => {
  const allowedFields = ['fullName', 'phone', 'avatarUrl']
  const updateData = {}
  Object.keys(data).forEach(key => {
    if (allowedFields.includes(key)) updateData[key] = data[key]
  })
  
  if (Object.keys(updateData).length === 0) return this.getProfile(userId)
  
  return await prisma.user.update({
    where: { id: userId },
    data: updateData,
    select: {
      id: true, fullName: true, email: true, phone: true,
      avatarUrl: true, role: true, nestaraPoints: true,
      membershipLevel: true, createdAt: true,
    }
  })
}

exports.getUserBookings = async (userId) => {
  return await prisma.booking.findMany({
    where: { userId },
    include: {
      property: { select: { id: true, name: true, city: true, images: { take: 1 } } },
      room: { select: { id: true, name: true } },
      payments: { select: { amount: true, status: true, paymentMethod: true }, take: 1, orderBy: { createdAt: 'desc' } }
    },
    orderBy: { createdAt: 'desc' }
  })
}

exports.getUserWishlists = async (userId) => {
  return await prisma.wishlist.findMany({
    where: { userId },
    include: {
      property: {
        include: {
          city: true, 
          images: { where: { isPrimary: true }, take: 1 }
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })
}

exports.toggleWishlist = async (userId, propertyId) => {
  const existing = await prisma.wishlist.findUnique({
    where: { userId_propertyId: { userId, propertyId } }
  })
  
  if (existing) {
    await prisma.wishlist.delete({ where: { id: existing.id } })
    return { isWishlisted: false }
  } else {
    await prisma.wishlist.create({ data: { userId, propertyId } })
    return { isWishlisted: true }
  }
}
