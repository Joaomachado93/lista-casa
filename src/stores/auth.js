import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const ready = ref(false)

  const isAuthenticated = computed(() => !!user.value)

  function setUser(u) {
    user.value = u
      ? {
          uid: u.uid,
          displayName: u.displayName || u.email?.split('@')[0] || 'Sem nome',
          email: u.email,
          photoURL: u.photoURL
        }
      : null
  }

  function setReady() {
    ready.value = true
  }

  return { user, ready, isAuthenticated, setUser, setReady }
})
