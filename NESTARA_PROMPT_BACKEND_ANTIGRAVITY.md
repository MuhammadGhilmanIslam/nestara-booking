# NESTARA — BACKEND PROMPT UNTUK ANTIGRAVITY
## Versi 2.0 — Lengkap, Per-Modul, Eksplisit dengan Business Logic

---

> ⚠️ INSTRUKSI PENTING UNTUK AI:
> - Implementasikan SEMUA endpoint yang disebutkan, JANGAN skip
> - Setiap endpoint HARUS memiliki: validation, error handling, response format
> - Buat SEEDING data awal agar langsung bisa ditest
> - Semua business logic harus diimplementasikan, bukan hanya skeleton
> - Gunakan urutan pengerjaan yang tertera di bagian bawah

---

## 🏗️ FASE 0 — SETUP PROJECT

### 0.1 Tech Stack
```
Runtime:      Node.js 20 LTS
Framework:    Express.js 4.x ATAU Fastify 4.x (pilih salah satu)
Database:     PostgreSQL 16 (gunakan yang tersedia di Antigravity)
ORM:          Prisma ORM (untuk schema + migrations + seeding)
Auth:         JWT (jsonwebtoken) + bcryptjs
Validation:   Zod (schema validation)
File Upload:  Multer + Cloudinary SDK
Email:        Nodemailer (SMTP) atau Resend SDK
Payment:      Midtrans Node.js SDK
Cache:        Redis (ioredis) — untuk blacklist token + rate limit
Queue:        Bull (job queue untuk background tasks)
Testing:      Jest + Supertest
```

### 0.2 Struktur Folder
```
nestara-backend/
├── src/
│   ├── config/
│   │   ├── database.js        # Prisma client instance
│   │   ├── redis.js           # Redis client instance
│   │   ├── midtrans.js        # Midtrans config
│   │   ├── cloudinary.js      # Cloudinary config
│   │   └── env.js             # Env validation & export
│   │
│   ├── middleware/
│   │   ├── auth.js            # JWT verify middleware
│   │   ├── role.js            # Role-based access (guest/owner/admin)
│   │   ├── validate.js        # Zod validation middleware
│   │   ├── rateLimiter.js     # Rate limiting per route
│   │   ├── errorHandler.js    # Global error handler
│   │   └── upload.js          # Multer config
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.schema.js      # Zod schemas
│   │   ├── user/
│   │   ├── property/
│   │   ├── city/
│   │   ├── booking/
│   │   ├── payment/
│   │   ├── review/
│   │   ├── wishlist/
│   │   ├── promotion/
│   │   ├── notification/
│   │   ├── owner/
│   │   └── admin/
│   │
│   ├── jobs/                  # Background jobs (Bull queues)
│   │   ├── emailJob.js
│   │   ├── notificationJob.js
│   │   └── bookingExpiryJob.js
│   │
│   ├── utils/
│   │   ├── response.js        # Standardized response helpers
│   │   ├── crypto.js          # Generate OTP, tokens, booking codes
│   │   ├── price.js           # Price calculation functions
│   │   ├── date.js            # Date helpers
│   │   └── logger.js          # Winston logger
│   │
│   └── app.js                 # Express app setup
│
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── migrations/            # Auto-generated migrations
│   └── seed.js                # Seeding data awal
│
├── .env
├── .env.example
└── package.json
```

### 0.3 Environment Variables
```env
# App
NODE_ENV=development
PORT=3001
APP_URL=http://localhost:3000
API_URL=http://localhost:3001
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/nestara_db?schema=public"

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_ACCESS_SECRET=nestara_access_secret_super_long_random_string_here
JWT_REFRESH_SECRET=nestara_refresh_secret_super_long_random_string_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=30d

# Bcrypt
BCRYPT_ROUNDS=12

# Midtrans
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxx
MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxx
MIDTRANS_IS_PRODUCTION=false

# Cloudinary
CLOUDINARY_CLOUD_NAME=nestara
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=abcdefghijklmnop

# Email (Nodemailer via Gmail SMTP or Resend)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@nestara.id
SMTP_PASS=app_password_here
EMAIL_FROM_NAME=Nestara

# WhatsApp (Fonnte atau WABA)
WA_API_KEY=your_wa_api_key
WA_SENDER_NUMBER=6281234567890

# Google OAuth
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxx

# Rate Limiting
RATE_LIMIT_AUTH_MAX=10          # per 15 menit
RATE_LIMIT_GENERAL_MAX=200      # per menit
RATE_LIMIT_SEARCH_MAX=60        # per menit
```

---

## 🗄️ FASE 1 — DATABASE SCHEMA (PRISMA)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────────────────────────────
// ENUMS
// ─────────────────────────────────────────

enum UserRole {
  guest
  owner
  admin
}

enum MembershipLevel {
  explorer
  traveler
  elite
}

enum CancellationPolicy {
  free
  moderate
  strict
  non_refundable
}

enum PetPolicy {
  allowed
  not_allowed
  on_request
}

enum SmokingPolicy {
  allowed
  not_allowed
  designated_area
}

enum BookingStatus {
  pending_payment
  confirmed
  checked_in
  completed
  cancelled
  refunded
}

enum PaymentStatus {
  unpaid
  partial
  paid
  refunded
}

enum PaymentMethod {
  bca_va
  mandiri_va
  bni_va
  bri_va
  gopay
  ovo
  dana
  shopeepay
  credit_card
  pay_at_property
}

enum PaymentGatewayStatus {
  pending
  success
  failed
  expired
  refunded
}

enum PromotionType {
  percentage
  fixed_amount
  free_nights
}

enum PromotionApplicableTo {
  all
  specific_property
  specific_category
  new_user
}

enum PointTransactionType {
  earned
  used
  expired
  bonus
}

enum CancelledBy {
  user
  owner
  system
  admin
}

// ─────────────────────────────────────────
// MODELS
// ─────────────────────────────────────────

model User {
  id               String          @id @default(uuid())
  fullName         String          @map("full_name") @db.VarChar(100)
  email            String          @unique @db.VarChar(150)
  emailVerified    Boolean         @default(false) @map("email_verified")
  phone            String?         @db.VarChar(20)
  phoneVerified    Boolean         @default(false) @map("phone_verified")
  passwordHash     String?         @map("password_hash") @db.VarChar(255)
  avatarUrl        String?         @map("avatar_url") @db.VarChar(500)
  role             UserRole        @default(guest)
  googleId         String?         @unique @map("google_id") @db.VarChar(100)
  isActive         Boolean         @default(true) @map("is_active")
  nestaraPoints    Int             @default(0) @map("nestara_points")
  membershipLevel  MembershipLevel @default(explorer) @map("membership_level")
  createdAt        DateTime        @default(now()) @map("created_at")
  updatedAt        DateTime        @updatedAt @map("updated_at")

  // Relations
  properties         Property[]
  bookings           Booking[]
  reviews            Review[]
  wishlists          Wishlist[]
  notifications      Notification[]
  pointTransactions  PointTransaction[]
  refreshTokens      RefreshToken[]
  otpCodes           OtpCode[]

  @@map("users")
}

model RefreshToken {
  id        String   @id @default(uuid())
  userId    String   @map("user_id")
  token     String   @unique @db.VarChar(500)
  expiresAt DateTime @map("expires_at")
  createdAt DateTime @default(now()) @map("created_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("refresh_tokens")
}

model OtpCode {
  id        String   @id @default(uuid())
  userId    String   @map("user_id")
  code      String   @db.VarChar(6)
  type      String   @db.VarChar(50)  // email_verification, phone_verification, password_reset
  expiresAt DateTime @map("expires_at")
  usedAt    DateTime? @map("used_at")
  createdAt DateTime @default(now()) @map("created_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("otp_codes")
}

model City {
  id           String     @id @default(uuid())
  name         String     @db.VarChar(100)
  province     String     @db.VarChar(100)
  country      String     @default("Indonesia") @db.VarChar(100)
  imageUrl     String?    @map("image_url") @db.VarChar(500)
  slug         String     @unique @db.VarChar(100)
  latitude     Decimal?   @db.Decimal(10, 8)
  longitude    Decimal?   @db.Decimal(11, 8)
  isPopular    Boolean    @default(false) @map("is_popular")
  createdAt    DateTime   @default(now()) @map("created_at")

  properties Property[]

  @@map("cities")
}

model PropertyCategory {
  id        String   @id @default(uuid())
  name      String   @db.VarChar(100)
  slug      String   @unique @db.VarChar(100)
  iconUrl   String?  @map("icon_url") @db.VarChar(500)
  icon      String?  @db.VarChar(50)
  createdAt DateTime @default(now()) @map("created_at")

  properties Property[]
  promotions Promotion[]

  @@map("property_categories")
}

model Property {
  id                   String             @id @default(uuid())
  ownerId              String             @map("owner_id")
  categoryId           String             @map("category_id")
  cityId               String             @map("city_id")
  name                 String             @db.VarChar(200)
  slug                 String             @unique @db.VarChar(250)
  description          String?            @db.Text
  shortDescription     String?            @map("short_description") @db.VarChar(500)
  address              String             @db.Text
  latitude             Decimal?           @db.Decimal(10, 8)
  longitude            Decimal?           @db.Decimal(11, 8)
  starRating           Int                @default(0) @map("star_rating")
  checkInTime          String             @default("14:00") @map("check_in_time") @db.VarChar(5)
  checkOutTime         String             @default("12:00") @map("check_out_time") @db.VarChar(5)
  minAgeCheckIn        Int                @default(17) @map("min_age_check_in")
  isActive             Boolean            @default(true) @map("is_active")
  isFeatured           Boolean            @default(false) @map("is_featured")
  isVerified           Boolean            @default(false) @map("is_verified")
  cancellationPolicy   CancellationPolicy @default(moderate) @map("cancellation_policy")
  cancellationHours    Int                @default(24) @map("cancellation_hours")
  petPolicy            PetPolicy          @default(not_allowed) @map("pet_policy")
  smokingPolicy        SmokingPolicy      @default(not_allowed) @map("smoking_policy")
  avgRating            Decimal            @default(0) @map("avg_rating") @db.Decimal(3, 2)
  totalReviews         Int                @default(0) @map("total_reviews")
  basePrice            Int
  createdAt            DateTime           @default(now()) @map("created_at")
  updatedAt            DateTime           @updatedAt @map("updated_at")

  // Relations
  owner      User             @relation(fields: [ownerId], references: [id])
  category   PropertyCategory @relation(fields: [categoryId], references: [id])
  city       City             @relation(fields: [cityId], references: [id])
  images     PropertyImage[]
  amenities  PropertyAmenity[]
  rooms      RoomType[]
  bookings   Booking[]
  reviews    Review[]
  wishlists  Wishlist[]

  @@map("properties")
}

model PropertyImage {
  id           String   @id @default(uuid())
  propertyId   String   @map("property_id")
  url          String   @db.VarChar(500)
  thumbnailUrl String?  @map("thumbnail_url") @db.VarChar(500)
  caption      String?  @db.VarChar(200)
  sortOrder    Int      @default(0) @map("sort_order")
  isPrimary    Boolean  @default(false) @map("is_primary")
  createdAt    DateTime @default(now()) @map("created_at")

  property Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)

  @@map("property_images")
}

model Amenity {
  id         String   @id @default(uuid())
  name       String   @db.VarChar(100)
  slug       String   @unique @db.VarChar(100)
  icon       String?  @db.VarChar(100)
  category   String?  @db.VarChar(50)
  createdAt  DateTime @default(now()) @map("created_at")

  propertyAmenities PropertyAmenity[]
  roomAmenities     RoomAmenity[]

  @@map("amenities")
}

model PropertyAmenity {
  propertyId String @map("property_id")
  amenityId  String @map("amenity_id")

  property Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)
  amenity  Amenity  @relation(fields: [amenityId], references: [id], onDelete: Cascade)

  @@id([propertyId, amenityId])
  @@map("property_amenities")
}

model RoomType {
  id          String   @id @default(uuid())
  propertyId  String   @map("property_id")
  name        String   @db.VarChar(150)
  description String?  @db.Text
  maxGuests   Int      @default(2) @map("max_guests")
  maxAdults   Int      @default(2) @map("max_adults")
  maxChildren Int      @default(0) @map("max_children")
  bedType     String?  @map("bed_type") @db.VarChar(100)
  roomSize    Decimal? @map("room_size") @db.Decimal(6, 2)
  basePrice   Int      @map("base_price")
  totalUnits  Int      @default(1) @map("total_units")
  isActive    Boolean  @default(true) @map("is_active")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")

  property     Property          @relation(fields: [propertyId], references: [id], onDelete: Cascade)
  images       RoomImage[]
  amenities    RoomAmenity[]
  availability RoomAvailability[]
  bookings     Booking[]

  @@map("room_types")
}

model RoomImage {
  id        String   @id @default(uuid())
  roomId    String   @map("room_id")
  url       String   @db.VarChar(500)
  sortOrder Int      @default(0) @map("sort_order")
  isPrimary Boolean  @default(false) @map("is_primary")

  room RoomType @relation(fields: [roomId], references: [id], onDelete: Cascade)

  @@map("room_images")
}

model RoomAmenity {
  roomId    String @map("room_id")
  amenityId String @map("amenity_id")

  room    RoomType @relation(fields: [roomId], references: [id], onDelete: Cascade)
  amenity Amenity  @relation(fields: [amenityId], references: [id], onDelete: Cascade)

  @@id([roomId, amenityId])
  @@map("room_amenities")
}

model RoomAvailability {
  id             String   @id @default(uuid())
  roomId         String   @map("room_id")
  date           DateTime @db.Date
  availableUnits Int      @map("available_units")
  priceOverride  Int?     @map("price_override")
  isBlocked      Boolean  @default(false) @map("is_blocked")

  room RoomType @relation(fields: [roomId], references: [id], onDelete: Cascade)

  @@unique([roomId, date])
  @@map("room_availability")
}

model Booking {
  id                  String        @id @default(uuid())
  bookingCode         String        @unique @map("booking_code") @db.VarChar(20)
  userId              String        @map("user_id")
  propertyId          String        @map("property_id")
  roomTypeId          String        @map("room_type_id")
  checkInDate         DateTime      @map("check_in_date") @db.Date
  checkOutDate        DateTime      @map("check_out_date") @db.Date
  numNights           Int           @map("num_nights")
  numAdults           Int           @default(1) @map("num_adults")
  numChildren         Int           @default(0) @map("num_children")
  guestName           String        @map("guest_name") @db.VarChar(100)
  guestEmail          String        @map("guest_email") @db.VarChar(150)
  guestPhone          String        @map("guest_phone") @db.VarChar(20)
  guestNationality    String        @default("Indonesia") @map("guest_nationality") @db.VarChar(100)
  specialRequests     String?       @map("special_requests") @db.Text
  estimatedArrival    String?       @map("estimated_arrival") @db.VarChar(20)
  roomPricePerNight   Int           @map("room_price_per_night")
  discountAmount      Int           @default(0) @map("discount_amount")
  serviceFee          Int           @default(0) @map("service_fee")
  taxAmount           Int           @default(0) @map("tax_amount")
  totalAmount         Int           @map("total_amount")
  currency            String        @default("IDR") @db.VarChar(3)
  status              BookingStatus @default(pending_payment)
  paymentStatus       PaymentStatus @default(unpaid)
  paymentDeadline     DateTime?     @map("payment_deadline")
  cancellationReason  String?       @map("cancellation_reason") @db.Text
  cancelledAt         DateTime?     @map("cancelled_at")
  cancelledBy         CancelledBy?  @map("cancelled_by")
  promoCode           String?       @map("promo_code") @db.VarChar(50)
  pointsEarned        Int           @default(0) @map("points_earned")
  pointsUsed          Int           @default(0) @map("points_used")
  createdAt           DateTime      @default(now()) @map("created_at")
  updatedAt           DateTime      @updatedAt @map("updated_at")

  user     User      @relation(fields: [userId], references: [id])
  property Property  @relation(fields: [propertyId], references: [id])
  room     RoomType  @relation(fields: [roomTypeId], references: [id])
  payments Payment[]
  review   Review?

  @@map("bookings")
}

model Payment {
  id                  String               @id @default(uuid())
  bookingId           String               @map("booking_id")
  paymentMethod       PaymentMethod        @map("payment_method")
  amount              Int
  currency            String               @default("IDR") @db.VarChar(3)
  status              PaymentGatewayStatus @default(pending)
  paymentGateway      String?              @map("payment_gateway") @db.VarChar(50)
  gatewayOrderId      String?              @map("gateway_order_id") @db.VarChar(200)
  gatewayTransactionId String?             @map("gateway_transaction_id") @db.VarChar(200)
  vaNumber            String?              @map("va_number") @db.VarChar(50)
  vaBank              String?              @map("va_bank") @db.VarChar(50)
  paymentUrl          String?              @map("payment_url") @db.VarChar(500)
  paidAt              DateTime?            @map("paid_at")
  expiredAt           DateTime?            @map("expired_at")
  gatewayResponse     Json?                @map("gateway_response")
  createdAt           DateTime             @default(now()) @map("created_at")
  updatedAt           DateTime             @updatedAt @map("updated_at")

  booking Booking @relation(fields: [bookingId], references: [id])

  @@map("payments")
}

model Review {
  id                 String   @id @default(uuid())
  bookingId          String   @unique @map("booking_id")
  userId             String   @map("user_id")
  propertyId         String   @map("property_id")
  overallRating      Decimal  @map("overall_rating") @db.Decimal(2, 1)
  cleanlinessRating  Decimal? @map("cleanliness_rating") @db.Decimal(2, 1)
  locationRating     Decimal? @map("location_rating") @db.Decimal(2, 1)
  serviceRating      Decimal? @map("service_rating") @db.Decimal(2, 1)
  facilityRating     Decimal? @map("facility_rating") @db.Decimal(2, 1)
  valueRating        Decimal? @map("value_rating") @db.Decimal(2, 1)
  title              String?  @db.VarChar(200)
  body               String?  @db.Text
  reviewImages       String[] @map("review_images")
  isAnonymous        Boolean  @default(false) @map("is_anonymous")
  isPublished        Boolean  @default(true) @map("is_published")
  ownerResponse      String?  @map("owner_response") @db.Text
  ownerResponseAt    DateTime? @map("owner_response_at")
  createdAt          DateTime @default(now()) @map("created_at")

  booking  Booking  @relation(fields: [bookingId], references: [id])
  user     User     @relation(fields: [userId], references: [id])
  property Property @relation(fields: [propertyId], references: [id])

  @@map("reviews")
}

model Wishlist {
  id         String   @id @default(uuid())
  userId     String   @map("user_id")
  propertyId String   @map("property_id")
  createdAt  DateTime @default(now()) @map("created_at")

  user     User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  property Property @relation(fields: [propertyId], references: [id], onDelete: Cascade)

  @@unique([userId, propertyId])
  @@map("wishlists")
}

model Promotion {
  id                String                 @id @default(uuid())
  name              String                 @db.VarChar(200)
  code              String?                @unique @db.VarChar(50)
  type              PromotionType
  discountValue     Int                    @map("discount_value")
  minOrderAmount    Int                    @default(0) @map("min_order_amount")
  maxDiscountAmount Int?                   @map("max_discount_amount")
  applicableTo      PromotionApplicableTo  @map("applicable_to")
  propertyId        String?                @map("property_id")
  categoryId        String?                @map("category_id")
  minNights         Int                    @default(1) @map("min_nights")
  maxUsesTotal      Int?                   @map("max_uses_total")
  maxUsesPerUser    Int?                   @default(1) @map("max_uses_per_user")
  currentUses       Int                    @default(0) @map("current_uses")
  validFrom         DateTime               @map("valid_from")
  validUntil        DateTime               @map("valid_until")
  isActive          Boolean                @default(true) @map("is_active")
  createdAt         DateTime               @default(now()) @map("created_at")

  category PropertyCategory? @relation(fields: [categoryId], references: [id])

  @@map("promotions")
}

model Notification {
  id        String   @id @default(uuid())
  userId    String   @map("user_id")
  type      String   @db.VarChar(100)
  title     String   @db.VarChar(200)
  body      String   @db.Text
  data      Json?
  isRead    Boolean  @default(false) @map("is_read")
  sentVia   String[]  @map("sent_via")
  createdAt DateTime @default(now()) @map("created_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("notifications")
}

model PointTransaction {
  id          String               @id @default(uuid())
  userId      String               @map("user_id")
  bookingId   String?              @map("booking_id")
  type        PointTransactionType
  points      Int
  description String?              @db.VarChar(200)
  createdAt   DateTime             @default(now()) @map("created_at")

  user User @relation(fields: [userId], references: [id])

  @@map("point_transactions")
}
```

---

## 🌱 FASE 2 — SEEDING DATA

```js
// prisma/seed.js
// Jalankan dengan: npx prisma db seed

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
```

---

## 🔗 FASE 3 — UTILITY FUNCTIONS

```js
// src/utils/response.js
exports.success = (res, data, message = 'Berhasil', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, data, message })
}

exports.paginated = (res, data, total, page, limit, message = 'Berhasil') => {
  return res.status(200).json({
    success: true, data, message,
    pagination: { page: +page, limit: +limit, total, total_pages: Math.ceil(total / limit) }
  })
}

exports.error = (res, message, statusCode = 400, code = null, details = null) => {
  const payload = { success: false, error: { code: code || 'ERROR', message } }
  if (details) payload.error.details = details
  return res.status(statusCode).json(payload)
}

// src/utils/crypto.js
const crypto = require('crypto')
exports.generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString()
exports.generateBookingCode = () => {
  const date = new Date().toISOString().slice(0,10).replace(/-/g,'')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const random = Array.from({length: 4}, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `NST-${date}-${random}`
}
exports.hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex')

// src/utils/price.js
exports.calculatePriceBreakdown = ({ pricePerNight, nights, discountAmount = 0 }) => {
  const subtotal = pricePerNight * nights
  const afterDiscount = subtotal - discountAmount
  const serviceFee = Math.round(afterDiscount * 0.06)
  const taxAmount = Math.round((afterDiscount + serviceFee) * 0.11)
  const totalAmount = afterDiscount + serviceFee + taxAmount
  return { subtotal, discountAmount, serviceFee, taxAmount, totalAmount }
}

exports.calculatePromoDiscount = (promo, subtotal) => {
  if (!promo) return 0
  if (promo.type === 'percentage') {
    const discount = Math.round(subtotal * promo.discountValue / 100)
    return promo.maxDiscountAmount ? Math.min(discount, promo.maxDiscountAmount) : discount
  }
  if (promo.type === 'fixed_amount') return Math.min(promo.discountValue, subtotal)
  return 0
}

exports.calculatePointsEarned = (totalAmount) => Math.floor(totalAmount / 10000)
exports.updateMembershipLevel = (totalPointsLifetime) => {
  if (totalPointsLifetime >= 5000) return 'elite'
  if (totalPointsLifetime >= 1000) return 'traveler'
  return 'explorer'
}
```

---

## 🔒 FASE 4 — MIDDLEWARE

```js
// src/middleware/auth.js
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const { error } = require('../utils/response')
const prisma = new PrismaClient()

exports.authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      return error(res, 'Token autentikasi diperlukan', 401, 'UNAUTHORIZED')
    }
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
    const user = await prisma.user.findUnique({ where: { id: decoded.sub } })
    if (!user || !user.isActive) {
      return error(res, 'Akun tidak ditemukan atau tidak aktif', 401, 'UNAUTHORIZED')
    }
    req.user = user
    next()
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return error(res, 'Token telah expired', 401, 'TOKEN_EXPIRED')
    }
    return error(res, 'Token tidak valid', 401, 'INVALID_TOKEN')
  }
}

exports.optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) return next()
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET)
    req.user = await prisma.user.findUnique({ where: { id: decoded.sub } })
  } catch { /* ignore */ }
  next()
}

// src/middleware/role.js
exports.requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return error(res, 'Autentikasi diperlukan', 401, 'UNAUTHORIZED')
  if (!roles.includes(req.user.role)) {
    return error(res, 'Anda tidak memiliki akses ke resource ini', 403, 'FORBIDDEN')
  }
  next()
}

// src/middleware/validate.js
exports.validate = (schema) => async (req, res, next) => {
  try {
    const { body, query, params } = req
    const result = await schema.safeParseAsync({ body, query, params })
    if (!result.success) {
      const details = result.error.errors.map(e => ({
        field: e.path.join('.'), message: e.message
      }))
      return error(res, 'Data tidak valid', 400, 'VALIDATION_ERROR', details)
    }
    req.validated = result.data
    next()
  } catch (err) {
    next(err)
  }
}

// src/middleware/errorHandler.js
exports.errorHandler = (err, req, res, next) => {
  console.error(err)
  
  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Data tidak ditemukan' } })
  }
  if (err.code === 'P2002') {
    return res.status(409).json({ success: false, error: { code: 'DUPLICATE', message: 'Data sudah ada' } })
  }
  
  const statusCode = err.statusCode || 500
  const message = err.message || 'Terjadi kesalahan internal'
  res.status(statusCode).json({ success: false, error: { code: 'INTERNAL_ERROR', message } })
}
```

---

## 📡 FASE 5 — IMPLEMENTASI ENDPOINT LENGKAP

### 5.1 AUTH MODULE

```js
// src/modules/auth/auth.service.js
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const { generateOTP, generateBookingCode, hashToken } = require('../../utils/crypto')
const prisma = new PrismaClient()

class AuthService {
  
  generateTokens(userId, email, role) {
    const accessToken = jwt.sign(
      { sub: userId, email, role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m' }
    )
    const refreshToken = jwt.sign(
      { sub: userId, jti: require('crypto').randomUUID() },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
    )
    return { accessToken, refreshToken }
  }

  async saveRefreshToken(userId, refreshToken) {
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    await prisma.refreshToken.create({
      data: { userId, token: hashToken(refreshToken), expiresAt }
    })
  }

  async register({ fullName, email, password, phone }) {
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) throw Object.assign(new Error('Email sudah terdaftar'), { statusCode: 409 })
    
    const passwordHash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS || 12))
    const user = await prisma.user.create({
      data: { fullName, email, passwordHash, phone }
    })
    
    const otp = generateOTP()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 menit
    await prisma.otpCode.create({
      data: { userId: user.id, code: otp, type: 'email_verification', expiresAt }
    })
    
    // TODO: Kirim OTP via email
    // await emailService.sendOTPEmail(user.email, otp)
    
    return { user: { id: user.id, email: user.email, fullName: user.fullName }, otpSent: true }
  }

  async verifyEmail({ email, otp }) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) throw Object.assign(new Error('User tidak ditemukan'), { statusCode: 404 })
    
    const otpRecord = await prisma.otpCode.findFirst({
      where: { userId: user.id, code: otp, type: 'email_verification', usedAt: null },
      orderBy: { createdAt: 'desc' }
    })
    
    if (!otpRecord || otpRecord.expiresAt < new Date()) {
      throw Object.assign(new Error('Kode OTP tidak valid atau sudah expired'), { statusCode: 400 })
    }
    
    await prisma.$transaction([
      prisma.user.update({ where: { id: user.id }, data: { emailVerified: true } }),
      prisma.otpCode.update({ where: { id: otpRecord.id }, data: { usedAt: new Date() } })
    ])
    
    const tokens = this.generateTokens(user.id, user.email, user.role)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    return { user, ...tokens }
  }

  async login({ email, password }) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user || !user.passwordHash) {
      throw Object.assign(new Error('Email atau password salah'), { statusCode: 401 })
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash)
    if (!isPasswordValid) {
      throw Object.assign(new Error('Email atau password salah'), { statusCode: 401 })
    }
    
    if (!user.isActive) throw Object.assign(new Error('Akun Anda telah dinonaktifkan'), { statusCode: 403 })
    
    const tokens = this.generateTokens(user.id, user.email, user.role)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    
    const { passwordHash, ...userData } = user
    return { user: userData, ...tokens }
  }

  async refreshToken(refreshToken) {
    let decoded
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
    } catch {
      throw Object.assign(new Error('Refresh token tidak valid'), { statusCode: 401 })
    }
    
    const tokenHash = hashToken(refreshToken)
    const storedToken = await prisma.refreshToken.findFirst({
      where: { userId: decoded.sub, token: tokenHash }
    })
    
    if (!storedToken || storedToken.expiresAt < new Date()) {
      throw Object.assign(new Error('Refresh token expired atau tidak valid'), { statusCode: 401 })
    }
    
    const user = await prisma.user.findUnique({ where: { id: decoded.sub } })
    if (!user) throw Object.assign(new Error('User tidak ditemukan'), { statusCode: 404 })
    
    // Rotate token: hapus lama, buat baru
    await prisma.refreshToken.delete({ where: { id: storedToken.id } })
    const tokens = this.generateTokens(user.id, user.email, user.role)
    await this.saveRefreshToken(user.id, tokens.refreshToken)
    
    return tokens
  }

  async logout(userId, refreshToken) {
    if (refreshToken) {
      const tokenHash = hashToken(refreshToken)
      await prisma.refreshToken.deleteMany({ where: { userId, token: tokenHash } })
    }
  }
}

module.exports = new AuthService()
```

```js
// src/modules/auth/auth.routes.js
const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const { validate } = require('../../middleware/validate')
const { authSchemas } = require('./auth.schema')
const authController = require('./auth.controller')

router.post('/register', validate(authSchemas.register), authController.register)
router.post('/login', validate(authSchemas.login), authController.login)
router.post('/logout', authenticate, authController.logout)
router.post('/refresh', authController.refresh)
router.post('/verify-email', validate(authSchemas.verifyOtp), authController.verifyEmail)
router.post('/resend-otp', validate(authSchemas.resendOtp), authController.resendOtp)
router.post('/forgot-password', validate(authSchemas.forgotPassword), authController.forgotPassword)
router.post('/reset-password', validate(authSchemas.resetPassword), authController.resetPassword)
router.post('/change-password', authenticate, validate(authSchemas.changePassword), authController.changePassword)

module.exports = router
```

```js
// src/modules/auth/auth.schema.js — Zod validations
const { z } = require('zod')

exports.authSchemas = {
  register: z.object({
    body: z.object({
      fullName: z.string().min(3, 'Nama minimal 3 karakter').max(100),
      email: z.string().email('Format email tidak valid'),
      password: z.string().min(8, 'Password minimal 8 karakter')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password harus mengandung huruf besar, kecil, dan angka'),
      phone: z.string().min(10).max(15).optional(),
    })
  }),
  login: z.object({
    body: z.object({
      email: z.string().email(),
      password: z.string().min(1, 'Password diperlukan'),
    })
  }),
  verifyOtp: z.object({
    body: z.object({
      email: z.string().email(),
      otp: z.string().length(6, 'OTP harus 6 digit'),
    })
  }),
  resendOtp: z.object({ body: z.object({ email: z.string().email() }) }),
  forgotPassword: z.object({ body: z.object({ email: z.string().email() }) }),
  resetPassword: z.object({
    body: z.object({
      token: z.string().min(1),
      newPassword: z.string().min(8),
    })
  }),
  changePassword: z.object({
    body: z.object({
      currentPassword: z.string().min(1),
      newPassword: z.string().min(8),
    })
  }),
}
```

---

### 5.2 PROPERTY MODULE (lengkap)

```js
// src/modules/property/property.service.js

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
```

---

### 5.3 BOOKING MODULE (PALING KRITIS — implementasikan penuh)

```js
// src/modules/booking/booking.service.js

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
        include: { property: { select: { name: true, address: true } }, room: { select: { name: true } } }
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
}

module.exports = new BookingService()
```

```js
// src/modules/booking/booking.routes.js
const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')
const { validate } = require('../../middleware/validate')
const bookingController = require('./booking.controller')

// POST /api/bookings/check-availability
router.post('/check-availability', bookingController.checkAvailability)

// POST /api/bookings/apply-promo
router.post('/apply-promo', authenticate, bookingController.applyPromo)

// POST /api/bookings (buat booking baru)
router.post('/', authenticate, bookingController.createBooking)

// POST /api/bookings/:id/pay
router.post('/:id/pay', authenticate, bookingController.initiatePayment)

// POST /api/bookings/payment-webhook (tidak butuh auth, pakai signature verification)
router.post('/payment-webhook', bookingController.paymentWebhook)

// GET /api/bookings/:bookingCode (detail booking by code)
router.get('/:bookingCode', authenticate, bookingController.getBookingByCode)

// POST /api/bookings/:id/cancel
router.post('/:id/cancel', authenticate, bookingController.cancelBooking)

module.exports = router
```

---

### 5.4 REVIEW MODULE

```js
// src/modules/review/review.routes.js
const router = require('express').Router()
const { authenticate } = require('../../middleware/auth')

router.post('/', authenticate, reviewController.createReview)
router.put('/:id', authenticate, reviewController.updateReview)      // hanya dalam 24 jam
router.delete('/:id', authenticate, reviewController.deleteReview)  // user sendiri atau admin

// GET /api/properties/:id/reviews ada di property routes
```

```js
// src/modules/review/review.service.js
async createReview(userId, data) {
  const booking = await prisma.booking.findFirst({
    where: { id: data.bookingId, userId, status: 'completed' }
  })
  if (!booking) throw new Error('Booking tidak ditemukan atau belum selesai')
  
  const existingReview = await prisma.review.findUnique({ where: { bookingId: data.bookingId } })
  if (existingReview) throw new Error('Anda sudah memberikan ulasan untuk booking ini')
  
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
```

---

## ⏰ FASE 6 — BACKGROUND JOBS

```js
// src/jobs/bookingExpiryJob.js
// Jalankan setiap 5 menit dengan node-cron atau Bull

const cron = require('node-cron')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

cron.schedule('*/5 * * * *', async () => {
  console.log('🔄 Cek expired bookings...')
  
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
    // TODO: kirim notifikasi ke user
  }
})

// Setiap hari jam 08:00 — kirim reminder check-in
cron.schedule('0 8 * * *', async () => {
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
    // TODO: await emailService.sendCheckInReminder(booking)
    // TODO: await whatsappService.sendCheckInReminder(booking)
    console.log(`📨 Check-in reminder terkirim: ${booking.bookingCode}`)
  }
})
```

---

## 📡 FASE 7 — SETUP APP.JS & ROUTES

```js
// src/app.js
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const { errorHandler } = require('./middleware/errorHandler')

// Import routes
const authRoutes = require('./modules/auth/auth.routes')
const userRoutes = require('./modules/user/user.routes')
const propertyRoutes = require('./modules/property/property.routes')
const cityRoutes = require('./modules/city/city.routes')
const bookingRoutes = require('./modules/booking/booking.routes')
const reviewRoutes = require('./modules/review/review.routes')
const ownerRoutes = require('./modules/owner/owner.routes')
const adminRoutes = require('./modules/admin/admin.routes')

const app = express()

// Security & Parsing
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(morgan('combined'))

// Rate Limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: parseInt(process.env.RATE_LIMIT_AUTH_MAX || 10),
  message: { success: false, error: { code: 'RATE_LIMIT_EXCEEDED', message: 'Terlalu banyak percobaan. Coba lagi dalam 15 menit.' } }
})
const generalLimiter = rateLimit({
  windowMs: 60 * 1000, max: parseInt(process.env.RATE_LIMIT_GENERAL_MAX || 200)
})

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'Nestara API', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/user', generalLimiter, userRoutes)
app.use('/api/properties', generalLimiter, propertyRoutes)
app.use('/api/cities', generalLimiter, cityRoutes)
app.use('/api/bookings', generalLimiter, bookingRoutes)
app.use('/api/reviews', generalLimiter, reviewRoutes)
app.use('/api/owner', generalLimiter, ownerRoutes)
app.use('/api/admin', generalLimiter, adminRoutes)

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: `Route ${req.originalUrl} tidak ditemukan` } })
})

// Global Error Handler (HARUS paling bawah)
app.use(errorHandler)

module.exports = app

// src/server.js
const app = require('./app')
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`🚀 Nestara API berjalan di http://localhost:${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/health`)
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  process.exit(0)
})
```

---

## 📋 FASE 8 — API DOCUMENTATION (package.json + scripts)

```json
{
  "name": "nestara-backend",
  "version": "1.0.0",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "db:migrate": "prisma migrate dev",
    "db:generate": "prisma generate",
    "db:seed": "prisma db seed",
    "db:studio": "prisma studio",
    "db:reset": "prisma migrate reset",
    "test": "jest --runInBand",
    "test:watch": "jest --watch"
  },
  "prisma": {
    "seed": "node prisma/seed.js"
  },
  "dependencies": {
    "@prisma/client": "^5.0.0",
    "bcryptjs": "^2.4.3",
    "bull": "^4.12.0",
    "cloudinary": "^2.0.0",
    "cors": "^2.8.5",
    "express": "^4.18.2",
    "express-rate-limit": "^7.0.0",
    "helmet": "^7.0.0",
    "ioredis": "^5.3.0",
    "jsonwebtoken": "^9.0.2",
    "midtrans-client": "^1.3.1",
    "morgan": "^1.10.0",
    "multer": "^1.4.5",
    "node-cron": "^3.0.3",
    "nodemailer": "^6.9.0",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "jest": "^29.0.0",
    "nodemon": "^3.0.0",
    "prisma": "^5.0.0",
    "supertest": "^6.0.0"
  }
}
```

---

## ✅ CHECKLIST IMPLEMENTASI WAJIB

### Fase wajib dikerjakan urut:
- [ ] 1. Setup project & install dependencies
- [ ] 2. Buat prisma schema → `npx prisma migrate dev`
- [ ] 3. Buat seed file → `npx prisma db seed`
- [ ] 4. Implementasi utils (response, crypto, price)
- [ ] 5. Implementasi middleware (auth, role, validate, errorHandler)
- [ ] 6. Auth module LENGKAP (register, login, refresh, verify)
- [ ] 7. City module (GET list, GET search autocomplete)
- [ ] 8. Property module (GET list dengan filter, GET detail, GET rooms)
- [ ] 9. User module (GET profile, PUT profile, GET bookings)
- [ ] 10. Booking module LENGKAP (check, create, pay, webhook, cancel)
- [ ] 11. Review module (POST, PUT, DELETE)
- [ ] 12. Wishlist module (GET, POST toggle)
- [ ] 13. Owner module (CRUD properties, availability management)
- [ ] 14. Background jobs (auto-cancel expired, reminder)
- [ ] 15. Admin module (user/property management)
- [ ] 16. Test semua endpoint dengan Postman/Insomnia

### Endpoint yang HARUS bisa ditest sebelum dinyatakan selesai:
```
POST /api/auth/register         → response: {user, otpSent: true}
POST /api/auth/verify-email     → response: {user, accessToken, refreshToken}
POST /api/auth/login            → response: {user, accessToken, refreshToken}
POST /api/auth/refresh          → response: {accessToken, refreshToken}
GET  /api/cities?popular=true   → response: list kota
GET  /api/properties?city_slug=bali&adults=2 → list properti dengan filter
GET  /api/properties/:slug      → detail properti lengkap
GET  /api/properties/:slug?check_in=2025-01-15&check_out=2025-01-18 → dengan availability
POST /api/bookings/check-availability → cek kamar + price breakdown
POST /api/bookings              → buat booking (harus login)
POST /api/bookings/:id/pay      → inisiasi pembayaran
GET  /api/user/bookings         → riwayat booking user (harus login)
POST /api/reviews               → submit ulasan (harus login + booking completed)
POST /api/user/wishlist/:propertyId → toggle wishlist
```
