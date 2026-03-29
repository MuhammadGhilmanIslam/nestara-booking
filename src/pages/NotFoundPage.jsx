import { Link } from 'react-router-dom'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', padding: '120px 20px 80px', textAlign: 'center',
      }}>
        <div style={{ fontSize: 120, fontWeight: 700, color: 'var(--color-primary)', opacity: 0.15, lineHeight: 1 }}>404</div>
        <h1 style={{ fontSize: 28, marginBottom: 8, marginTop: -20 }}>Halaman Tidak Ditemukan</h1>
        <p style={{ color: 'var(--color-text-mid)', marginBottom: 32, maxWidth: 400 }}>
          Halaman yang kamu cari tidak ada atau telah dipindahkan
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn-primary">Kembali ke Beranda</Link>
          <Link to="/search" className="btn-outline">Cari Properti</Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}
