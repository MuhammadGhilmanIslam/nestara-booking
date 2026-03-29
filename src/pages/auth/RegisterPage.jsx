import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'
import api from '../../services/api'

export default function RegisterPage() {
  const { login, registerUser } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [agreePromo, setAgreePromo] = useState(false)
  const [showOTP, setShowOTP] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [otpCooldown, setOtpCooldown] = useState(0)
  const otpRefs = useRef([])

  const set = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const getPasswordStrength = (pw) => {
    if (pw.length < 6) return { label: 'Lemah', color: '#E84855', width: '33%' }
    if (pw.length < 10 || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) return { label: 'Sedang', color: '#E8A838', width: '66%' }
    return { label: 'Kuat', color: '#0D9B5C', width: '100%' }
  }

  const validate = () => {
    const e = {}
    if (formData.name.length < 3) e.name = 'Nama minimal 3 karakter'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Format email tidak valid'
    if (formData.phone.length < 10 || !(formData.phone.startsWith('08') || formData.phone.startsWith('+62'))) e.phone = 'Nomor HP tidak valid'
    if (formData.password.length < 8) e.password = 'Password minimal 8 karakter'
    if (formData.password !== formData.confirmPassword) e.confirmPassword = 'Password tidak cocok'
    if (!agreeTerms) e.terms = 'Harus menyetujui syarat & ketentuan'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await registerUser({ fullName: formData.name, email: formData.email, phone: formData.phone, password: formData.password })
      setShowOTP(true)
      setOtpCooldown(30)
      const interval = setInterval(() => {
        setOtpCooldown(prev => {
          if (prev <= 1) { clearInterval(interval); return 0 }
          return prev - 1
        })
      }, 1000)
    } catch (err) {
      showToast(err.response?.data?.error?.message || 'Gagal mendaftar', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleOTPChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    if (value && index < 5) otpRefs.current[index + 1]?.focus()
  }

  const handleOTPSubmit = async () => {
    setLoading(true)
    try {
      const code = otp.join('')
      const res = await api.post('/auth/verify-email', { email: formData.email, otp: code })
      
      localStorage.setItem('accessToken', res.data.accessToken)
      localStorage.setItem('refreshToken', res.data.refreshToken)
      
      showToast('Akun berhasil diverifikasi!', 'success')
      navigate('/dashboard')
      window.location.reload() // Force reload to trigger AppContext re-fetch profile
    } catch(err) {
      showToast(err.response?.data?.error?.message || 'Kode OTP Salah', 'error')
    } finally {
      setLoading(false)
    }
  }

  const pwStrength = getPasswordStrength(formData.password)

  if (showOTP) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)' }}>
        <div style={{ background: '#fff', borderRadius: 20, padding: 48, maxWidth: 440, width: '100%', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📧</div>
          <h2 style={{ marginBottom: 8 }}>Verifikasi Email</h2>
          <p style={{ color: 'var(--color-text-mid)', marginBottom: 32 }}>Kode OTP 6 digit dikirim ke <strong>{formData.email}</strong></p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
            {otp.map((digit, i) => (
              <input key={i} ref={el => otpRefs.current[i] = el} type="text" value={digit}
                onChange={e => handleOTPChange(i, e.target.value)}
                onKeyDown={e => { if (e.key === 'Backspace' && !digit && i > 0) otpRefs.current[i - 1]?.focus() }}
                style={{
                  width: 48, height: 56, textAlign: 'center', fontSize: 24, fontWeight: 700,
                  border: '2px solid var(--color-border)', borderRadius: 12,
                  transition: 'border 0.2s',
                }}
                maxLength={1}
              />
            ))}
          </div>
          <button onClick={handleOTPSubmit} className="btn-primary" disabled={loading || otp.some(d => !d)} style={{ width: '100%', padding: '14px', fontSize: 16, marginBottom: 16 }}>
            {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : 'Verifikasi'}
          </button>
          <button onClick={() => { if (otpCooldown > 0) return; setOtpCooldown(30); showToast('OTP dikirim ulang', 'info') }} style={{
            background: 'none', border: 'none', color: otpCooldown > 0 ? 'var(--color-text-light)' : 'var(--color-primary)',
            fontSize: 14, fontWeight: 500, cursor: otpCooldown > 0 ? 'not-allowed' : 'pointer',
          }}>
            {otpCooldown > 0 ? `Kirim Ulang OTP (${otpCooldown}s)` : 'Kirim Ulang OTP'}
          </button>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      <div style={{
        flex: 1, position: 'relative', overflow: 'hidden',
        backgroundImage: 'url(https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200)',
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} className="auth-left">
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(15,37,64,0.85), rgba(42,92,142,0.75))',
          display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          padding: 48, color: '#fff', textAlign: 'center',
        }}>
          <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Nestara</Link>
          <p style={{ fontSize: 18, opacity: 0.8, maxWidth: 400, lineHeight: 1.7 }}>Gabung dan temukan penginapan impianmu</p>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', background: '#fff', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <h1 style={{ fontSize: 28, marginBottom: 8 }}>Buat Akun Nestara</h1>
          <p style={{ color: 'var(--color-text-mid)', marginBottom: 32 }}>Gabung dan temukan penginapan impianmu</p>

          <form onSubmit={handleRegister}>
            {[
              { key: 'name', label: 'Nama Lengkap', type: 'text', placeholder: 'Nama sesuai KTP' },
              { key: 'email', label: 'Email', type: 'email', placeholder: 'email@contoh.com' },
              { key: 'phone', label: 'Nomor HP', type: 'tel', placeholder: '08xxxxxxxxxx' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>{f.label}</label>
                <input type={f.type} value={formData[f.key]} onChange={e => set(f.key, e.target.value)}
                  placeholder={f.placeholder} className="input-field"
                  style={{ borderColor: errors[f.key] ? 'var(--color-danger)' : undefined }}
                />
                {errors[f.key] && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{errors[f.key]}</span>}
              </div>
            ))}

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPw ? 'text' : 'password'} value={formData.password} onChange={e => set('password', e.target.value)}
                  placeholder="Minimal 6 karakter" className="input-field" style={{ paddingRight: 48, borderColor: errors.password ? 'var(--color-danger)' : undefined }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)',
                }}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {formData.password && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ width: pwStrength.width, height: '100%', background: pwStrength.color, transition: 'all 0.3s' }} />
                  </div>
                  <span style={{ fontSize: 12, color: pwStrength.color, fontWeight: 500 }}>{pwStrength.label}</span>
                </div>
              )}
              {errors.password && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{errors.password}</span>}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Konfirmasi Password</label>
              <input type="password" value={formData.confirmPassword} onChange={e => set('confirmPassword', e.target.value)}
                placeholder="Ulangi password" className="input-field"
                style={{ borderColor: errors.confirmPassword ? 'var(--color-danger)' : undefined }}
              />
              {errors.confirmPassword && <span style={{ fontSize: 12, color: 'var(--color-danger)' }}>{errors.confirmPassword}</span>}
            </div>

            <div style={{ marginBottom: 8 }}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                <input type="checkbox" checked={agreeTerms} onChange={e => { setAgreeTerms(e.target.checked); setErrors(prev => ({ ...prev, terms: '' })) }}
                  style={{ accentColor: 'var(--color-primary)', marginTop: 2 }} />
                <span>Saya setuju dengan <Link to="#" style={{ color: 'var(--color-primary)' }}>Syarat & Ketentuan</Link></span>
              </label>
              {errors.terms && <span style={{ fontSize: 12, color: 'var(--color-danger)', marginLeft: 24 }}>{errors.terms}</span>}
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, cursor: 'pointer' }}>
                <input type="checkbox" checked={agreePromo} onChange={e => setAgreePromo(e.target.checked)}
                  style={{ accentColor: 'var(--color-primary)', marginTop: 2 }} />
                <span>Saya mau menerima promo dan penawaran eksklusif</span>
              </label>
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: 16 }}>
              {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : 'Daftar Sekarang'}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '24px 0', color: 'var(--color-text-light)', fontSize: 13 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
            atau daftar dengan
            <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            {['Google', 'Facebook'].map(p => (
              <button key={p} onClick={() => { setLoading(true); setTimeout(() => { login(); showToast(`Berhasil masuk dengan ${p}!`, 'success'); navigate('/dashboard'); setLoading(false) }, 1500) }} style={{
                flex: 1, padding: '12px', borderRadius: 8, border: '1px solid var(--color-border)',
                background: '#fff', fontSize: 14, fontWeight: 500, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                {p === 'Google' ? '🔵' : '🔷'} {p}
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: 'var(--color-text-mid)' }}>
            Sudah punya akun? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Masuk</Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 768px) { .auth-left { display: none !important; } }
      `}</style>
    </div>
  )
}
