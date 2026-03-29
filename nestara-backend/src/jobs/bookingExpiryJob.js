const cron = require('node-cron')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

// Method dummy to generate date range like in booking service
const generateDateRange = (start, end) => {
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

cron.schedule('*/5 * * * *', async () => {
  console.log('🔄 Cek expired bookings...')
  try {
    const expiredBookings = await prisma.booking.findMany({
      where: { status: 'pending_payment', paymentDeadline: { lt: new Date() } }
    })
    
    for (const booking of expiredBookings) {
      // Kembalikan available units
      const dates = generateDateRange(booking.checkInDate, booking.checkOutDate)
      for (const date of dates) {
        await prisma.roomAvailability.updateMany({
          where: { roomId: booking.roomTypeId, date },
          data: { availableUnits: { increment: 1 } }
        })
      }
      
      await prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'cancelled', cancelledAt: new Date(), cancelledBy: 'system',
                 cancellationReason: 'Batas waktu pembayaran habis' }
      })
      
      console.log(`✅ Booking ${booking.bookingCode} otomatis dibatalkan (expired)`)
      // TODO: kirim notifikasi ke user via email/wa
    }
  } catch(err) {
    console.error('Error saat menjalankan job bookingExpiry:', err)
  }
})

// Setiap hari jam 08:00 — kirim reminder check-in
cron.schedule('0 8 * * *', async () => {
  try {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    const dayAfter = new Date(tomorrow)
    dayAfter.setDate(tomorrow.getDate() + 1)
    
    const bookings = await prisma.booking.findMany({
      where: { status: 'confirmed', checkInDate: { gte: tomorrow, lt: dayAfter } },
      include: { user: true, property: true }
    })
    
    for (const booking of bookings) {
      // TODO: emailService.sendCheckInReminder(booking)
      console.log(`📨 Check-in reminder terkirim: ${booking.bookingCode} ke ${booking.user.email}`)
    }
  } catch(err) {
    console.error('Error saat menjalankan job reminder checkin:', err)
  }
})
