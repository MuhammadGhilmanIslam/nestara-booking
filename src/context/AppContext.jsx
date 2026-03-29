import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import { BOOKINGS } from '../data/mockData' // fallback sementara kalau kosong

const AppContext = createContext()

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('accessToken'))
  const [user, setUser] = useState(null)
  const [wishlist, setWishlist] = useState([])
  const [bookings, setBookings] = useState(BOOKINGS)
  const [searchParams, setSearchParams] = useState({
    city: '', checkIn: '', checkOut: '', adults: 2, children: 0
  })

  useEffect(() => {
    if (isLoggedIn) {
      api.get('/user/profile')
         .then(res => setUser({ ...res.data, name: res.data.fullName }))
         .catch(err => console.error("Gagal load profile", err))
         
      api.get('/user/wishlists')
         .then(res => setWishlist(res.data.map(w => w.propertyId)))
         .catch(err => console.error("Gagal load wishlist", err))
         
      api.get('/user/bookings')
         .then(res => setBookings(res.data.length ? res.data : BOOKINGS))
         .catch(err => console.error("Gagal load bookings", err))
    }
  }, [isLoggedIn])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    localStorage.setItem('accessToken', res.data.accessToken)
    localStorage.setItem('refreshToken', res.data.refreshToken)
    setUser({ ...res.data.user, name: res.data.user.fullName })
    setIsLoggedIn(true)
    return res.data
  }

  const registerUser = async (userData) => {
    const res = await api.post('/auth/register', userData)
    return res.data
  }

  const logout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    setIsLoggedIn(false)
    setUser(null)
    setWishlist([])
  }

  const toggleWishlist = async (propertyId) => {
    try {
      if (!isLoggedIn) return alert("Silakan login dahulu");
      const res = await api.post(`/user/wishlists/${propertyId}`)
      if (res.data.isWishlisted) {
        setWishlist(prev => [...prev, propertyId])
      } else {
        setWishlist(prev => prev.filter(id => id !== propertyId))
      }
    } catch (err) { console.error("Toggle Wishlist Gagal", err) }
  }

  const addBooking = (booking) => {
    setBookings(prev => [booking, ...prev])
  }

  const cancelBooking = async (bookingId) => {
    try {
       await api.post(`/bookings/${bookingId}/cancel`, { reason: 'Dibatalkan oleh User'})
       setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled', paymentStatus: 'refunded' } : b))
    } catch(err) {
       console.error("Gagal membatalkan booking (mungkin tidak ada di DB karena ini mock)", err)
       // Fallback local UI update if mock
       setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled', paymentStatus: 'refunded' } : b))
    }
  }

  return (
    <AppContext.Provider value={{
      isLoggedIn, user, setUser, login, logout, registerUser,
      wishlist, toggleWishlist,
      bookings, addBooking, cancelBooking,
      searchParams, setSearchParams
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
