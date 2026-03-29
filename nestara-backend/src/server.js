const app = require('./app')
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`🚀 Nestara API berjalan di http://localhost:${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/health`)
  
  // Initialize jobs
  require('./jobs/bookingExpiryJob')
  console.log('⏰ Background jobs initialized')
})

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  process.exit(0)
})
