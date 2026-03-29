import { useEffect } from 'react'
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom'
import { Home, Calendar, Heart, Star, User, Trophy, LogOut, Loader2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'

export default function DashboardLayout({ children }) {
  const { isLoggedIn, user, logout } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => { if (!isLoggedIn) navigate('/login') }, [isLoggedIn])

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={32} className="spin" color="var(--color-primary)" />
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } .spin { animation: spin 1s linear infinite; }`}</style>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    showToast('Berhasil keluar', 'success')
    navigate('/')
  }

  const menuItems = [
    { icon: <Home size={18} />, label: 'Beranda Dashboard', to: '/dashboard' },
    { icon: <Calendar size={18} />, label: 'Pemesanan Saya', to: '/dashboard/bookings' },
    { icon: <Heart size={18} />, label: 'Favorit', to: '/dashboard/wishlist' },
    { icon: <User size={18} />, label: 'Profil', to: '/dashboard/profile' },
  ]

  const isActive = (to) => location.pathname === to

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Top Bar */}
      <div style={{
        background: '#fff', borderBottom: '1px solid var(--color-border)',
        padding: '0 20px', height: 64, display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100,
      }}>
        <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: 'var(--color-primary)' }}>Nestara</Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/" style={{ fontSize: 14, color: 'var(--color-text-mid)', fontWeight: 500 }}>← Kembali ke Beranda</Link>
        </div>
      </div>

      <div style={{ display: 'flex', maxWidth: 1280, margin: '0 auto' }}>
        {/* Sidebar */}
        <aside style={{
          width: 260, padding: 24, flexShrink: 0,
          position: 'sticky', top: 64, height: 'calc(100vh - 64px)',
          overflowY: 'auto',
        }} className="dashboard-sidebar">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '16px 0', borderBottom: '1px solid var(--color-border)', marginBottom: 16,
          }}>
            <img src={user.avatar} alt="" style={{ width: 48, height: 48, borderRadius: '50%' }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{user.name}</div>
              <span className="badge" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary-dark)', fontSize: 11, textTransform: 'capitalize' }}>
                {user.membershipLevel}
              </span>
            </div>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {menuItems.map(item => (
              <Link key={item.to} to={item.to} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                color: isActive(item.to) ? '#fff' : 'var(--color-text-mid)',
                background: isActive(item.to) ? 'var(--color-primary)' : 'transparent',
                transition: 'all 0.2s',
              }}>
                {item.icon} {item.label}
              </Link>
            ))}
          </nav>

          <button onClick={handleLogout} style={{
            display: 'flex', alignItems: 'center', gap: 10, width: '100%',
            padding: '10px 14px', borderRadius: 8, fontSize: 14, fontWeight: 500,
            color: 'var(--color-danger)', background: 'none', border: 'none',
            cursor: 'pointer', marginTop: 'auto', position: 'absolute', bottom: 24,
          }}>
            <LogOut size={18} /> Keluar
          </button>
        </aside>

        {/* Content */}
        <main style={{ flex: 1, padding: 24, minHeight: 'calc(100vh - 64px)' }}>
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab */}
      <div className="dashboard-mobile-tabs" style={{
        display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0,
        background: '#fff', borderTop: '1px solid var(--color-border)',
        justifyContent: 'space-around', padding: '8px 0', zIndex: 100,
      }}>
        {[
          { icon: <Home size={20} />, label: 'Beranda', to: '/dashboard' },
          { icon: <Calendar size={20} />, label: 'Pemesanan', to: '/dashboard/bookings' },
          { icon: <Heart size={20} />, label: 'Favorit', to: '/dashboard/wishlist' },
          { icon: <User size={20} />, label: 'Profil', to: '/dashboard/profile' },
        ].map(item => (
          <Link key={item.to} to={item.to} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            fontSize: 10, fontWeight: 500, padding: '4px 12px',
            color: isActive(item.to) ? 'var(--color-primary)' : 'var(--color-text-light)',
          }}>
            {item.icon}
            {item.label}
          </Link>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dashboard-sidebar { display: none !important; }
          .dashboard-mobile-tabs { display: flex !important; }
        }
      `}</style>
    </div>
  )
}
