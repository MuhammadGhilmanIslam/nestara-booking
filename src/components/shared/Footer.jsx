import { Link } from 'react-router-dom'
import { Globe, MessageCircle, Users, Music2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-primary-dark)', color: 'rgba(255,255,255,0.8)',
      paddingTop: 64, fontSize: 14,
    }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '0 20px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40,
        paddingBottom: 40,
      }}>
        {/* Brand */}
        <div>
          <div style={{
            fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700,
            color: '#fff', marginBottom: 12,
          }}>Nestara</div>
          <p style={{ lineHeight: 1.7, marginBottom: 16, color: 'rgba(255,255,255,0.6)' }}>
            Platform pemesanan penginapan terpercaya di Indonesia. Temukan hotel, villa, dan resort terbaik.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            {[Globe, MessageCircle, Users, Music2].map((Icon, i) => (
              <a key={i} href="#" style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.7)',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-secondary)'; e.currentTarget.style.color = 'var(--color-primary-dark)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Jelajahi */}
        <div>
          <h4 style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Jelajahi</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/search?city=bali" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Properti di Bali</Link>
            <Link to="/search?city=yogyakarta" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Properti di Yogyakarta</Link>
            <Link to="/search?city=bandung" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Properti di Bandung</Link>
            <Link to="/search" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Semua Destinasi</Link>
          </div>
        </div>

        {/* Layanan */}
        <div>
          <h4 style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Layanan</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/about" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Tentang Nestara</Link>
            <Link to="/how-it-works" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Cara Memesan</Link>
            <Link to="/register-property" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Daftarkan Properti</Link>
          </div>
        </div>

        {/* Bantuan */}
        <div>
          <h4 style={{ color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Bantuan</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/help" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Pusat Bantuan</Link>
            <Link to="/contact" style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--color-secondary)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>Hubungi Kami</Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        padding: '20px 0',
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '0 20px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 16,
        }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            © 2025 Nestara. Hak cipta dilindungi.
          </p>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            {['BCA', 'Mandiri', 'GoPay', 'OVO', 'DANA', 'Visa', 'MC'].map(name => (
              <span key={name} style={{
                background: 'rgba(255,255,255,0.1)', padding: '4px 10px',
                borderRadius: 4, fontSize: 11, fontWeight: 600,
                color: 'rgba(255,255,255,0.6)',
              }}>{name}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
