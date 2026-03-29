import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Calendar, CreditCard, Trophy, Award, ArrowRight, Bell } from 'lucide-react'
import { formatRupiah, formatDateShort } from '../../utils/format'

export default function DashboardPage() {
  const { user, bookings } = useApp()
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed')

  const stats = [
    { label: 'Total Pemesanan', value: bookings.length, icon: <Calendar size={24} />, color: 'var(--color-primary)' },
    { label: 'Pemesanan Mendatang', value: confirmedBookings.length, icon: <CreditCard size={24} />, color: 'var(--color-accent)' },
    { label: 'Nestara Points', value: user.nestaraPoints.toLocaleString() + ' poin', icon: <Trophy size={24} />, color: 'var(--color-secondary)' },
    { label: 'Level Membership', value: user.membershipLevel, icon: <Award size={24} />, color: '#9B59B6' },
  ]

  const notifications = [
    { text: 'Booking NST-20241215-XKPL dikonfirmasi', time: '2 hari lalu' },
    { text: 'Jangan lupa check-in besok di Villa Sunset Seminyak', time: '1 hari lalu' },
    { text: 'Tulis ulasan untuk Jogja Heritage Hotel', time: '3 hari lalu' },
  ]

  return (
    <div>
      <h1 style={{ fontSize: 28, marginBottom: 4 }}>Halo, {user.name.split(' ')[0]}! 👋</h1>
      <p style={{ color: 'var(--color-text-mid)', marginBottom: 32 }}>Selamat datang kembali di Nestara</p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 16, padding: 20,
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: s.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                {s.icon}
              </div>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 4, textTransform: 'capitalize' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: 'var(--color-text-light)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Membership Progress */}
      <div style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))', borderRadius: 16, padding: 24, color: '#fff', marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={20} />
            <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>Level: {user.membershipLevel}</span>
          </div>
          <span style={{ fontSize: 13, opacity: 0.8 }}>{user.nestaraPoints.toLocaleString()} / 5.000 poin</span>
        </div>
        <div style={{ height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden', marginBottom: 8 }}>
          <div style={{ width: `${(user.nestaraPoints / 5000) * 100}%`, height: '100%', background: 'var(--color-secondary)', borderRadius: 4, transition: 'width 1s ease' }} />
        </div>
        <p style={{ fontSize: 13, opacity: 0.8 }}>Kumpulkan {(5000 - user.nestaraPoints).toLocaleString()} poin lagi untuk mencapai Elite!</p>
      </div>

      {/* Upcoming Bookings */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 }}>Pemesanan Mendatang</h2>
          <Link to="/dashboard/bookings" style={{ fontSize: 14, color: 'var(--color-primary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
            Lihat Semua <ArrowRight size={14} />
          </Link>
        </div>
        {confirmedBookings.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {confirmedBookings.map(b => (
              <Link key={b.id} to={`/dashboard/bookings/${b.id}`} style={{
                background: '#fff', borderRadius: 12, padding: 16,
                display: 'flex', gap: 16, boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.2s', alignItems: 'center',
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
              >
                <img src={b.propertyImage} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{b.propertyName}</div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-mid)' }}>
                    {formatDateShort(b.checkIn)} → {formatDateShort(b.checkOut)}
                  </div>
                </div>
                <span className="badge badge-confirmed">Dikonfirmasi</span>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ background: '#fff', borderRadius: 12, padding: 40, textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-mid)', marginBottom: 16 }}>Belum ada pemesanan mendatang. Yuk, rencanakan liburanmu!</p>
            <Link to="/search" className="btn-primary">Cari Properti</Link>
          </div>
        )}
      </div>

      {/* Recent Notifications */}
      <div>
        <h2 style={{ fontSize: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, marginBottom: 16 }}>Notifikasi Terbaru</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notifications.map((n, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: 12, padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--color-primary)15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bell size={16} style={{ color: 'var(--color-primary)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{n.text}</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
