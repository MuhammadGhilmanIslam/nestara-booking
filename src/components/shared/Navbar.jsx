import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Bell, ChevronDown, Search, User, LogOut, Heart, Calendar, Home } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../shared/Toast'
import { NOTIFICATIONS } from '../../data/mockData'

export default function Navbar() {
  const { isLoggedIn, user, logout } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)

  const profileRef = useRef(null)
  const notifRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setIsNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsProfileOpen(false)
    setIsNotifOpen(false)
  }, [location])

  const handleLogout = () => {
    logout()
    showToast('Berhasil keluar', 'success')
    navigate('/')
  }

  const navBg = isHome && !isScrolled
    ? 'rgba(0,0,0,0)'
    : 'rgba(255,255,255,0.98)'
  const navShadow = isHome && !isScrolled ? 'none' : 'var(--shadow-sm)'
  const textColor = isHome && !isScrolled ? '#fff' : 'var(--color-text-dark)'
  const textMid = isHome && !isScrolled ? 'rgba(255,255,255,0.8)' : 'var(--color-text-mid)'

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: navBg, boxShadow: navShadow,
        backdropFilter: isScrolled || !isHome ? 'blur(12px)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '0 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 72,
        }}>
          {/* Logo */}
          <Link to="/" style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 26, fontWeight: 700, color: textColor,
            letterSpacing: '-0.02em',
          }}>
            Nestara
          </Link>

          {/* Desktop Nav */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
          }} className="desktop-nav">
            <Link to="/search" style={{
              color: textMid, padding: '8px 16px', borderRadius: 8,
              fontSize: 15, fontWeight: 500, transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
              onMouseEnter={e => { e.target.style.color = textColor; e.target.style.background = isHome && !isScrolled ? 'rgba(255,255,255,0.1)' : 'rgba(26,60,94,0.06)' }}
              onMouseLeave={e => { e.target.style.color = textMid; e.target.style.background = 'none' }}
            >
              <Search size={16} /> Cari Properti
            </Link>
            <Link to="/register-property" style={{
              color: textMid, padding: '8px 16px', borderRadius: 8,
              fontSize: 15, fontWeight: 500,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.target.style.color = textColor }}
              onMouseLeave={e => { e.target.style.color = textMid }}
            >
              Daftarkan Properti
            </Link>

            {!isLoggedIn ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 8 }}>
                <Link to="/login" style={{
                  color: textColor, padding: '8px 20px', borderRadius: 8,
                  fontSize: 14, fontWeight: 600, transition: 'all 0.2s',
                }}>
                  Masuk
                </Link>
                <Link to="/register" style={{
                  background: 'var(--color-secondary)', color: 'var(--color-primary-dark)',
                  padding: '8px 20px', borderRadius: 8,
                  fontSize: 14, fontWeight: 600, transition: 'all 0.2s',
                }}
                  onMouseEnter={e => e.target.style.background = 'var(--color-secondary-light)'}
                  onMouseLeave={e => e.target.style.background = 'var(--color-secondary)'}
                >
                  Daftar
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 8 }}>
                {/* Notification */}
                <div ref={notifRef} style={{ position: 'relative' }}>
                  <button onClick={() => { setIsNotifOpen(!isNotifOpen); setIsProfileOpen(false) }} style={{
                    background: 'none', border: 'none', color: textColor,
                    position: 'relative', padding: 8, borderRadius: 8, cursor: 'pointer',
                  }}>
                    <Bell size={20} />
                    <span style={{
                      position: 'absolute', top: 4, right: 4,
                      background: 'var(--color-danger)', color: '#fff',
                      fontSize: 10, fontWeight: 700, width: 16, height: 16,
                      borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>2</span>
                  </button>
                  {isNotifOpen && (
                    <div style={{
                      position: 'absolute', top: '100%', right: 0, marginTop: 8,
                      background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-lg)',
                      width: 320, overflow: 'hidden', animation: 'slideDown 0.2s ease',
                    }}>
                      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)', fontWeight: 600, fontSize: 14, color: 'var(--color-text-dark)' }}>
                        Notifikasi
                      </div>
                      {NOTIFICATIONS.map(n => (
                        <div key={n.id} style={{
                          padding: '12px 16px', borderBottom: '1px solid var(--color-border)',
                          fontSize: 13, color: 'var(--color-text-dark)', cursor: 'pointer',
                          transition: 'background 0.15s',
                        }}
                          onMouseEnter={e => e.target.style.background = '#f8f8f5'}
                          onMouseLeave={e => e.target.style.background = 'none'}
                        >
                          <div style={{ fontWeight: 500 }}>{n.text}</div>
                          <div style={{ color: 'var(--color-text-light)', fontSize: 12, marginTop: 2 }}>{n.time}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Profile Dropdown */}
                <div ref={profileRef} style={{ position: 'relative' }}>
                  <button onClick={() => { setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false) }} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', borderRadius: 8,
                  }}>
                    <img src={user?.avatar || 'https://i.pravatar.cc/100'} alt="" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                    <span style={{ color: textColor, fontWeight: 600, fontSize: 14 }}>{user?.name?.split(' ')[0] || 'User'}</span>
                    <ChevronDown size={14} style={{ color: textMid }} />
                  </button>
                  {isProfileOpen && (
                    <div style={{
                      position: 'absolute', top: '100%', right: 0, marginTop: 8,
                      background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-lg)',
                      width: 220, overflow: 'hidden', animation: 'slideDown 0.2s ease',
                    }}>
                      {[
                        { icon: <Home size={16} />, label: 'Dashboard', to: '/dashboard' },
                        { icon: <Calendar size={16} />, label: 'Pemesanan Saya', to: '/dashboard/bookings' },
                        { icon: <Heart size={16} />, label: 'Favorit', to: '/dashboard/wishlist' },
                        { icon: <User size={16} />, label: 'Profil', to: '/dashboard/profile' },
                      ].map(item => (
                        <Link key={item.to} to={item.to} style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          padding: '10px 16px', fontSize: 14, color: 'var(--color-text-dark)',
                          transition: 'background 0.15s', fontWeight: 500,
                        }}
                          onMouseEnter={e => e.currentTarget.style.background = '#f8f8f5'}
                          onMouseLeave={e => e.currentTarget.style.background = 'none'}
                        >
                          {item.icon} {item.label}
                        </Link>
                      ))}
                      <div style={{ borderTop: '1px solid var(--color-border)' }}>
                        <button onClick={handleLogout} style={{
                          display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                          padding: '10px 16px', fontSize: 14, color: 'var(--color-danger)',
                          background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500,
                          transition: 'background 0.15s',
                        }}
                          onMouseEnter={e => e.target.style.background = '#FDE8E8'}
                          onMouseLeave={e => e.target.style.background = 'none'}
                        >
                          <LogOut size={16} /> Keluar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} style={{
            display: 'none', background: 'none', border: 'none',
            color: textColor, padding: 8, cursor: 'pointer',
          }} className="mobile-menu-btn">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 1001,
        }} onClick={() => setIsMobileMenuOpen(false)}>
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: 300,
            background: '#fff', padding: '80px 24px 24px',
            animation: 'slideInRight 0.3s ease',
            overflowY: 'auto',
          }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsMobileMenuOpen(false)} style={{
              position: 'absolute', top: 20, right: 20,
              background: 'none', border: 'none', cursor: 'pointer',
            }}>
              <X size={24} />
            </button>

            {isLoggedIn && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '16px 0', borderBottom: '1px solid var(--color-border)',
                marginBottom: 16,
              }}>
                <img src={user?.avatar || 'https://i.pravatar.cc/100'} alt="" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{user?.name || 'User'}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{user?.email || 'email@example.com'}</div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <Link to="/search" style={{
                padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500,
                color: 'var(--color-text-dark)', display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <Search size={18} /> Cari Properti
              </Link>

              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" style={{ padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Home size={18} /> Dashboard
                  </Link>
                  <Link to="/dashboard/bookings" style={{ padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Calendar size={18} /> Pemesanan Saya
                  </Link>
                  <Link to="/dashboard/wishlist" style={{ padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Heart size={18} /> Favorit
                  </Link>
                  <Link to="/dashboard/profile" style={{ padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <User size={18} /> Profil
                  </Link>
                  <button onClick={handleLogout} style={{
                    padding: '12px 16px', borderRadius: 8, fontSize: 15, fontWeight: 500,
                    color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: 10,
                    background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer',
                    marginTop: 8, borderTop: '1px solid var(--color-border)', paddingTop: 20,
                  }}>
                    <LogOut size={18} /> Keluar
                  </button>
                </>
              ) : (
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Link to="/login" className="btn-outline" style={{ textAlign: 'center' }}>Masuk</Link>
                  <Link to="/register" className="btn-primary" style={{ textAlign: 'center' }}>Daftar</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  )
}
