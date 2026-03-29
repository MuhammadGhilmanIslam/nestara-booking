import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapPin, Star, Heart, Share2, ChevronLeft, ChevronRight, X, Users, Maximize, Bed, Check, Wifi, Wind, Tv, Bath, Coffee, Copy, MessageCircle } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'
import PropertyCard from '../components/cards/PropertyCard'
import { PropertyDetailSkeleton } from '../components/shared/Skeleton'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/shared/Toast'
import { PROPERTIES } from '../data/mockData'
import { formatRupiah, getRatingLabel, calculatePrice, countNights, getTodayStr, getTomorrowStr } from '../utils/format'

export default function PropertyDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { isLoggedIn, wishlist, toggleWishlist } = useApp()
  const { showToast } = useToast()

  const [isLoading, setIsLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [isGalleryOpen, setIsGalleryOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('info')
  const [selectedDates, setSelectedDates] = useState({ checkIn: '', checkOut: '' })
  const [guests, setGuests] = useState({ adults: 2, children: 0 })
  const [showShare, setShowShare] = useState(false)
  const [reviewFilter, setReviewFilter] = useState('all')
  const [showAllReviews, setShowAllReviews] = useState(false)

  const property = PROPERTIES.find(p => p.slug === slug)
  const isWishlisted = property ? wishlist.includes(property.id) : false

  useEffect(() => {
    setIsLoading(true)
    const t = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(t)
  }, [slug])

  useEffect(() => {
    const handleKey = (e) => {
      if (!isGalleryOpen) return
      if (e.key === 'Escape') setIsGalleryOpen(false)
      if (e.key === 'ArrowLeft') setActiveImage(prev => Math.max(0, prev - 1))
      if (e.key === 'ArrowRight' && property) setActiveImage(prev => Math.min(property.images.length - 1, prev + 1))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isGalleryOpen, property])

  if (isLoading) return <><Navbar /><PropertyDetailSkeleton /></>

  if (!property) {
    return (
      <div><Navbar />
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', paddingTop: 100 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🏨</div>
          <h2 style={{ marginBottom: 8 }}>Properti tidak ditemukan</h2>
          <p style={{ color: 'var(--color-text-mid)', marginBottom: 24 }}>Properti yang kamu cari tidak tersedia</p>
          <button onClick={() => navigate('/')} className="btn-primary">Kembali ke Beranda</button>
        </div>
        <Footer />
      </div>
    )
  }

  const ratingInfo = getRatingLabel(property.avgRating)
  const nights = selectedDates.checkIn && selectedDates.checkOut ? countNights(selectedDates.checkIn, selectedDates.checkOut) : 0
  const priceBreakdown = nights > 0 ? calculatePrice(property.basePrice, nights) : null
  const similarProperties = PROPERTIES.filter(p => p.city === property.city && p.id !== property.id).slice(0, 3)
  const cancellationText = { free: 'Pembatalan Gratis', moderate: 'Pembatalan Moderat', strict: 'Pembatalan Ketat' }

  let displayReviews = [...property.reviews]
  if (reviewFilter === 'newest') displayReviews.sort((a, b) => new Date(b.date) - new Date(a.date))
  if (reviewFilter === 'highest') displayReviews.sort((a, b) => b.rating - a.rating)
  if (reviewFilter === 'lowest') displayReviews.sort((a, b) => a.rating - b.rating)
  if (!showAllReviews) displayReviews = displayReviews.slice(0, 3)

  const avgCategories = property.reviews.length > 0 ? {
    kebersihan: (property.reviews.reduce((s, r) => s + (r.categories?.kebersihan || 0), 0) / property.reviews.length).toFixed(1),
    lokasi: (property.reviews.reduce((s, r) => s + (r.categories?.lokasi || 0), 0) / property.reviews.length).toFixed(1),
    layanan: (property.reviews.reduce((s, r) => s + (r.categories?.layanan || 0), 0) / property.reviews.length).toFixed(1),
    fasilitas: (property.reviews.reduce((s, r) => s + (r.categories?.fasilitas || 0), 0) / property.reviews.length).toFixed(1),
  } : null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <Navbar />

      <div style={{ paddingTop: 88 }}>
        {/* Breadcrumb */}
        <div className="container" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--color-text-mid)' }}>
            <Link to="/" style={{ color: 'var(--color-primary)' }}>Beranda</Link> ›
            <Link to={`/search?city=${property.city.toLowerCase()}`} style={{ color: 'var(--color-primary)' }}>{property.city}</Link> ›
            <span>{property.name}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="container" style={{ marginBottom: 32 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 8, borderRadius: 20, overflow: 'hidden', maxHeight: 450 }} className="gallery-grid">
            <div style={{ cursor: 'pointer', overflow: 'hidden' }} onClick={() => setIsGalleryOpen(true)}>
              <img src={property.images[0]} alt={property.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 8 }}>
              {property.images.slice(1, 3).map((img, i) => (
                <div key={i} style={{ cursor: 'pointer', overflow: 'hidden', position: 'relative' }} onClick={() => { setActiveImage(i + 1); setIsGalleryOpen(true) }}>
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {i === 1 && property.images.length > 3 && (
                    <div style={{
                      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontSize: 18, fontWeight: 600,
                    }}>+{property.images.length - 3} lainnya</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="detail-layout container" style={{ display: 'flex', gap: 32, paddingBottom: 80 }}>
          {/* Main */}
          <main style={{ flex: 1 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginBottom: 8 }}>{property.name}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                  <span style={{ fontSize: 14, color: 'var(--color-text-mid)' }}>{property.category}</span>
                  <span style={{ color: 'var(--color-secondary)' }}>{'★'.repeat(property.starRating)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-text-mid)', fontSize: 14 }}>
                  <MapPin size={16} /> {property.address}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
                  <span style={{ background: ratingInfo.color, color: '#fff', padding: '4px 10px', borderRadius: 6, fontWeight: 700, fontSize: 15 }}>{property.avgRating}</span>
                  <span style={{ fontWeight: 600, color: ratingInfo.color }}>{ratingInfo.text}</span>
                  <span style={{ color: 'var(--color-text-light)', fontSize: 13 }}>· {property.totalReviews} ulasan</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => {
                  if (!isLoggedIn) { showToast('Login dulu untuk menyimpan favorit', 'error'); navigate('/login'); return }
                  toggleWishlist(property.id)
                  showToast(isWishlisted ? 'Dihapus dari favorit' : 'Tersimpan ke favorit!', 'success')
                }} style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px',
                  border: '1px solid var(--color-border)', borderRadius: 8, background: '#fff',
                  cursor: 'pointer', fontSize: 14, fontWeight: 500,
                }}>
                  <Heart size={16} fill={isWishlisted ? '#E84855' : 'none'} color={isWishlisted ? '#E84855' : 'currentColor'} /> Simpan
                </button>
                <div style={{ position: 'relative' }}>
                  <button onClick={() => setShowShare(!showShare)} style={{
                    display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px',
                    border: '1px solid var(--color-border)', borderRadius: 8, background: '#fff',
                    cursor: 'pointer', fontSize: 14, fontWeight: 500,
                  }}>
                    <Share2 size={16} /> Bagikan
                  </button>
                  {showShare && (
                    <div style={{
                      position: 'absolute', top: '100%', right: 0, marginTop: 8,
                      background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-lg)',
                      width: 200, overflow: 'hidden', animation: 'slideDown 0.2s ease', zIndex: 50,
                    }}>
                      <button onClick={() => { navigator.clipboard.writeText(window.location.href); showToast('Link disalin!', 'success'); setShowShare(false) }}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', width: '100%', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14 }}>
                        <Copy size={14} /> Salin Link
                      </button>
                      <button onClick={() => { window.open(`https://wa.me/?text=${encodeURIComponent(property.name + ' - ' + window.location.href)}`); setShowShare(false) }}
                        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', width: '100%', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14 }}>
                        <MessageCircle size={14} /> WhatsApp
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '2px solid var(--color-border)', marginBottom: 32 }}>
              {[
                { id: 'info', label: 'Informasi' },
                { id: 'rooms', label: 'Kamar' },
                { id: 'reviews', label: 'Ulasan' },
                { id: 'map', label: 'Lokasi' },
              ].map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                  padding: '12px 24px', border: 'none', background: 'none',
                  fontSize: 15, fontWeight: 600, cursor: 'pointer',
                  color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-mid)',
                  borderBottom: activeTab === tab.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                  marginBottom: -2, transition: 'all 0.2s',
                }}>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content: Info */}
            {activeTab === 'info' && (
              <div>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--color-text-mid)', marginBottom: 24 }}>{property.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
                  {property.amenities.map(a => (
                    <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--color-text-dark)' }}>
                      <Check size={16} style={{ color: 'var(--color-accent)' }} /> {a}
                    </div>
                  ))}
                </div>
                <div style={{ background: '#fff', borderRadius: 12, padding: 24, marginBottom: 24 }}>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Informasi Properti</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
                    <div><strong>Check-in:</strong> {property.checkInTime}</div>
                    <div><strong>Check-out:</strong> {property.checkOutTime}</div>
                    <div><strong>Kebijakan Batal:</strong> {cancellationText[property.cancellationPolicy]}</div>
                  </div>
                </div>
                <div style={{ background: '#fff', borderRadius: 12, padding: 24 }}>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Kebijakan Properti</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
                    <div>✓ Tanpa merokok</div>
                    <div>✓ Tanpa pesta</div>
                    <div>✓ Ramah keluarga</div>
                    <div>✗ Hewan peliharaan tidak diizinkan</div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Content: Rooms */}
            {activeTab === 'rooms' && (
              <div>
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Pilih Tipe Kamar</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {property.rooms.map(room => (
                    <div key={room.id} style={{
                      background: '#fff', borderRadius: 16, overflow: 'hidden',
                      boxShadow: 'var(--shadow-sm)', display: 'flex', flexWrap: 'wrap',
                    }}>
                      <img src={room.images[0]} alt={room.name} style={{ width: 240, height: 200, objectFit: 'cover', flexShrink: 0 }} />
                      <div style={{ flex: 1, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 250 }}>
                        <div>
                          <h4 style={{ fontSize: 18, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, marginBottom: 8 }}>{room.name}</h4>
                          <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--color-text-mid)', marginBottom: 8, flexWrap: 'wrap' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={14} /> {room.maxGuests} tamu</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Maximize size={14} /> {room.size} m²</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Bed size={14} /> {room.bedType}</span>
                          </div>
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                            {room.amenities.map(a => (
                              <span key={a} style={{ fontSize: 11, background: 'var(--color-bg)', padding: '3px 8px', borderRadius: 20, color: 'var(--color-text-mid)' }}>{a}</span>
                            ))}
                          </div>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <span className={`badge ${room.availableUnits > 2 ? 'badge-confirmed' : room.availableUnits > 0 ? 'badge-pending' : 'badge-cancelled'}`}>
                              {room.availableUnits > 2 ? `Tersedia ${room.availableUnits} unit` : room.availableUnits > 0 ? 'Hampir Habis' : 'Habis'}
                            </span>
                            {property.cancellationPolicy === 'free' && (
                              <span style={{ fontSize: 12, color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Check size={14} /> Free Cancellation
                              </span>
                            )}
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--color-border)' }}>
                          <div>
                            <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-primary)' }}>{formatRupiah(room.pricePerNight)}</span>
                            <span style={{ fontSize: 13, color: 'var(--color-text-light)' }}> /malam</span>
                          </div>
                          <button
                            disabled={room.availableUnits === 0}
                            onClick={() => {
                              if (!isLoggedIn) { showToast('Login untuk melanjutkan pemesanan', 'info'); navigate('/login'); return }
                              const params = new URLSearchParams()
                              params.set('propertyId', property.id)
                              if (selectedDates.checkIn) params.set('checkIn', selectedDates.checkIn)
                              if (selectedDates.checkOut) params.set('checkOut', selectedDates.checkOut)
                              navigate(`/booking/${room.id}?${params.toString()}`)
                            }}
                            className="btn-primary" style={{ padding: '10px 20px' }}
                          >
                            {room.availableUnits === 0 ? 'Kamar Penuh' : 'Pilih Kamar'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Content: Reviews */}
            {activeTab === 'reviews' && (
              <div>
                {property.reviews.length > 0 ? (
                  <>
                    <div style={{ background: '#fff', borderRadius: 16, padding: 24, marginBottom: 24, display: 'flex', gap: 32, flexWrap: 'wrap' }}>
                      <div style={{ textAlign: 'center', minWidth: 120 }}>
                        <div style={{ fontSize: 48, fontWeight: 700, color: 'var(--color-primary)' }}>{property.avgRating}</div>
                        <div style={{ fontWeight: 600, color: ratingInfo.color, marginBottom: 4 }}>{ratingInfo.text}</div>
                        <div style={{ fontSize: 13, color: 'var(--color-text-light)' }}>{property.totalReviews} ulasan</div>
                      </div>
                      {avgCategories && (
                        <div style={{ flex: 1, minWidth: 200 }}>
                          {Object.entries(avgCategories).map(([key, val]) => (
                            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                              <span style={{ fontSize: 13, width: 80, textTransform: 'capitalize', color: 'var(--color-text-mid)' }}>{key}</span>
                              <div style={{ flex: 1, height: 8, background: 'var(--color-border)', borderRadius: 4, overflow: 'hidden' }}>
                                <div style={{ width: `${val * 10}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 4, transition: 'width 1s ease' }} />
                              </div>
                              <span style={{ fontSize: 13, fontWeight: 600, width: 30 }}>{val}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                      {['all', 'newest', 'highest', 'lowest'].map(f => (
                        <button key={f} onClick={() => setReviewFilter(f)} style={{
                          padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                          border: 'none', cursor: 'pointer',
                          background: reviewFilter === f ? 'var(--color-primary)' : 'var(--color-border)',
                          color: reviewFilter === f ? '#fff' : 'var(--color-text-mid)',
                        }}>
                          {{ all: 'Semua', newest: 'Terbaru', highest: 'Rating Tertinggi', lowest: 'Rating Terendah' }[f]}
                        </button>
                      ))}
                    </div>
                    {displayReviews.map(r => (
                      <div key={r.id} style={{ background: '#fff', borderRadius: 12, padding: 20, marginBottom: 12 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                          <img src={r.userAvatar} alt="" style={{ width: 40, height: 40, borderRadius: '50%' }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{r.userName}</div>
                            <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{r.stayMonth}</div>
                          </div>
                          <div style={{ background: getRatingLabel(r.rating).color + '15', color: getRatingLabel(r.rating).color, padding: '4px 10px', borderRadius: 6, fontWeight: 700, fontSize: 14 }}>{r.rating}</div>
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--color-text-mid)', lineHeight: 1.7 }}>{r.text}</p>
                      </div>
                    ))}
                    {!showAllReviews && property.reviews.length > 3 && (
                      <button onClick={() => setShowAllReviews(true)} className="btn-outline" style={{ width: '100%' }}>Lihat Semua Ulasan</button>
                    )}
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: 40 }}>
                    <div style={{ fontSize: 48, marginBottom: 12 }}>⭐</div>
                    <p style={{ color: 'var(--color-text-mid)' }}>Belum ada ulasan. Jadilah yang pertama menginap!</p>
                  </div>
                )}
              </div>
            )}

            {/* Tab Content: Map */}
            {activeTab === 'map' && (
              <div>
                <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 24 }}>
                  <iframe
                    src={`https://maps.google.com/maps?q=${property.latitude},${property.longitude}&z=15&output=embed`}
                    style={{ width: '100%', height: 400, border: 'none' }}
                    title="Map"
                  />
                </div>
                <div style={{ background: '#fff', borderRadius: 12, padding: 24 }}>
                  <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Jarak dari Landmark</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
                    <div>📍 Pusat Kota: 3.2 km</div>
                    <div>✈️ Bandara: 12 km</div>
                    <div>🏖️ Pantai: 0.5 km</div>
                    <div>🏬 Mall: 1.8 km</div>
                  </div>
                </div>
              </div>
            )}

            {/* Similar Properties */}
            {similarProperties.length > 0 && (
              <div style={{ marginTop: 48 }}>
                <h2 style={{ fontSize: 24, marginBottom: 24 }}>Mungkin Kamu Juga Suka</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
                  {similarProperties.map(p => <PropertyCard key={p.id} property={p} />)}
                </div>
              </div>
            )}
          </main>

          {/* Booking Widget - Desktop */}
          <aside style={{ width: 340, flexShrink: 0 }} className="booking-widget-aside">
            <div style={{
              background: '#fff', borderRadius: 16, padding: 24,
              position: 'sticky', top: 96, boxShadow: 'var(--shadow-md)',
            }}>
              <div style={{ marginBottom: 16 }}>
                <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--color-primary)' }}>{formatRupiah(property.basePrice)}</span>
                <span style={{ fontSize: 14, color: 'var(--color-text-light)' }}> /malam</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 4 }}>Check-in</label>
                  <input type="date" value={selectedDates.checkIn} min={getTodayStr()} onChange={e => setSelectedDates(prev => ({ ...prev, checkIn: e.target.value }))} className="input-field" />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 4 }}>Check-out</label>
                  <input type="date" value={selectedDates.checkOut} min={selectedDates.checkIn ? new Date(new Date(selectedDates.checkIn).getTime() + 86400000).toISOString().slice(0, 10) : getTomorrowStr()} onChange={e => setSelectedDates(prev => ({ ...prev, checkOut: e.target.value }))} className="input-field" />
                </div>
              </div>
              {priceBreakdown && (
                <div style={{ fontSize: 14, marginBottom: 16, padding: 16, background: 'var(--color-bg)', borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: 'var(--color-text-mid)' }}>
                    <span>{formatRupiah(property.basePrice)} × {nights} malam</span>
                    <span>{formatRupiah(priceBreakdown.subtotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: 'var(--color-text-mid)' }}>
                    <span>Biaya layanan</span><span>{formatRupiah(priceBreakdown.serviceFee)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, color: 'var(--color-text-mid)' }}>
                    <span>Pajak (11%)</span><span>{formatRupiah(priceBreakdown.tax)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: 8, fontWeight: 700, color: 'var(--color-text-dark)' }}>
                    <span>Total</span><span>{formatRupiah(priceBreakdown.total)}</span>
                  </div>
                </div>
              )}
              <button onClick={() => setActiveTab('rooms')} className="btn-primary" style={{ width: '100%' }}>
                Pilih Kamar
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Gallery Lightbox */}
      {isGalleryOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'fadeIn 0.2s ease',
        }} onClick={() => setIsGalleryOpen(false)}>
          <button onClick={() => setIsGalleryOpen(false)} style={{
            position: 'absolute', top: 20, right: 20, background: 'none', border: 'none',
            color: '#fff', cursor: 'pointer', zIndex: 10,
          }}><X size={32} /></button>
          <button onClick={(e) => { e.stopPropagation(); setActiveImage(Math.max(0, activeImage - 1)) }} style={{
            position: 'absolute', left: 20, background: 'rgba(255,255,255,0.1)', border: 'none',
            color: '#fff', width: 48, height: 48, borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><ChevronLeft size={24} /></button>
          <img src={property.images[activeImage]} alt="" style={{ maxWidth: '85vw', maxHeight: '85vh', borderRadius: 8 }} onClick={e => e.stopPropagation()} />
          <button onClick={(e) => { e.stopPropagation(); setActiveImage(Math.min(property.images.length - 1, activeImage + 1)) }} style={{
            position: 'absolute', right: 20, background: 'rgba(255,255,255,0.1)', border: 'none',
            color: '#fff', width: 48, height: 48, borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><ChevronRight size={24} /></button>
          <div style={{ position: 'absolute', bottom: 20, color: '#fff', fontSize: 14 }}>
            {activeImage + 1} / {property.images.length}
          </div>
        </div>
      )}

      {/* Mobile Bottom Bar */}
      <div className="mobile-bottom-bar" style={{
        display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0,
        background: '#fff', padding: '12px 20px', boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
        justifyContent: 'space-between', alignItems: 'center', zIndex: 100,
      }}>
        <div>
          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>{formatRupiah(property.basePrice)}</span>
          <span style={{ fontSize: 12, color: 'var(--color-text-light)' }}> /malam</span>
        </div>
        <button onClick={() => setActiveTab('rooms')} className="btn-primary">Pesan Sekarang</button>
      </div>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .booking-widget-aside { display: none !important; }
          .mobile-bottom-bar { display: flex !important; }
          .gallery-grid { grid-template-columns: 1fr !important; }
          .detail-layout { flex-direction: column !important; }
        }
      `}</style>
    </div>
  )
}
