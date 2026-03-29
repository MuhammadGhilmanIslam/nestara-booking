const crypto = require('crypto')
exports.generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString()
exports.generateBookingCode = () => {
  const date = new Date().toISOString().slice(0,10).replace(/-/g,'')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const random = Array.from({length: 4}, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `NST-${date}-${random}`
}
exports.hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex')
