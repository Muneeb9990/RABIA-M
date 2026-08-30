import { createContext, useContext, useEffect } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { db, firebaseReady } from '../services/firebase.js'
import { useAuth } from './AuthContext.jsx'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [productIds, setProductIds] = useLocalStorage('rabiam_wishlist', [])
  const { user } = useAuth()

  // When a user logs in, merge their Firestore wishlist with the local guest wishlist.
  useEffect(() => {
    if (!firebaseReady || !db || !user) return
    const ref = doc(db, 'wishlists', user.uid)
    getDoc(ref)
      .then((snap) => {
        const remote = snap.exists() ? snap.data().productIds || [] : []
        const merged = Array.from(new Set([...remote, ...productIds]))
        setProductIds(merged)
        return setDoc(ref, { productIds: merged, updatedAt: new Date().toISOString() }, { merge: true })
      })
      .catch((err) => console.error('Failed to sync wishlist:', err.message))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const persistRemote = (next) => {
    if (firebaseReady && db && user) {
      setDoc(doc(db, 'wishlists', user.uid), { productIds: next, updatedAt: new Date().toISOString() }, { merge: true }).catch(
        (err) => console.error('Failed to save wishlist:', err.message)
      )
    }
  }

  const toggleWishlist = (productId) => {
    setProductIds((prev) => {
      const next = prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
      persistRemote(next)
      return next
    })
  }

  const isWishlisted = (productId) => productIds.includes(productId)

  const value = { productIds, toggleWishlist, isWishlisted }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
