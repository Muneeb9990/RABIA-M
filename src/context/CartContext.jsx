import { createContext, useContext, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const CartContext = createContext(null)

function lineKey(productId, size, color) {
  return `${productId}__${size}__${color}`
}

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('rabiam_cart', [])
  const [isDrawerOpen, setDrawerOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState(null)

  const addToCart = (product, { size, color, quantity = 1 }) => {
    setItems((prev) => {
      const key = lineKey(product.id, size, color)
      const existing = prev.find((i) => lineKey(i.productId, i.size, i.color) === key)
      if (existing) {
        return prev.map((i) =>
          lineKey(i.productId, i.size, i.color) === key ? { ...i, quantity: i.quantity + quantity } : i
        )
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          price: product.price,
          size,
          color,
          quantity,
        },
      ]
    })
    setLastAdded(product)
    setDrawerOpen(true)
  }

  const removeFromCart = (productId, size, color) => {
    setItems((prev) => prev.filter((i) => lineKey(i.productId, i.size, i.color) !== lineKey(productId, size, color)))
  }

  const updateQuantity = (productId, size, color, quantity) => {
    if (quantity < 1) return
    setItems((prev) =>
      prev.map((i) =>
        lineKey(i.productId, i.size, i.color) === lineKey(productId, size, color) ? { ...i, quantity } : i
      )
    )
  }

  const clearCart = () => setItems([])

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items])
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    itemCount,
    isDrawerOpen,
    setDrawerOpen,
    lastAdded,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
