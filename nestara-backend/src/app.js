const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const { errorHandler } = require('./middleware/errorHandler')

// Import routes (Mock ones or already created)
const authRoutes = require('./modules/auth/auth.routes')
const cityRoutes = require('./modules/city/city.routes')
const propertyRoutes = require('./modules/property/property.routes')
const bookingRoutes = require('./modules/booking/booking.routes')
const userRoutes = require('./modules/user/user.routes')
const reviewRoutes = require('./modules/review/review.routes')
const ownerRoutes = require('./modules/owner/owner.routes')
// const adminRoutes = require('./modules/admin/admin.routes')

const app = express()

// Security & Parsing
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:3000'],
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
app.use('/api/cities', generalLimiter, cityRoutes)
app.use('/api/properties', generalLimiter, propertyRoutes)
app.use('/api/bookings', generalLimiter, bookingRoutes)
app.use('/api/user', generalLimiter, userRoutes)
app.use('/api/reviews', generalLimiter, reviewRoutes)

app.use('/api/owner', generalLimiter, ownerRoutes)

// Uncomment when available
// app.use('/api/admin', generalLimiter, adminRoutes)

// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: `Route ${req.originalUrl} tidak ditemukan` } })
})

// Global Error Handler
app.use(errorHandler)

module.exports = app
