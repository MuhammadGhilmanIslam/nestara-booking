import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { ToastProvider } from './components/shared/Toast'

import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import BookingPage from './pages/BookingPage'
import BookingConfirmationPage from './pages/BookingConfirmationPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import DashboardPage from './pages/dashboard/DashboardPage'
import MyBookingsPage from './pages/dashboard/MyBookingsPage'
import BookingDetailPage from './pages/dashboard/BookingDetailPage'
import WishlistPage from './pages/dashboard/WishlistPage'
import ProfilePage from './pages/dashboard/ProfilePage'
import RegisterPropertyPage from './pages/RegisterPropertyPage'
import NotFoundPage from './pages/NotFoundPage'
import AboutPage from './pages/AboutPage'
import HowItWorksPage from './pages/HowItWorksPage'
import HelpPage from './pages/HelpPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/property/:slug" element={<PropertyDetailPage />} />
            <Route path="/booking/:roomId" element={<BookingPage />} />
            <Route path="/booking/confirmation/:bookingCode" element={<BookingConfirmationPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/register-property" element={<RegisterPropertyPage />} />
            <Route path="/dashboard" element={<DashboardLayout><DashboardPage /></DashboardLayout>} />
            <Route path="/dashboard/bookings" element={<DashboardLayout><MyBookingsPage /></DashboardLayout>} />
            <Route path="/dashboard/bookings/:id" element={<DashboardLayout><BookingDetailPage /></DashboardLayout>} />
            <Route path="/dashboard/wishlist" element={<DashboardLayout><WishlistPage /></DashboardLayout>} />
            <Route path="/dashboard/profile" element={<DashboardLayout><ProfilePage /></DashboardLayout>} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ToastProvider>
      </AppProvider>
    </BrowserRouter>
  )
}

export default App
