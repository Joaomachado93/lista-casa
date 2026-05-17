<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: String, default: '🛒' }
})
</script>

<template>
  <div class="flex flex-col items-center justify-center px-6 py-16 text-center">
    <div class="mb-4 text-5xl">{{ icon }}</div>
    <h3 class="mb-1 text-lg font-semibold">{{ title }}</h3>
    <p v-if="description" class="max-w-sm text-sm opacity-70">{{ description }}</p>
  </div>
</template>
