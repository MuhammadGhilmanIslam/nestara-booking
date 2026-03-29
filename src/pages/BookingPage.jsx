import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { Check, Loader2, Lock, ShieldCheck, CreditCard } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/shared/Toast'
import { PROPERTIES } from '../data/mockData'
import { formatRupiah, calculatePrice, countNights, formatDate, generateBookingCode, getTodayStr, getTomorrowStr } from '../utils/format'

export default function BookingPage() {
  const { roomId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { isLoggedIn, user, addBooking } = useApp()
  const { showToast } = useToast()

  useEffect(() => { if (!isLoggedIn) navigate('/login') }, [isLoggedIn])

  const propertyId = searchParams.get('propertyId')
  const property = PROPERTIES.find(p => p.id === propertyId)
  const room = property?.rooms.find(r => r.id === roomId)

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [bookingData, setBookingData] = useState({
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    adults: 2, children: 0, specialRequests: '', estimatedArrival: '',
    guestName: '', guestEmail: '', guestPhone: '', nationality: 'Indonesia',
    paymentMethod: '', agreeTerms: false, useMyData: false,
  })
  const [errors, setErrors] = useState({})

  if (!property || !room) {
    return <div><Navbar /><div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 100, flexDirection: 'column' }}>
      <h2>Data tidak ditemukan</h2><button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: 16 }}>Kembali</button>
    </div></div>
  }

  const nights = bookingData.checkIn && bookingData.checkOut ? countNights(bookingData.checkIn, bookingData.checkOut) : 1
  const price = calculatePrice(room.pricePerNight, nights > 0 ? nights : 1)

  const set = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleUseMyData = (checked) => {
    set('useMyData', checked)
    if (checked) {
      set('guestName', user.name)
      set('guestEmail', user.email)
      set('guestPhone', user.phone)
    }
  }

  const validateStep2 = () => {
    const e = {}
    if (bookingData.guestName.length < 3) e.guestName = 'Nama minimal 3 karakter'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.guestEmail)) e.guestEmail = 'Format email tidak valid'
    if (bookingData.guestPhone.length < 10) e.guestPhone = 'Nomor HP minimal 10 digit'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handlePayment = () => {
    if (!bookingData.paymentMethod) { showToast('Pilih metode pembayaran', 'error'); return }
    if (!bookingData.agreeTerms) { showToast('Harus menyetujui syarat & ketentuan', 'error'); return }
    setLoading(true)
    setTimeout(() => {
      const code = generateBookingCode()
      const newBooking = {
        id: 'b' + Date.now(),
        bookingCode: code,
        propertyId: property.id,
        propertyName: property.name,
        propertyImage: property.images[0],
        roomName: room.name,
        city: property.city,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        nights,
        adults: bookingData.adults,
        children: bookingData.children,
        totalAmount: price.total,
        status: 'confirmed',
        paymentStatus: 'paid',
        paymentMethod: bookingData.paymentMethod,
        guestName: bookingData.guestName,
        guestEmail: bookingData.guestEmail,
        guestPhone: bookingData.guestPhone,
      }
      addBooking(newBooking)
      setLoading(false)
      navigate(`/booking/confirmation/${code}`, { state: newBooking })
    }, 2000)
  }

  const stepLabels = ['Detail Pemesanan', 'Data Tamu', 'Pembayaran']

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <Navbar />
      <div style={{ paddingTop: 88 }}>
        <div className="container" style={{ maxWidth: 900, paddingBottom: 80 }}>
          {/* Stepper */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
            {stepLabels.map((label, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700,
                    background: step > i + 1 ? 'var(--color-accent)' : step === i + 1 ? 'var(--color-primary)' : 'var(--color-border)',
                    color: step >= i + 1 ? '#fff' : 'var(--color-text-light)',
                    transition: 'all 0.3s',
                  }}>
                    {step > i + 1 ? <Check size={16} /> : i + 1}
                  </div>
                  <span style={{ fontSize: 14, fontWeight: step === i + 1 ? 600 : 400, color: step === i + 1 ? 'var(--color-primary)' : 'var(--color-text-light)', display: window.innerWidth > 500 ? 'block' : 'none' }}>{label}</span>
                </div>
                {i < 2 && <div style={{ width: 60, height: 2, background: step > i + 1 ? 'var(--color-accent)' : 'var(--color-border)', margin: '0 8px', transition: 'all 0.3s' }} />}
              </div>
            ))}
          </div>

          {/* Booking Summary Card */}
          <div style={{ background: '#fff', borderRadius: 16, padding: 20, marginBottom: 24, display: 'flex', gap: 16, boxShadow: 'var(--shadow-sm)', flexWrap: 'wrap' }}>
            <img src={property.images[0]} alt="" style={{ width: 120, height: 90, objectFit: 'cover', borderRadius: 12 }} />
            <div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 16, fontWeight: 600 }}>{property.name}</h3>
              <p style={{ fontSize: 13, color: 'var(--color-text-mid)' }}>{room.name} · {property.city}</p>
              {bookingData.checkIn && bookingData.checkOut && (
                <p style={{ fontSize: 13, color: 'var(--color-text-mid)', marginTop: 4 }}>
                  {formatDate(bookingData.checkIn)} → {formatDate(bookingData.checkOut)} · {nights} malam
                </p>
              )}
            </div>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, marginBottom: 24 }}>Detail Pemesanan</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Check-in</label>
                  <input type="date" value={bookingData.checkIn} min={getTodayStr()} onChange={e => set('checkIn', e.target.value)} className="input-field" />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Check-out</label>
                  <input type="date" value={bookingData.checkOut} min={bookingData.checkIn || getTomorrowStr()} onChange={e => set('checkOut', e.target.value)} className="input-field" />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Dewasa</label>
                  <select value={bookingData.adults} onChange={e => set('adults', Number(e.target.value))} className="input-field">
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Anak-anak</label>
                  <select value={bookingData.children} onChange={e => set('children', Number(e.target.value))} className="input-field">
                    {[0,1,2,3].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Permintaan Khusus (opsional)</label>
                <textarea value={bookingData.specialRequests} onChange={e => set('specialRequests', e.target.value)}
                  className="input-field" rows={3} placeholder="Contoh: kamar di lantai tinggi, kasur tambahan..." />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Perkiraan Waktu Tiba</label>
                <select value={bookingData.estimatedArrival} onChange={e => set('estimatedArrival', e.target.value)} className="input-field">
                  <option value="">Pilih waktu</option>
                  <option value="before-12">Sebelum 12:00</option>
                  <option value="12-14">12:00 – 14:00</option>
                  <option value="14-18">14:00 – 18:00</option>
                  <option value="after-18">Setelah 18:00</option>
                </select>
              </div>

              {/* Price Breakdown */}
              <div style={{ background: 'var(--color-bg)', borderRadius: 12, padding: 20, marginBottom: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14, color: 'var(--color-text-mid)' }}>
                  <span>{formatRupiah(room.pricePerNight)} × {nights} malam</span><span>{formatRupiah(price.subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14, color: 'var(--color-text-mid)' }}>
                  <span>Biaya layanan (6%)</span><span>{formatRupiah(price.serviceFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14, color: 'var(--color-text-mid)' }}>
                  <span>Pajak PPN (11%)</span><span>{formatRupiah(price.tax)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: 12, fontSize: 16, fontWeight: 700 }}>
                  <span>Total Pembayaran</span><span style={{ color: 'var(--color-primary)' }}>{formatRupiah(price.total)}</span>
                </div>
              </div>

              <button onClick={() => setStep(2)} className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: 16 }}>
                Lanjut ke Data Tamu
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, marginBottom: 24 }}>Isi Data Tamu</h2>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer', marginBottom: 20, padding: '12px 16px', background: 'var(--color-bg)', borderRadius: 8 }}>
                <input type="checkbox" checked={bookingData.useMyData} onChange={e => handleUseMyData(e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
                Gunakan data akun saya
              </label>
              {[
                { key: 'guestName', label: 'Nama Lengkap *', type: 'text', placeholder: 'Sesuai KTP/Paspor' },
                { key: 'guestEmail', label: 'Email *', type: 'email', placeholder: 'email@contoh.com' },
                { key: 'guestPhone', label: 'Nomor HP/WhatsApp *', type: 'tel', placeholder: '08xxxxxxxxxx' },
              ].map(f => (
                <div key={f.key} style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>{f.label}</label>
                  <input type={f.type} value={bookingData[f.key]} onChange={e => set(f.key, e.target.value)}
                    placeholder={f.placeholder} className="input-field"
                    style={{ borderColor: errors[f.key] ? 'var(--color-danger)' : undefined }}
                  />
                  {errors[f.key] && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{errors[f.key]}</span>}
                </div>
              ))}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Kewarganegaraan</label>
                <select value={bookingData.nationality} onChange={e => set('nationality', e.target.value)} className="input-field">
                  <option>Indonesia</option><option>Malaysia</option><option>Singapore</option><option>Lainnya</option>
                </select>
              </div>
              <div style={{ background: '#E8F0FE', padding: '12px 16px', borderRadius: 8, fontSize: 13, color: 'var(--color-primary)', marginBottom: 24 }}>
                ℹ️ Voucher booking akan dikirim ke email dan WhatsApp yang Anda masukkan
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(1)} className="btn-outline" style={{ flex: 1, padding: '14px' }}>Kembali</button>
                <button onClick={() => { if (validateStep2()) setStep(3) }} className="btn-primary" style={{ flex: 2, padding: '14px', fontSize: 16 }}>
                  Lanjut ke Pembayaran
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, marginBottom: 24 }}>Pilih Metode Pembayaran</h2>

              {[
                { title: 'Transfer Bank & Virtual Account', methods: [
                  { id: 'BCA Virtual Account', icon: '🏦', desc: 'Proses instan, berlaku 2 jam' },
                  { id: 'Mandiri Virtual Account', icon: '🏦', desc: 'Proses instan, berlaku 2 jam' },
                  { id: 'BNI Virtual Account', icon: '🏦', desc: 'Proses instan, berlaku 2 jam' },
                  { id: 'BRI Virtual Account', icon: '🏦', desc: 'Proses instan, berlaku 2 jam' },
                ]},
                { title: 'Dompet Digital', methods: [
                  { id: 'GoPay', icon: '💚', desc: 'Bayar langsung dari aplikasi' },
                  { id: 'OVO', icon: '💜', desc: 'Bayar langsung dari aplikasi' },
                  { id: 'DANA', icon: '💙', desc: 'Bayar langsung dari aplikasi' },
                  { id: 'ShopeePay', icon: '🧡', desc: 'Bayar langsung dari aplikasi' },
                ]},
                { title: 'Kartu Kredit/Debit', methods: [
                  { id: 'Visa/Mastercard', icon: '💳', desc: 'Visa, Mastercard, JCB' },
                ]},
                { title: 'Bayar di Tempat', methods: [
                  { id: 'Pay at Property', icon: '🏨', desc: 'Tersedia untuk beberapa properti pilihan' },
                ]},
              ].map(group => (
                <div key={group.title} style={{ marginBottom: 24 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-mid)', marginBottom: 12, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{group.title}</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {group.methods.map(m => (
                      <label key={m.id} style={{
                        display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                        border: bookingData.paymentMethod === m.id ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
                        borderRadius: 12, cursor: 'pointer', transition: 'all 0.2s',
                        background: bookingData.paymentMethod === m.id ? 'rgba(26,60,94,0.03)' : '#fff',
                      }}>
                        <input type="radio" name="payment" checked={bookingData.paymentMethod === m.id}
                          onChange={() => set('paymentMethod', m.id)}
                          style={{ accentColor: 'var(--color-primary)' }} />
                        <span style={{ fontSize: 20 }}>{m.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{m.id}</div>
                          <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{m.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, cursor: 'pointer', marginBottom: 20 }}>
                <input type="checkbox" checked={bookingData.agreeTerms} onChange={e => set('agreeTerms', e.target.checked)}
                  style={{ accentColor: 'var(--color-primary)', marginTop: 2 }} />
                <span>Saya menyetujui <a href="#" style={{ color: 'var(--color-primary)' }}>Syarat & Ketentuan</a> dan <a href="#" style={{ color: 'var(--color-primary)' }}>Kebijakan Privasi</a> Nestara</span>
              </label>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 24, fontSize: 13, color: 'var(--color-text-light)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Lock size={14} /> SSL Secured</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><ShieldCheck size={14} /> Pembayaran Aman</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><CreditCard size={14} /> Data Terlindungi</span>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(2)} className="btn-outline" style={{ flex: 1, padding: '14px' }}>Kembali</button>
                <button onClick={handlePayment} className="btn-primary" disabled={loading} style={{ flex: 2, padding: '14px', fontSize: 16 }}>
                  {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : `Konfirmasi & Bayar ${formatRupiah(price.total)}`}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
