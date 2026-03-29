import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/shared/Toast'
import PropertyCard from '../../components/cards/PropertyCard'
import { PROPERTIES } from '../../data/mockData'
import { Heart, Search } from 'lucide-react'

export default function WishlistPage() {
  const { wishlist } = useApp()
  const wishlistedProperties = PROPERTIES.filter(p => wishlist.includes(p.id))

  return (
    <div>
      <h1 style={{ fontSize: 28, marginBottom: 24 }}>Properti Favorit Saya</h1>

      {wishlistedProperties.length > 0 ? (
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {wishlistedProperties.map(p => <PropertyCard key={p.id} property={p} />)}
        </div>
      ) : (
        <div style={{
          background: '#fff', borderRadius: 16, padding: 60, textAlign: 'center',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <Heart size={48} style={{ color: 'var(--color-text-light)', marginBottom: 16 }} />
          <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Belum ada properti favorit</h3>
          <p style={{ color: 'var(--color-text-mid)', marginBottom: 24, fontSize: 14 }}>
            Simpan properti yang kamu suka dengan menekan tombol ❤️
          </p>
          <Link to="/search" className="btn-primary">
            <Search size={16} /> Jelajahi Properti
          </Link>
        </div>
      )}
    </div>
  )
}
