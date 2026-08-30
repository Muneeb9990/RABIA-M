import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fetchNewArrivals } from '../../services/productService.js'
import ProductCard from '../common/ProductCard.jsx'
import ProductGridSkeleton from '../common/ProductGridSkeleton.jsx'
import SectionHeading from '../common/SectionHeading.jsx'

export default function NewArrivalsSection() {
  const [products, setProducts] = useState(null)

  useEffect(() => {
    fetchNewArrivals().then(setProducts)
  }, [])

  return (
    <section className="mx-auto max-w-8xl px-4 py-20 sm:px-8">
      <div className="flex items-end justify-between">
        <SectionHeading
          align="left"
          eyebrow="Just In"
          title="New Arrivals"
          subtitle="Discover the latest expressions of elegance."
        />
        <Link to="/new-arrivals" className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-wide text-ink/70 hover:text-ink sm:flex">
          View All <ArrowRight size={14} />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products ? (
          products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
        ) : (
          <ProductGridSkeleton />
        )}
      </div>
    </section>
  )
}
