const { PrismaClient } = require('@prisma/client')
const { calculatePriceBreakdown, calculatePromoDiscount, calculatePointsEarned } = require('../../utils/price')
const { generateBookingCode } = require('../../utils/crypto')
const prisma = new PrismaClient()

class BookingService {

  // ─── CEK AVAILABILITY ─────────────────────────────
  async checkAvailability({ roomTypeId, checkIn, checkOut, adults, children }) {
    const room = await prisma.roomType.findUnique({
      where: { id: roomTypeId, isActive: true },
      include: { property: true }
    })
    if (!room) throw Object.assign(new Error('Tipe kamar tidak ditemukan'), { statusCode: 404 })
    
    if (adults > room.maxAdults || children > room.maxChildren) {
      return { isAvailable: false, reason: 'Melebihi kapasitas kamar', availableUnits: 0 }
    }
    
    const dates = this.generateDateRange(new Date(checkIn), new Date(checkOut))
    const numNights = dates.length
    
    const availability = await prisma.roomAvailability.findMany({
      where: { roomId: roomTypeId, date: { in: dates }, isBlocked: false }
    })
    
    if (availability.length < dates.length) {
      return { isAvailable: false, reason: 'Tanggal tidak tersedia', availableUnits: 0 }
    }
    
    const minAvailable = Math.min(...availability.map(a => a.availableUnits))
    if (minAvailable === 0) {
      return { isAvailable: false, reason: 'Kamar penuh pada tanggal tersebut', availableUnits: 0 }
    }
    
    const pricePerNight = availability[0]?.priceOverride || room.basePrice
    const { subtotal, discountAmount, serviceFee, taxAmount, totalAmount } = 
      calculatePriceBreakdown({ pricePerNight, nights: numNights })
    
    return {
      isAvailable: true, availableUnits: minAvailable,
      room: { id: room.id, name: room.name, property: room.property },
      priceBreakdown: { pricePerNight, numNights, subtotal, discountAmount, serviceFee, taxAmount, totalAmount }
    }
  }

  // ─── VALIDASI PROMO ────────────────────────────────
  async applyPromo({ promoCode, userId, subtotal, numNights }) {
    const promo = await prisma.promotion.findUnique({
      where: { code: promoCode, isActive: true }
    })
    
    if (!promo) throw Object.assign(new Error('Kode promo tidak valid'), { statusCode: 400 })
    
    const now = new Date()
    if (now < promo.validFrom || now > promo.validUntil) {
      throw Object.assign(new Error('Promo sudah tidak berlaku'), { statusCode: 400 })
    }
    
    if (promo.maxUsesTotal && promo.currentUses >= promo.maxUsesTotal) {
      throw Object.assign(new Error('Kuota promo sudah habis'), { statusCode: 400 })
    }
    
    if (subtotal < promo.minOrderAmount) {
      throw Object.assign(new Error(`Minimum pemesanan Rp ${promo.minOrderAmount.toLocaleString('id-ID')} untuk promo ini`), { statusCode: 400 })
    }
    
    if (numNights < promo.minNights) {
      throw Object.assign(new Error(`Minimal ${promo.minNights} malam untuk promo ini`), { statusCode: 400 })
    }
    
    if (promo.applicableTo === 'new_user') {
      const hasBooked = await prisma.booking.count({ where: { userId, status: { not: 'cancelled' } } })
      if (hasBooked > 0) throw Object.assign(new Error('Promo hanya untuk pengguna baru'), { statusCode: 400 })
    }
    
    if (promo.maxUsesPerUser) {
      const userUsage = await prisma.booking.count({ where: { userId, promoCode } })
      if (userUsage >= promo.maxUsesPerUser) {
        throw Object.assign(new Error('Anda sudah menggunakan promo ini'), { statusCode: 400 })
      }
    }
    
    const discountAmount = calculatePromoDiscount(promo, subtotal)
    return { isValid: true, promo, discountAmount }
  }

  // ─── BUAT BOOKING ──────────────────────────────────
  async createBooking(userId, data) {
    const { roomTypeId, checkIn, checkOut, adults, children,
            guestName, guestEmail, guestPhone, guestNationality,
            specialRequests, estimatedArrival, promoCode, pointsToUse } = data
    
    const dates = this.generateDateRange(new Date(checkIn), new Date(checkOut))
    const numNights = dates.length
    
    // Gunakan transaction untuk mencegah race condition
    return await prisma.$transaction(async (tx) => {
      
      // 1. Lock availability rows (SELECT FOR UPDATE equivalent)
      const availability = await tx.roomAvailability.findMany({
        where: { roomId: roomTypeId, date: { in: dates }, isBlocked: false, availableUnits: { gt: 0 } },
      })
      
      if (availability.length < dates.length) {
        throw Object.assign(new Error('Kamar sudah tidak tersedia untuk tanggal tersebut'), { statusCode: 409 })
      }
      
      const room = await tx.roomType.findUnique({ where: { id: roomTypeId }, include: { property: true } })
      const pricePerNight = availability[0]?.priceOverride || room.basePrice
      
      // 2. Kalkulasi promo (jika ada)
      let discountAmount = 0
      if (promoCode) {
        const subtotal = pricePerNight * numNights
        const promoResult = await this.applyPromo({ promoCode, userId, subtotal, numNights })
        discountAmount = promoResult.discountAmount
      }
      
      // 3. Kalkulasi points (jika digunakan)
      const subtotal = pricePerNight * numNights
      let pointsUsedAmount = 0
      if (pointsToUse > 0) {
        const user = await tx.user.findUnique({ where: { id: userId } })
        const maxPointsAmount = Math.floor((subtotal - discountAmount) * 0.1)
        const pointsAmount = Math.min(pointsToUse * 100, user.nestaraPoints * 100, maxPointsAmount)
        pointsUsedAmount = Math.floor(pointsAmount / 100) * 100
        discountAmount += pointsUsedAmount
      }
      
      const priceBreakdown = calculatePriceBreakdown({ pricePerNight, nights: numNights, discountAmount })
      
      // 4. Buat booking
      const bookingCode = generateBookingCode()
      const paymentDeadline = new Date(Date.now() + 2 * 60 * 60 * 1000) // 2 jam
      
      const booking = await tx.booking.create({
        data: {
          bookingCode, userId, propertyId: room.propertyId, roomTypeId,
          checkInDate: new Date(checkIn), checkOutDate: new Date(checkOut),
          numNights, numAdults: adults, numChildren: children,
          guestName, guestEmail, guestPhone,
          guestNationality: guestNationality || 'Indonesia',
          specialRequests, estimatedArrival,
          roomPricePerNight: pricePerNight,
          discountAmount: priceBreakdown.discountAmount,
          serviceFee: priceBreakdown.serviceFee,
          taxAmount: priceBreakdown.taxAmount,
          totalAmount: priceBreakdown.totalAmount,
          status: 'pending_payment', paymentStatus: 'unpaid',
          paymentDeadline, promoCode: promoCode || null,
          pointsUsed: Math.floor(pointsUsedAmount / 100),
        },
        include: { property: { select: { name: true, address: true, images: {take:1} } }, room: { select: { name: true } } }
      })
      
      // 5. Kurangi available units
      for (const avail of availability) {
        await tx.roomAvailability.update({
          where: { id: avail.id },
          data: { availableUnits: { decrement: 1 } }
        })
      }
      
      // 6. Update penggunaan promo
      if (promoCode) {
        await tx.promotion.update({
          where: { code: promoCode },
          data: { currentUses: { increment: 1 } }
        })
      }
      
      // 7. Kurangi points user
      if (pointsToUse > 0) {
        await tx.user.update({
          where: { id: userId },
          data: { nestaraPoints: { decrement: Math.floor(pointsUsedAmount / 100) } }
        })
      }
      
      return { booking, paymentDeadline }
    })
  }

  // ─── PROSES PEMBAYARAN ─────────────────────────────
  async initiatePayment(bookingId, userId, paymentMethod) {
    const booking = await prisma.booking.findFirst({
      where: { id: bookingId, userId, status: 'pending_payment' },
      include: { property: true, user: true }
    })
    
    if (!booking) throw Object.assign(new Error('Booking tidak ditemukan'), { statusCode: 404 })
    if (booking.paymentDeadline < new Date()) {
      throw Object.assign(new Error('Batas waktu pembayaran sudah lewat'), { statusCode: 410 })
    }
    
    // Untuk simulasi tanpa payment gateway sungguhan:
    const mockVaNumber = `8277${Math.random().toString().slice(2, 14)}`
    const expiredAt = new Date(Date.now() + 2 * 60 * 60 * 1000)
    
    const payment = await prisma.payment.create({
      data: {
        bookingId, paymentMethod, amount: booking.totalAmount,
        status: 'pending', paymentGateway: 'midtrans',
        gatewayOrderId: `NST-${booking.bookingCode}`,
        vaNumber: paymentMethod.includes('va') ? mockVaNumber : null,
        vaBank: paymentMethod.split('_')[0].toUpperCase(),
        expiredAt,
      }
    })
    
    // TODO: Integrasikan dengan Midtrans/Xendit yang sesungguhnya
    // const midtransResult = await midtransService.createTransaction({ ... })
    
    return {
      paymentId: payment.id,
      paymentMethod,
      vaNumber: payment.vaNumber,
      vaBank: payment.vaBank,
      amount: booking.totalAmount,
      expiredAt: payment.expiredAt,
    }
  }

  // ─── KONFIRMASI PEMBAYARAN (WEBHOOK) ──────────────
  async confirmPayment(gatewayOrderId, transactionStatus) {
    const payment = await prisma.payment.findFirst({
      where: { gatewayOrderId }, include: { booking: true }
    })
    
    if (!payment) return
    
    if (transactionStatus === 'settlement' || transactionStatus === 'capture') {
      await prisma.$transaction([
        prisma.payment.update({ where: { id: payment.id }, data: { status: 'success', paidAt: new Date() } }),
        prisma.booking.update({
          where: { id: payment.bookingId },
          data: { status: 'confirmed', paymentStatus: 'paid' }
        }),
      ])
      
      // Tambah Nestara Points
      const pointsEarned = calculatePointsEarned(payment.booking.totalAmount)
      await prisma.user.update({
        where: { id: payment.booking.userId },
        data: { nestaraPoints: { increment: pointsEarned } }
      })
      
      // TODO: Kirim notifikasi email + WhatsApp
      // await notificationService.sendBookingConfirmation(payment.booking)
    }
    
    if (transactionStatus === 'expire' || transactionStatus === 'cancel') {
      await this.cancelBookingBySystem(payment.bookingId)
    }
  }

  // ─── BATALKAN BOOKING (System) ─────────────────────
  async cancelBookingBySystem(bookingId) {
    const booking = await prisma.booking.findFirst({
      where: { id: bookingId }
    })
    if (!booking) return;

    // Kembalikan available units
    const dates = this.generateDateRange(booking.checkInDate, booking.checkOutDate)
    for (const date of dates) {
      await prisma.roomAvailability.updateMany({
        where: { roomId: booking.roomTypeId, date },
        data: { availableUnits: { increment: 1 } }
      })
    }
    
    await prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'cancelled', cancelledAt: new Date(), cancelledBy: 'system',
               cancellationReason: 'Pembayaran expired' }
    })
  }

  // ─── BATALKAN BOOKING ──────────────────────────────
  async cancelBooking(bookingId, userId, reason) {
    const booking = await prisma.booking.findFirst({
      where: { id: bookingId, userId },
      include: { room: true, property: true }
    })
    
    if (!booking) throw Object.assign(new Error('Booking tidak ditemukan'), { statusCode: 404 })
    
    if (!['pending_payment', 'confirmed'].includes(booking.status)) {
      throw Object.assign(new Error('Booking tidak dapat dibatalkan'), { statusCode: 400 })
    }
    
    const refundAmount = this.calculateRefund(booking)
    
    // Kembalikan available units
    const dates = this.generateDateRange(booking.checkInDate, booking.checkOutDate)
    for (const date of dates) {
      await prisma.roomAvailability.updateMany({
        where: { roomId: booking.roomTypeId, date },
        data: { availableUnits: { increment: 1 } }
      })
    }
    
    await prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'cancelled', paymentStatus: refundAmount > 0 ? 'refunded' : booking.paymentStatus,
               cancellationReason: reason, cancelledAt: new Date(), cancelledBy: 'user' }
    })
    
    return { booking, refundAmount, refundInfo: this.getRefundInfo(booking.property.cancellationPolicy, refundAmount) }
  }

  calculateRefund(booking) {
    if (booking.paymentStatus !== 'paid') return 0
    
    const now = new Date()
    const checkIn = new Date(booking.checkInDate)
    const hoursUntilCheckIn = (checkIn - now) / (1000 * 60 * 60)
    const daysUntilCheckIn = hoursUntilCheckIn / 24
    
    switch (booking.property?.cancellationPolicy || 'moderate') {
      case 'free':
        return hoursUntilCheckIn >= (booking.property?.cancellationHours || 24)
          ? booking.totalAmount : 0
      case 'moderate':
        if (daysUntilCheckIn > 5) return booking.totalAmount
        if (daysUntilCheckIn > 2) return Math.round(booking.totalAmount * 0.5)
        return 0
      case 'strict':
        if (daysUntilCheckIn > 7) return Math.round(booking.totalAmount * 0.5)
        return 0
      case 'non_refundable':
        return 0
      default: return 0
    }
  }

  getRefundInfo(policy, amount) {
    if (amount > 0) return `Refund sebesar Rp ${amount.toLocaleString('id-ID')} sedang diproses.`
    return "Tidak ada refund berdasarkan kebijakan pembatalan."
  }

  generateDateRange(start, end) {
    const dates = []
    const current = new Date(start)
    current.setHours(0, 0, 0, 0)
    const endDate = new Date(end)
    endDate.setHours(0, 0, 0, 0)
    while (current < endDate) {
      dates.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    return dates
  }

  async getBookingByCode(bookingCode, userId) {
    const booking = await prisma.booking.findFirst({
        where: { bookingCode, userId },
        include: {
            property: { select: { id: true, name: true, address: true, images: {take: 1} }},
            room: { select: { name: true, bedType: true, maxGuests: true }},
            payments: { take: 1, orderBy: { createdAt: 'desc' } }
        }
    })
    if (!booking) throw Object.assign(new Error('Booking tidak ditemukan'), { statusCode: 404 })
    return booking
  }
}

module.exports = new BookingService()
