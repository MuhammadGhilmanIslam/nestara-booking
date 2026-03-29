import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MapPin, Star, Wifi, Car, Coffee, Wind, UtensilsCrossed, Waves } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../shared/Toast'
import { formatRupiah, getRatingLabel } from '../../utils/format'

const amenityIcons = {
  'WiFi Gratis': Wifi, 'Parkir Gratis': Car, 'Sarapan': Coffee,
  'AC': Wind, 'Restaurant': UtensilsCrossed, 'Kolam Renang': Waves,
}

export default function PropertyCard({ property, variant = 'grid' }) {
  const navigate = useNavigate()
  const { isLoggedIn, wishlist, toggleWishlist } = useApp()
  const { showToast } = useToast()
  const [isHovered, setIsHovered] = useState(false)
  const [wishAnim, setWishAnim] = useState(false)

  const isWishlisted = wishlist.includes(property.id)
  const ratingInfo = getRatingLabel(property.avgRating)

  const handleWishlist = (e) => {
    e.stopPropagation()
    if (!isLoggedIn) {
      showToast('Login dulu untuk menyimpan favorit', 'error')
      navigate('/login')
      return
    }
    toggleWishlist(property.id)
    setWishAnim(true)
    setTimeout(() => setWishAnim(false), 300)
    showToast(isWishlisted ? 'Dihapus dari favorit' : 'Tersimpan ke favorit!', 'success')
  }

  const badgeColors = {
    'Favorit Tamu': { bg: 'var(--color-secondary)', color: 'var(--color-primary-dark)' },
    'Promo': { bg: 'var(--color-danger)', color: '#fff' },
    'Baru': { bg: 'var(--color-accent)', color: '#fff' },
  }

  if (variant === 'list') {
    return (
      <div style={{
        display: 'flex', background: '#fff', borderRadius: 16,
        overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
        transition: 'all 0.3s ease', cursor: 'pointer',
        transform: isHovered ? 'translateY(-2px)' : 'none',
        boxShadow: isHovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => navigate(`/property/${property.slug}`)}
      >
        <div style={{ width: 280, minHeight: 200, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
          <img src={property.images[0]} alt={property.name} style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.4s ease',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }} />
          {property.badge && (
            <span style={{
              position: 'absolute', top: 12, left: 12,
              padding: '4px 10px', borderRadius: 20,
              fontSize: 12, fontWeight: 600,
              ...badgeColors[property.badge],
            }}>{property.badge}</span>
          )}
          <button onClick={handleWishlist} style={{
            position: 'absolute', top: 12, right: 12,
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.9)', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'all 0.2s',
            animation: wishAnim ? 'pop 0.3s ease' : 'none',
          }}>
            <Heart size={18} fill={isWishlisted ? '#E84855' : 'none'} color={isWishlisted ? '#E84855' : '#666'} />
          </button>
        </div>
        <div style={{ flex: 1, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 600, fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 4 }}>{property.name}</h3>
                <div style={{ fontSize: 13, color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {property.category} · {'★'.repeat(property.starRating)}
                </div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: ratingInfo.color + '15', padding: '4px 10px', borderRadius: 8,
              }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: ratingInfo.color }}>{property.avgRating}</span>
                <span style={{ fontSize: 12, color: ratingInfo.color }}>{ratingInfo.text}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-text-mid)', fontSize: 13, marginTop: 8 }}>
              <MapPin size={14} /> {property.address}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
              {property.amenities.slice(0, 4).map(a => {
                const Icon = amenityIcons[a]
                return (
                  <span key={a} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--color-text-mid)' }}>
                    {Icon ? <Icon size={14} /> : null} {a}
                  </span>
                )
              })}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
            <div>
              <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-primary)' }}>{formatRupiah(property.basePrice)}</span>
              <span style={{ fontSize: 13, color: 'var(--color-text-light)' }}> /malam</span>
            </div>
            <button className="btn-primary" onClick={(e) => { e.stopPropagation(); navigate(`/property/${property.slug}`) }}>
              Lihat Detail
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      background: '#fff', borderRadius: 16, overflow: 'hidden',
      boxShadow: isHovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transition: 'all 0.3s ease', cursor: 'pointer',
      transform: isHovered ? 'translateY(-4px)' : 'none',
    }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/property/${property.slug}`)}
    >
      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        <img src={property.images[0]} alt={property.name} style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transition: 'transform 0.4s ease',
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        }} />
        {property.badge && (
          <span style={{
            position: 'absolute', top: 12, left: 12,
            padding: '4px 10px', borderRadius: 20,
            fontSize: 12, fontWeight: 600,
            ...badgeColors[property.badge],
          }}>{property.badge}</span>
        )}
        <button onClick={handleWishlist} style={{
          position: 'absolute', top: 12, right: 12,
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.9)', border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', transition: 'all 0.2s',
          animation: wishAnim ? 'pop 0.3s ease' : 'none',
        }}>
          <Heart size={18} fill={isWishlisted ? '#E84855' : 'none'} color={isWishlisted ? '#E84855' : '#666'} />
        </button>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.3 }}>{property.name}</h3>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0,
            background: ratingInfo.color + '15', padding: '2px 8px', borderRadius: 6,
          }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: ratingInfo.color }}>{property.avgRating}</span>
          </div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--color-text-light)', marginBottom: 4 }}>
          {property.category} · {'★'.repeat(property.starRating)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-text-mid)', fontSize: 13, marginBottom: 12 }}>
          <MapPin size={13} /> {property.city}
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
          {property.amenities.slice(0, 3).map(a => {
            const Icon = amenityIcons[a]
            return (
              <span key={a} style={{
                display: 'flex', alignItems: 'center', gap: 3,
                fontSize: 11, color: 'var(--color-text-mid)',
                background: 'var(--color-bg)', padding: '3px 8px', borderRadius: 20,
              }}>
                {Icon ? <Icon size={12} /> : null} {a}
              </span>
            )
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-border)', paddingTop: 12 }}>
          <div>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>{formatRupiah(property.basePrice)}</span>
            <span style={{ fontSize: 12, color: 'var(--color-text-light)' }}> /malam</span>
          </div>
          <button className="btn-primary" style={{ padding: '8px 16px', fontSize: 13 }}
            onClick={e => { e.stopPropagation(); navigate(`/property/${property.slug}`) }}>
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  )
}
