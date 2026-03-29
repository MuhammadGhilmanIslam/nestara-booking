// Format harga Rupiah: 850000 → "Rp 850.000"
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Format tanggal: "2025-01-15" → "Selasa, 15 Januari 2025"
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
}

// Format tanggal pendek: "2025-01-15" → "15 Jan 2025"
export function formatDateShort(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

// Hitung jumlah malam antara 2 tanggal
export function countNights(checkIn, checkOut) {
  const diff = new Date(checkOut) - new Date(checkIn)
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

// Hitung price breakdown
export function calculatePrice(pricePerNight, nights, discountPercent = 0) {
  const subtotal = pricePerNight * nights
  const discount = Math.round(subtotal * discountPercent / 100)
  const afterDiscount = subtotal - discount
  const serviceFee = Math.round(afterDiscount * 0.06)
  const tax = Math.round((afterDiscount + serviceFee) * 0.11)
  const total = afterDiscount + serviceFee + tax
  return { subtotal, discount, serviceFee, tax, total }
}

// Generate kode booking
export function generateBookingCode() {
  const date = new Date().toISOString().slice(0,10).replace(/-/g,'')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const random = Array.from({length: 4}, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `NST-${date}-${random}`
}

// Rating label
export function getRatingLabel(rating) {
  if (rating >= 9.0) return { text: 'Luar Biasa', color: '#0D9B5C' }
  if (rating >= 8.0) return { text: 'Sangat Bagus', color: '#2A5C8E' }
  if (rating >= 7.0) return { text: 'Bagus', color: '#C17A15' }
  return { text: 'Cukup Baik', color: '#9A9AB0' }
}

// Get today's date as YYYY-MM-DD
export function getTodayStr() {
  return new Date().toISOString().slice(0, 10)
}

// Get tomorrow's date
export function getTomorrowStr() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().slice(0, 10)
}
