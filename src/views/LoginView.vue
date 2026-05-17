<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useHouseholdStore } from '@/stores/household'

const router = useRouter()
const { loginWithGoogle } = useAuth()
const householdStore = useHouseholdStore()

const loading = ref(false)
const error = ref(null)

async function handleLogin() {
  loading.value = true
  error.value = null
  try {
    await loginWithGoogle()
    router.push(householdStore.hasHousehold ? { name: 'list' } : { name: 'onboarding' })
  } catch (e) {
    error.value = e.message || 'Falha ao iniciar sessão'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="safe-top safe-bottom flex min-h-dvh flex-col items-center justify-center px-6 py-10"
  >
    <div class="w-full max-w-sm space-y-8 text-center">
      <div class="space-y-3">
        <div
          class="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary text-primary-content shadow-lg shadow-primary/30"
        >
          <svg viewBox="0 0 24 24" fill="none" class="h-8 w-8">
            <path
              d="M6 7h12M6 12h12M6 17h7"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <h1 class="text-3xl font-bold tracking-tight">Lista de Casa</h1>
        <p class="text-sm opacity-70">
          A lista partilhada de tudo o que falta em casa — em tempo real para a família
          toda.
        </p>
      </div>

      <button
        class="btn btn-lg w-full bg-white text-slate-900 hover:bg-slate-100"
        :disabled="loading"
        @click="handleLogin"
      >
        <svg viewBox="0 0 48 48" class="h-5 w-5">
          <path
            fill="#FFC107"
            d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"
          />
          <path
            fill="#FF3D00"
            d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c5.2 0 9.9-2 13.5-5.2l-6.2-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.1-11.3-7.9l-6.6 5.1C9.5 39.6 16.2 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4-4 5.4l6.2 5.3C40.8 35.5 44 30.2 44 24c0-1.2-.1-2.4-.4-3.5z"
          />
        </svg>
        <span v-if="loading" class="loading loading-spinner loading-sm" />
        <span v-else>Entrar com Google</span>
      </button>

      <div v-if="error" class="alert alert-error text-sm">{{ error }}</div>

      <p class="text-xs opacity-50">
        Ao entrar, podes criar um agregado novo ou juntar-te a um já existente com um
        código.
      </p>
    </div>
  </div>
</template>
