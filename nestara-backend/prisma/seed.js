const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Mulai seeding...')

  // ─── CITIES ───────────────────────────────
  const cities = await Promise.all([
    prisma.city.upsert({ where: { slug: 'bali' }, update: {}, create: {
      name: 'Bali', province: 'Bali', slug: 'bali', isPopular: true,
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400',
      latitude: -8.3405, longitude: 115.0920
    }}),
    prisma.city.upsert({ where: { slug: 'yogyakarta' }, update: {}, create: {
      name: 'Yogyakarta', province: 'DI Yogyakarta', slug: 'yogyakarta', isPopular: true,
      imageUrl: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400',
      latitude: -7.7971, longitude: 110.3688
    }}),
    prisma.city.upsert({ where: { slug: 'bandung' }, update: {}, create: {
      name: 'Bandung', province: 'Jawa Barat', slug: 'bandung', isPopular: true,
      imageUrl: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=400',
      latitude: -6.9175, longitude: 107.6191
    }}),
    prisma.city.upsert({ where: { slug: 'jakarta' }, update: {}, create: {
      name: 'Jakarta', province: 'DKI Jakarta', slug: 'jakarta', isPopular: true,
      imageUrl: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=400',
      latitude: -6.2088, longitude: 106.8456
    }}),
    prisma.city.upsert({ where: { slug: 'lombok' }, update: {}, create: {
      name: 'Lombok', province: 'Nusa Tenggara Barat', slug: 'lombok', isPopular: true,
      imageUrl: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400',
      latitude: -8.6529, longitude: 116.3249
    }}),
  ])

  // ─── CATEGORIES ───────────────────────────
  const categories = await Promise.all([
    prisma.propertyCategory.upsert({ where: { slug: 'villa-pantai' }, update: {}, create: { name: 'Villa Pantai', slug: 'villa-pantai', icon: '🏖️' }}),
    prisma.propertyCategory.upsert({ where: { slug: 'villa-pegunungan' }, update: {}, create: { name: 'Villa Pegunungan', slug: 'villa-pegunungan', icon: '🏔️' }}),
    prisma.propertyCategory.upsert({ where: { slug: 'hotel-bintang' }, update: {}, create: { name: 'Hotel Bintang', slug: 'hotel-bintang', icon: '🏨' }}),
    prisma.propertyCategory.upsert({ where: { slug: 'keluarga' }, update: {}, create: { name: 'Penginapan Keluarga', slug: 'keluarga', icon: '🏡' }}),
    prisma.propertyCategory.upsert({ where: { slug: 'eco-lodge' }, update: {}, create: { name: 'Eco Lodge', slug: 'eco-lodge', icon: '🌿' }}),
    prisma.propertyCategory.upsert({ where: { slug: 'city-hotel' }, update: {}, create: { name: 'City Hotel', slug: 'city-hotel', icon: '🏙️' }}),
  ])

  // ─── AMENITIES ────────────────────────────
  const amenityList = [
    { name: 'WiFi Gratis', slug: 'wifi', icon: 'wifi', category: 'Umum' },
    { name: 'Parkir Gratis', slug: 'parking', icon: 'car', category: 'Umum' },
    { name: 'Kolam Renang', slug: 'pool', icon: 'waves', category: 'Fasilitas' },
    { name: 'AC di Semua Kamar', slug: 'ac', icon: 'wind', category: 'Kamar' },
    { name: 'Sarapan Termasuk', slug: 'breakfast', icon: 'coffee', category: 'Layanan' },
    { name: 'Dapur/Kitchenette', slug: 'kitchen', icon: 'utensils', category: 'Kamar' },
    { name: 'Pet Friendly', slug: 'pet-friendly', icon: 'heart', category: 'Umum' },
    { name: 'Laundry', slug: 'laundry', icon: 'shirt', category: 'Layanan' },
    { name: 'Gym/Fitness', slug: 'gym', icon: 'dumbbell', category: 'Fasilitas' },
    { name: 'Spa', slug: 'spa', icon: 'spa', category: 'Fasilitas' },
    { name: 'Restaurant', slug: 'restaurant', icon: 'utensils', category: 'Layanan' },
    { name: 'Meeting Room', slug: 'meeting-room', icon: 'monitor', category: 'Layanan' },
    { name: 'Bathtub', slug: 'bathtub', icon: 'bath', category: 'Kamar' },
    { name: 'Balkon', slug: 'balcony', icon: 'sun', category: 'Kamar' },
    { name: 'TV Kabel', slug: 'tv', icon: 'tv', category: 'Kamar' },
  ]

  const amenities = {}
  for (const a of amenityList) {
    const amenity = await prisma.amenity.upsert({
      where: { slug: a.slug }, update: {}, create: a
    })
    amenities[a.slug] = amenity
  }

  // ─── ADMIN USER ───────────────────────────
  const adminPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nestara.id' }, update: {},
    create: {
      fullName: 'Admin Nestara', email: 'admin@nestara.id',
      passwordHash: adminPassword, role: 'admin', emailVerified: true
    }
  })

  // ─── OWNER USER ───────────────────────────
  const ownerPassword = await bcrypt.hash('owner123', 12)
  const owner = await prisma.user.upsert({
    where: { email: 'owner@nestara.id' }, update: {},
    create: {
      fullName: 'Budi Pemilik', email: 'owner@nestara.id',
      passwordHash: ownerPassword, role: 'owner', emailVerified: true
    }
  })

  // ─── TEST USER ────────────────────────────
  const userPassword = await bcrypt.hash('password123', 12)
  const testUser = await prisma.user.upsert({
    where: { email: 'andi@email.com' }, update: {},
    create: {
      fullName: 'Andi Pratama', email: 'andi@email.com',
      phone: '08123456789', passwordHash: userPassword,
      role: 'guest', emailVerified: true,
      nestaraPoints: 1250, membershipLevel: 'traveler'
    }
  })

  // ─── PROPERTY 1 ───────────────────────────
  const baliCity = cities.find(c => c.slug === 'bali')
  const villaCategory = categories.find(c => c.slug === 'villa-pantai')

  const prop1 = await prisma.property.upsert({
    where: { slug: 'villa-sunset-seminyak' }, update: {},
    create: {
      ownerId: owner.id, categoryId: villaCategory.id, cityId: baliCity.id,
      name: 'Villa Sunset Seminyak', slug: 'villa-sunset-seminyak',
      description: 'Villa mewah dengan pemandangan sunset yang memukau di jantung Seminyak. Nikmati kolam renang privat, akses langsung ke pantai, dan layanan butler 24 jam. Desain interior modern dengan sentuhan Bali autentik menjadikan villa ini pilihan sempurna untuk bulan madu, anniversary, atau liburan keluarga premium.',
      shortDescription: 'Villa mewah dengan kolam renang privat dan view sunset terbaik di Seminyak.',
      address: 'Jl. Sunset Road No. 88, Seminyak, Kuta, Bali 80361',
      latitude: -8.6905, longitude: 115.1617,
      starRating: 4, checkInTime: '14:00', checkOutTime: '12:00',
      cancellationPolicy: 'free', cancellationHours: 24,
      petPolicy: 'not_allowed', smokingPolicy: 'not_allowed',
      basePrice: 850000, isFeatured: true, isVerified: true, isActive: true,
      avgRating: 9.2, totalReviews: 247,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', isPrimary: true, sortOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', sortOrder: 1 },
          { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', sortOrder: 2 },
          { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800', sortOrder: 3 },
          { url: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800', sortOrder: 4 },
        ]
      },
      amenities: {
        create: ['wifi', 'pool', 'parking', 'ac', 'breakfast', 'kitchen'].map(slug => ({
          amenity: { connect: { slug } }
        }))
      }
    }
  })

  // Rooms untuk prop1
  const room1 = await prisma.roomType.create({ data: {
    propertyId: prop1.id, name: 'Kamar Deluxe', maxGuests: 2, maxAdults: 2,
    bedType: 'King Bed', roomSize: 32, basePrice: 850000, totalUnits: 3,
    amenities: { create: ['ac', 'wifi', 'tv', 'balcony'].map(slug => ({ amenity: { connect: { slug } } })) }
  }})
  const room2 = await prisma.roomType.create({ data: {
    propertyId: prop1.id, name: 'Suite Ocean View', maxGuests: 3, maxAdults: 2, maxChildren: 1,
    bedType: 'King Bed + Sofa Bed', roomSize: 55, basePrice: 1350000, totalUnits: 2,
    amenities: { create: ['ac', 'wifi', 'tv', 'bathtub', 'balcony'].map(slug => ({ amenity: { connect: { slug } } })) }
  }})

  // Generate availability 3 bulan ke depan untuk room1 dan room2
  const today = new Date()
  for (let i = 0; i < 90; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    date.setHours(0, 0, 0, 0)
    await prisma.roomAvailability.upsert({
      where: { roomId_date: { roomId: room1.id, date } },
      update: {},
      create: { roomId: room1.id, date, availableUnits: 3 }
    })
    await prisma.roomAvailability.upsert({
      where: { roomId_date: { roomId: room2.id, date } },
      update: {},
      create: { roomId: room2.id, date, availableUnits: 2 }
    })
  }

  // ─── PROMOTIONS ───────────────────────────
  await prisma.promotion.create({ data: {
    name: 'Flash Sale Akhir Tahun', code: 'FLASHSALE50',
    type: 'percentage', discountValue: 50, maxDiscountAmount: 500000,
    minOrderAmount: 500000, applicableTo: 'all',
    validFrom: new Date('2025-01-01'), validUntil: new Date('2025-12-31'),
    isActive: true, maxUsesTotal: 1000, maxUsesPerUser: 1,
  }})
  await prisma.promotion.create({ data: {
    name: 'Diskon Pengguna Baru', code: 'NEWUSER30',
    type: 'percentage', discountValue: 30, maxDiscountAmount: 300000,
    minOrderAmount: 200000, applicableTo: 'new_user',
    validFrom: new Date('2025-01-01'), validUntil: new Date('2025-12-31'),
    isActive: true, maxUsesPerUser: 1,
  }})

  console.log('✅ Seeding selesai!')
  console.log('📧 Akun test: andi@email.com / password123')
  console.log('📧 Admin: admin@nestara.id / admin123')
  console.log('📧 Owner: owner@nestara.id / owner123')
}

main().catch(console.error).finally(() => prisma.$disconnect())
