import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Building2, MapPin, Image, Bed, Star, Loader2, Plus, X, Wifi, Car, Coffee, Wind, Waves, Dumbbell, Utensils, Tv, Bath, Sun, Heart, Shirt, Monitor } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/shared/Toast'
import api from '../services/api'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'

const STEPS = [
  { id: 1, label: 'Info Properti', icon: <Building2 size={18} /> },
  { id: 2, label: 'Lokasi', icon: <MapPin size={18} /> },
  { id: 3, label: 'Foto & Fasilitas', icon: <Image size={18} /> },
  { id: 4, label: 'Tipe Kamar', icon: <Bed size={18} /> },
  { id: 5, label: 'Kebijakan', icon: <Star size={18} /> },
]

const AMENITY_ICONS = {
  wifi: <Wifi size={16} />, parking: <Car size={16} />, pool: <Waves size={16} />,
  ac: <Wind size={16} />, breakfast: <Coffee size={16} />, kitchen: <Utensils size={16} />,
  'pet-friendly': <Heart size={16} />, laundry: <Shirt size={16} />, gym: <Dumbbell size={16} />,
  spa: <Star size={16} />, restaurant: <Utensils size={16} />, 'meeting-room': <Monitor size={16} />,
  bathtub: <Bath size={16} />, balcony: <Sun size={16} />, tv: <Tv size={16} />,
}

const BED_TYPES = ['Single Bed', 'Double Bed', 'Queen Bed', 'King Bed', 'Twin Bed', 'Bunk Bed', 'King Bed + Sofa Bed', '2 Double Bed']

export default function RegisterPropertyPage() {
  const { isLoggedIn } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Lookup data from API
  const [cities, setCities] = useState([])
  const [categories, setCategories] = useState([])
  const [amenities, setAmenities] = useState([])

  // Form data
  const [form, setForm] = useState({
    name: '', categoryId: '', description: '', shortDescription: '',
    cityId: '', address: '', starRating: 0,
    checkInTime: '14:00', checkOutTime: '12:00',
    cancellationPolicy: 'moderate', petPolicy: 'not_allowed', smokingPolicy: 'not_allowed',
    images: [''],
    amenityIds: [],
    rooms: [{ name: '', bedType: 'Double Bed', maxGuests: 2, maxAdults: 2, maxChildren: 0, roomSize: '', basePrice: '', totalUnits: 1, amenityIds: [] }],
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!isLoggedIn) {
      showToast('Silakan login terlebih dahulu', 'error')
      navigate('/login', { state: { from: '/register-property' } })
      return
    }
    setLoading(true)
    Promise.all([
      api.get('/owner/cities'),
      api.get('/owner/categories'),
      api.get('/owner/amenities'),
    ]).then(([citiesRes, catRes, amenRes]) => {
      setCities(citiesRes.data || [])
      setCategories(catRes.data || [])
      setAmenities(amenRes.data || [])
    }).catch(() => showToast('Gagal memuat data', 'error'))
      .finally(() => setLoading(false))
  }, [isLoggedIn])

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const toggleAmenity = (amenityId) => {
    setForm(prev => ({
      ...prev,
      amenityIds: prev.amenityIds.includes(amenityId)
        ? prev.amenityIds.filter(id => id !== amenityId)
        : [...prev.amenityIds, amenityId]
    }))
  }

  const updateRoom = (index, field, value) => {
    setForm(prev => {
      const rooms = [...prev.rooms]
      rooms[index] = { ...rooms[index], [field]: value }
      return { ...prev, rooms }
    })
  }

  const toggleRoomAmenity = (roomIndex, amenityId) => {
    setForm(prev => {
      const rooms = [...prev.rooms]
      const aids = rooms[roomIndex].amenityIds || []
      rooms[roomIndex] = {
        ...rooms[roomIndex],
        amenityIds: aids.includes(amenityId)
          ? aids.filter(id => id !== amenityId)
          : [...aids, amenityId]
      }
      return { ...prev, rooms }
    })
  }

  const addRoom = () => {
    setForm(prev => ({
      ...prev, rooms: [...prev.rooms,
      { name: '', bedType: 'Double Bed', maxGuests: 2, maxAdults: 2, maxChildren: 0, roomSize: '', basePrice: '', totalUnits: 1, amenityIds: [] }]
    }))
  }

  const removeRoom = (index) => {
    if (form.rooms.length <= 1) return
    setForm(prev => ({ ...prev, rooms: prev.rooms.filter((_, i) => i !== index) }))
  }

  const addImageUrl = () => setForm(prev => ({ ...prev, images: [...prev.images, ''] }))
  const updateImageUrl = (index, value) => {
    setForm(prev => {
      const images = [...prev.images]
      images[index] = value
      return { ...prev, images }
    })
  }
  const removeImageUrl = (index) => {
    if (form.images.length <= 1) return
    setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }))
  }

  const validateStep = (s) => {
    const e = {}
    if (s === 1) {
      if (!form.name || form.name.length < 3) e.name = 'Nama properti minimal 3 karakter'
      if (!form.categoryId) e.categoryId = 'Pilih kategori properti'
      if (!form.description || form.description.length < 20) e.description = 'Deskripsi minimal 20 karakter'
    }
    if (s === 2) {
      if (!form.cityId) e.cityId = 'Pilih kota'
      if (!form.address || form.address.length < 10) e.address = 'Alamat minimal 10 karakter'
    }
    if (s === 3) {
      const validImages = form.images.filter(u => u.trim())
      if (validImages.length === 0) e.images = 'Minimal 1 URL foto properti'
    }
    if (s === 4) {
      form.rooms.forEach((r, i) => {
        if (!r.name) e[`room_${i}_name`] = 'Nama kamar wajib diisi'
        if (!r.basePrice || parseInt(r.basePrice) < 10000) e[`room_${i}_price`] = 'Harga minimal Rp 10.000'
      })
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const nextStep = () => {
    if (validateStep(step)) setStep(s => Math.min(s + 1, 5))
  }
  const prevStep = () => setStep(s => Math.max(s - 1, 1))

  const handleSubmit = async () => {
    if (!validateStep(step)) return
    setSubmitting(true)
    try {
      const payload = {
        ...form,
        images: form.images.filter(u => u.trim()).map(url => ({ url })),
        rooms: form.rooms.map(r => ({
          ...r,
          basePrice: parseInt(r.basePrice),
          maxGuests: parseInt(r.maxGuests),
          maxAdults: parseInt(r.maxAdults),
          maxChildren: parseInt(r.maxChildren),
          totalUnits: parseInt(r.totalUnits),
          roomSize: r.roomSize ? parseFloat(r.roomSize) : null,
        })),
        starRating: parseInt(form.starRating),
      }
      await api.post('/owner/properties', payload)
      showToast('Properti berhasil didaftarkan! 🎉', 'success')
      navigate('/dashboard')
    } catch (err) {
      showToast(err.response?.data?.error?.message || 'Gagal mendaftarkan properti', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}>
          <Loader2 size={36} style={{ animation: 'spin 1s linear infinite', color: 'var(--color-primary)' }} />
          <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
      </>
    )
  }

  const groupedAmenities = amenities.reduce((acc, a) => {
    const cat = a.category || 'Lainnya'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(a)
    return acc
  }, {})

  return (
    <>
      <Navbar />
      <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: 80 }}>
        {/* Hero Header */}
        <div style={{
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
          padding: '48px 20px 60px', color: '#fff', textAlign: 'center',
        }}>
          <h1 style={{ fontSize: 32, fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>Daftarkan Properti Anda</h1>
          <p style={{ opacity: 0.85, maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
            Jadikan properti Anda terlihat oleh ribuan wisatawan di seluruh Indonesia
          </p>
        </div>

        <div style={{ maxWidth: 860, margin: '-30px auto 0', padding: '0 20px 60px' }}>
          {/* Stepper */}
          <div style={{
            background: '#fff', borderRadius: 16, padding: '20px 24px', marginBottom: 24,
            boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            overflowX: 'auto', gap: 8,
          }}>
            {STEPS.map((s, i) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: step > s.id ? 'var(--color-accent)' : step === s.id ? 'var(--color-primary)' : 'var(--color-border)',
                  color: step >= s.id ? '#fff' : 'var(--color-text-light)',
                  transition: 'all 0.3s', fontWeight: 700, fontSize: 14,
                }}>
                  {step > s.id ? <Check size={16} /> : s.id}
                </div>
                <span style={{
                  fontSize: 13, fontWeight: step === s.id ? 700 : 500,
                  color: step === s.id ? 'var(--color-primary)' : 'var(--color-text-light)',
                  display: 'none',
                }} className="step-label">{s.label}</span>
                {i < STEPS.length - 1 && (
                  <div style={{
                    width: 40, height: 2, background: step > s.id ? 'var(--color-accent)' : 'var(--color-border)',
                    transition: 'background 0.3s',
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* Form Container */}
          <div style={{ background: '#fff', borderRadius: 16, padding: '32px 28px', boxShadow: 'var(--shadow-sm)' }}>
            {/* Step 1: Info */}
            {step === 1 && (
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Informasi Properti</h2>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, marginBottom: 28 }}>Ceritakan tentang properti Anda</p>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Nama Properti *</label>
                  <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="cth. Villa Sunset Seminyak"
                    className="input-field" style={{ borderColor: errors.name ? 'var(--color-danger)' : undefined }} />
                  {errors.name && <span style={errStyle}>{errors.name}</span>}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Kategori Properti *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10 }}>
                    {categories.map(c => (
                      <button key={c.id} type="button" onClick={() => set('categoryId', c.id)} style={{
                        padding: '14px 12px', borderRadius: 12,
                        border: `2px solid ${form.categoryId === c.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                        background: form.categoryId === c.id ? 'rgba(26,60,94,0.05)' : '#fff',
                        cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                      }}>
                        <div style={{ fontSize: 24, marginBottom: 4 }}>{c.icon}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: form.categoryId === c.id ? 'var(--color-primary)' : 'var(--color-text-dark)' }}>{c.name}</div>
                      </button>
                    ))}
                  </div>
                  {errors.categoryId && <span style={errStyle}>{errors.categoryId}</span>}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Bintang Properti</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {[0, 1, 2, 3, 4, 5].map(n => (
                      <button key={n} type="button" onClick={() => set('starRating', n)} style={{
                        width: 44, height: 44, borderRadius: 10,
                        border: `2px solid ${form.starRating === n ? 'var(--color-secondary)' : 'var(--color-border)'}`,
                        background: form.starRating === n ? 'var(--color-secondary)' : '#fff',
                        color: form.starRating === n ? 'var(--color-primary-dark)' : 'var(--color-text-mid)',
                        fontWeight: 700, fontSize: 15, cursor: 'pointer', transition: 'all 0.2s',
                      }}>{n === 0 ? '-' : n + '★'}</button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Deskripsi Lengkap *</label>
                  <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4}
                    placeholder="Deskripsikan keunggulan properti Anda..." className="input-field"
                    style={{ resize: 'vertical', fontFamily: 'inherit', borderColor: errors.description ? 'var(--color-danger)' : undefined }} />
                  {errors.description && <span style={errStyle}>{errors.description}</span>}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Deskripsi Singkat</label>
                  <input value={form.shortDescription} onChange={e => set('shortDescription', e.target.value)}
                    placeholder="Ringkasan singkat properti (maks 150 kata)" className="input-field" maxLength={500} />
                </div>
              </div>
            )}

            {/* Step 2: Location */}
            {step === 2 && (
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Lokasi Properti</h2>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, marginBottom: 28 }}>Dimana properti Anda berada?</p>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Kota *</label>
                  <select value={form.cityId} onChange={e => set('cityId', e.target.value)} className="input-field"
                    style={{ borderColor: errors.cityId ? 'var(--color-danger)' : undefined }}>
                    <option value="">Pilih Kota</option>
                    {cities.map(c => <option key={c.id} value={c.id}>{c.name} - {c.province}</option>)}
                  </select>
                  {errors.cityId && <span style={errStyle}>{errors.cityId}</span>}
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Alamat Lengkap *</label>
                  <textarea value={form.address} onChange={e => set('address', e.target.value)} rows={3}
                    placeholder="Jl. Sunset Road No. 88, Seminyak, Bali" className="input-field"
                    style={{ resize: 'vertical', fontFamily: 'inherit', borderColor: errors.address ? 'var(--color-danger)' : undefined }} />
                  {errors.address && <span style={errStyle}>{errors.address}</span>}
                </div>
              </div>
            )}

            {/* Step 3: Photos & Amenities */}
            {step === 3 && (
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Foto & Fasilitas</h2>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, marginBottom: 28 }}>Tambah foto dan fasilitas properti</p>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>URL Foto Properti *</label>
                  <p style={{ fontSize: 12, color: 'var(--color-text-light)', marginBottom: 10 }}>Foto pertama akan menjadi cover utama. Gunakan URL gambar dari Unsplash atau sumber lain.</p>
                  {form.images.map((url, i) => (
                    <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                      <input value={url} onChange={e => updateImageUrl(i, e.target.value)}
                        placeholder={`URL Foto ${i + 1}${i === 0 ? ' (Cover utama)' : ''}`} className="input-field" style={{ flex: 1 }} />
                      {form.images.length > 1 && (
                        <button type="button" onClick={() => removeImageUrl(i)} style={{
                          width: 40, height: 40, borderRadius: 8, border: '1px solid var(--color-danger)',
                          background: 'none', color: 'var(--color-danger)', cursor: 'pointer', display: 'flex',
                          alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}><X size={16} /></button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={addImageUrl} style={{
                    display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 8,
                    border: '1px dashed var(--color-primary)', background: 'none', color: 'var(--color-primary)',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer', marginTop: 4,
                  }}><Plus size={14} /> Tambah Foto</button>
                  {errors.images && <span style={errStyle}>{errors.images}</span>}

                  {/* Preview */}
                  {form.images.filter(u => u.trim()).length > 0 && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto', paddingBottom: 4 }}>
                      {form.images.filter(u => u.trim()).map((url, i) => (
                        <img key={i} src={url} alt={`Preview ${i + 1}`} style={{
                          width: 100, height: 70, objectFit: 'cover', borderRadius: 8, border: i === 0 ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                          flexShrink: 0,
                        }} onError={e => e.target.style.display = 'none'} />
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label style={labelStyle}>Fasilitas Properti</label>
                  {Object.entries(groupedAmenities).map(([cat, items]) => (
                    <div key={cat} style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>{cat}</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {items.map(a => {
                          const selected = form.amenityIds.includes(a.id)
                          return (
                            <button key={a.id} type="button" onClick={() => toggleAmenity(a.id)} style={{
                              padding: '8px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                              border: `1.5px solid ${selected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                              background: selected ? 'rgba(26,60,94,0.08)' : '#fff',
                              color: selected ? 'var(--color-primary)' : 'var(--color-text-mid)',
                              cursor: 'pointer', transition: 'all 0.2s',
                              display: 'flex', alignItems: 'center', gap: 6,
                            }}>
                              {AMENITY_ICONS[a.slug] || '✓'} {a.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Rooms */}
            {step === 4 && (
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Tipe Kamar</h2>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, marginBottom: 28 }}>Tambahkan tipe kamar yang tersedia</p>

                {form.rooms.map((room, ri) => (
                  <div key={ri} style={{
                    border: '1px solid var(--color-border)', borderRadius: 14, padding: 20, marginBottom: 16,
                    position: 'relative', background: 'var(--color-bg)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700 }}>Kamar {ri + 1}</h3>
                      {form.rooms.length > 1 && (
                        <button type="button" onClick={() => removeRoom(ri)} style={{
                          background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                          display: 'flex', alignItems: 'center', gap: 4,
                        }}><X size={14} /> Hapus</button>
                      )}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      <div>
                        <label style={labelStyle}>Nama Kamar *</label>
                        <input value={room.name} onChange={e => updateRoom(ri, 'name', e.target.value)}
                          placeholder="cth. Deluxe Room" className="input-field"
                          style={{ borderColor: errors[`room_${ri}_name`] ? 'var(--color-danger)' : undefined }} />
                        {errors[`room_${ri}_name`] && <span style={errStyle}>{errors[`room_${ri}_name`]}</span>}
                      </div>
                      <div>
                        <label style={labelStyle}>Tipe Tempat Tidur</label>
                        <select value={room.bedType} onChange={e => updateRoom(ri, 'bedType', e.target.value)} className="input-field">
                          {BED_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Harga / Malam (Rp) *</label>
                        <input type="number" value={room.basePrice} onChange={e => updateRoom(ri, 'basePrice', e.target.value)}
                          placeholder="850000" className="input-field"
                          style={{ borderColor: errors[`room_${ri}_price`] ? 'var(--color-danger)' : undefined }} />
                        {errors[`room_${ri}_price`] && <span style={errStyle}>{errors[`room_${ri}_price`]}</span>}
                      </div>
                      <div>
                        <label style={labelStyle}>Ukuran (m²)</label>
                        <input type="number" value={room.roomSize} onChange={e => updateRoom(ri, 'roomSize', e.target.value)}
                          placeholder="32" className="input-field" />
                      </div>
                      <div>
                        <label style={labelStyle}>Maks Tamu</label>
                        <input type="number" value={room.maxGuests} onChange={e => updateRoom(ri, 'maxGuests', e.target.value)}
                          min="1" max="10" className="input-field" />
                      </div>
                      <div>
                        <label style={labelStyle}>Jumlah Unit</label>
                        <input type="number" value={room.totalUnits} onChange={e => updateRoom(ri, 'totalUnits', e.target.value)}
                          min="1" max="100" className="input-field" />
                      </div>
                    </div>

                    {/* Room Amenities */}
                    <div style={{ marginTop: 14 }}>
                      <label style={labelStyle}>Fasilitas Kamar</label>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {amenities.filter(a => a.category === 'Kamar').map(a => {
                          const selected = (room.amenityIds || []).includes(a.id)
                          return (
                            <button key={a.id} type="button" onClick={() => toggleRoomAmenity(ri, a.id)} style={{
                              padding: '6px 12px', borderRadius: 16, fontSize: 12, fontWeight: 500,
                              border: `1.5px solid ${selected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                              background: selected ? 'rgba(26,60,94,0.08)' : '#fff',
                              color: selected ? 'var(--color-primary)' : 'var(--color-text-mid)',
                              cursor: 'pointer', transition: 'all 0.15s',
                              display: 'flex', alignItems: 'center', gap: 4,
                            }}>
                              {AMENITY_ICONS[a.slug] || '✓'} {a.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                ))}

                <button type="button" onClick={addRoom} style={{
                  width: '100%', padding: '14px', borderRadius: 12,
                  border: '2px dashed var(--color-primary)', background: 'none',
                  color: 'var(--color-primary)', fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  transition: 'all 0.2s',
                }}><Plus size={18} /> Tambah Tipe Kamar Lain</button>
              </div>
            )}

            {/* Step 5: Policies */}
            {step === 5 && (
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 4, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Kebijakan</h2>
                <p style={{ color: 'var(--color-text-mid)', fontSize: 14, marginBottom: 28 }}>Atur kebijakan properti Anda</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label style={labelStyle}>Jam Check-in</label>
                    <input type="time" value={form.checkInTime} onChange={e => set('checkInTime', e.target.value)} className="input-field" />
                  </div>
                  <div>
                    <label style={labelStyle}>Jam Check-out</label>
                    <input type="time" value={form.checkOutTime} onChange={e => set('checkOutTime', e.target.value)} className="input-field" />
                  </div>
                </div>

                <div style={{ marginTop: 20 }}>
                  <label style={labelStyle}>Kebijakan Pembatalan</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[
                      { value: 'free', label: 'Gratis', desc: 'Batalkan kapan saja tanpa biaya' },
                      { value: 'moderate', label: 'Moderat', desc: 'Gratis batalkan H-3 check-in' },
                      { value: 'strict', label: 'Ketat', desc: 'Gratis batalkan H-7 check-in' },
                      { value: 'non_refundable', label: 'Non-refundable', desc: 'Tidak bisa dibatalkan' },
                    ].map(p => (
                      <button key={p.value} type="button" onClick={() => set('cancellationPolicy', p.value)} style={{
                        padding: '14px', borderRadius: 12, textAlign: 'left',
                        border: `2px solid ${form.cancellationPolicy === p.value ? 'var(--color-primary)' : 'var(--color-border)'}`,
                        background: form.cancellationPolicy === p.value ? 'rgba(26,60,94,0.05)' : '#fff',
                        cursor: 'pointer', transition: 'all 0.2s',
                      }}>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, color: form.cancellationPolicy === p.value ? 'var(--color-primary)' : 'var(--color-text-dark)' }}>{p.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{p.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 20 }}>
                  <div>
                    <label style={labelStyle}>Kebijakan Hewan Peliharaan</label>
                    <select value={form.petPolicy} onChange={e => set('petPolicy', e.target.value)} className="input-field">
                      <option value="not_allowed">Tidak Diperbolehkan</option>
                      <option value="allowed">Diperbolehkan</option>
                      <option value="on_request">Sesuai Permintaan</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Kebijakan Merokok</label>
                    <select value={form.smokingPolicy} onChange={e => set('smokingPolicy', e.target.value)} className="input-field">
                      <option value="not_allowed">Tidak Diperbolehkan</option>
                      <option value="allowed">Diperbolehkan</option>
                      <option value="designated_area">Area Tertentu</option>
                    </select>
                  </div>
                </div>

                {/* Summary preview */}
                <div style={{
                  marginTop: 28, padding: 20, borderRadius: 14,
                  background: 'linear-gradient(135deg, rgba(26,60,94,0.04), rgba(212,175,55,0.06))',
                  border: '1px solid var(--color-border)',
                }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>📋 Ringkasan Properti</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 14 }}>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Nama:</span> <strong>{form.name || '-'}</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Kategori:</span> <strong>{categories.find(c => c.id === form.categoryId)?.name || '-'}</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Kota:</span> <strong>{cities.find(c => c.id === form.cityId)?.name || '-'}</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Bintang:</span> <strong>{form.starRating || '-'}</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Tipe Kamar:</span> <strong>{form.rooms.length}</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Fasilitas:</span> <strong>{form.amenityIds.length} items</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Foto:</span> <strong>{form.images.filter(u => u.trim()).length} foto</strong></div>
                    <div><span style={{ color: 'var(--color-text-light)' }}>Check-in/out:</span> <strong>{form.checkInTime} / {form.checkOutTime}</strong></div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32, gap: 12 }}>
              {step > 1 ? (
                <button type="button" onClick={prevStep} className="btn-ghost" style={{
                  padding: '12px 28px', fontSize: 15, display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <ArrowLeft size={16} /> Kembali
                </button>
              ) : <div />}

              {step < 5 ? (
                <button type="button" onClick={nextStep} className="btn-primary" style={{
                  padding: '12px 28px', fontSize: 15, display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  Selanjutnya <ArrowRight size={16} />
                </button>
              ) : (
                <button type="button" onClick={handleSubmit} className="btn-primary" disabled={submitting} style={{
                  padding: '12px 32px', fontSize: 15, display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--color-accent)',
                }}>
                  {submitting ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={18} />}
                  {submitting ? 'Mendaftarkan...' : 'Daftarkan Properti'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (min-width: 600px) { .step-label { display: inline !important; } }
      `}</style>
    </>
  )
}

const labelStyle = { fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }
const errStyle = { fontSize: 12, color: 'var(--color-danger)', marginTop: 4, display: 'block' }
