import { NavLink } from 'react-router-dom'
import { Heart, Home, Search, ShoppingBag, User } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'

const ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account', label: 'Account', icon: User },
]

export default function MobileNav() {
  const { itemCount, setDrawerOpen } = useCart()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-ink/10 bg-ivory py-2 lg:hidden">
      {ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium uppercase tracking-wide ${
              isActive ? 'text-ink' : 'text-ink/40'
            }`
          }
        >
          <Icon size={19} />
          {label}
        </NavLink>
      ))}
      <button
        onClick={() => setDrawerOpen(true)}
        className="relative flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-ink/40"
      >
        <ShoppingBag size={19} />
        Bag
        {itemCount > 0 && (
          <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-burgundy text-[9px] text-ivory">
            {itemCount}
          </span>
        )}
      </button>
    </nav>
  )
}
