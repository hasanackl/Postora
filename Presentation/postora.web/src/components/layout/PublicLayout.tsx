import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'

function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="overflow-x-clip">
      <div
        className={`min-h-screen flex flex-col transition-transform duration-300 motion-reduce:transition-none ${
          isMenuOpen ? 'translate-x-6' : ''
        }`}
      >
        <Header onMenuClick={() => setIsMenuOpen(true)} />

        <main className="flex-1">
          <Outlet />
        </main>

        <Footer />
      </div>

      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  )
}

export default PublicLayout