<script setup>
import { onMounted } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const { init } = useAuth()

onMounted(() => {
  init()
})
</script>

<template>
  <div v-if="!authStore.ready" class="grid min-h-dvh place-items-center">
    <span class="loading loading-spinner loading-lg text-primary" />
  </div>
  <router-view v-else />
</template>
