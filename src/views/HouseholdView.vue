<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import { useHousehold } from '@/composables/useHousehold'
import { useHouseholdStore } from '@/stores/household'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const householdStore = useHouseholdStore()
const { watchHousehold, stopWatching, leaveHousehold } = useHousehold()

const copied = ref(false)
const leaving = ref(false)

async function copyCode() {
  if (!householdStore.shareCode) return
  try {
    await navigator.clipboard.writeText(householdStore.shareCode)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch (e) {
    console.error(e)
  }
}

async function shareLink() {
  if (!householdStore.shareCode) return
  const text = `Junta-te ao agregado "${householdStore.household?.name}" na app Lista de Casa com o código: ${householdStore.shareCode}`
  if (navigator.share) {
    try {
      await navigator.share({ text })
    } catch {
      /* user cancelled */
    }
  } else {
    copyCode()
  }
}

async function handleLeave() {
  if (!confirm('Sair deste agregado? Vais deixar de ver a lista partilhada.')) return
  leaving.value = true
  await leaveHousehold()
  leaving.value = false
  router.push({ name: 'onboarding' })
}

onMounted(() => watchHousehold())
onBeforeUnmount(() => stopWatching())
</script>

<template>
  <div class="min-h-dvh bg-base-100 pb-20">
    <AppHeader />

    <main class="mx-auto max-w-2xl space-y-6 px-4 py-4">
      <section class="rounded-2xl border border-base-300 bg-base-200 p-5">
        <p class="mb-1 text-xs uppercase tracking-wide opacity-60">Agregado</p>
        <h2 class="mb-4 text-2xl font-bold">
          {{ householdStore.household?.name || '…' }}
        </h2>

        <div class="mb-2 text-xs uppercase tracking-wide opacity-60">
          Código de partilha
        </div>
        <div
          class="mb-3 flex items-center justify-between rounded-xl bg-base-100 px-4 py-3"
        >
          <span class="text-3xl font-bold tracking-[0.4em] text-primary">
            {{ householdStore.shareCode || '------' }}
          </span>
          <button class="btn btn-ghost btn-sm" @click="copyCode">
            {{ copied ? '✓ Copiado' : 'Copiar' }}
          </button>
        </div>
        <button class="btn btn-primary btn-block" @click="shareLink">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
            <path
              d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M16 6l-4-4-4 4M12 2v14"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Partilhar
        </button>
      </section>

      <section>
        <h3 class="mb-3 text-sm font-medium uppercase tracking-wide opacity-60">
          Membros ({{ householdStore.members.length }})
        </h3>
        <ul class="space-y-2">
          <li
            v-for="m in householdStore.members"
            :key="m.uid"
            class="flex items-center gap-3 rounded-2xl border border-base-300 bg-base-200 p-3"
          >
            <div class="avatar">
              <div class="w-10 rounded-full ring-1 ring-base-300">
                <img v-if="m.photoURL" :src="m.photoURL" alt="" />
                <div
                  v-else
                  class="grid h-full w-full place-items-center bg-base-300 text-sm"
                >
                  {{ m.displayName?.[0]?.toUpperCase() }}
                </div>
              </div>
            </div>
            <div class="min-w-0 flex-1">
              <p class="truncate font-medium">
                {{ m.displayName }}
                <span
                  v-if="m.uid === authStore.user?.uid"
                  class="text-xs font-normal opacity-60"
                  >(tu)</span
                >
              </p>
              <p v-if="m.email" class="truncate text-xs opacity-60">{{ m.email }}</p>
            </div>
          </li>
        </ul>
      </section>

      <button
        class="btn btn-outline btn-error btn-block"
        :disabled="leaving"
        @click="handleLeave"
      >
        <span v-if="leaving" class="loading loading-spinner loading-sm" />
        <span v-else>Sair deste agregado</span>
      </button>
    </main>
  </div>
</template>
