<script setup>
import { onMounted } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useAuthStore } from '@/stores/auth'
import { firebaseReady } from '@/firebase/config'
import SetupView from '@/views/SetupView.vue'

const authStore = useAuthStore()
const { init } = useAuth()

onMounted(() => {
  if (firebaseReady) init()
})
</script>

<template>
  <SetupView v-if="!firebaseReady" />
  <div v-else-if="!authStore.ready" class="grid min-h-dvh place-items-center">
    <span class="loading loading-spinner loading-lg text-primary" />
  </div>
  <router-view v-else />
</template>
