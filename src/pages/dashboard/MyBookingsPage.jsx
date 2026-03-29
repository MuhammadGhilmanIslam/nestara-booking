import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'
import { formatRupiah, formatDateShort } from '../../utils/format'

export default function MyBookingsPage() {
  const { bookings, cancelBooking } = useApp()
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState('all')
  const [cancelModal, setCancelModal] = useState(null)

  const tabs = [
    { id: 'all', label: 'Semua' },
    { id: 'confirmed', label: 'Mendatang' },
    { id: 'completed', label: 'Selesai' },
    { id: 'cancelled', label: 'Dibatalkan' },
  ]

  const filtered = activeTab === 'all' ? bookings : bookings.filter(b => b.status === activeTab)

  const statusConfig = {
    confirmed: { label: 'Dikonfirmasi', class: 'badge-confirmed' },
    pending_payment: { label: 'Menunggu Bayar', class: 'badge-pending' },
    completed: { label: 'Selesai', class: 'badge-completed' },
    cancelled: { label: 'Dibatalkan', class: 'badge-cancelled' },
  }

  const handleCancel = (id) => {
    cancelBooking(id)
    setCancelModal(null)
    showToast('Booking berhasil dibatalkan', 'success')
  }

  return (
    <div>
      <h1 style={{ fontSize: 28, marginBottom: 24 }}>Pemesanan Saya</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {tabs.map(tab => {
          const count = tab.id === 'all' ? bookings.length : bookings.filter(b => b.status === tab.id).length
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '8px 16px', borderRadius: 20, border: 'none',
              fontSize: 14, fontWeight: 500, cursor: 'pointer',
              background: activeTab === tab.id ? 'var(--color-primary)' : '#fff',
              color: activeTab === tab.id ? '#fff' : 'var(--color-text-mid)',
              transition: 'all 0.2s',
            }}>
              {tab.label} <span style={{ opacity: 0.7 }}>({count})</span>
            </button>
          )
        })}
      </div>

      {/* Booking List */}
      {filtered.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filtered.map(b => {
            const sc = statusConfig[b.status] || statusConfig.confirmed
            return (
              <div key={b.id} style={{
                background: '#fff', borderRadius: 16, overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', gap: 16, padding: 20, flexWrap: 'wrap' }}>
                  <img src={b.propertyImage} alt="" style={{ width: 140, height: 100, objectFit: 'cover', borderRadius: 12 }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{b.propertyName}</h3>
                    <p style={{ fontSize: 12, color: 'var(--color-text-light)', fontFamily: 'monospace', marginBottom: 4 }}>{b.bookingCode}</p>
                    <p style={{ fontSize: 13, color: 'var(--color-text-mid)' }}>
                      {b.roomName} · {b.city}
                    </p>
                    <p style={{ fontSize: 13, color: 'var(--color-text-mid)' }}>
                      {formatDateShort(b.checkIn)} → {formatDateShort(b.checkOut)} · {b.nights} malam
                    </p>
                  </div>
                  <div style={{ textAlign: 'right', minWidth: 120 }}>
                    <span className={`badge ${sc.class}`} style={{ marginBottom: 8, display: 'inline-block' }}>{sc.label}</span>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>{formatRupiah(b.totalAmount)}</div>
                  </div>
                </div>
                <div style={{
                  borderTop: '1px solid var(--color-border)', padding: '12px 20px',
                  display: 'flex', gap: 8, justifyContent: 'flex-end',
                }}>
                  <Link to={`/dashboard/bookings/${b.id}`} className="btn-ghost" style={{ fontSize: 13, padding: '6px 14px' }}>Detail</Link>
                  {b.status === 'confirmed' && (
                    <button onClick={() => setCancelModal(b)} className="btn-ghost" style={{ fontSize: 13, padding: '6px 14px', color: 'var(--color-danger)' }}>Batalkan</button>
                  )}
                  {b.status === 'completed' && (
                    <button onClick={() => showToast('Fitur ulasan segera hadir', 'info')} className="btn-ghost" style={{ fontSize: 13, padding: '6px 14px', color: 'var(--color-primary)' }}>Tulis Ulasan</button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div style={{ background: '#fff', borderRadius: 16, padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <p style={{ color: 'var(--color-text-mid)', marginBottom: 20 }}>Belum ada pemesanan</p>
          <Link to="/search" className="btn-primary">Cari Properti</Link>
        </div>
      )}

      {/* Cancel Modal */}
      {cancelModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', padding: 20,
          animation: 'fadeIn 0.2s ease',
        }} onClick={() => setCancelModal(null)}>
          <div style={{
            background: '#fff', borderRadius: 16, padding: 32, maxWidth: 420,
            width: '100%', animation: 'scaleIn 0.2s ease',
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Yakin ingin membatalkan?</h3>
            <p style={{ color: 'var(--color-text-mid)', fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
              Booking <strong>{cancelModal.bookingCode}</strong> akan dibatalkan. Dana akan direfund sesuai kebijakan pembatalan.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={() => setCancelModal(null)} className="btn-outline" style={{ flex: 1 }}>Batal</button>
              <button onClick={() => handleCancel(cancelModal.id)} style={{
                flex: 1, padding: '12px', borderRadius: 8, background: 'var(--color-danger)',
                color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer',
              }}>Ya, Batalkan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
