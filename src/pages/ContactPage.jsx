import { useState } from 'react'
import { Mail, Phone, Clock, MapPin } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'
import { useToast } from '../components/shared/Toast'

export default function ContactPage() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    showToast('Pesan berhasil dikirim! Tim kami akan menghubungi Anda segera.', 'success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div><Navbar />
      <div style={{ paddingTop: 100 }}>
        <div className="container" style={{ maxWidth: 900, paddingBottom: 80 }}>
          <h1 style={{ fontSize: 36, marginBottom: 16, textAlign: 'center' }}>Hubungi Kami</h1>
          <p style={{ color: 'var(--color-text-mid)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
            Ada pertanyaan atau saran? Kami senang mendengar dari Anda
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 32 }}>
                {[
                  { icon: <Mail size={20} />, label: 'Email', value: 'support@nestara.id' },
                  { icon: <Phone size={20} />, label: 'WhatsApp', value: '+62 812-3456-7890' },
                  { icon: <Clock size={20} />, label: 'Jam Operasional', value: 'Senin - Minggu, 24 jam' },
                  { icon: <MapPin size={20} />, label: 'Kantor', value: 'Jakarta, Indonesia' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10, background: 'var(--color-primary)10',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--color-primary)', flexShrink: 0,
                    }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{item.label}</div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Nama</label>
                <input type="text" value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} className="input-field" required />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Email</label>
                <input type="email" value={form.email} onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))} className="input-field" required />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Subjek</label>
                <input type="text" value={form.subject} onChange={e => setForm(prev => ({ ...prev, subject: e.target.value }))} className="input-field" required />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 6 }}>Pesan</label>
                <textarea value={form.message} onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))} className="input-field" rows={4} required />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px' }}>Kirim Pesan</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
