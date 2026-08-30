import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { NAV_LINKS } from '../../data/categories.js'
import { useCart } from '../../context/CartContext.jsx'
import { useWishlist } from '../../context/WishlistContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { itemCount, setDrawerOpen } = useCart()
  const { productIds } = useWishlist()
  const { user } = useAuth()
  const navigate = useNavigate()

  const submitSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setSearchOpen(false)
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-8xl items-center justify-between px-4 py-4 sm:px-8">
          <button className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>

          <Link to="/" className="font-heading text-2xl font-semibold tracking-wide text-ink sm:text-3xl">
            RABIA M
          </Link>

          <nav className="hidden gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-xs font-semibold uppercase tracking-wide text-ink/80 transition hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={19} />
            </button>
            <Link to={user ? '/account' : '/login'} aria-label="Account" className="hidden sm:block">
              <User size={19} />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="relative hidden sm:block">
              <Heart size={19} />
              {productIds.length > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-burgundy text-[9px] text-ivory">
                  {productIds.length}
                </span>
              )}
            </Link>
            <button onClick={() => setDrawerOpen(true)} aria-label="Shopping bag" className="relative">
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-burgundy text-[9px] text-ivory">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-ivory lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-heading text-xl font-semibold">RABIA M</span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-ink/10 py-4 font-heading text-xl text-ink"
                >
                  {link.label}
                </Link>
              ))}
              <Link to={user ? '/account' : '/login'} onClick={() => setMenuOpen(false)} className="mt-4 py-2 text-sm font-semibold uppercase tracking-wide text-ink/70">
                {user ? 'My Account' : 'Login / Signup'}
              </Link>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-semibold uppercase tracking-wide text-ink/70">
                About Rabia M
              </Link>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-semibold uppercase tracking-wide text-ink/70">
                Contact
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-ivory"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-heading text-xl font-semibold">Search</span>
              <button onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X size={22} />
              </button>
            </div>
            <form onSubmit={submitSearch} className="border-b border-ink/10 px-5 pb-4">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="Search for products, categories..."
                className="w-full border-b border-ink/30 bg-transparent py-3 font-heading text-2xl outline-none placeholder:text-ink/30"
              />
            </form>
            <div className="flex flex-wrap gap-2 px-5 py-6">
              {['Luxury Pret', 'Lawn', 'Formal', 'Kids', 'Sale'].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSearchOpen(false)
                    navigate(`/search?q=${encodeURIComponent(s)}`)
                  }}
                  className="rounded-full border border-ink/20 px-4 py-2 text-xs font-medium uppercase tracking-wide text-ink/70 hover:border-ink hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
