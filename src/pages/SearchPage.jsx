import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Grid3X3, List, X } from 'lucide-react'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'
import SearchBar from '../components/search/SearchBar'
import PropertyCard from '../components/cards/PropertyCard'
import { PropertyCardSkeleton } from '../components/shared/Skeleton'
import { PROPERTIES, CITIES } from '../data/mockData'
import { formatRupiah } from '../utils/format'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const cityParam = searchParams.get('city') || ''
  const categoryParam = searchParams.get('category') || ''

  const [filters, setFilters] = useState({
    minPrice: 0, maxPrice: 5000000,
    starRatings: [], amenities: [], minRating: 0, propertyTypes: [],
    sortBy: 'relevance',
  })
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const t = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(t)
  }, [filters, cityParam, categoryParam])

  const cityObj = CITIES.find(c => c.slug === cityParam)
  const cityName = cityObj ? cityObj.name : cityParam || 'Semua Kota'

  let filteredProperties = PROPERTIES.filter(p => {
    if (cityParam && p.city.toLowerCase() !== (cityObj?.name || cityParam).toLowerCase()) return false
    if (p.basePrice < filters.minPrice || p.basePrice > filters.maxPrice) return false
    if (filters.starRatings.length > 0 && !filters.starRatings.includes(p.starRating)) return false
    if (filters.minRating > 0 && p.avgRating < filters.minRating) return false
    if (filters.amenities.length > 0 && !filters.amenities.every(a => p.amenities.includes(a))) return false
    return true
  })

  if (filters.sortBy === 'price_low') filteredProperties.sort((a, b) => a.basePrice - b.basePrice)
  else if (filters.sortBy === 'price_high') filteredProperties.sort((a, b) => b.basePrice - a.basePrice)
  else if (filters.sortBy === 'rating') filteredProperties.sort((a, b) => b.avgRating - a.avgRating)

  const resetFilters = () => setFilters({
    minPrice: 0, maxPrice: 5000000,
    starRatings: [], amenities: [], minRating: 0, propertyTypes: [],
    sortBy: 'relevance',
  })

  const toggleStar = (star) => {
    setFilters(prev => ({
      ...prev,
      starRatings: prev.starRatings.includes(star)
        ? prev.starRatings.filter(s => s !== star)
        : [...prev.starRatings, star]
    }))
  }

  const toggleAmenity = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const amenitiesList = ['WiFi Gratis', 'Kolam Renang', 'Parkir Gratis', 'AC', 'Sarapan', 'Dapur', 'Spa', 'Restaurant']

  const FilterSidebar = () => (
    <div style={{ width: '100%' }}>
      {/* Price */}
      <div style={{ marginBottom: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Harga per Malam</h4>
        <input type="range" min={0} max={5000000} step={50000}
          value={filters.maxPrice}
          onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
          style={{ width: '100%', accentColor: 'var(--color-primary)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--color-text-mid)', marginTop: 4 }}>
          <span>{formatRupiah(filters.minPrice)}</span>
          <span>{formatRupiah(filters.maxPrice)}</span>
        </div>
      </div>

      {/* Star Rating */}
      <div style={{ marginBottom: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Bintang Hotel</h4>
        {[5, 4, 3, 2, 1].map(star => (
          <label key={star} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '6px 0', cursor: 'pointer', fontSize: 14,
          }}>
            <input type="checkbox" checked={filters.starRatings.includes(star)}
              onChange={() => toggleStar(star)}
              style={{ accentColor: 'var(--color-primary)' }}
            />
            {'⭐'.repeat(star)} <span style={{ color: 'var(--color-text-mid)' }}>{star} Bintang</span>
          </label>
        ))}
      </div>

      {/* Amenities */}
      <div style={{ marginBottom: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Fasilitas</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {amenitiesList.map(a => (
            <label key={a} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 0', cursor: 'pointer', fontSize: 13,
            }}>
              <input type="checkbox" checked={filters.amenities.includes(a)}
                onChange={() => toggleAmenity(a)}
                style={{ accentColor: 'var(--color-primary)' }}
              />
              {a}
            </label>
          ))}
        </div>
      </div>

      {/* Guest Rating */}
      <div style={{ marginBottom: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Rating Tamu</h4>
        {[
          { label: 'Semua', value: 0 },
          { label: '9+ Luar Biasa', value: 9 },
          { label: '8+ Sangat Bagus', value: 8 },
          { label: '7+ Bagus', value: 7 },
        ].map(r => (
          <label key={r.value} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '6px 0', cursor: 'pointer', fontSize: 14,
          }}>
            <input type="radio" name="rating" checked={filters.minRating === r.value}
              onChange={() => setFilters(prev => ({ ...prev, minRating: r.value }))}
              style={{ accentColor: 'var(--color-primary)' }}
            />
            {r.label}
          </label>
        ))}
      </div>

      <button onClick={resetFilters} style={{
        width: '100%', padding: '10px', borderRadius: 8,
        border: '1px solid var(--color-border)', background: 'none',
        fontSize: 14, fontWeight: 500, color: 'var(--color-text-mid)',
        cursor: 'pointer', transition: 'all 0.2s',
      }}>
        Reset Semua Filter
      </button>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <Navbar />

      <div style={{ paddingTop: 88 }}>
        {/* Search Bar */}
        <div className="container" style={{ marginBottom: 24 }}>
          <SearchBar variant="compact" initialValues={{
            city: cityObj?.name || cityParam,
            checkIn: searchParams.get('checkIn') || '',
            checkOut: searchParams.get('checkOut') || '',
            adults: Number(searchParams.get('adults')) || 2,
            children: Number(searchParams.get('children')) || 0,
          }} />
        </div>

        <div className="container" style={{ display: 'flex', gap: 24, paddingBottom: 80 }}>
          {/* Desktop Sidebar */}
          <aside style={{
            width: 280, flexShrink: 0, background: '#fff',
            borderRadius: 16, padding: 24, height: 'fit-content',
            position: 'sticky', top: 96, boxShadow: 'var(--shadow-sm)',
          }} className="filter-sidebar">
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <main style={{ flex: 1 }}>
            {/* Sort bar */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 20, flexWrap: 'wrap', gap: 12,
            }}>
              <p style={{ fontSize: 14, color: 'var(--color-text-mid)' }}>
                Menampilkan <strong>{filteredProperties.length}</strong> properti{cityParam ? ` di ${cityName}` : ''}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => setIsFilterOpen(true)} className="mobile-filter-btn" style={{
                  display: 'none', padding: '8px 16px', borderRadius: 8,
                  border: '1px solid var(--color-border)', background: '#fff',
                  fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  alignItems: 'center', gap: 6,
                }}>
                  <SlidersHorizontal size={14} /> Filter
                </button>
                <div style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--color-border)' }}>
                  <button onClick={() => setViewMode('grid')} style={{
                    padding: '8px 10px', border: 'none', cursor: 'pointer',
                    background: viewMode === 'grid' ? 'var(--color-primary)' : '#fff',
                    color: viewMode === 'grid' ? '#fff' : 'var(--color-text-mid)',
                  }}><Grid3X3 size={16} /></button>
                  <button onClick={() => setViewMode('list')} style={{
                    padding: '8px 10px', border: 'none', cursor: 'pointer',
                    background: viewMode === 'list' ? 'var(--color-primary)' : '#fff',
                    color: viewMode === 'list' ? '#fff' : 'var(--color-text-mid)',
                  }}><List size={16} /></button>
                </div>
                <select value={filters.sortBy} onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
                  style={{
                    padding: '8px 12px', borderRadius: 8, border: '1px solid var(--color-border)',
                    fontSize: 13, background: '#fff', cursor: 'pointer',
                  }}>
                  <option value="relevance">Relevansi</option>
                  <option value="price_low">Harga Terendah</option>
                  <option value="price_high">Harga Tertinggi</option>
                  <option value="rating">Rating Tertinggi</option>
                </select>
              </div>
            </div>

            {/* Property List */}
            {isLoading ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(300px, 1fr))' : '1fr',
                gap: 20,
              }}>
                {[...Array(6)].map((_, i) => <PropertyCardSkeleton key={i} />)}
              </div>
            ) : filteredProperties.length > 0 ? (
              <div style={{
                display: viewMode === 'grid' ? 'grid' : 'flex',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                flexDirection: 'column',
                gap: 20,
              }}>
                {filteredProperties.map(p => <PropertyCard key={p.id} property={p} variant={viewMode} />)}
              </div>
            ) : (
              <div style={{
                textAlign: 'center', padding: '80px 20px',
                background: '#fff', borderRadius: 16,
              }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
                <h3 style={{ fontSize: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: 8 }}>Properti tidak ditemukan</h3>
                <p style={{ color: 'var(--color-text-mid)', marginBottom: 24 }}>Coba ubah filter atau cari di kota lain</p>
                <button onClick={resetFilters} className="btn-primary">Reset Filter</button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(0,0,0,0.5)',
        }} onClick={() => setIsFilterOpen(false)}>
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: '#fff', borderRadius: '20px 20px 0 0',
            padding: 24, maxHeight: '80vh', overflowY: 'auto',
            animation: 'slideDown 0.3s ease',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, fontWeight: 600 }}>Filter</h3>
              <button onClick={() => setIsFilterOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            <FilterSidebar />
            <button onClick={() => setIsFilterOpen(false)} className="btn-primary" style={{ width: '100%', marginTop: 16 }}>
              Terapkan
            </button>
          </div>
        </div>
      )}

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .filter-sidebar { display: none !important; }
          .mobile-filter-btn { display: flex !important; }
        }
      `}</style>
    </div>
  )
}
