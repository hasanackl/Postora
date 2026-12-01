import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'

function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="overflow-x-clip">
      <div
        className={`min-h-screen flex flex-col transition-transform duration-300 motion-reduce:transition-none ${
          isMenuOpen ? 'translate-x-6' : ''
        }`}
      >
        <Header onMenuClick={() => setIsMenuOpen(true)} />

        <main className="flex-1">
          <div key={location.pathname} className="animate-page-in">
            <Outlet />
          </div>
        </main>

        <Footer />
      </div>

      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  )
}

export default PublicLayout