import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Music2, MapPin } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', to: '/new-arrivals' },
      { label: 'Unstitched', to: '/collection/unstitched' },
      { label: 'Luxury Pret', to: '/collection/luxury-pret' },
      { label: 'Luxury Formals', to: '/collection/luxury-formals' },
      { label: 'Sale', to: '/sale' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'FAQs', to: '/contact#faqs' },
      { label: 'Shipping', to: '/contact#shipping' },
      { label: 'Returns & Exchanges', to: '/contact#returns' },
      { label: 'Size Guide', to: '/contact#size-guide' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Our Story', to: '/about' },
      { label: 'The Team', to: '/about#team' },
      { label: 'Careers', to: '/contact' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="mt-24 border-t border-ink/10 bg-beige pb-24 pt-16 lg:pb-16">
      <div className="mx-auto max-w-8xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-ink/10 pb-12 lg:flex-row lg:items-center">
          <div>
            <p className="font-heading text-2xl font-semibold text-ink">Join the Rabia M world.</p>
            <p className="mt-1 text-sm text-ink/60">New arrivals, exclusive edits, and stories from the atelier.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full max-w-sm gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-ink/20 bg-ivory px-4 py-3 text-sm outline-none focus:border-ink"
            />
            <button type="submit" className="whitespace-nowrap bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
              Subscribe
            </button>
          </form>
        </div>
        {subscribed && <p className="-mt-8 mb-8 text-xs text-burgundy">Thank you for subscribing to Rabia M.</p>}

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <Link to="/" className="font-heading text-2xl font-semibold text-ink">
              RABIA M
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink/60">
              Premium Pakistani women's fashion — elegant, timeless, and made for every story.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" aria-label="Instagram" className="text-ink/60 hover:text-ink">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="text-ink/60 hover:text-ink">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="TikTok" className="text-ink/60 hover:text-ink">
                <Music2 size={18} />
              </a>
              <a href="#" aria-label="Pinterest" className="text-ink/60 hover:text-ink">
                <MapPin size={18} />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink/50">{col.title}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-ink/70 hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-ink/10 pt-6 text-center text-xs text-ink/50">
          <p>&copy; 2026 RABIA M. All rights reserved.</p>
          <p className="mt-1">Founded with vision by Rabia Muneeb, Muneeb Iqbal, and inspired by Zaviyar Sikander.</p>
        </div>
      </div>
    </footer>
  )
}
