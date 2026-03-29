import { Link } from 'react-router-dom'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'

export default function AboutPage() {
  return (
    <div><Navbar />
      <div style={{ paddingTop: 100 }}>
        <div className="container" style={{ maxWidth: 800, paddingBottom: 80 }}>
          <h1 style={{ fontSize: 36, marginBottom: 16, textAlign: 'center' }}>Tentang Nestara</h1>
          <p style={{ color: 'var(--color-text-mid)', fontSize: 16, lineHeight: 1.8, marginBottom: 32, textAlign: 'center' }}>
            Platform pemesanan penginapan terpercaya di Indonesia
          </p>
          <div style={{ background: '#fff', borderRadius: 16, padding: 40, boxShadow: 'var(--shadow-sm)', marginBottom: 32 }}>
            <h2 style={{ fontSize: 24, marginBottom: 16 }}>Visi Kami</h2>
            <p style={{ color: 'var(--color-text-mid)', lineHeight: 1.8, marginBottom: 24 }}>
              Menjadi platform pemesanan penginapan nomor satu di Indonesia yang menghubungkan wisatawan dengan properti terbaik di seluruh nusantara.
            </p>
            <h2 style={{ fontSize: 24, marginBottom: 16 }}>Misi Kami</h2>
            <p style={{ color: 'var(--color-text-mid)', lineHeight: 1.8, marginBottom: 24 }}>
              Memberikan pengalaman pemesanan yang mudah, aman, dan terjangkau bagi semua orang. Kami berkomitmen untuk menghadirkan pilihan penginapan berkualitas dengan harga terbaik.
            </p>
            <h2 style={{ fontSize: 24, marginBottom: 16 }}>Tim Kami</h2>
            <p style={{ color: 'var(--color-text-mid)', lineHeight: 1.8 }}>
              Nestara didirikan oleh sekelompok pecinta travel yang percaya bahwa setiap orang berhak mendapatkan penginapan terbaik. Tim kami terdiri dari profesional di bidang teknologi, hospitality, dan customer service.
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link to="/" className="btn-outline">← Kembali ke Beranda</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
