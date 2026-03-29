import { Link } from 'react-router-dom'
import { Search, CreditCard, Sparkles } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'

export default function HowItWorksPage() {
  const steps = [
    { icon: <Search size={40} />, title: 'Cari', desc: 'Temukan penginapan impianmu dari ribuan properti di seluruh Indonesia. Gunakan filter untuk menemukan yang paling cocok.' },
    { icon: <CreditCard size={40} />, title: 'Pesan', desc: 'Pilih kamar, isi data, dan bayar dengan metode yang paling nyaman. Proses cepat dan aman.' },
    { icon: <Sparkles size={40} />, title: 'Nikmati', desc: 'Check-in dan nikmati liburanmu! Voucher digital langsung tersedia di akun dan WhatsApp-mu.' },
  ]

  return (
    <div><Navbar />
      <div style={{ paddingTop: 100 }}>
        <div className="container" style={{ maxWidth: 800, paddingBottom: 80 }}>
          <h1 style={{ fontSize: 36, marginBottom: 16, textAlign: 'center' }}>Cara Memesan</h1>
          <p style={{ color: 'var(--color-text-mid)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
            Pesan penginapan di Nestara cuma butuh 3 langkah mudah
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {steps.map((step, i) => (
              <div key={i} style={{
                display: 'flex', gap: 24, alignItems: 'flex-start',
                background: '#fff', borderRadius: 16, padding: 32,
                boxShadow: 'var(--shadow-sm)',
              }}>
                <div style={{
                  width: 80, height: 80, borderRadius: 20, flexShrink: 0,
                  background: 'var(--color-primary)' + '10', color: 'var(--color-primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {step.icon}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-secondary)', marginBottom: 4 }}>Langkah {i + 1}</div>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ color: 'var(--color-text-mid)', lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/search" className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>Mulai Cari Properti</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
