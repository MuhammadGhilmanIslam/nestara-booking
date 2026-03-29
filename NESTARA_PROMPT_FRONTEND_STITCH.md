# NESTARA — FRONTEND PROMPT UNTUK STITCH AI
## Versi 2.0 — Lengkap, Per-Fase, Eksplisit

---

> ⚠️ INSTRUKSI PENTING UNTUK AI:
> - Buat SEMUA halaman yang disebutkan, JANGAN skip
> - SEMUA tombol, link, dan elemen navigasi HARUS bisa diklik dan berfungsi
> - Gunakan MOCK DATA statis untuk semua data (tidak perlu API dulu)
> - Setup routing PERTAMA sebelum membuat halaman apapun
> - Setiap halaman HARUS memiliki navigasi kembali dan ke halaman lain
> - Jangan berhenti sampai semua fase selesai

---

## 🏗️ FASE 0 — SETUP DASAR (WAJIB DIKERJAKAN PERTAMA)

### 0.1 Tech Stack
- Framework: React + Vite (atau Next.js jika tersedia di Stitch)
- Routing: React Router DOM v6
- Styling: Tailwind CSS + CSS Variables untuk design tokens
- Icons: Lucide React
- State: React useState + useContext (tidak perlu Redux)
- Fonts: Google Fonts — "Playfair Display" (heading) + "Plus Jakarta Sans" (body)

### 0.2 Setup Router — BUAT INI PERTAMA
```jsx
// App.jsx - Setup semua route di sini
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Import semua halaman
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import BookingPage from './pages/BookingPage'
import BookingConfirmationPage from './pages/BookingConfirmationPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import MyBookingsPage from './pages/dashboard/MyBookingsPage'
import BookingDetailPage from './pages/dashboard/BookingDetailPage'
import WishlistPage from './pages/dashboard/WishlistPage'
import ProfilePage from './pages/dashboard/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/property/:slug" element={<PropertyDetailPage />} />
        <Route path="/booking/:roomId" element={<BookingPage />} />
        <Route path="/booking/confirmation/:bookingCode" element={<BookingConfirmationPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/bookings" element={<MyBookingsPage />} />
        <Route path="/dashboard/bookings/:id" element={<BookingDetailPage />} />
        <Route path="/dashboard/wishlist" element={<WishlistPage />} />
        <Route path="/dashboard/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
```

### 0.3 Design Tokens (CSS Variables)
```css
/* index.css */
:root {
  --color-primary: #1A3C5E;
  --color-primary-light: #2A5C8E;
  --color-primary-dark: #0F2540;
  --color-secondary: #E8A838;
  --color-secondary-light: #F5C060;
  --color-accent: #2ECC8A;
  --color-danger: #E84855;
  --color-bg: #F7F5F0;
  --color-surface: #FFFFFF;
  --color-text-dark: #1A1A2E;
  --color-text-mid: #5A5A7A;
  --color-text-light: #9A9AB0;
  --color-border: #E8E6E1;
  --shadow-sm: 0 2px 8px rgba(26,60,94,0.06);
  --shadow-md: 0 4px 24px rgba(26,60,94,0.10);
  --shadow-lg: 0 8px 40px rgba(26,60,94,0.14);
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-full: 9999px;
}
```

### 0.4 Mock Data File — BUAT INI SEBELUM HALAMAN APAPUN
```js
// src/data/mockData.js
// File ini berisi semua data statis yang dipakai seluruh aplikasi

export const CITIES = [
  { id: '1', name: 'Yogyakarta', slug: 'yogyakarta', province: 'DI Yogyakarta', image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400', propertyCount: 342 },
  { id: '2', name: 'Bali', slug: 'bali', province: 'Bali', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400', propertyCount: 891 },
  { id: '3', name: 'Bandung', slug: 'bandung', province: 'Jawa Barat', image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=400', propertyCount: 456 },
  { id: '4', name: 'Jakarta', slug: 'jakarta', province: 'DKI Jakarta', image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=400', propertyCount: 1203 },
  { id: '5', name: 'Lombok', slug: 'lombok', province: 'NTB', image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400', propertyCount: 178 },
  { id: '6', name: 'Raja Ampat', slug: 'raja-ampat', province: 'Papua Barat', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400', propertyCount: 45 },
]

export const CATEGORIES = [
  { id: '1', name: 'Villa Pantai', slug: 'villa-pantai', icon: '🏖️' },
  { id: '2', name: 'Villa Pegunungan', slug: 'villa-pegunungan', icon: '🏔️' },
  { id: '3', name: 'Hotel Bintang', slug: 'hotel-bintang', icon: '🏨' },
  { id: '4', name: 'Penginapan Keluarga', slug: 'keluarga', icon: '🏡' },
  { id: '5', name: 'Eco Lodge', slug: 'eco-lodge', icon: '🌿' },
  { id: '6', name: 'City Hotel', slug: 'city-hotel', icon: '🏙️' },
]

export const PROPERTIES = [
  {
    id: '1',
    slug: 'villa-sunset-seminyak',
    name: 'Villa Sunset Seminyak',
    category: 'Villa Pantai',
    city: 'Bali',
    address: 'Jl. Sunset Road No. 88, Seminyak, Bali',
    starRating: 4,
    avgRating: 9.2,
    totalReviews: 247,
    basePrice: 850000,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800',
    ],
    amenities: ['WiFi Gratis', 'Kolam Renang', 'Parkir Gratis', 'AC', 'Dapur', 'Sarapan'],
    isFeatured: true,
    isWishlisted: false,
    badge: 'Favorit Tamu',
    description: 'Villa mewah dengan pemandangan sunset yang memukau di jantung Seminyak. Nikmati kolam renang privat, akses langsung ke pantai, dan layanan butler 24 jam.',
    checkInTime: '14:00',
    checkOutTime: '12:00',
    latitude: -8.6905,
    longitude: 115.1617,
    cancellationPolicy: 'free',
    rooms: [
      { id: 'r1', name: 'Kamar Deluxe', maxGuests: 2, bedType: 'King Bed', size: 32, pricePerNight: 850000, availableUnits: 3, images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Kamar Mandi Dalam', 'Balkon'] },
      { id: 'r2', name: 'Suite Ocean View', maxGuests: 3, bedType: 'King Bed + Sofa Bed', size: 55, pricePerNight: 1350000, availableUnits: 2, images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Bathtub', 'Balkon', 'Mini Bar'] },
      { id: 'r3', name: 'Villa Pool Access', maxGuests: 4, bedType: '2 Double Bed', size: 80, pricePerNight: 2100000, availableUnits: 1, images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Dapur', 'Kolam Renang Privat', 'Bathtub'] },
    ],
    reviews: [
      { id: 'rv1', userName: 'Budi Santoso', userAvatar: 'https://i.pravatar.cc/40?img=1', rating: 9.5, date: '2024-12-10', stayMonth: 'Desember 2024', text: 'Tempat yang luar biasa! Kolam renang dan pemandangan sunset-nya benar-benar memukau. Staff sangat ramah dan responsif.', categories: { kebersihan: 9.5, lokasi: 9.0, layanan: 10, fasilitas: 9.0 } },
      { id: 'rv2', userName: 'Sari Dewi', userAvatar: 'https://i.pravatar.cc/40?img=5', rating: 9.0, date: '2024-11-25', stayMonth: 'November 2024', text: 'Worth every penny! Lokasi strategis, kamar bersih dan nyaman. Sarapan enak. Pasti balik lagi!', categories: { kebersihan: 9.0, lokasi: 9.5, layanan: 8.5, fasilitas: 9.0 } },
      { id: 'rv3', userName: 'Ahmad R.', userAvatar: 'https://i.pravatar.cc/40?img=8', rating: 8.8, date: '2024-11-10', stayMonth: 'November 2024', text: 'Villa yang sangat indah. Private pool-nya amazing. Hanya sedikit jauh dari pusat keramaian tapi masih worth it.', categories: { kebersihan: 9.5, lokasi: 8.0, layanan: 9.0, fasilitas: 9.5 } },
    ]
  },
  {
    id: '2',
    slug: 'the-highland-resort-bandung',
    name: 'The Highland Resort Bandung',
    category: 'Villa Pegunungan',
    city: 'Bandung',
    address: 'Jl. Lembang Raya No. 45, Lembang, Bandung',
    starRating: 4,
    avgRating: 8.7,
    totalReviews: 183,
    basePrice: 550000,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
      'https://images.unsplash.com/photo-1501117716987-c8c394bb29df?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
    ],
    amenities: ['WiFi Gratis', 'Parkir Gratis', 'AC', 'Sarapan', 'Restaurant'],
    isFeatured: true,
    isWishlisted: false,
    badge: null,
    description: 'Resort pegunungan dengan udara segar khas Lembang. Nikmati pemandangan kebun teh yang hijau, kolam renang outdoor, dan restoran dengan menu masakan Sunda autentik.',
    checkInTime: '13:00',
    checkOutTime: '11:00',
    cancellationPolicy: 'moderate',
    rooms: [
      { id: 'r4', name: 'Superior Room', maxGuests: 2, bedType: 'Queen Bed', size: 28, pricePerNight: 550000, availableUnits: 5, images: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Kamar Mandi Dalam'] },
      { id: 'r5', name: 'Deluxe Mountain View', maxGuests: 3, bedType: 'King Bed', size: 38, pricePerNight: 750000, availableUnits: 3, images: ['https://images.unsplash.com/photo-1630660664869-c9d3cc676880?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Bathtub', 'Balkon', 'View Gunung'] },
    ],
    reviews: [
      { id: 'rv4', userName: 'Linda K.', userAvatar: 'https://i.pravatar.cc/40?img=10', rating: 9.0, date: '2024-12-05', stayMonth: 'Desember 2024', text: 'Suasana pegunungannya bikin betah. Udaranya seger banget, sarapannya enak. Cocok buat family getaway!', categories: { kebersihan: 9.0, lokasi: 8.5, layanan: 9.0, fasilitas: 8.5 } },
    ]
  },
  {
    id: '3',
    slug: 'jogja-heritage-hotel',
    name: 'Jogja Heritage Hotel',
    category: 'Hotel Bintang',
    city: 'Yogyakarta',
    address: 'Jl. Malioboro No. 18, Gedongtengen, Yogyakarta',
    starRating: 4,
    avgRating: 8.5,
    totalReviews: 412,
    basePrice: 320000,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?w=800',
    ],
    amenities: ['WiFi Gratis', 'Kolam Renang', 'Parkir Gratis', 'AC', 'Sarapan', 'Spa'],
    isFeatured: true,
    isWishlisted: false,
    badge: 'Promo',
    description: 'Hotel bintang 4 di jantung Malioboro dengan sentuhan arsitektur Jawa yang kental. Walking distance ke Kraton, Malioboro Shopping Street, dan destinasi wisata utama Jogja.',
    checkInTime: '14:00',
    checkOutTime: '12:00',
    cancellationPolicy: 'free',
    rooms: [
      { id: 'r6', name: 'Deluxe Room', maxGuests: 2, bedType: 'King Bed', size: 30, pricePerNight: 320000, availableUnits: 8, images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Kamar Mandi Dalam', 'Safe Box'] },
      { id: 'r7', name: 'Executive Suite', maxGuests: 3, bedType: 'King Bed', size: 52, pricePerNight: 580000, availableUnits: 4, images: ['https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=400'], amenities: ['AC', 'WiFi', 'TV', 'Bathtub', 'Balkon', 'Lounge Access'] },
    ],
    reviews: []
  },
  {
    id: '4',
    slug: 'lombok-surf-villa',
    name: 'Lombok Surf Villa',
    category: 'Villa Pantai',
    city: 'Lombok',
    address: 'Jl. Pantai Selong Belanak, Lombok Tengah',
    starRating: 3,
    avgRating: 9.4,
    totalReviews: 89,
    basePrice: 680000,
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800',
    ],
    amenities: ['WiFi Gratis', 'Kolam Renang', 'Parkir Gratis', 'Sarapan'],
    isFeatured: false,
    isWishlisted: false,
    badge: 'Baru',
    description: 'Villa tepi pantai dengan akses langsung ke salah satu spot surfing terbaik di Lombok. Cocok untuk solo traveler, pasangan, maupun grup surfer.',
    checkInTime: '13:00',
    checkOutTime: '11:00',
    cancellationPolicy: 'strict',
    rooms: [
      { id: 'r8', name: 'Surf Bungalow', maxGuests: 2, bedType: 'Double Bed', size: 24, pricePerNight: 680000, availableUnits: 2, images: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400'], amenities: ['Kipas Angin', 'WiFi', 'Kamar Mandi Luar', 'Sarapan'] },
    ],
    reviews: []
  },
]

export const USER = {
  id: 'u1',
  name: 'Andi Pratama',
  email: 'andi@email.com',
  phone: '08123456789',
  avatar: 'https://i.pravatar.cc/80?img=12',
  nestaraPoints: 1250,
  membershipLevel: 'traveler',
  isLoggedIn: false,
}

export const BOOKINGS = [
  {
    id: 'b1',
    bookingCode: 'NST-20241215-XKPL',
    propertyId: '1',
    propertyName: 'Villa Sunset Seminyak',
    propertyImage: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400',
    roomName: 'Suite Ocean View',
    city: 'Bali',
    checkIn: '2025-01-15',
    checkOut: '2025-01-18',
    nights: 3,
    adults: 2,
    children: 0,
    totalAmount: 4500000,
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'BCA Virtual Account',
  },
  {
    id: 'b2',
    bookingCode: 'NST-20241201-MNBV',
    propertyId: '3',
    propertyName: 'Jogja Heritage Hotel',
    propertyImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    roomName: 'Deluxe Room',
    city: 'Yogyakarta',
    checkIn: '2024-12-20',
    checkOut: '2024-12-22',
    nights: 2,
    adults: 2,
    children: 1,
    totalAmount: 740000,
    status: 'completed',
    paymentStatus: 'paid',
    paymentMethod: 'GoPay',
  },
  {
    id: 'b3',
    bookingCode: 'NST-20241125-QWRT',
    propertyId: '2',
    propertyName: 'The Highland Resort Bandung',
    propertyImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
    roomName: 'Deluxe Mountain View',
    city: 'Bandung',
    checkIn: '2024-11-28',
    checkOut: '2024-11-30',
    nights: 2,
    adults: 2,
    children: 0,
    totalAmount: 1700000,
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'Mandiri Virtual Account',
  },
]
```

### 0.5 Global Context (Auth State)
```jsx
// src/context/AppContext.jsx
import { createContext, useContext, useState } from 'react'
import { USER, BOOKINGS } from '../data/mockData'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(USER)
  const [wishlist, setWishlist] = useState([])
  const [searchParams, setSearchParams] = useState({
    city: '', checkIn: '', checkOut: '', adults: 2, children: 0
  })

  const login = () => setIsLoggedIn(true)
  const logout = () => setIsLoggedIn(false)
  const toggleWishlist = (propertyId) => {
    setWishlist(prev =>
      prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]
    )
  }

  return (
    <AppContext.Provider value={{ isLoggedIn, user, login, logout, wishlist, toggleWishlist, searchParams, setSearchParams }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
```

---

## 🧱 FASE 1 — KOMPONEN SHARED (WAJIB ADA SEBELUM HALAMAN)

### 1.1 Komponen: Navbar
```
File: src/components/shared/Navbar.jsx

Elemen yang HARUS ada dan bisa diklik:
- Logo "Nestara" → navigate ke "/"
- Link "Cari Properti" → navigate ke "/search"
- Link "Daftarkan Properti" → alert "Fitur segera hadir"
- Jika TIDAK login:
  - Tombol "Masuk" → navigate ke "/login"
  - Tombol "Daftar" → navigate ke "/register" (style: filled button)
- Jika SUDAH login:
  - Avatar + nama user → dropdown menu dengan:
    - "Dashboard" → navigate ke "/dashboard"
    - "Pemesanan Saya" → navigate ke "/dashboard/bookings"
    - "Favorit" → navigate ke "/dashboard/wishlist"
    - "Profil" → navigate ke "/dashboard/profile"
    - "Keluar" → panggil logout(), redirect ke "/"
- Notifikasi bell icon (jika login) → badge angka 2 → dropdown list 2 notifikasi dummy

State:
- isScrolled: boolean → ubah background navbar dari transparent ke solid saat scroll > 50px
- isMobileMenuOpen: boolean → toggle menu mobile
- isProfileDropdownOpen: boolean → toggle dropdown profil
- isNotifDropdownOpen: boolean → toggle dropdown notifikasi

Behavior:
- Di halaman "/" (home), navbar awalnya transparan dengan teks putih
- Di halaman lain, navbar selalu solid (bg-white) dengan teks gelap
- Mobile: hamburger menu dengan slide-in menu dari kanan
```

### 1.2 Komponen: Footer
```
File: src/components/shared/Footer.jsx

Konten (semua link harus ada):
Kolom 1 — Brand:
  - Logo Nestara + tagline
  - Deskripsi singkat
  - Social media icons: Instagram, Twitter, Facebook, TikTok (link ke #)

Kolom 2 — Jelajahi:
  - Properti di Bali → /search?city=bali
  - Properti di Yogyakarta → /search?city=yogyakarta
  - Properti di Bandung → /search?city=bandung
  - Semua Destinasi → /search

Kolom 3 — Layanan:
  - Tentang Nestara → /about (buat halaman simple ini)
  - Cara Memesan → /how-it-works (buat halaman simple ini)
  - Daftarkan Properti → /list-property
  - Blog & Tips → /blog

Kolom 4 — Bantuan:
  - Pusat Bantuan → /help
  - Hubungi Kami → /contact
  - Kebijakan Privasi → /privacy
  - Syarat & Ketentuan → /terms

Bottom Bar:
  - Copyright text
  - Logo metode pembayaran: BCA, Mandiri, GoPay, OVO, Dana, Visa, Mastercard
```

### 1.3 Komponen: PropertyCard
```
File: src/components/cards/PropertyCard.jsx

Props: { property, variant: 'grid' | 'list' }

Elemen WAJIB dan interaksinya:
- Gambar utama property (klik gambar → navigate ke /property/:slug)
- Badge di atas gambar: "Favorit Tamu" / "Promo" / "Baru" / "Sold Out" (warna berbeda tiap badge)
- Tombol Wishlist ❤️ di pojok kanan atas gambar:
  * Klik → toggle isWishlisted (merah jika aktif, abu jika tidak)
  * Jika belum login → redirect ke /login dengan toast message "Login dulu untuk menyimpan favorit"
- Nama properti (klik → navigate ke /property/:slug)
- Kategori + bintang rating
- Lokasi dengan ikon pin
- Rating badge: angka besar + label teks
  * 9.0–10.0: "Luar Biasa" (warna hijau)
  * 8.0–8.9: "Sangat Bagus" (warna biru)
  * 7.0–7.9: "Bagus" (warna kuning)
  * < 7.0: "Cukup Baik" (warna abu)
- Row ikon fasilitas (3–4 fasilitas utama dengan ikon dan label kecil)
- Harga per malam:
  * Format: "Rp 850.000" (function formatRupiah)
  * Label "/malam" di samping
  * Jika ada diskon: tampilkan harga coret di atas
- Tombol "Lihat Detail" (primary button) → navigate ke /property/:slug

Hover effect:
- Card naik sedikit (translateY -4px)
- Shadow menjadi lebih dalam
- Gambar zoom sedikit (scale 1.05)
```

### 1.4 Komponen: SearchBar
```
File: src/components/search/SearchBar.jsx

Props: { variant: 'hero' | 'compact', initialValues, onSearch }

Fields:
1. Destinasi (input text):
   - Placeholder: "Mau ke mana?"
   - Saat user ketik → tampilkan dropdown autocomplete
   - Dropdown berisi: kota + jumlah properti (dari mock CITIES data)
   - Filter berdasarkan input (case insensitive)
   - Klik item dropdown → set nilai field
   - Klik di luar → tutup dropdown

2. Check-in (date input):
   - Placeholder: "Tanggal Masuk"
   - Minimum date: hari ini
   - Saat pilih tanggal → otomatis set focus ke field check-out

3. Check-out (date input):
   - Placeholder: "Tanggal Keluar"
   - Minimum date: check-in date + 1 hari

4. Tamu (custom dropdown):
   - Label: "2 Dewasa, 0 Anak"
   - Klik → buka panel dengan:
     * "Dewasa" (14+): counter - / angka / +
     * "Anak-anak" (2-13 tahun): counter - / angka / +
     * Tombol "Selesai" untuk tutup
   - Min dewasa: 1, Max total: 10

5. Tombol "Cari" (primary):
   - Klik → navigate ke /search dengan query params:
     ?city=xxx&checkIn=xxx&checkOut=xxx&adults=x&children=x
   - Jika destinasi kosong → shake animation + pesan error "Masukkan kota tujuan"
```

### 1.5 Komponen: Toast Notification
```
File: src/components/shared/Toast.jsx

Tampilkan di pojok kanan atas layar.
Types: success (hijau), error (merah), info (biru), warning (kuning)
Auto-dismiss: 3 detik
Animasi: slide-in dari kanan saat muncul, slide-out saat hilang

Usage hook: useToast()
  const { showToast } = useToast()
  showToast('Berhasil disimpan ke favorit!', 'success')
  showToast('Login dulu untuk melanjutkan', 'error')
```

### 1.6 Komponen: LoadingSkeleton
```
File: src/components/shared/Skeleton.jsx

Buat skeleton variants:
- PropertyCardSkeleton: untuk loading list properti
- PropertyDetailSkeleton: untuk loading halaman detail
- shimmer animation (bg gradient gerak dari kiri ke kanan)
```

---

## 📄 FASE 2 — HALAMAN UTAMA

### 2.1 Home Page (`/`)
```
File: src/pages/HomePage.jsx

Section 1: HERO
Konten:
- Background: gradient overlay gelap di atas gambar (gunakan Unsplash URL langsung)
  Image: https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920
- Teks headline: "Temukan Penginapan Impianmu di Seluruh Indonesia"
- Sub-headline: "Lebih dari 5.000 properti terpilih dengan harga terjamin terbaik"
- SearchBar component (variant: 'hero') — HARUS ada dan bisa digunakan
- Di bawah search bar: "Populer:" + chips kota yang bisa diklik:
  Bali | Yogyakarta | Bandung | Jakarta | Lombok
  Klik chip → navigate ke /search?city=xxx

Section 2: DESTINASI POPULER
Heading: "Destinasi Populer"
Sub: "Temukan penginapan di kota-kota favorit"
Grid kartu kota (gunakan data CITIES):
  - 2 kolom di mobile, 3 kolom di tablet, 6 kolom di desktop (versi mini) ATAU
  - 2 kolom besar + 4 kolom kecil (layout mosaic)
  - Setiap kartu: gambar (hover zoom), nama kota, "X properti"
  - KLIK → navigate ke /search?city=xxx
Tombol "Lihat Semua Destinasi" → /search

Section 3: KATEGORI
Heading: "Temukan Berdasarkan Tipe"
Horizontal scroll (mobile) / 6 kolom grid (desktop)
Setiap item: icon besar, nama kategori
KLIK → navigate ke /search?category=xxx

Section 4: PROPERTI UNGGULAN
Heading: "Pilihan Terbaik Minggu Ini"
Sub: "Dikurasi khusus oleh tim Nestara"
Grid 3 kolom (desktop) / 1 kolom (mobile)
Tampilkan properti dengan isFeatured: true dari mock data
Gunakan komponen PropertyCard
Tombol "Lihat Semua Properti" → /search

Section 5: KEUNGGULAN NESTARA
Heading: "Kenapa Memilih Nestara?"
4 cards dalam grid:
  Card 1: Ikon shield-check, "Harga Terjamin Terbaik", deskripsi singkat
  Card 2: Ikon lock, "Pembayaran 100% Aman", deskripsi singkat
  Card 3: Ikon headphones, "Support 24/7 via WhatsApp", deskripsi singkat
  Card 4: Ikon star, "Ulasan dari Tamu Nyata", deskripsi singkat

Section 6: PROMO & DEALS
Heading: "Promo Spesial Untukmu"
Banner cards dengan:
  Promo 1: "Flash Sale Akhir Tahun — Hemat hingga 50%" — berlaku s/d 31 Des
  Promo 2: "Early Bird Januari — Hemat 30% untuk booking 7 hari ke depan"
  Promo 3: "Weekday Staycation — Harga spesial Senin-Kamis"
Setiap banner punya tombol "Lihat Penawaran" → /search?promo=xxx

Section 7: TESTIMONIAL
Heading: "Kata Mereka"
3 kartu testimonial dari mock reviews (ambil dari PROPERTIES[0].reviews)
Setiap kartu: avatar, nama, kota, bintang, kutipan

Section 8: CTA DOWNLOAD APP
"Pesan lebih mudah lewat aplikasi"
Mockup phone image (gunakan placeholder image)
2 tombol: "App Store" dan "Google Play" (link ke #, tampilkan toast "Segera hadir!")

Section 9: FOOTER
Gunakan komponen Footer
```

### 2.2 Search Page (`/search`)
```
File: src/pages/SearchPage.jsx

Baca query params dari URL: city, checkIn, checkOut, adults, children, category

STRUKTUR LAYOUT:
- Compact SearchBar di bagian atas (pre-filled dari query params)
- Konten utama: sidebar kiri + daftar properti kanan

STATE YANG DIKELOLA:
const [filters, setFilters] = useState({
  minPrice: 0,
  maxPrice: 5000000,
  starRatings: [],       // array: [3, 4, 5]
  amenities: [],         // array slug amenities
  minRating: 0,
  propertyTypes: [],
  sortBy: 'relevance',
})
const [isFilterOpen, setIsFilterOpen] = useState(false)  // mobile only
const [viewMode, setViewMode] = useState('grid')  // 'grid' | 'list'
const [isLoading, setIsLoading] = useState(true)

Loading simulation:
useEffect(() => {
  setIsLoading(true)
  setTimeout(() => setIsLoading(false), 800)
}, [filters])

SIDEBAR FILTER (desktop: selalu tampil | mobile: bottom sheet/drawer):

Panel Harga:
  Label: "Harga per Malam"
  Slider range dual: min Rp 0 — max Rp 5.000.000
  Input text min/max (sync dengan slider)
  Saat ubah → update filters.minPrice & maxPrice

Panel Tipe Properti:
  Checkbox list: Villa, Hotel, Penginapan, Guest House, Resort, Homestay
  Saat centang → tambah/hapus dari filters.propertyTypes

Panel Bintang Hotel:
  5 checkbox dengan ikon bintang: ⭐ Tanpa Bintang, ⭐⭐ 2 Bintang, dst
  Saat centang → tambah/hapus dari filters.starRatings

Panel Fasilitas (accordion):
  Checkbox grid 2 kolom:
  WiFi Gratis, Kolam Renang, Parkir Gratis, AC, Sarapan, Dapur,
  Spa, Gym, Pet Friendly, Laundry, Meeting Room
  Saat centang → tambah/hapus dari filters.amenities

Panel Rating Tamu:
  Radio button: Semua, 9+ Luar Biasa, 8+ Sangat Bagus, 7+ Bagus
  Saat pilih → update filters.minRating

Tombol footer sidebar:
  "Reset Semua Filter" → reset semua filters ke default
  "Terapkan" → tutup sidebar (mobile), trigger filter

SORT BAR (di atas daftar properti):
  Kiri: "Menampilkan X properti di [nama kota]"
  Kanan: 
    - Toggle view: ikon grid | ikon list
    - Dropdown sort: Relevansi, Harga Terendah, Harga Tertinggi, Rating Tertinggi
  Mobile: tombol "Filter" (buka sidebar) + dropdown sort

DAFTAR PROPERTI:
Logika filter properti dari PROPERTIES mock data berdasarkan:
  - city (dari query param)
  - filters yang aktif
  - sort yang dipilih
Gunakan komponen PropertyCard (variant grid atau list)
Jika loading → tampilkan PropertyCardSkeleton x6
Jika tidak ada hasil → tampilkan empty state:
  Ilustrasi + "Properti tidak ditemukan"
  "Coba ubah filter atau cari di kota lain"
  Tombol "Reset Filter" → reset semua
```

### 2.3 Property Detail Page (`/property/:slug`)
```
File: src/pages/PropertyDetailPage.jsx

Ambil slug dari URL, cari properti di PROPERTIES by slug.
Jika tidak ditemukan → tampilkan 404 message + tombol "Kembali ke Beranda"

STATE:
const [selectedDates, setSelectedDates] = useState({ checkIn: '', checkOut: '' })
const [guests, setGuests] = useState({ adults: 2, children: 0 })
const [activeImage, setActiveImage] = useState(0)
const [isGalleryOpen, setIsGalleryOpen] = useState(false)
const [activeTab, setActiveTab] = useState('info')  // info | rooms | reviews | map
const [isLoading, setIsLoading] = useState(true)

Loading: simulasi 600ms delay saat halaman pertama load

BREADCRUMB (di atas konten):
Beranda > Bali > Villa Sunset Seminyak

SECTION 1: IMAGE GALLERY
- Gambar utama besar (klik → buka lightbox/modal)
- Grid thumbnail di bawah (max 4 tampil + tombol "+X lainnya")
- Lightbox modal:
  * Overlay hitam
  * Gambar besar di tengah
  * Tombol prev/next (< dan >)
  * Tombol close (X)
  * Keyboard: Esc = tutup, Arrow = navigasi

SECTION 2: HEADER INFO PROPERTI
Kiri:
  - Nama properti (besar, Playfair Display)
  - Tipe + bintang (ikon bintang kuning)
  - Lokasi: [ikon pin] Seminyak, Bali
    → tombol "Lihat di Peta" → scroll ke section peta
  - Rating badge + total ulasan

Kanan (desktop):
  - Harga mulai Rp xxx.xxx/malam
  - Tombol "❤️ Simpan" (toggle wishlist)
  - Tombol "📤 Bagikan" (tampilkan dropdown: Copy Link, WhatsApp, Twitter)

TAB NAVIGATION:
4 tab: [Informasi] [Kamar] [Ulasan] [Lokasi]
Klik tab → scroll ke section tersebut ATAU switch konten (gunakan state activeTab)

TAB: INFORMASI
Deskripsi panjang properti (property.description)
Highlight box: 4 poin unggulan dengan ikon
Informasi: Check-in: 14.00 | Check-out: 12.00 | Kebijakan Batal: Free Cancellation
Kebijakan properti:
  - Tanpa merokok ✓
  - Tanpa pesta ✓
  - Kebijakan anak: Ramah keluarga
  - Hewan peliharaan: Tidak diizinkan

TAB: KAMAR & HARGA
Heading: "Pilih Tipe Kamar"
Sub-section filter tanggal kecil:
  - Input check-in, check-out, jumlah tamu
  - Tombol "Cek Ketersediaan" → update tampilan (simulasi)

Daftar kartu kamar (dari property.rooms):
Setiap kartu:
  - Foto kamar
  - Nama kamar
  - Kapasitas (ikon orang + angka)
  - Ukuran kamar (ikon area + m²)
  - Tipe kasur
  - List fasilitas kamar (ikon kecil)
  - Badge: "Tersedia X unit" (warna hijau) / "Hampir Habis" (kuning) / "Habis" (merah)
  - Kebijakan pembatalan (ikon centang hijau jika free cancel)
  - Harga per malam (Rp xxx.xxx)
  - Tombol "Pilih Kamar":
    * Jika isLoggedIn → navigate ke /booking/[room.id]?propertyId=xxx&checkIn=xxx&checkOut=xxx
    * Jika tidak login → navigate ke /login dengan toast "Login untuk melanjutkan pemesanan"
    * Jika availableUnits === 0 → tombol disabled "Kamar Penuh"

TAB: ULASAN
Rating summary box:
  - Angka besar (misal 9.2)
  - Label teks (Luar Biasa)
  - Total ulasan
  - Bar rating per kategori:
    * Kebersihan: bar panjang + angka
    * Lokasi: bar panjang + angka
    * Layanan: bar panjang + angka
    * Fasilitas: bar panjang + angka

Filter ulasan: [Semua] [Terbaru] [Rating Tertinggi] [Rating Terendah]

List kartu ulasan (dari property.reviews):
  - Avatar + nama + tanggal menginap
  - Bintang rating
  - Teks ulasan
  - Tampilkan maks 3, ada tombol "Lihat Semua Ulasan" → expand

Jika reviews kosong → "Belum ada ulasan. Jadilah yang pertama menginap!"

TAB: LOKASI
Embed Google Maps (gunakan iframe maps dengan koordinat)
src: https://maps.google.com/maps?q={lat},{lng}&z=15&output=embed
Daftar jarak dari landmark:
  - Pusat Kota: 3.2 km
  - Bandara: 12 km
  - Pantai: 0.5 km
  - Mall: 1.8 km

BOOKING WIDGET (sticky):
Desktop: floating card di sidebar kanan, sticky saat scroll
Mobile: fixed bottom bar dengan:
  - "Rp 850.000 /malam"
  - Tombol "Pesan Sekarang" → navigate ke tab kamar

Widget berisi:
  - Input check-in, check-out (date picker)
  - Selector tamu
  - Jika tanggal terisi → tampilkan price breakdown:
    Rp 850.000 x 3 malam = Rp 2.550.000
    Biaya layanan: Rp 153.000
    Pajak (11%): Rp 300.300
    ─────────────────────────
    Total: Rp 3.003.300
  - Tombol "Pilih Kamar" → scroll ke tab Kamar

SECTION: PROPERTI SERUPA
Heading: "Mungkin Kamu Juga Suka"
Horizontal scroll 3 PropertyCard dari kota yang sama
```

---

## 📄 FASE 3 — ALUR BOOKING

### 3.1 Booking Page (`/booking/:roomId`)
```
File: src/pages/BookingPage.jsx

Ini halaman PROTECTED — redirect ke /login jika tidak login

Baca roomId dari URL, baca propertyId + checkIn + checkOut dari query params
Cari property dan room dari mock data

STEPPER HEADER:
  Langkah 1 ─────── Langkah 2 ─────── Langkah 3
  [Detail Pemesanan]  [Data Tamu]    [Pembayaran]
  Nomor berwarna jika aktif/selesai, abu jika belum

STATE:
const [step, setStep] = useState(1)
const [bookingData, setBookingData] = useState({
  checkIn: queryParams.checkIn || '',
  checkOut: queryParams.checkOut || '',
  adults: 2, children: 0,
  specialRequests: '',
  estimatedArrival: '',
  guestName: '', guestEmail: '', guestPhone: '',
  nationality: 'Indonesia',
  paymentMethod: '',
})

STEP 1: Detail Pemesanan
  Card ringkasan di kanan/atas:
    - Foto properti kecil
    - Nama properti + nama kamar
    - Tanggal check-in → check-out
    - X malam, X dewasa
  
  Form kiri:
    - Tanggal check-in (pre-filled, editable)
    - Tanggal check-out (pre-filled, editable)
    - Jumlah tamu (adults, children)
    - Textarea: Permintaan khusus (opsional)
      placeholder: "Contoh: kamar di lantai tinggi, kasur tambahan..."
    - Select: Perkiraan waktu tiba
      Options: Sebelum 12:00 | 12:00–14:00 | 14:00–18:00 | Setelah 18:00
  
  Price breakdown box (update realtime saat tanggal berubah):
    Rp xxx.xxx × X malam = Rp xxx.xxx
    Biaya layanan (6%): Rp xxx.xxx
    Pajak PPN (11%): Rp xxx.xxx
    ─────────────────
    Total Pembayaran: Rp xxx.xxx
  
  Tombol "Lanjut ke Data Tamu" → setStep(2)

STEP 2: Data Tamu
  Heading: "Isi Data Tamu"
  
  Checkbox: "Gunakan data akun saya" 
    → jika centang: auto-fill nama, email, HP dari user context
  
  Form:
    - Nama Lengkap* (sesuai KTP/Paspor)
    - Email* 
    - Nomor HP/WhatsApp* (format: 08xxx)
    - Kewarganegaraan (dropdown: Indonesia default)
  
  Validation (semua wajib):
    - Nama: minimal 3 karakter
    - Email: format valid
    - HP: minimal 10 digit, mulai 08 atau +62
  
  Info box biru: "Voucher booking akan dikirim ke email dan WhatsApp yang Anda masukkan"
  
  Tombol "Kembali" → setStep(1)
  Tombol "Lanjut ke Pembayaran" → validate form → setStep(3)

STEP 3: Pembayaran
  Order Summary (sticky card):
    [Foto properti kecil]
    [Nama Properti]
    [Nama Kamar]
    [Tanggal + Durasi]
    ─────────────────
    [Price breakdown lengkap]
    [TOTAL BESAR]
  
  Pilih Metode Pembayaran:
  
  Section "Transfer Bank & Virtual Account":
    Radio kartu: BCA Virtual Account (logo BCA)
    Radio kartu: Mandiri Virtual Account (logo Mandiri)
    Radio kartu: BNI Virtual Account (logo BNI)
    Radio kartu: BRI Virtual Account (logo BRI)
  
  Section "Dompet Digital":
    Radio kartu: GoPay (logo)
    Radio kartu: OVO (logo)
    Radio kartu: DANA (logo)
    Radio kartu: ShopeePay (logo)
  
  Section "Kartu Kredit/Debit":
    Radio kartu: Visa/Mastercard (logo kedua)
  
  Section "Bayar di Tempat":
    Radio kartu: Pay at Property
    Info: "Tersedia untuk beberapa properti pilihan"
  
  Setiap radio kartu:
    - Ikon/logo metode
    - Nama metode
    - Keterangan singkat (BCA VA: "Proses instan, berlaku 2 jam")
    - Border highlight warna primary saat dipilih

  Checkbox: "Saya menyetujui Syarat & Ketentuan dan Kebijakan Privasi Nestara" (required)
  
  Security badges: 🔒 SSL Secured | ✅ Pembayaran Aman | 🛡️ Data Terlindungi
  
  Tombol "Kembali" → setStep(2)
  Tombol "Konfirmasi & Bayar Rp xxx" → 
    validate: paymentMethod dipilih + checkbox centang
    → simulasi loading 2 detik
    → generate bookingCode: 'NST-' + tanggal + '-' + random 4 char
    → navigate ke /booking/confirmation/[bookingCode]
    → passing booking summary via location.state
```

### 3.2 Booking Confirmation Page
```
File: src/pages/BookingConfirmationPage.jsx

Ambil bookingCode dari URL params
Ambil booking summary dari location.state

ANIMASI MASUK:
- Ikon checkmark besar dengan animasi draw/scale + warna hijau
- Confetti animasi ringan (bisa pakai CSS keyframes partikel)

KONTEN:
Kotak hijau/teal di atas:
  "🎉 Pemesanan Berhasil!"
  "Kode Booking:"
  [NST-20241215-ABCD] — font monospace, besar, bisa diklik untuk copy

Card detail booking:
  [Foto properti] + nama + nama kamar
  Check-in: Selasa, 15 Jan 2025 | Check-out: Jumat, 18 Jan 2025
  Durasi: 3 malam | Tamu: 2 Dewasa
  
  Nama Tamu: [guestName]
  Email: [guestEmail]
  No. HP: [guestPhone]

Card instruksi pembayaran (jika metode VA/transfer):
  "Selesaikan pembayaran sebelum:"
  Countdown timer: [JAM:MENIT:DETIK] — hitung mundur dari 2 jam
  Nomor VA: 8277-XXXX-XXXX-XXXX
  Total: Rp xxx.xxx
  Langkah-langkah transfer (numbered list)

QR Code section:
  QR code dummy (gunakan placeholder image atau generate sederhana)
  "Tunjukkan QR ini saat check-in"

Action buttons:
  [📥 Download Voucher PDF] → showToast("Fitur segera hadir", "info")
  [💬 Bagikan ke WhatsApp] → window.open('https://wa.me/?text=...')
  [📋 Salin Nomor Booking] → navigator.clipboard.writeText(bookingCode)

Bottom buttons:
  [Lihat Pemesanan Saya] → /dashboard/bookings
  [Kembali ke Beranda] → /
```

---

## 📄 FASE 4 — AUTENTIKASI

### 4.1 Login Page (`/login`)
```
File: src/pages/auth/LoginPage.jsx

LAYOUT: Split screen
  Kiri (desktop only): Gambar background property cantik + logo Nestara + tagline
  Kanan: Form login

FORM:
  Heading: "Selamat Datang Kembali"
  Sub: "Masuk untuk melanjutkan perjalananmu"
  
  Field email: type="email", placeholder="Email kamu"
  Field password: type="password" + toggle show/hide password button
  
  Link "Lupa Password?" → /forgot-password
  
  Tombol "Masuk":
    - Loading state (spinner) 1.5 detik
    - Simulasi login: jika email = 'andi@email.com' dan password = 'password123' → login() berhasil
    - Redirect ke halaman sebelumnya (location.state?.from) atau ke /dashboard
    - Jika salah → shake animation + pesan error "Email atau password salah"
  
  Divider: "atau masuk dengan"
  
  Tombol "Masuk dengan Google" (dengan logo Google):
    → simulasi loading → login() berhasil → redirect ke /dashboard
    → showToast("Berhasil masuk dengan Google!", "success")
  
  Tombol "Masuk dengan Facebook" (dengan logo Facebook):
    → sama seperti Google
  
  Link di bawah: "Belum punya akun? Daftar sekarang" → /register

Akun test yang tersedia (tampilkan sebagai info box kecil di development):
  Email: andi@email.com | Password: password123
```

### 4.2 Register Page (`/register`)
```
File: src/pages/auth/RegisterPage.jsx

LAYOUT: Sama seperti login (split screen)

FORM:
  Heading: "Buat Akun Nestara"
  Sub: "Gabung dan temukan penginapan impianmu"
  
  Field nama lengkap
  Field email
  Field nomor HP (format Indonesia)
  Field password (dengan strength indicator: Lemah/Sedang/Kuat)
  Field konfirmasi password
  
  Checkbox: "Saya setuju dengan Syarat & Ketentuan" (required)
  Checkbox: "Saya mau menerima promo dan penawaran eksklusif" (optional)
  
  Tombol "Daftar Sekarang":
    → validasi semua field
    → simulasi loading 2 detik
    → tampilkan halaman OTP verification
  
  Tombol Google + Facebook (sama seperti login)
  
  Link: "Sudah punya akun? Masuk" → /login

Setelah submit berhasil → tampilkan state OTP:
  Heading: "Verifikasi Email"
  "Kode OTP 6 digit dikirim ke [email]"
  6 input kotak (masing-masing 1 digit, auto-focus ke kotak berikutnya)
  Tombol "Verifikasi" → simulasi → login() → redirect ke /dashboard
  Link "Kirim Ulang OTP" (disabled 30 detik, countdown)
```

### 4.3 Forgot Password Page (`/forgot-password`)
```
File: src/pages/auth/ForgotPasswordPage.jsx

State 1 (input email):
  Heading: "Lupa Password?"
  Sub: "Masukkan email untuk menerima link reset password"
  Field email
  Tombol "Kirim Link Reset" → set state ke 2
  Link "Kembali ke Login" → /login

State 2 (email terkirim):
  Ikon email animasi
  "Link reset password telah dikirim!"
  "Periksa inbox email [xxx@xxx.com]"
  "Tidak menerima email?" + tombol "Kirim Ulang" (cooldown 60 detik)
  Tombol "Kembali ke Login" → /login
```

---

## 📄 FASE 5 — DASHBOARD USER

### 5.1 Dashboard Layout
```
File: src/pages/dashboard/DashboardLayout.jsx

PROTECTED: Redirect ke /login jika belum login

LAYOUT DESKTOP:
Sidebar kiri (fixed, 260px):
  - Header: Avatar + nama user + level membership badge
  - Menu navigasi:
    🏠 Beranda Dashboard → /dashboard
    📋 Pemesanan Saya → /dashboard/bookings
    ❤️ Favorit → /dashboard/wishlist
    ⭐ Ulasan Saya → /dashboard/reviews
    👤 Profil → /dashboard/profile
    🏆 Nestara Points → /dashboard/points
  - Menu item aktif: background warna primary, teks putih
  - Tombol "Keluar" di bawah

Konten kanan: render halaman dashboard sesuai route

LAYOUT MOBILE:
Tab bar di bawah: Beranda | Pemesanan | Favorit | Profil
```

### 5.2 Dashboard Home (`/dashboard`)
```
File: src/pages/dashboard/DashboardPage.jsx

Greeting: "Halo, Andi! 👋"
Sub: "Selamat datang kembali di Nestara"

Cards statistik (grid 2x2):
  Card 1: Total Pemesanan (ambil dari BOOKINGS.length)
  Card 2: Pemesanan Mendatang (hitung status confirmed)
  Card 3: Nestara Points (dari user.nestaraPoints — format: 1.250 poin)
  Card 4: Level Membership (dari user.membershipLevel)

Membership Progress Card:
  Level badge: Traveler
  Progress bar menuju Elite: 1.250 / 5.000 poin
  "Kumpulkan 3.750 poin lagi untuk mencapai Elite!"

Pemesanan Mendatang (section):
  Filter: hanya tampilkan BOOKINGS dengan status = 'confirmed'
  Jika ada: tampilkan booking card ringkas (foto + nama + tanggal + status)
  Setiap card: tombol "Detail" → /dashboard/bookings/[id]
  Tombol "Lihat Semua" → /dashboard/bookings
  Jika kosong: "Belum ada pemesanan mendatang. Yuk, rencanakan liburanmu!" + tombol "Cari Properti" → /search

Notifikasi Terbaru:
  3 item notifikasi dummy:
    - "Booking NST-20241215-XKPL dikonfirmasi" (2 hari lalu)
    - "Jangan lupa check-in besok di Villa Sunset Seminyak" (1 hari lalu)
    - "Tulis ulasan untuk Jogja Heritage Hotel" (3 hari lalu)
  Setiap item bisa diklik
```

### 5.3 My Bookings Page (`/dashboard/bookings`)
```
File: src/pages/dashboard/MyBookingsPage.jsx

Heading: "Pemesanan Saya"

Tab filter horizontal:
  [Semua] [Mendatang] [Aktif] [Selesai] [Dibatalkan]
  Klik tab → filter BOOKINGS berdasarkan status
  Badge angka di setiap tab (count)

Daftar booking (dari BOOKINGS mock data):
Setiap booking card:
  Kiri: foto properti
  Tengah:
    - Nama properti + nama kamar
    - Kode booking: NST-xxx (monospace, kecil)
    - Tanggal check-in → check-out + durasi
    - Tamu
  Kanan:
    - Status badge (warna berbeda tiap status):
      confirmed → hijau "Dikonfirmasi"
      pending_payment → kuning "Menunggu Bayar"
      completed → abu "Selesai"
      cancelled → merah "Dibatalkan"
    - Total harga (format Rupiah)
  
  Actions (tergantung status):
    - confirmed: [Detail] [Batalkan]
    - pending_payment: [Detail] [Bayar Sekarang] [Batalkan]
    - completed: [Detail] [Tulis Ulasan] (jika belum review) | [Lihat Ulasan] (jika sudah)
    - cancelled: [Detail]

Klik "Detail" → /dashboard/bookings/[id]
Klik "Batalkan" → modal konfirmasi pembatalan:
  "Yakin ingin membatalkan booking ini?"
  Info kebijakan pembatalan + estimasi refund
  Tombol: [Batal] [Ya, Batalkan] → update status di state lokal → showToast

Jika list kosong → empty state + tombol "Cari Properti"
```

### 5.4 Booking Detail Page (`/dashboard/bookings/:id`)
```
File: src/pages/dashboard/BookingDetailPage.jsx

Ambil booking by id dari BOOKINGS
Breadcrumb: Dashboard > Pemesanan Saya > Detail

Card besar:
  Header: Status badge + Kode booking + tanggal pesan
  
  Foto properti + info lengkap:
    - Nama properti + nama kamar
    - Check-in: [tanggal + hari + jam check-in]
    - Check-out: [tanggal + hari + jam check-out]
    - Durasi: X malam
    - Tamu: X dewasa
  
  Data Tamu:
    - Nama, Email, No HP
  
  Rincian Harga:
    - Harga kamar × malam
    - Biaya layanan
    - Pajak
    - Total
    - Metode Pembayaran
  
  Kebijakan Pembatalan
  
  Action buttons:
    - [📥 Download Voucher] → showToast
    - [💬 Hubungi Support] → link WA: https://wa.me/6281234567890
    - Jika completed: [⭐ Tulis Ulasan] → modal ulasan

Modal tulis ulasan:
  Rating slider per kategori (1–10)
  Field judul ulasan
  Textarea ulasan
  Upload foto (simulasi)
  Tombol "Kirim Ulasan" → showToast("Terima kasih atas ulasanmu!", "success")
```

### 5.5 Wishlist Page (`/dashboard/wishlist`)
```
File: src/pages/dashboard/WishlistPage.jsx

Heading: "Properti Favorit Saya"

Ambil properti yang ada di wishlist array dari context
Grid PropertyCard
Setiap card: ada tombol hapus dari wishlist (X icon di pojok)
Klik X → konfirmasi "Hapus dari favorit?" → hapus dari wishlist

Jika kosong → empty state:
  Ikon hati kosong
  "Belum ada properti favorit"
  "Simpan properti yang kamu suka dengan menekan tombol ❤️"
  Tombol "Jelajahi Properti" → /search
```

### 5.6 Profile Page (`/dashboard/profile`)
```
File: src/pages/dashboard/ProfilePage.jsx

Sections:

1. Foto Profil:
   - Avatar besar
   - Tombol "Ganti Foto" → input file (simulasi preview saja, tidak upload)
   - Saat pilih file → langsung tampilkan preview di avatar

2. Form Data Diri:
   - Nama Lengkap (editable)
   - Email (editable, dengan badge "✅ Terverifikasi")
   - Nomor HP (editable)
   - Tanggal Lahir
   - Jenis Kelamin (dropdown)
   - Kewarganegaraan
   Tombol "Simpan Perubahan" → showToast("Profil berhasil diperbarui!", "success")

3. Ubah Password:
   - Password Lama
   - Password Baru (dengan strength indicator)
   - Konfirmasi Password Baru
   Tombol "Ubah Password"

4. Preferensi Notifikasi:
   Toggle switch untuk:
   - Email: Konfirmasi booking
   - Email: Pengingat check-in
   - Email: Promo & penawaran
   - WhatsApp: Konfirmasi booking
   - WhatsApp: Pengingat check-in
```

---

## 📄 FASE 6 — HALAMAN PENDUKUNG

### 6.1 404 Not Found
```
File: src/pages/NotFoundPage.jsx

Ilustrasi besar (gunakan SVG inline atau Unsplash placeholder)
"404 - Halaman Tidak Ditemukan"
"Halaman yang kamu cari tidak ada atau telah dipindahkan"
Tombol "Kembali ke Beranda" → /
Tombol "Cari Properti" → /search
```

### 6.2 Halaman Sederhana yang Harus Ada
Buat halaman placeholder dengan konten minimal tapi fungsional:

```
/about → "Tentang Nestara"
  Sedikit cerita tentang Nestara, visi misi, tim
  Tombol navigasi kembali

/how-it-works → "Cara Memesan"
  3 langkah dengan ikon: Cari → Pesan → Nikmati
  
/help → "Pusat Bantuan"
  Accordion FAQ (5 pertanyaan umum)
  Tombol "Chat dengan Kami" → link WA
  
/contact → "Hubungi Kami"
  Form kontak sederhana
  Info kontak: email, WA, jam operasional
```

---

## 🎯 FASE 7 — POLISH & FINALISASI

### 7.1 Utilitas Wajib
```js
// src/utils/format.js

// Format harga Rupiah: 850000 → "Rp 850.000"
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Format tanggal: "2025-01-15" → "Selasa, 15 Januari 2025"
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
}

// Hitung jumlah malam antara 2 tanggal
export function countNights(checkIn, checkOut) {
  const diff = new Date(checkOut) - new Date(checkIn)
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

// Hitung price breakdown
export function calculatePrice(pricePerNight, nights, discountPercent = 0) {
  const subtotal = pricePerNight * nights
  const discount = Math.round(subtotal * discountPercent / 100)
  const afterDiscount = subtotal - discount
  const serviceFee = Math.round(afterDiscount * 0.06)
  const tax = Math.round((afterDiscount + serviceFee) * 0.11)
  const total = afterDiscount + serviceFee + tax
  return { subtotal, discount, serviceFee, tax, total }
}

// Generate kode booking
export function generateBookingCode() {
  const date = new Date().toISOString().slice(0,10).replace(/-/g,'')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const random = Array.from({length: 4}, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `NST-${date}-${random}`
}
```

### 7.2 Micro-interactions yang Harus Ada
- [ ] Tombol: scale down 0.97 saat ditekan (active state)
- [ ] Wishlist button: animasi pop saat toggle
- [ ] Loading skeleton: shimmer animation
- [ ] Input focus: border warna primary + subtle glow
- [ ] Tab active: sliding underline animation
- [ ] Toast: slide-in dari kanan, fade-out
- [ ] Modal: fade + scale dari center
- [ ] Dropdown: slide-down smooth
- [ ] Rating bar: fill animation saat masuk viewport

### 7.3 Responsive Checklist
- [ ] Mobile (< 640px): semua halaman single column, bottom nav bar
- [ ] Tablet (640–1024px): filter sidebar collapse ke button
- [ ] Desktop (> 1024px): full layout dengan sidebar
- [ ] Navbar mobile: hamburger → slide-in menu
- [ ] Search bar mobile: stacked vertical
- [ ] Gallery mobile: swipeable

---

## ⚡ URUTAN PENGERJAAN YANG BENAR

```
1. Setup router + mock data + context (Fase 0)
2. Buat shared components: Navbar, Footer, PropertyCard, SearchBar, Toast (Fase 1)
3. Home Page (Fase 2.1)
4. Search Page (Fase 2.2)
5. Property Detail Page (Fase 2.3)
6. Login + Register + Forgot Password (Fase 4)
7. Booking Page + Confirmation (Fase 3)
8. Dashboard semua halaman (Fase 5)
9. Halaman pendukung (Fase 6)
10. Polish dan micro-interactions (Fase 7)

JANGAN lanjut ke fase berikutnya sebelum fase sebelumnya SELESAI dan BISA DIKLIK.
```

---

## ✅ DEFINITION OF DONE

Aplikasi dinyatakan selesai jika:
- [ ] Semua 15+ halaman bisa diakses melalui navigasi
- [ ] Semua tombol "Lihat Detail", "Cari", "Pesan", "Masuk", dst. berfungsi
- [ ] Alur lengkap bisa dijalankan: Home → Search → Detail → Login → Booking → Konfirmasi
- [ ] Login/logout berfungsi dengan state yang benar
- [ ] Wishlist bisa di-toggle dan tersimpan di session
- [ ] Dashboard menampilkan data booking yang benar
- [ ] Semua form punya validasi dan pesan error
- [ ] Loading state ada di semua data fetch (simulasi)
- [ ] Responsive di semua ukuran layar
- [ ] Tidak ada link/tombol yang tidak berfungsi (dead link)
