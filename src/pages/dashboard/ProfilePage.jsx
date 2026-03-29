import { useState, useRef } from 'react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'
import { Camera, Eye, EyeOff } from 'lucide-react'

export default function ProfilePage() {
  const { user, setUser } = useApp()
  const { showToast } = useToast()
  const fileRef = useRef(null)

  const [formData, setFormData] = useState({
    name: user.name, email: user.email, phone: user.phone,
    birthDate: '1995-05-15', gender: 'Laki-laki', nationality: 'Indonesia',
  })
  const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(user.avatar)
  const [notifs, setNotifs] = useState({
    emailBooking: true, emailReminder: true, emailPromo: false,
    waBooking: true, waReminder: true,
  })

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setAvatarPreview(url)
    }
  }

  const handleSaveProfile = () => {
    setUser(prev => ({ ...prev, name: formData.name, email: formData.email, phone: formData.phone }))
    showToast('Profil berhasil diperbarui!', 'success')
  }

  const handleChangePassword = () => {
    if (!passwords.old || !passwords.new || !passwords.confirm) {
      showToast('Isi semua field password', 'error'); return
    }
    if (passwords.new !== passwords.confirm) {
      showToast('Password baru tidak cocok', 'error'); return
    }
    if (passwords.new.length < 6) {
      showToast('Password minimal 6 karakter', 'error'); return
    }
    showToast('Password berhasil diubah!', 'success')
    setPasswords({ old: '', new: '', confirm: '' })
  }

  const getPasswordStrength = (pw) => {
    if (!pw) return null
    if (pw.length < 6) return { label: 'Lemah', color: '#E84855', width: '33%' }
    if (pw.length < 10 || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) return { label: 'Sedang', color: '#E8A838', width: '66%' }
    return { label: 'Kuat', color: '#0D9B5C', width: '100%' }
  }

  const pwStrength = getPasswordStrength(passwords.new)

  return (
    <div>
      <h1 style={{ fontSize: 28, marginBottom: 32 }}>Profil Saya</h1>

      {/* Avatar */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: 32, marginBottom: 24,
        boxShadow: 'var(--shadow-sm)', textAlign: 'center',
      }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
          <img src={avatarPreview} alt="" style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover' }} />
          <button onClick={() => fileRef.current?.click()} style={{
            position: 'absolute', bottom: 0, right: 0, width: 32, height: 32,
            borderRadius: '50%', background: 'var(--color-primary)', color: '#fff',
            border: '3px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <Camera size={14} />
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
        </div>
        <div style={{ fontWeight: 600, fontSize: 18 }}>{formData.name}</div>
        <div style={{ fontSize: 13, color: 'var(--color-text-light)' }}>{formData.email}</div>
      </div>

      {/* Personal Data */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: 'var(--shadow-sm)' }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Data Diri</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Nama Lengkap</label>
            <input type="text" value={formData.name} onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              Email <span style={{ fontSize: 11, color: 'var(--color-accent)' }}>✅ Terverifikasi</span>
            </label>
            <input type="email" value={formData.email} onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Nomor HP</label>
            <input type="tel" value={formData.phone} onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Tanggal Lahir</label>
            <input type="date" value={formData.birthDate} onChange={e => setFormData(prev => ({ ...prev, birthDate: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Jenis Kelamin</label>
            <select value={formData.gender} onChange={e => setFormData(prev => ({ ...prev, gender: e.target.value }))} className="input-field">
              <option>Laki-laki</option><option>Perempuan</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Kewarganegaraan</label>
            <select value={formData.nationality} onChange={e => setFormData(prev => ({ ...prev, nationality: e.target.value }))} className="input-field">
              <option>Indonesia</option><option>Malaysia</option><option>Singapore</option><option>Lainnya</option>
            </select>
          </div>
        </div>
        <button onClick={handleSaveProfile} className="btn-primary" style={{ marginTop: 24 }}>Simpan Perubahan</button>
      </div>

      {/* Change Password */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: 'var(--shadow-sm)' }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Ubah Password</h2>
        <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Password Lama</label>
            <input type="password" value={passwords.old} onChange={e => setPasswords(prev => ({ ...prev, old: e.target.value }))} className="input-field" />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Password Baru</label>
            <div style={{ position: 'relative' }}>
              <input type={showPw ? 'text' : 'password'} value={passwords.new} onChange={e => setPasswords(prev => ({ ...prev, new: e.target.value }))} className="input-field" style={{ paddingRight: 48 }} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)',
              }}>
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {pwStrength && (
              <div style={{ marginTop: 6 }}>
                <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ width: pwStrength.width, height: '100%', background: pwStrength.color, transition: 'all 0.3s' }} />
                </div>
                <span style={{ fontSize: 12, color: pwStrength.color, fontWeight: 500 }}>{pwStrength.label}</span>
              </div>
            )}
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Konfirmasi Password Baru</label>
            <input type="password" value={passwords.confirm} onChange={e => setPasswords(prev => ({ ...prev, confirm: e.target.value }))} className="input-field" />
          </div>
          <button onClick={handleChangePassword} className="btn-outline">Ubah Password</button>
        </div>
      </div>

      {/* Notification Preferences */}
      <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: 'var(--shadow-sm)' }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 24 }}>Preferensi Notifikasi</h2>
        {[
          { key: 'emailBooking', label: 'Email: Konfirmasi booking' },
          { key: 'emailReminder', label: 'Email: Pengingat check-in' },
          { key: 'emailPromo', label: 'Email: Promo & penawaran' },
          { key: 'waBooking', label: 'WhatsApp: Konfirmasi booking' },
          { key: 'waReminder', label: 'WhatsApp: Pengingat check-in' },
        ].map(n => (
          <div key={n.key} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 0', borderBottom: '1px solid var(--color-border)',
          }}>
            <span style={{ fontSize: 14 }}>{n.label}</span>
            <label style={{ position: 'relative', width: 44, height: 24, cursor: 'pointer' }}>
              <input type="checkbox" checked={notifs[n.key]}
                onChange={e => setNotifs(prev => ({ ...prev, [n.key]: e.target.checked }))}
                style={{ opacity: 0, width: 0, height: 0 }}
              />
              <span style={{
                position: 'absolute', inset: 0, borderRadius: 12,
                background: notifs[n.key] ? 'var(--color-primary)' : 'var(--color-border)',
                transition: 'all 0.3s',
              }}>
                <span style={{
                  position: 'absolute', top: 2, left: notifs[n.key] ? 22 : 2,
                  width: 20, height: 20, borderRadius: '50%', background: '#fff',
                  transition: 'all 0.3s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
                }} />
              </span>
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
