const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.createReview = async (userId, data) => {
  const booking = await prisma.booking.findFirst({
    where: { id: data.bookingId, userId, status: 'completed' }
  })
  if (!booking) throw Object.assign(new Error('Booking tidak ditemukan atau belum selesai'), { statusCode: 400 })
  
  const existingReview = await prisma.review.findUnique({ where: { bookingId: data.bookingId } })
  if (existingReview) throw Object.assign(new Error('Anda sudah memberikan ulasan untuk booking ini'), { statusCode: 400 })
  
  const review = await prisma.review.create({
    data: {
      bookingId: data.bookingId,
      userId, propertyId: booking.propertyId,
      overallRating: data.overallRating,
      cleanlinessRating: data.cleanlinessRating,
      locationRating: data.locationRating,
      serviceRating: data.serviceRating,
      facilityRating: data.facilityRating,
      valueRating: data.valueRating,
      title: data.title, body: data.body,
      isAnonymous: data.isAnonymous || false,
    }
  })
  
  // Recalculate property avg rating
  const stats = await prisma.review.aggregate({
    where: { propertyId: booking.propertyId, isPublished: true },
    _avg: { overallRating: true }, _count: { id: true }
  })
  
  await prisma.property.update({
    where: { id: booking.propertyId },
    data: { avgRating: stats._avg.overallRating || 0, totalReviews: stats._count.id }
  })
  
  // Bonus points untuk review
  await prisma.user.update({ where: { id: userId }, data: { nestaraPoints: { increment: 50 } } })
  await prisma.pointTransaction.create({
    data: { userId, bookingId: data.bookingId, type: 'bonus', points: 50, description: 'Bonus poin ulasan' }
  })
  
  return review
}

exports.updateReview = async (reviewId, userId, data) => {
  const review = await prisma.review.findUnique({ where: { id: reviewId } })
  if (!review || review.userId !== userId) throw Object.assign(new Error('Review tidak ditemukan'), { statusCode: 404 })
  
  // Bisa tambahkan aturan misalnya cuma bisa diedit dalam 24 jam.
  const diffHours = (new Date() - new Date(review.createdAt)) / (1000 * 60 * 60)
  if (diffHours > 24) throw Object.assign(new Error('Ulasan hanya dapat diubah dalam 24 jam pertama'), { statusCode: 400 })

  return await prisma.review.update({
    where: { id: reviewId },
    data: {
      overallRating: data.overallRating,
      title: data.title, body: data.body,
      isAnonymous: data.isAnonymous
    }
  })
}

exports.deleteReview = async (reviewId, userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  const review = await prisma.review.findUnique({ where: { id: reviewId } })
  
  if (!review) throw Object.assign(new Error('Review tidak ditemukan'), { statusCode: 404 })
  if (user.role !== 'admin' && review.userId !== userId) {
    throw Object.assign(new Error('Tidak memiliki akses untuk menghapus review ini'), { statusCode: 403 })
  }
  
  await prisma.review.delete({ where: { id: reviewId } })
  return { success: true }
}
