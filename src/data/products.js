import { productImages } from './imageConfig.js'

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

const RAW_PRODUCTS = [
  { name: 'Noor-e-Gul', category: 'lawn', price: 8990, oldPrice: null, isNew: true, bestSeller: true, imageKey: 'set1', fabric: 'Pure Lawn', desc: 'A soft embroidered lawn suit finished with delicate floral motifs, designed for effortless everyday elegance.' },
  { name: 'Meher', category: 'luxury-pret', price: 18990, oldPrice: null, isNew: true, bestSeller: false, imageKey: 'set2', fabric: 'Silk Blend', desc: 'A refined pret piece cut for movement, with subtle sheen and tailored detailing.' },
  { name: 'Zarqa', category: 'luxury-formals', price: 24990, oldPrice: 29990, isNew: true, bestSeller: true, imageKey: 'set3', fabric: 'Embroidered Net', desc: 'A statement formal ensemble layered with intricate handwork for occasions that call for presence.' },
  { name: 'Aabroo', category: 'unstitched', price: 12490, oldPrice: null, isNew: true, bestSeller: false, imageKey: 'set4', fabric: 'Unstitched Cambric', desc: 'A three-piece unstitched set with fine embroidery, ready to be tailored to your silhouette.' },
  { name: 'Gulnaar', category: 'festive', price: 21990, oldPrice: 26990, isNew: true, bestSeller: true, imageKey: 'set5', fabric: 'Chiffon', desc: 'Festive layers of chiffon and embroidery designed for celebrations that deserve to shimmer.' },
  { name: 'Sitara', category: 'ready-to-wear', price: 14990, oldPrice: null, isNew: true, bestSeller: false, imageKey: 'set6', fabric: 'Cotton Silk', desc: 'A ready-to-wear piece balancing structure and comfort, finished with subtle embellishment.' },
  { name: 'Roshni', category: 'kids', price: 6990, oldPrice: null, isNew: true, bestSeller: false, imageKey: 'set7', fabric: 'Soft Cotton', desc: "A gentle, breathable piece from the Rabia M kids' edit, made for little ones who love to twirl." },
  { name: 'Mahveen', category: 'accessories', price: 4490, oldPrice: null, isNew: true, bestSeller: true, imageKey: 'set8', fabric: 'Mixed Metal', desc: 'A hand-finished accessory piece designed to complete any Rabia M look.' },

  { name: 'Anaya', category: 'lawn', price: 9490, oldPrice: 11490, isNew: false, bestSeller: true, imageKey: 'set2', fabric: 'Pure Lawn', desc: 'Everyday elegance in soft lawn, printed with an original Rabia M motif.' },
  { name: 'Behroze', category: 'luxury-pret', price: 19990, oldPrice: null, isNew: false, bestSeller: true, imageKey: 'set3', fabric: 'Silk Blend', desc: 'A tailored pret silhouette for the modern Rabia M woman.' },
  { name: 'Dilnasheen', category: 'luxury-formals', price: 32990, oldPrice: 38990, isNew: false, bestSeller: true, imageKey: 'set4', fabric: 'Embroidered Net', desc: 'A heavily embellished formal piece reserved for the most memorable evenings.' },
  { name: 'Farah', category: 'unstitched', price: 10990, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set5', fabric: 'Unstitched Lawn', desc: 'A classic unstitched three-piece with delicate embroidery panels.' },
  { name: 'Hania', category: 'festive', price: 23990, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set6', fabric: 'Chiffon', desc: 'Festive drape and embroidery, designed for celebration season.' },
  { name: 'Iqra', category: 'ready-to-wear', price: 13990, oldPrice: 16990, isNew: false, bestSeller: false, imageKey: 'set7', fabric: 'Cotton Silk', desc: 'A versatile ready-to-wear piece for day-to-night dressing.' },
  { name: 'Juman', category: 'kids', price: 7490, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set8', fabric: 'Soft Cotton', desc: 'A playful, comfortable piece from the Rabia M kids collection.' },
  { name: 'Kiran', category: 'accessories', price: 3990, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set1', fabric: 'Mixed Metal', desc: 'A delicate accessory finished with a soft champagne-gold tone.' },

  { name: 'Laraib', category: 'lawn', price: 9990, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set4', fabric: 'Pure Lawn', desc: 'A fresh seasonal lawn print with a modern silhouette.' },
  { name: 'Mehrunisa', category: 'luxury-pret', price: 21990, oldPrice: 25990, isNew: false, bestSeller: false, imageKey: 'set5', fabric: 'Silk Blend', desc: 'A luxury pret piece with architectural draping.' },
  { name: 'Noorjahan', category: 'luxury-formals', price: 27990, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set6', fabric: 'Embroidered Net', desc: 'A formal piece rich in embroidery and considered detail.' },
  { name: 'Onaiza', category: 'unstitched', price: 11490, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set7', fabric: 'Unstitched Cambric', desc: 'A refined unstitched set designed for tailoring to your fit.' },
  { name: 'Parisa', category: 'festive', price: 25990, oldPrice: 29990, isNew: false, bestSeller: false, imageKey: 'set8', fabric: 'Chiffon', desc: 'A festive statement piece with layered embroidery.' },
  { name: 'Qurat', category: 'ready-to-wear', price: 15990, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set1', fabric: 'Cotton Silk', desc: 'A tailored ready-to-wear silhouette for everyday polish.' },
  { name: 'Rania', category: 'kids', price: 6490, oldPrice: null, isNew: false, bestSeller: false, imageKey: 'set2', fabric: 'Soft Cotton', desc: 'A charming piece from the Rabia M kids edit.' },
  { name: 'Sana', category: 'accessories', price: 5490, oldPrice: 6490, isNew: false, bestSeller: false, imageKey: 'set3', fabric: 'Mixed Metal', desc: 'A statement accessory to complete your Rabia M look.' },
]

export const PRODUCTS = RAW_PRODUCTS.map((p, i) => ({
  id: `rm-${i + 1}`,
  slug: slugify(p.name),
  images: productImages[p.imageKey],
  sizes: p.category === 'unstitched' ? ['Unstitched'] : ['S', 'M', 'L', 'XL'],
  colors: ['Ivory', 'Burgundy', 'Black'],
  inStock: true,
  ...p,
}))

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getProductsByCategory(category) {
  if (!category || category === 'all') return PRODUCTS
  return PRODUCTS.filter((p) => p.category === category)
}

export function getRelatedProducts(product, count = 4) {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, count)
}

export function getNewArrivals(count = 8) {
  return PRODUCTS.filter((p) => p.isNew).slice(0, count)
}

export function getBestSellers(count = 8) {
  return PRODUCTS.filter((p) => p.bestSeller).slice(0, count)
}

export function getSaleProducts() {
  return PRODUCTS.filter((p) => p.oldPrice)
}

export function searchProducts(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q)
  )
}
