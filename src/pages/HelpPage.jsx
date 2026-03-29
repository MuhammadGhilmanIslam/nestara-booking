import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'

const faqs = [
  { q: 'Bagaimana cara memesan penginapan di Nestara?', a: 'Cari properti yang kamu inginkan, pilih tanggal dan kamar, isi data tamu, pilih metode pembayaran, dan selesaikan pembayaran. Voucher booking akan langsung terkirim ke email dan WhatsApp.' },
  { q: 'Apa saja metode pembayaran yang tersedia?', a: 'Kami menerima Transfer Bank (BCA, Mandiri, BNI, BRI), Dompet Digital (GoPay, OVO, DANA, ShopeePay), Kartu Kredit/Debit (Visa, Mastercard), dan bayar di tempat untuk properti tertentu.' },
  { q: 'Bagaimana kebijakan pembatalan?', a: 'Kebijakan pembatalan berbeda-beda untuk setiap properti. Ada 3 tipe: Free Cancellation (bisa batal gratis hingga 24 jam sebelum check-in), Moderate (batal gratis 3 hari sebelum), dan Strict (tidak bisa refund).' },
  { q: 'Apakah data saya aman?', a: 'Ya, Nestara menggunakan enkripsi SSL dan mengikuti standar keamanan data internasional. Data pribadi dan pembayaran kamu terlindungi sepenuhnya.' },
  { q: 'Bagaimana cara menghubungi customer service?', a: 'Kamu bisa menghubungi kami via WhatsApp di +62 812-3456-7890, email di support@nestara.id, atau melalui form kontak di halaman Hubungi Kami. Tim kami tersedia 24/7.' },
]

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div><Navbar />
      <div style={{ paddingTop: 100 }}>
        <div className="container" style={{ maxWidth: 700, paddingBottom: 80 }}>
          <h1 style={{ fontSize: 36, marginBottom: 16, textAlign: 'center' }}>Pusat Bantuan</h1>
          <p style={{ color: 'var(--color-text-mid)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
            Pertanyaan yang sering ditanyakan
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 40 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 12, overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
              }}>
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)} style={{
                  width: '100%', padding: '16px 20px', border: 'none', background: 'none',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  fontSize: 15, fontWeight: 600, cursor: 'pointer', textAlign: 'left',
                }}>
                  {faq.q}
                  {openIndex === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {openIndex === i && (
                  <div style={{
                    padding: '0 20px 16px', fontSize: 14, color: 'var(--color-text-mid)',
                    lineHeight: 1.7, animation: 'slideDown 0.2s ease',
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', background: '#fff', borderRadius: 16, padding: 40, boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Masih butuh bantuan?</h3>
            <p style={{ color: 'var(--color-text-mid)', marginBottom: 20, fontSize: 14 }}>Tim kami siap membantu 24/7</p>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener" className="btn-primary" style={{ display: 'inline-flex' }}>
              <MessageCircle size={18} /> Chat dengan Kami
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
