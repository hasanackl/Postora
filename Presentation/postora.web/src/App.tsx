import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/layout/ScrollToTop'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import Footer from './components/layout/Footer'
import PermissionRoute from './components/routes/PermissionRoute'
import UnauthorizedPage from './pages/public/UnauthorizedPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import HomePage from './pages/public/HomePage'
import ListingDetailPage from './pages/public/ListingDetailPage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import NotFoundPage from './pages/public/NotFoundPage'
import FavoritesPage from './pages/user/FavoritesPage'
import ListingsPage from './pages/public/ListingsPage'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listings/:id" element={<ListingDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          <Route element={<PermissionRoute permission="listing:create" />}>
            <Route path="/listings/new" element={<NotFoundPage />} />
          </Route>

          <Route element={<PermissionRoute permission="userPanel:access" />}>
            <Route path="/my-listings" element={<NotFoundPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/orders" element={<NotFoundPage />} />
          </Route>

          <Route element={<PermissionRoute permission="adminPanel:access" loginPath="/admin/login" />}>
            <Route path="/admin" element={<NotFoundPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

    </div>
  )
}

export default App