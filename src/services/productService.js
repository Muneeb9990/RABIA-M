/**
 * Product data currently ships from src/data/products.js so the storefront
 * works fully offline/out of the box. This service layer is the seam where
 * a real Firestore `products/` collection would plug in later — swap the
 * implementations below for Firestore queries without touching any page.
 */
import {
  PRODUCTS,
  getProductBySlug,
  getProductsByCategory,
  getRelatedProducts,
  getNewArrivals,
  getBestSellers,
  getSaleProducts,
  searchProducts,
} from '../data/products.js'

export async function fetchAllProducts() {
  return Promise.resolve(PRODUCTS)
}

export async function fetchProductBySlug(slug) {
  return Promise.resolve(getProductBySlug(slug))
}

export async function fetchProductsByCategory(category) {
  return Promise.resolve(getProductsByCategory(category))
}

export async function fetchRelatedProducts(product) {
  return Promise.resolve(getRelatedProducts(product))
}

export async function fetchNewArrivals() {
  return Promise.resolve(getNewArrivals())
}

export async function fetchBestSellers() {
  return Promise.resolve(getBestSellers())
}

export async function fetchSaleProducts() {
  return Promise.resolve(getSaleProducts())
}

export async function fetchSearchResults(q) {
  return Promise.resolve(searchProducts(q))
}
