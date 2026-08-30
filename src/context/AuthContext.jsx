import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db, firebaseReady, googleProvider } from '../services/firebase.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!firebaseReady) {
      setLoading(false)
      return
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return unsub
  }, [])

  const requireFirebase = () => {
    if (!firebaseReady) {
      throw new Error(
        'Authentication is not configured yet. Add your Firebase credentials to .env (see .env.example) to enable sign in.'
      )
    }
  }

  const signup = async (name, email, password) => {
    requireFirebase()
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: name })
    await setDoc(doc(db, 'users', cred.user.uid), {
      name,
      email,
      createdAt: new Date().toISOString(),
    })
    return cred.user
  }

  const login = async (email, password) => {
    requireFirebase()
    const cred = await signInWithEmailAndPassword(auth, email, password)
    return cred.user
  }

  const loginWithGoogle = async () => {
    requireFirebase()
    const cred = await signInWithPopup(auth, googleProvider)
    return cred.user
  }

  const logout = async () => {
    requireFirebase()
    await signOut(auth)
  }

  const resetPassword = async (email) => {
    requireFirebase()
    await sendPasswordResetEmail(auth, email)
  }

  const value = {
    user,
    loading,
    firebaseReady,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
