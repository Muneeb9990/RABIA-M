import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore'
import { db, firebaseReady } from './firebase.js'

const LOCAL_KEY = 'rabiam_orders'

function readLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) || []
  } catch {
    return []
  }
}

function writeLocalOrders(orders) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(orders))
}

/**
 * Places an order. Writes to Firestore `orders/` when Firebase is configured
 * and the user is signed in; otherwise persists locally so checkout still
 * works end-to-end in demo mode.
 */
export async function placeOrder({ uid, items, total, customer, shipping, deliveryMethod, paymentMethod }) {
  const order = {
    items,
    total,
    customer,
    shipping,
    deliveryMethod,
    paymentMethod,
    status: 'placed',
    createdAt: new Date().toISOString(),
  }

  if (firebaseReady && db && uid) {
    const ref = await addDoc(collection(db, 'orders'), {
      ...order,
      uid,
      createdAt: serverTimestamp(),
    })
    return { id: ref.id, ...order }
  }

  const local = readLocalOrders()
  const withId = { id: `local-${Date.now()}`, ...order }
  writeLocalOrders([withId, ...local])
  return withId
}

export async function getOrdersForUser(uid) {
  if (firebaseReady && db && uid) {
    try {
      // Sorted client-side (rather than via Firestore orderBy) so this query
      // never needs a composite index to be created in the Firebase console.
      const q = query(collection(db, 'orders'), where('uid', '==', uid))
      const snap = await getDocs(q)
      const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      return orders.sort((a, b) => {
        const aTime = a.createdAt?.toMillis ? a.createdAt.toMillis() : new Date(a.createdAt).getTime()
        const bTime = b.createdAt?.toMillis ? b.createdAt.toMillis() : new Date(b.createdAt).getTime()
        return bTime - aTime
      })
    } catch (err) {
      console.error('Failed to fetch orders:', err.message)
      return []
    }
  }
  return readLocalOrders()
}
