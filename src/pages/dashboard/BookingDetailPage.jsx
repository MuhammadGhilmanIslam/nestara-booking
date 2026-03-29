import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Download, MessageCircle, Star, X, Loader2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'
import { formatRupiah, formatDate, calculatePrice } from '../../utils/format'

export default function BookingDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { bookings } = useApp()
  const { showToast } = useToast()
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [reviewData, setReviewData] = useState({ rating: 8, title: '', text: '' })
  const [loading, setLoading] = useState(false)

  const booking = bookings.find(b => b.id === id)

  if (!booking) {
    return (
      <div style={{ textAlign: 'center', padding: 60 }}>
        <h2>Booking tidak ditemukan</h2>
        <Link to="/dashboard/bookings" className="btn-primary" style={{ marginTop: 16, display: 'inline-block' }}>Kembali</Link>
      </div>
    )
  }

  const statusConfig = {
    confirmed: { label: 'Dikonfirmasi', class: 'badge-confirmed' },
    pending_payment: { label: 'Menunggu Bayar', class: 'badge-pending' },
    completed: { label: 'Selesai', class: 'badge-completed' },
    cancelled: { label: 'Dibatalkan', class: 'badge-cancelled' },
  }
  const sc = statusConfig[booking.status] || statusConfig.confirmed
  const price = calculatePrice(booking.totalAmount / (booking.nights * 1.17), booking.nights)

  const handleSubmitReview = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setShowReviewModal(false)
      showToast('Terima kasih atas ulasanmu!', 'success')
    }, 1500)
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--color-text-mid)', marginBottom: 24 }}>
        <Link to="/dashboard" style={{ color: 'var(--color-primary)' }}>Dashboard</Link> ›
        <Link to="/dashboard/bookings" style={{ color: 'var(--color-primary)' }}>Pemesanan Saya</Link> ›
        <span>Detail</span>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        {/* Header */}
        <div style={{ padding: 24, borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className={`badge ${sc.class}`} style={{ marginBottom: 8, display: 'inline-block' }}>{sc.label}</span>
            <div style={{ fontSize: 14, fontFamily: 'monospace', color: 'var(--color-text-mid)' }}>{booking.bookingCode}</div>
          </div>
        </div>

        {/* Property Info */}
        <div style={{ padding: 24, borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
            <img src={booking.propertyImage} alt="" style={{ width: 140, height: 100, objectFit: 'cover', borderRadius: 12 }} />
            <div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 600, marginBottom: 4 }}>{booking.propertyName}</h2>
              <p style={{ fontSize: 14, color: 'var(--color-text-mid)' }}>{booking.roomName} · {booking.city}</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, fontSize: 14 }}>
            <div><span style={{ color: 'var(--color-text-light)', display: 'block', fontSize: 12 }}>Check-in</span><strong>{formatDate(booking.checkIn)}</strong></div>
            <div><span style={{ color: 'var(--color-text-light)', display: 'block', fontSize: 12 }}>Check-out</span><strong>{formatDate(booking.checkOut)}</strong></div>
            <div><span style={{ color: 'var(--color-text-light)', display: 'block', fontSize: 12 }}>Durasi</span><strong>{booking.nights} malam</strong></div>
            <div><span style={{ color: 'var(--color-text-light)', display: 'block', fontSize: 12 }}>Tamu</span><strong>{booking.adults} dewasa{booking.children > 0 ? `, ${booking.children} anak` : ''}</strong></div>
          </div>
        </div>

        {/* Price */}
        <div style={{ padding: 24, borderBottom: '1px solid var(--color-border)' }}>
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Rincian Harga</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 8, color: 'var(--color-text-mid)' }}>
            <span>Total Pembayaran</span><span style={{ fontWeight: 700, fontSize: 18, color: 'var(--color-primary)' }}>{formatRupiah(booking.totalAmount)}</span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--color-text-light)' }}>
            Metode: {booking.paymentMethod} · Status: {booking.paymentStatus}
          </div>
        </div>

        {/* Actions */}
        <div style={{ padding: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={() => showToast('Fitur segera hadir', 'info')} className="btn-outline">
            <Download size={16} /> Download Voucher
          </button>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MessageCircle size={16} /> Hubungi Support
          </a>
          {booking.status === 'completed' && (
            <button onClick={() => setShowReviewModal(true)} className="btn-primary">
              <Star size={16} /> Tulis Ulasan
            </button>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
          animation: 'fadeIn 0.2s ease',
        }} onClick={() => setShowReviewModal(false)}>
          <div style={{
            background: '#fff', borderRadius: 16, padding: 32, maxWidth: 500,
            width: '100%', animation: 'scaleIn 0.2s ease',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600 }}>Tulis Ulasan</h3>
              <button onClick={() => setShowReviewModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Rating (1-10)</label>
              <input type="range" min={1} max={10} step={0.5} value={reviewData.rating}
                onChange={e => setReviewData(prev => ({ ...prev, rating: Number(e.target.value) }))}
                style={{ width: '100%', accentColor: 'var(--color-primary)' }}
              />
              <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 20, color: 'var(--color-primary)' }}>{reviewData.rating}</div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Judul Ulasan</label>
              <input type="text" className="input-field" placeholder="Pengalaman menginap yang luar biasa!" value={reviewData.title}
                onChange={e => setReviewData(prev => ({ ...prev, title: e.target.value }))} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Ulasan</label>
              <textarea className="input-field" rows={4} placeholder="Ceritakan pengalamanmu..." value={reviewData.text}
                onChange={e => setReviewData(prev => ({ ...prev, text: e.target.value }))} />
            </div>
            <button onClick={handleSubmitReview} className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px' }}>
              {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : 'Kirim Ulasan'}
            </button>
          </div>
        </div>
      )}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
