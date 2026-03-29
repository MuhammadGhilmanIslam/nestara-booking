import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Calendar, Users, Minus, Plus } from 'lucide-react'
import { CITIES } from '../../data/mockData'
import { getTodayStr, getTomorrowStr } from '../../utils/format'

export default function SearchBar({ variant = 'hero', initialValues = {}, onSearch }) {
  const navigate = useNavigate()
  const [city, setCity] = useState(initialValues.city || '')
  const [checkIn, setCheckIn] = useState(initialValues.checkIn || '')
  const [checkOut, setCheckOut] = useState(initialValues.checkOut || '')
  const [adults, setAdults] = useState(initialValues.adults || 2)
  const [children, setChildren] = useState(initialValues.children || 0)
  const [showCities, setShowCities] = useState(false)
  const [showGuests, setShowGuests] = useState(false)
  const [shakeCity, setShakeCity] = useState(false)
  const [cityError, setCityError] = useState('')

  const cityRef = useRef(null)
  const guestRef = useRef(null)
  const checkOutRef = useRef(null)

  const filteredCities = city.trim()
    ? CITIES.filter(c => c.name.toLowerCase().includes(city.toLowerCase()))
    : CITIES

  useEffect(() => {
    const handleClick = (e) => {
      if (cityRef.current && !cityRef.current.contains(e.target)) setShowCities(false)
      if (guestRef.current && !guestRef.current.contains(e.target)) setShowGuests(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSearch = () => {
    if (!city.trim()) {
      setShakeCity(true)
      setCityError('Masukkan kota tujuan')
      setTimeout(() => { setShakeCity(false); setCityError('') }, 1000)
      return
    }
    const params = new URLSearchParams()
    const matchedCity = CITIES.find(c => c.name.toLowerCase() === city.toLowerCase())
    if (matchedCity) params.set('city', matchedCity.slug)
    else params.set('city', city.toLowerCase())
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    params.set('adults', adults)
    params.set('children', children)
    if (onSearch) onSearch(params)
    navigate(`/search?${params.toString()}`)
  }

  const isHero = variant === 'hero'

  return (
    <div style={{
      background: isHero ? 'rgba(255,255,255,0.95)' : '#fff',
      backdropFilter: isHero ? 'blur(16px)' : 'none',
      borderRadius: isHero ? 20 : 12,
      padding: isHero ? '20px 24px' : '12px 16px',
      boxShadow: isHero ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      display: 'flex', alignItems: 'flex-end',
      gap: isHero ? 12 : 8,
      flexWrap: 'wrap',
      border: isHero ? 'none' : '1px solid var(--color-border)',
    }}>
      {/* City */}
      <div ref={cityRef} style={{ flex: isHero ? 2 : 1, minWidth: 160, position: 'relative' }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 4 }}>
          <MapPin size={12} style={{ display: 'inline', verticalAlign: -2 }} /> Destinasi
        </label>
        <input
          type="text" value={city} placeholder="Mau ke mana?"
          onChange={(e) => { setCity(e.target.value); setShowCities(true); setCityError('') }}
          onFocus={() => setShowCities(true)}
          className={shakeCity ? 'shake' : ''}
          style={{
            width: '100%', padding: '10px 12px', borderRadius: 8,
            border: cityError ? '2px solid var(--color-danger)' : '2px solid var(--color-border)',
            fontSize: 14, transition: 'border 0.2s',
          }}
        />
        {cityError && <span style={{ fontSize: 11, color: 'var(--color-danger)', marginTop: 2, display: 'block' }}>{cityError}</span>}
        {showCities && filteredCities.length > 0 && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4,
            background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-lg)',
            zIndex: 100, maxHeight: 240, overflowY: 'auto',
            animation: 'slideDown 0.2s ease',
          }}>
            {filteredCities.map(c => (
              <div key={c.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', cursor: 'pointer', fontSize: 14,
                transition: 'background 0.15s',
              }}
                onClick={() => { setCity(c.name); setShowCities(false) }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                <MapPin size={16} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 500 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{c.propertyCount} properti</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Check-in */}
      <div style={{ flex: 1, minWidth: 130 }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 4 }}>
          <Calendar size={12} style={{ display: 'inline', verticalAlign: -2 }} /> Check-in
        </label>
        <input
          type="date" value={checkIn} min={getTodayStr()}
          onChange={(e) => { setCheckIn(e.target.value); if (checkOutRef.current) checkOutRef.current.focus() }}
          style={{
            width: '100%', padding: '10px 12px', borderRadius: 8,
            border: '2px solid var(--color-border)', fontSize: 14,
          }}
        />
      </div>

      {/* Check-out */}
      <div style={{ flex: 1, minWidth: 130 }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 4 }}>
          <Calendar size={12} style={{ display: 'inline', verticalAlign: -2 }} /> Check-out
        </label>
        <input
          ref={checkOutRef}
          type="date" value={checkOut}
          min={checkIn ? new Date(new Date(checkIn).getTime() + 86400000).toISOString().slice(0, 10) : getTomorrowStr()}
          onChange={(e) => setCheckOut(e.target.value)}
          style={{
            width: '100%', padding: '10px 12px', borderRadius: 8,
            border: '2px solid var(--color-border)', fontSize: 14,
          }}
        />
      </div>

      {/* Guests */}
      <div ref={guestRef} style={{ flex: 1, minWidth: 140, position: 'relative' }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-mid)', display: 'block', marginBottom: 4 }}>
          <Users size={12} style={{ display: 'inline', verticalAlign: -2 }} /> Tamu
        </label>
        <button onClick={() => setShowGuests(!showGuests)} style={{
          width: '100%', padding: '10px 12px', borderRadius: 8,
          border: '2px solid var(--color-border)', fontSize: 14,
          background: '#fff', textAlign: 'left', cursor: 'pointer',
          color: 'var(--color-text-dark)',
        }}>
          {adults} Dewasa, {children} Anak
        </button>
        {showGuests && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4,
            background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow-lg)',
            padding: 16, zIndex: 100, animation: 'slideDown 0.2s ease',
          }}>
            {[
              { label: 'Dewasa', sub: '14+ tahun', value: adults, set: setAdults, min: 1 },
              { label: 'Anak-anak', sub: '2-13 tahun', value: children, set: setChildren, min: 0 },
            ].map(item => (
              <div key={item.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 0', borderBottom: '1px solid var(--color-border)',
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-light)' }}>{item.sub}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button onClick={() => item.set(Math.max(item.min, item.value - 1))} style={{
                    width: 32, height: 32, borderRadius: '50%', border: '2px solid var(--color-border)',
                    background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: item.value <= item.min ? 'var(--color-text-light)' : 'var(--color-primary)',
                  }}>
                    <Minus size={14} />
                  </button>
                  <span style={{ fontWeight: 600, fontSize: 16, width: 20, textAlign: 'center' }}>{item.value}</span>
                  <button onClick={() => { if (adults + children < 10) item.set(item.value + 1) }} style={{
                    width: 32, height: 32, borderRadius: '50%', border: '2px solid var(--color-border)',
                    background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'var(--color-primary)',
                  }}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))}
            <button onClick={() => setShowGuests(false)} className="btn-primary" style={{ width: '100%', marginTop: 12, padding: '8px 16px', fontSize: 13 }}>
              Selesai
            </button>
          </div>
        )}
      </div>

      {/* Search Button */}
      <button onClick={handleSearch} className="btn-secondary" style={{
        padding: isHero ? '12px 28px' : '10px 20px',
        fontSize: isHero ? 15 : 14, borderRadius: isHero ? 12 : 8,
        flexShrink: 0,
      }}>
        <Search size={18} /> Cari
      </button>
    </div>
  )
}
