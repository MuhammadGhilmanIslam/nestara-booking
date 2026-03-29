import { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { Check, Download, MessageCircle, Copy, Home, Calendar } from 'lucide-react'
import { useToast } from '../components/shared/Toast'
import { formatRupiah, formatDate } from '../utils/format'

export default function BookingConfirmationPage() {
  const { bookingCode } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const booking = location.state

  const [countdown, setCountdown] = useState(7200)
  const [confettiVisible, setConfettiVisible] = useState(true)

  useEffect(() => {
    const t = setInterval(() => setCountdown(prev => Math.max(0, prev - 1)), 1000)
    setTimeout(() => setConfettiVisible(false), 5000)
    return () => clearInterval(t)
  }, [])

  const hrs = Math.floor(countdown / 3600)
  const mins = Math.floor((countdown % 3600) / 60)
  const secs = countdown % 60

  if (!booking) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: 20 }}>
        <h2>Booking tidak ditemukan</h2>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: 16 }}>Kembali ke Beranda</button>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', padding: '40px 20px' }}>
      {/* Confetti */}
      {confettiVisible && (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, overflow: 'hidden' }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: '-10px',
              width: 8 + Math.random() * 8,
              height: 8 + Math.random() * 8,
              background: ['#E8A838', '#2ECC8A', '#E84855', '#2A5C8E', '#F5C060'][i % 5],
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              animation: `confettiFall ${2 + Math.random() * 3}s ease-in forwards`,
              animationDelay: `${Math.random() * 2}s`,
            }} />
          ))}
        </div>
      )}

      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        {/* Success Header */}
        <div style={{
          background: 'linear-gradient(135deg, #0D9B5C, #2ECC8A)',
          borderRadius: 20, padding: 40, textAlign: 'center', color: '#fff', marginBottom: 24,
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%', background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', animation: 'scaleIn 0.5s ease',
          }}>
            <Check size={36} strokeWidth={3} />
          </div>
          <h1 style={{ fontSize: 24, marginBottom: 8 }}>🎉 Pemesanan Berhasil!</h1>
          <p style={{ marginBottom: 16, opacity: 0.9 }}>Kode Booking:</p>
          <div style={{
            fontSize: 28, fontFamily: 'monospace', fontWeight: 700,
            background: 'rgba(255,255,255,0.2)', padding: '12px 24px',
            borderRadius: 12, display: 'inline-block', cursor: 'pointer',
            letterSpacing: 2,
          }}
            onClick={() => { navigator.clipboard.writeText(bookingCode); showToast('Kode booking disalin!', 'success') }}
          >
            {bookingCode}
          </div>
        </div>

        {/* Booking Details */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 16, boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
            <img src={booking.propertyImage} alt="" style={{ width: 100, height: 75, objectFit: 'cover', borderRadius: 12 }} />
            <div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600 }}>{booking.propertyName}</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-mid)' }}>{booking.roomName}</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
            <div><span style={{ color: 'var(--color-text-light)' }}>Check-in</span><br /><strong>{booking.checkIn ? formatDate(booking.checkIn) : '-'}</strong></div>
            <div><span style={{ color: 'var(--color-text-light)' }}>Check-out</span><br /><strong>{booking.checkOut ? formatDate(booking.checkOut) : '-'}</strong></div>
            <div><span style={{ color: 'var(--color-text-light)' }}>Durasi</span><br /><strong>{booking.nights} malam</strong></div>
            <div><span style={{ color: 'var(--color-text-light)' }}>Tamu</span><br /><strong>{booking.adults} Dewasa</strong></div>
          </div>
          {booking.guestName && (
            <div style={{ borderTop: '1px solid var(--color-border)', marginTop: 16, paddingTop: 16, fontSize: 14 }}>
              <div style={{ marginBottom: 4 }}><span style={{ color: 'var(--color-text-light)' }}>Nama Tamu:</span> {booking.guestName}</div>
              <div style={{ marginBottom: 4 }}><span style={{ color: 'var(--color-text-light)' }}>Email:</span> {booking.guestEmail}</div>
              <div><span style={{ color: 'var(--color-text-light)' }}>No. HP:</span> {booking.guestPhone}</div>
            </div>
          )}
        </div>

        {/* Payment Instructions */}
        {booking.paymentMethod?.includes('Virtual Account') && (
          <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 16, boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Instruksi Pembayaran</h3>
            <p style={{ fontSize: 13, color: 'var(--color-text-mid)', marginBottom: 12 }}>Selesaikan pembayaran sebelum:</p>
            <div style={{
              fontSize: 28, fontFamily: 'monospace', fontWeight: 700,
              color: 'var(--color-danger)', textAlign: 'center', marginBottom: 16,
            }}>
              {String(hrs).padStart(2, '0')}:{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
            <div style={{ background: 'var(--color-bg)', borderRadius: 8, padding: 16, marginBottom: 12, textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: 'var(--color-text-light)' }}>Nomor Virtual Account</p>
              <p style={{ fontSize: 20, fontFamily: 'monospace', fontWeight: 700 }}>8277-0821-3456-7890</p>
            </div>
            <p style={{ fontSize: 13, color: 'var(--color-text-mid)', textAlign: 'center' }}>Total: <strong style={{ color: 'var(--color-primary)' }}>{formatRupiah(booking.totalAmount)}</strong></p>
          </div>
        )}

        {/* QR Code */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 16, textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{
            width: 160, height: 160, background: '#f0f0f0', margin: '0 auto 12px',
            borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, color: 'var(--color-text-light)',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect fill='%23f0f0f0' width='160' height='160'/%3E%3Ctext x='80' y='85' text-anchor='middle' font-size='12' fill='%239a9ab0'%3EQR Code%3C/text%3E%3C/svg%3E")`,
          }} />
          <p style={{ fontSize: 13, color: 'var(--color-text-mid)' }}>Tunjukkan QR ini saat check-in</p>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          <button onClick={() => showToast('Fitur segera hadir', 'info')} className="btn-outline" style={{ flex: 1 }}>
            <Download size={16} /> Download Voucher
          </button>
          <button onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Booking Nestara: ${bookingCode} - ${booking.propertyName}`)}`)} className="btn-outline" style={{ flex: 1 }}>
            <MessageCircle size={16} /> WhatsApp
          </button>
          <button onClick={() => { navigator.clipboard.writeText(bookingCode); showToast('Kode booking disalin!', 'success') }} className="btn-outline" style={{ flex: 1 }}>
            <Copy size={16} /> Salin Kode
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => navigate('/dashboard/bookings')} className="btn-primary" style={{ flex: 1, padding: '14px' }}>
            <Calendar size={16} /> Lihat Pemesanan
          </button>
          <button onClick={() => navigate('/')} className="btn-outline" style={{ flex: 1, padding: '14px' }}>
            <Home size={16} /> Beranda
          </button>
        </div>
      </div>
    </div>
  )
}
