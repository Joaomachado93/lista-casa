<script setup>
import { onMounted, onBeforeUnmount, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import ItemCard from '@/components/ItemCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useItems } from '@/composables/useItems'
import { useItemsStore } from '@/stores/items'

const { watchItems, stopWatching } = useItems()
const itemsStore = useItemsStore()

function formatDay(ts) {
  if (!ts?.seconds) return 'Sem data'
  const date = new Date(ts.seconds * 1000)
  return date.toLocaleDateString('pt-PT', {
    weekday: 'long',
    day: '2-digit',
    month: 'long'
  })
}

const grouped = computed(() => {
  const groups = new Map()
  for (const item of itemsStore.bought) {
    const key = formatDay(item.boughtAt)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(item)
  }
  return Array.from(groups.entries())
})

onMounted(() => watchItems())
onBeforeUnmount(() => stopWatching())
</script>

<template>
  <div class="min-h-dvh bg-base-100 pb-20">
    <AppHeader />

    <main class="mx-auto max-w-2xl px-4 py-4">
      <div class="mb-4 flex items-baseline justify-between">
        <h2 class="text-xl font-semibold">Histórico</h2>
        <span class="text-sm opacity-60">{{ itemsStore.bought.length }} comprados</span>
      </div>

      <EmptyState
        v-if="!itemsStore.bought.length"
        icon="📦"
        title="Ainda sem histórico"
        description="Quando marcares itens como comprados, aparecem aqui agrupados por dia."
      />

      <div v-else class="space-y-6">
        <section v-for="[day, items] in grouped" :key="day">
          <h3 class="mb-2 text-sm font-medium uppercase tracking-wide opacity-50">
            {{ day }}
          </h3>
          <div class="space-y-2">
            <ItemCard
              v-for="item in items"
              :key="item.id"
              :item="item"
              variant="bought"
            />
          </div>
        </section>
      </div>
    </main>
  </div>
</template>
