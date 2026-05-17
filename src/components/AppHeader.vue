<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useAuthStore } from '@/stores/auth'
import { useHouseholdStore } from '@/stores/household'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const householdStore = useHouseholdStore()
const { logout } = useAuth()

async function handleLogout() {
  await logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header
    class="safe-top sticky top-0 z-30 border-b border-base-300 bg-base-100/85 backdrop-blur"
  >
    <div class="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
      <div class="flex items-center gap-2">
        <div
          class="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-content"
        >
          <svg viewBox="0 0 24 24" fill="none" class="h-5 w-5">
            <path
              d="M6 7h12M6 12h12M6 17h7"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <div class="leading-tight">
          <p class="text-base font-semibold">Lista de Casa</p>
          <p v-if="householdStore.household?.name" class="text-xs opacity-70">
            {{ householdStore.household.name }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-1">
        <router-link
          :to="{ name: 'list' }"
          class="btn btn-ghost btn-sm"
          :class="route.name === 'list' ? 'text-primary' : 'opacity-70'"
        >
          Lista
        </router-link>
        <router-link
          :to="{ name: 'history' }"
          class="btn btn-ghost btn-sm"
          :class="route.name === 'history' ? 'text-primary' : 'opacity-70'"
        >
          Histórico
        </router-link>
        <div class="dropdown dropdown-end">
          <label tabindex="0" class="btn btn-ghost btn-circle avatar">
            <div class="w-9 rounded-full ring-1 ring-base-300">
              <img
                v-if="authStore.user?.photoURL"
                :src="authStore.user.photoURL"
                alt="avatar"
              />
              <div
                v-else
                class="grid h-full w-full place-items-center bg-base-300 text-sm"
              >
                {{ authStore.user?.displayName?.[0]?.toUpperCase() || '?' }}
              </div>
            </div>
          </label>
          <ul
            tabindex="0"
            class="menu dropdown-content z-40 mt-2 w-56 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
          >
            <li class="px-3 py-2">
              <div class="leading-tight pointer-events-none">
                <p class="text-sm font-medium">{{ authStore.user?.displayName }}</p>
                <p class="text-xs opacity-60">{{ authStore.user?.email }}</p>
              </div>
            </li>
            <li>
              <router-link :to="{ name: 'household' }">Agregado</router-link>
            </li>
            <li>
              <button @click="handleLogout">Sair</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </header>
</template>
