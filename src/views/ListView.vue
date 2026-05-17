<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import AppHeader from '@/components/AppHeader.vue'
import ItemCard from '@/components/ItemCard.vue'
import ItemForm from '@/components/ItemForm.vue'
import EmptyState from '@/components/EmptyState.vue'
import { useItems, CATEGORIES } from '@/composables/useItems'
import { useHousehold } from '@/composables/useHousehold'
import { useItemsStore } from '@/stores/items'

const { watchItems, stopWatching } = useItems()
const { watchHousehold, stopWatching: stopHousehold } = useHousehold()
const itemsStore = useItemsStore()

const showForm = ref(false)
const filter = ref('all') // all | <category id>

const filteredNeeded = computed(() => {
  if (filter.value === 'all') return itemsStore.needed
  return itemsStore.needed.filter((i) => (i.category || 'outros') === filter.value)
})

const activeCategoryIds = computed(() => {
  const set = new Set(itemsStore.needed.map((i) => i.category || 'outros'))
  return CATEGORIES.filter((c) => set.has(c.id))
})

onMounted(() => {
  watchHousehold()
  watchItems()
})
onBeforeUnmount(() => {
  stopWatching()
  stopHousehold()
})
</script>

<template>
  <div class="min-h-dvh bg-base-100 pb-32">
    <AppHeader />

    <main class="mx-auto max-w-2xl px-4 py-4">
      <div class="mb-4 flex items-baseline justify-between">
        <h2 class="text-xl font-semibold">A faltar</h2>
        <span class="text-sm opacity-60">{{ itemsStore.needed.length }} itens</span>
      </div>

      <div
        v-if="activeCategoryIds.length"
        class="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1"
      >
        <button
          class="btn btn-sm flex-shrink-0"
          :class="filter === 'all' ? 'btn-primary' : 'btn-ghost border border-base-300'"
          @click="filter = 'all'"
        >
          Todas
        </button>
        <button
          v-for="c in activeCategoryIds"
          :key="c.id"
          class="btn btn-sm flex-shrink-0 gap-1"
          :class="filter === c.id ? 'btn-primary' : 'btn-ghost border border-base-300'"
          @click="filter = c.id"
        >
          <span>{{ c.emoji }}</span>
          <span>{{ c.label }}</span>
        </button>
      </div>

      <div
        v-if="itemsStore.loading && !itemsStore.items.length"
        class="flex justify-center py-12"
      >
        <span class="loading loading-spinner loading-lg text-primary" />
      </div>

      <EmptyState
        v-else-if="!itemsStore.needed.length"
        icon="🎉"
        title="Tudo em ordem"
        description="Não há nada em falta. Carrega no + quando perceberes que algo está a acabar."
      />

      <EmptyState
        v-else-if="!filteredNeeded.length"
        icon="🔍"
        title="Nada nesta categoria"
        description="Muda o filtro ou adiciona um item nesta categoria."
      />

      <TransitionGroup
        v-else
        tag="div"
        class="space-y-2"
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0 -translate-y-1"
        leave-active-class="transition duration-150 absolute"
        leave-to-class="opacity-0 translate-x-4"
      >
        <ItemCard v-for="item in filteredNeeded" :key="item.id" :item="item" />
      </TransitionGroup>
    </main>

    <button
      class="btn btn-circle btn-primary btn-lg fixed bottom-6 right-6 z-20 shadow-xl shadow-primary/30"
      :class="{ 'opacity-0 pointer-events-none': showForm }"
      aria-label="Adicionar item"
      @click="showForm = true"
    >
      <svg viewBox="0 0 24 24" class="h-7 w-7" fill="none">
        <path
          d="M12 5v14M5 12h14"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
        />
      </svg>
    </button>

    <ItemForm :open="showForm" @close="showForm = false" />
  </div>
</template>
