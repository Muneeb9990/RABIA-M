import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Minus, Plus } from 'lucide-react'
import { fetchProductBySlug, fetchRelatedProducts } from '../services/productService.js'
import { formatPKR, discountPercent } from '../utils/format.js'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import Gallery from '../components/product/Gallery.jsx'
import Accordion from '../components/common/Accordion.jsx'
import Breadcrumb from '../components/common/Breadcrumb.jsx'
import ProductCard from '../components/common/ProductCard.jsx'

const ACCORDION_ITEMS = [
  { title: 'Product Details', content: 'Ethically crafted with premium fabric and finished with fine embroidery detail, true to Rabia M\'s house standard of quality.' },
  { title: 'Size Guide', content: 'Refer to our standard Pakistani sizing: S (Bust 36"), M (Bust 38"), L (Bust 40"), XL (Bust 42"). For unstitched pieces, fabric length is included for custom tailoring.' },
  { title: 'Delivery & Shipping', content: 'Standard delivery within Pakistan takes 3–5 working days. Free shipping on orders above Rs. 10,000.' },
  { title: 'Exchange & Returns', content: 'Unstitched and unworn items may be exchanged within 7 days of delivery. Sale items are final.' },
  { title: 'Care Instructions', content: 'Dry clean recommended. Store away from direct sunlight to preserve embroidery and colour.' },
]

export default function ProductDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [size, setSize] = useState(null)
  const [color, setColor] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    fetchProductBySlug(slug).then((p) => {
      setProduct(p || null)
      if (p) {
        setSize(p.sizes[0])
        setColor(p.colors[0])
        fetchRelatedProducts(p).then(setRelated)
      }
    })
  }, [slug])

  if (product === null) {
    return <div className="mx-auto max-w-8xl px-4 py-24 text-center text-ink/50">Loading…</div>
  }
  if (!product) {
    return (
      <div className="mx-auto max-w-8xl px-4 py-24 text-center">
        <p className="font-heading text-2xl">Product not found.</p>
      </div>
    )
  }

  const discount = discountPercent(product.price, product.oldPrice)

  const handleAddToBag = () => {
    addToCart(product, { size, color, quantity })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleBuyNow = () => {
    addToCart(product, { size, color, quantity })
    navigate('/checkout')
  }

  return (
    <div className="mx-auto max-w-8xl px-4 pb-24 pt-8 sm:px-8">
      <Breadcrumb
        items={[
          { label: product.category.replace(/-/g, ' '), to: `/collection/${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <Gallery images={product.images} name={product.name} />

        <div>
          <p className="text-xs uppercase tracking-wide text-ink/50">{product.category.replace(/-/g, ' ')}</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold text-ink sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="font-heading text-2xl font-semibold text-ink">{formatPKR(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-sm text-ink/40 line-through">{formatPKR(product.oldPrice)}</span>
                <span className="bg-burgundy px-2 py-0.5 text-[10px] font-semibold uppercase text-ivory">
                  {discount}% Off
                </span>
              </>
            )}
          </div>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70">{product.desc}</p>
          <p className="mt-2 text-xs uppercase tracking-wide text-ink/50">Fabric: {product.fabric}</p>

          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink">
              Size {size && `— ${size}`}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`border px-4 py-2 text-xs font-medium ${
                    size === s ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ink/70'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink">
              Colour {color && `— ${color}`}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`border px-4 py-2 text-xs font-medium ${
                    color === c ? 'border-ink bg-ink text-ivory' : 'border-ink/20 text-ink/70'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border border-ink/20 px-3 py-2 w-fit">
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
              <Minus size={14} />
            </button>
            <span className="w-6 text-center text-sm">{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
              <Plus size={14} />
            </button>
          </div>

          <div className="mt-6 hidden gap-3 sm:flex">
            <button
              onClick={handleAddToBag}
              className="flex-1 bg-ink py-3.5 text-xs font-semibold uppercase tracking-wide text-ivory transition hover:bg-ink/90"
            >
              {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 border border-ink py-3.5 text-xs font-semibold uppercase tracking-wide text-ink transition hover:bg-ink hover:text-ivory"
            >
              Buy Now
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="grid h-12 w-12 flex-shrink-0 place-items-center border border-ink/20"
            >
              <Heart size={18} className={isWishlisted(product.id) ? 'fill-burgundy text-burgundy' : 'text-ink'} />
            </button>
          </div>

          <div className="mt-10">
            <Accordion items={ACCORDION_ITEMS} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-heading text-2xl font-semibold text-ink">You May Also Like</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Sticky mobile add to bag */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed inset-x-0 bottom-14 z-30 flex gap-3 border-t border-ink/10 bg-ivory p-3 sm:hidden"
      >
        <button
          onClick={handleAddToBag}
          className="flex-1 bg-ink py-3 text-xs font-semibold uppercase tracking-wide text-ivory"
        >
          {added ? 'Added ✓' : 'Add to Bag'}
        </button>
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="grid h-11 w-11 flex-shrink-0 place-items-center border border-ink/20"
        >
          <Heart size={16} className={isWishlisted(product.id) ? 'fill-burgundy text-burgundy' : 'text-ink'} />
        </button>
      </motion.div>
    </div>
  )
}
