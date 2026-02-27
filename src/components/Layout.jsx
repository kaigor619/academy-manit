import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/catalogs', label: 'Catalogs' },
  { path: '/contacts', label: 'Contacts' },
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-[var(--color-navy)] text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="font-serif text-xl md:text-2xl font-semibold text-[var(--color-cream)] hover:text-[var(--color-accent-light)] transition-colors">
              Manit academy
            </Link>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            <nav className={`absolute md:relative top-16 left-0 right-0 md:top-0 bg-[var(--color-navy)] md:bg-transparent ${menuOpen ? 'block' : 'hidden md:block'}`}>
              <ul className="flex flex-col md:flex-row md:gap-1 lg:gap-2 py-4 md:py-0 md:items-center">
                {navItems.map(({ path, label }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      onClick={() => setMenuOpen(false)}
                      className={`block px-4 py-2 md:py-1 md:px-3 rounded md:rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === path
                          ? 'text-[var(--color-accent-light)] bg-white/5'
                          : 'text-[var(--color-cream)]/90 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[var(--color-navy)] text-[var(--color-cream)]/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-lg font-semibold text-white mb-3">Manit academy</h3>
              <p className="text-sm">
                International Academy of New Information Technologies. Uniting scientists, engineers, and innovators worldwide.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-white mb-3">Quick links</h3>
              <ul className="space-y-2 text-sm">
                {navItems.map(({ path, label }) => (
                  <li key={path}>
                    <Link to={path} className="hover:text-[var(--color-accent-light)] transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-white mb-3">Contact</h3>
              <p className="text-sm">
                <Link to="/contacts" className="hover:text-[var(--color-accent-light)] transition-colors">
                  Get in touch
                </Link>
              </p>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-white/10 text-center text-sm">
            © {new Date().getFullYear()} Manit academy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
