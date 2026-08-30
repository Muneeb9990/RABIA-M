import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { formatPKR, discountPercent } from '../../utils/format.js'
import { useWishlist } from '../../context/WishlistContext.jsx'
import { useCart } from '../../context/CartContext.jsx'

export default function ProductCard({ product, index = 0 }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const [hovered, setHovered] = useState(false)
  const wishlisted = isWishlisted(product.id)
  const discount = discountPercent(product.price, product.oldPrice)

  const handleQuickAdd = (e) => {
    e.preventDefault()
    addToCart(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 })
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.05 }}
      className="group relative"
    >
      <Link
        to={`/product/${product.slug}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="block"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-beige">
          <img
            src={hovered ? product.images[1] : product.images[0]}
            alt={`${product.name} — ${product.category.replace('-', ' ')}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {discount && (
            <span className="absolute left-3 top-3 bg-burgundy px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-ivory">
              {discount}% Off
            </span>
          )}
          {product.isNew && !discount && (
            <span className="absolute left-3 top-3 bg-ink px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-ivory">
              New
            </span>
          )}
          <button
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 shadow-sm transition hover:bg-ivory"
          >
            <Heart size={16} className={wishlisted ? 'fill-burgundy text-burgundy' : 'text-ink'} />
          </button>

          <button
            onClick={handleQuickAdd}
            className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 bg-ink/90 py-2.5 text-xs font-semibold uppercase tracking-wide text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ShoppingBag size={14} /> Quick Add
          </button>
        </div>

        <div className="mt-3 space-y-1">
          <p className="text-[11px] uppercase tracking-wide text-ink/50">{product.category.replace(/-/g, ' ')}</p>
          <h3 className="font-heading text-lg text-ink">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-ink">{formatPKR(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-ink/40 line-through">{formatPKR(product.oldPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
