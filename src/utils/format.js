export function formatPKR(amount) {
  return `Rs. ${Number(amount).toLocaleString('en-PK')}`
}

export function discountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return null
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

/**
 * Formats a date that may be a Firestore Timestamp (has .toDate()), an ISO
 * string (local/demo orders), or already a Date — used for order history
 * where orders can come from either source.
 */
export function formatOrderDate(value) {
  const date = value?.toDate ? value.toDate() : new Date(value)
  if (Number.isNaN(date.getTime())) return 'Just now'
  return date.toLocaleDateString()
}
