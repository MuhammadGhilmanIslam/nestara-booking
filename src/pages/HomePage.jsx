import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Lock, Headphones, Star } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'
import SearchBar from '../components/search/SearchBar'
import PropertyCard from '../components/cards/PropertyCard'
import { useToast } from '../components/shared/Toast'
import { CITIES, CATEGORIES, PROPERTIES } from '../data/mockData'

export default function HomePage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const featuredProperties = PROPERTIES.filter(p => p.isFeatured)
  const popularCities = ['Bali', 'Yogyakarta', 'Bandung', 'Jakarta', 'Lombok']
  const reviews = PROPERTIES[0].reviews

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />

      {/* HERO */}
      <section style={{
        position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920)',
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(15,37,64,0.7) 0%, rgba(15,37,64,0.5) 50%, rgba(15,37,64,0.8) 100%)',
        }} />
        <div style={{
          position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 900,
          padding: '120px 20px 80px', width: '100%',
        }}>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: '#fff',
            marginBottom: 16, lineHeight: 1.15,
          }}>
            Temukan Penginapan Impianmu di Seluruh Indonesia
          </h1>
          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.8)',
            marginBottom: 40, maxWidth: 600, margin: '0 auto 40px',
          }}>
            Lebih dari 5.000 properti terpilih dengan harga terjamin terbaik
          </p>
          <SearchBar variant="hero" />
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 8, marginTop: 20, flexWrap: 'wrap',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Populer:</span>
            {popularCities.map(city => (
              <button key={city} onClick={() => navigate(`/search?city=${city.toLowerCase()}`)} style={{
                padding: '6px 16px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)',
                fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
                backdropFilter: 'blur(4px)',
              }}
                onMouseEnter={e => { e.target.style.background = 'rgba(255,255,255,0.25)' }}
                onMouseLeave={e => { e.target.style.background = 'rgba(255,255,255,0.1)' }}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINASI POPULER */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--color-text-dark)', marginBottom: 8 }}>Destinasi Populer</h2>
            <p style={{ color: 'var(--color-text-mid)', fontSize: 16 }}>Temukan penginapan di kota-kota favorit</p>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: 16,
          }}>
            {CITIES.map(city => (
              <div key={city.id} onClick={() => navigate(`/search?city=${city.slug}`)} style={{
                position: 'relative', borderRadius: 16, overflow: 'hidden',
                height: 220, cursor: 'pointer', transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.1)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; e.currentTarget.style.transform = 'none' }}
              >
                <img src={city.image} alt={city.name} style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform 0.4s ease',
                }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(transparent 40%, rgba(0,0,0,0.7))',
                }} />
                <div style={{ position: 'absolute', bottom: 16, left: 16 }}>
                  <h3 style={{ color: '#fff', fontSize: 18, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>{city.name}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>{city.propertyCount} properti</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button onClick={() => navigate('/search')} className="btn-outline">Lihat Semua Destinasi</button>
          </div>
        </div>
      </section>

      {/* KATEGORI */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', textAlign: 'center', marginBottom: 40 }}>Temukan Berdasarkan Tipe</h2>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: 16,
          }}>
            {CATEGORIES.map(cat => (
              <div key={cat.id} onClick={() => navigate(`/search?category=${cat.slug}`)} style={{
                background: '#fff', borderRadius: 16, padding: '24px 16px',
                textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s',
                boxShadow: 'var(--shadow-sm)',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
              >
                <div style={{ fontSize: 36, marginBottom: 8 }}>{cat.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-dark)' }}>{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTI UNGGULAN */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', marginBottom: 8 }}>Pilihan Terbaik Minggu Ini</h2>
            <p style={{ color: 'var(--color-text-mid)' }}>Dikurasi khusus oleh tim Nestara</p>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 24,
          }}>
            {featuredProperties.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button onClick={() => navigate('/search')} className="btn-outline">Lihat Semua Properti</button>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', textAlign: 'center', marginBottom: 48 }}>Kenapa Memilih Nestara?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 24 }}>
            {[
              { icon: <ShieldCheck size={32} />, title: 'Harga Terjamin Terbaik', desc: 'Kami menjamin harga terbaik. Temukan lebih murah? Kami ganti selisihnya!' },
              { icon: <Lock size={32} />, title: 'Pembayaran 100% Aman', desc: 'Transaksi terenkripsi dengan standar keamanan internasional.' },
              { icon: <Headphones size={32} />, title: 'Support 24/7 via WhatsApp', desc: 'Tim kami siap membantu kapanpun kamu butuhkan.' },
              { icon: <Star size={32} />, title: 'Ulasan dari Tamu Nyata', desc: 'Baca pengalaman asli dari tamu-tamu sebelumnya.' },
            ].map((item, i) => (
              <div key={i} style={{
                padding: 32, borderRadius: 16, textAlign: 'center',
                background: 'var(--color-bg)', transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{ color: 'var(--color-primary)', marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: 18, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMO */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', textAlign: 'center', marginBottom: 48 }}>Promo Spesial Untukmu</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
            {[
              { title: 'Flash Sale Akhir Tahun', desc: 'Hemat hingga 50%', detail: 'Berlaku s/d 31 Des', gradient: 'linear-gradient(135deg, #1A3C5E, #2A5C8E)' },
              { title: 'Early Bird Januari', desc: 'Hemat 30%', detail: 'Booking 7 hari ke depan', gradient: 'linear-gradient(135deg, #E8A838, #F5C060)' },
              { title: 'Weekday Staycation', desc: 'Harga spesial', detail: 'Senin - Kamis', gradient: 'linear-gradient(135deg, #2ECC8A, #1A9B6A)' },
            ].map((promo, i) => (
              <div key={i} style={{
                background: promo.gradient, borderRadius: 20, padding: 32,
                color: '#fff', position: 'relative', overflow: 'hidden',
                cursor: 'pointer', transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{
                  position: 'absolute', top: -20, right: -20, width: 100, height: 100,
                  borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
                }} />
                <h3 style={{ fontSize: 22, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, marginBottom: 8 }}>{promo.title}</h3>
                <p style={{ fontSize: 16, marginBottom: 4, opacity: 0.9 }}>{promo.desc}</p>
                <p style={{ fontSize: 13, opacity: 0.7, marginBottom: 20 }}>{promo.detail}</p>
                <button onClick={() => navigate('/search')} style={{
                  background: 'rgba(255,255,255,0.2)', color: '#fff',
                  border: '1px solid rgba(255,255,255,0.4)', padding: '8px 20px',
                  borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer',
                  transition: 'all 0.2s', backdropFilter: 'blur(4px)',
                }}
                  onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.3)'}
                  onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
                >
                  Lihat Penawaran
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', textAlign: 'center', marginBottom: 48 }}>Kata Mereka</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {reviews.map(r => (
              <div key={r.id} style={{
                background: 'var(--color-bg)', borderRadius: 16, padding: 24,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <img src={r.userAvatar} alt="" style={{ width: 48, height: 48, borderRadius: '50%' }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{r.userName}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{r.stayMonth}</div>
                  </div>
                  <div style={{
                    marginLeft: 'auto', background: 'var(--color-accent)',
                    color: '#fff', padding: '4px 10px', borderRadius: 8,
                    fontWeight: 700, fontSize: 14,
                  }}>{r.rating}</div>
                </div>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, lineHeight: 1.7, fontStyle: 'italic' }}>
                  "{r.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA DOWNLOAD APP */}
      <section style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary-light))',
      }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 60, flexWrap: 'wrap',
        }}>
          <div style={{ color: '#fff', maxWidth: 450, textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 36px)', marginBottom: 16 }}>Pesan Lebih Mudah Lewat Aplikasi</h2>
            <p style={{ opacity: 0.8, marginBottom: 32, lineHeight: 1.7 }}>
              Download aplikasi Nestara dan dapatkan akses ke promo eksklusif, notifikasi real-time, dan kemudahan pemesanan.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => showToast('Segera hadir!', 'info')} style={{
                background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff', padding: '12px 24px', borderRadius: 10,
                fontSize: 15, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
              }}
                onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
                onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
              >
                🍎 App Store
              </button>
              <button onClick={() => showToast('Segera hadir!', 'info')} style={{
                background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff', padding: '12px 24px', borderRadius: 10,
                fontSize: 15, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
              }}
                onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
                onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.15)'}
              >
                ▶️ Google Play
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
