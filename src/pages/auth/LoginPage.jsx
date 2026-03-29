import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'

export default function LoginPage() {
  const { login } = useApp()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(email, password)
      showToast('Berhasil masuk!', 'success')
      navigate(from)
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Email atau password salah')
      setShake(true)
      setTimeout(() => setShake(false), 500)
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = (provider) => {
    setLoading(true)
    setTimeout(() => {
      login()
      showToast(`Berhasil masuk dengan ${provider}!`, 'success')
      navigate(from)
      setLoading(false)
    }, 1500)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left - Image */}
      <div style={{
        flex: 1, position: 'relative', overflow: 'hidden',
        backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200)',
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} className="auth-left">
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(15,37,64,0.85), rgba(26,60,94,0.75))',
          display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          padding: 48, color: '#fff', textAlign: 'center',
        }}>
          <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Nestara</Link>
          <p style={{ fontSize: 18, opacity: 0.8, maxWidth: 400, lineHeight: 1.7 }}>
            Temukan penginapan impianmu di seluruh Indonesia
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '40px 20px', background: '#fff',
      }}>
        <div style={{ width: '100%', maxWidth: 420 }} className={shake ? 'shake' : ''}>
          <h1 style={{ fontSize: 28, marginBottom: 8 }}>Selamat Datang Kembali</h1>
          <p style={{ color: 'var(--color-text-mid)', marginBottom: 32 }}>Masuk untuk melanjutkan perjalananmu</p>

          {/* Dev info */}
          <div style={{ background: '#E8F0FE', padding: '10px 14px', borderRadius: 8, fontSize: 12, marginBottom: 24, color: 'var(--color-primary)' }}>
            <strong>Test Account:</strong> andi@email.com / password123
          </div>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Email</label>
              <input type="email" value={email} onChange={e => { setEmail(e.target.value); setError('') }} placeholder="Email kamu"
                className="input-field" required />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPw ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="Password kamu" className="input-field" required style={{ paddingRight: 48 }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)',
                }}>
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ textAlign: 'right', marginBottom: 20 }}>
              <Link to="/forgot-password" style={{ fontSize: 13, color: 'var(--color-primary)', fontWeight: 500 }}>Lupa Password?</Link>
            </div>

            {error && <p style={{ color: 'var(--color-danger)', fontSize: 13, marginBottom: 12, fontWeight: 500 }}>{error}</p>}

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: 16 }}>
              {loading ? <Loader2 size={20} className="spin" style={{ animation: 'spin 1s linear infinite' }} /> : 'Masuk'}
            </button>
          </form>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 16, margin: '24px 0',
            color: 'var(--color-text-light)', fontSize: 13,
          }}>
            <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
            atau masuk dengan
            <div style={{ flex: 1, height: 1, background: 'var(--color-border)' }} />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => handleSocialLogin('Google')} style={{
              flex: 1, padding: '12px', borderRadius: 8, border: '1px solid var(--color-border)',
              background: '#fff', fontSize: 14, fontWeight: 500, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              <span style={{ fontSize: 18 }}>🔵</span> Google
            </button>
            <button onClick={() => handleSocialLogin('Facebook')} style={{
              flex: 1, padding: '12px', borderRadius: 8, border: '1px solid var(--color-border)',
              background: '#fff', fontSize: 14, fontWeight: 500, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              <span style={{ fontSize: 18 }}>🔷</span> Facebook
            </button>
          </div>

          <p style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: 'var(--color-text-mid)' }}>
            Belum punya akun? <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Daftar sekarang</Link>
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
