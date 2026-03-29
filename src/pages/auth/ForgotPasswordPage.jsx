import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Loader2, Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1500)
  }

  const handleResend = () => {
    if (cooldown > 0) return
    setCooldown(60)
    const interval = setInterval(() => {
      setCooldown(prev => { if (prev <= 1) { clearInterval(interval); return 0 } return prev - 1 })
    }, 1000)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)', padding: 20 }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 48, maxWidth: 440, width: '100%', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
        {!sent ? (
          <>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
            <h1 style={{ fontSize: 24, marginBottom: 8 }}>Lupa Password?</h1>
            <p style={{ color: 'var(--color-text-mid)', marginBottom: 32, fontSize: 14 }}>Masukkan email untuk menerima link reset password</p>
            <form onSubmit={handleSubmit}>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email kamu"
                className="input-field" required style={{ marginBottom: 16, textAlign: 'left' }} />
              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '14px', fontSize: 16 }}>
                {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : 'Kirim Link Reset'}
              </button>
            </form>
            <Link to="/login" style={{ display: 'inline-block', marginTop: 24, fontSize: 14, color: 'var(--color-primary)', fontWeight: 500 }}>Kembali ke Login</Link>
          </>
        ) : (
          <>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#E8F8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Mail size={36} style={{ color: 'var(--color-accent)' }} />
            </div>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>Link Reset Password Telah Dikirim!</h2>
            <p style={{ color: 'var(--color-text-mid)', marginBottom: 24, fontSize: 14 }}>Periksa inbox email <strong>{email}</strong></p>
            <p style={{ color: 'var(--color-text-light)', fontSize: 13, marginBottom: 16 }}>Tidak menerima email?</p>
            <button onClick={handleResend} style={{
              background: 'none', border: 'none', fontSize: 14, fontWeight: 600,
              color: cooldown > 0 ? 'var(--color-text-light)' : 'var(--color-primary)',
              cursor: cooldown > 0 ? 'not-allowed' : 'pointer',
            }}>
              {cooldown > 0 ? `Kirim Ulang (${cooldown}s)` : 'Kirim Ulang'}
            </button>
            <div style={{ marginTop: 32 }}>
              <Link to="/login" className="btn-outline">Kembali ke Login</Link>
            </div>
          </>
        )}
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
