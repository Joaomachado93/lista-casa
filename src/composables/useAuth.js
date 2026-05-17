import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { auth, googleProvider } from '@/firebase/config'
import { useAuthStore } from '@/stores/auth'
import { useHouseholdStore } from '@/stores/household'
import { useItemsStore } from '@/stores/items'

let initialized = false

export function useAuth() {
  const authStore = useAuthStore()
  const householdStore = useHouseholdStore()
  const itemsStore = useItemsStore()

  function init() {
    if (initialized) return
    initialized = true
    onAuthStateChanged(auth, (user) => {
      authStore.setUser(user)
      authStore.setReady()
      if (!user) {
        householdStore.reset()
        itemsStore.reset()
      }
    })
  }

  async function loginWithGoogle() {
    return signInWithPopup(auth, googleProvider)
  }

  async function logout() {
    await signOut(auth)
  }

  return { init, loginWithGoogle, logout }
}
