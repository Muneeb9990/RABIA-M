import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { PRODUCTS } from '../data/products.js'
import { useWishlist } from '../context/WishlistContext.jsx'
import ProductCard from '../components/common/ProductCard.jsx'

export default function Wishlist() {
  const { productIds } = useWishlist()
  const items = PRODUCTS.filter((p) => productIds.includes(p.id))

  return (
    <div className="mx-auto max-w-8xl px-4 py-10 sm:px-8">
      <h1 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">My Wishlist</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <Heart size={40} className="text-ink/20" />
          <p className="text-sm text-ink/60">Your wishlist is empty.</p>
          <Link to="/new-arrivals" className="bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-wide text-ivory">
            Discover New Arrivals
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
