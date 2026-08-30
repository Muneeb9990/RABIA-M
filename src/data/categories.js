import { categoryImages } from './imageConfig.js'

export const CATEGORIES = [
  { slug: 'unstitched', name: 'Unstitched', image: categoryImages.unstitched },
  { slug: 'luxury-pret', name: 'Luxury Pret', image: categoryImages['luxury-pret'] },
  { slug: 'luxury-formals', name: 'Luxury Formals', image: categoryImages['luxury-formals'] },
  { slug: 'ready-to-wear', name: 'Ready to Wear', image: categoryImages['ready-to-wear'] },
  { slug: 'lawn', name: 'Lawn', image: categoryImages.lawn },
  { slug: 'festive', name: 'Festive', image: categoryImages.festive },
  { slug: 'kids', name: 'Kids', image: categoryImages.kids },
  { slug: 'accessories', name: 'Accessories', image: categoryImages.accessories },
]

export const NAV_LINKS = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Unstitched', to: '/collection/unstitched' },
  { label: 'Luxury Pret', to: '/collection/luxury-pret' },
  { label: 'Luxury Formals', to: '/collection/luxury-formals' },
  { label: 'Ready to Wear', to: '/collection/ready-to-wear' },
  { label: 'Kids', to: '/collection/kids' },
  { label: 'Accessories', to: '/collection/accessories' },
  { label: 'Sale', to: '/sale' },
]

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Unstitched']
export const COLORS = ['Black', 'Burgundy', 'Ivory', 'Beige', 'Gold', 'Emerald', 'Rose']
