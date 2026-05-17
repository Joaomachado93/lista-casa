import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useItemsStore = defineStore('items', () => {
  const items = ref([])
  const loading = ref(false)
  const error = ref(null)

  const needed = computed(() =>
    items.value
      .filter((i) => i.status === 'needed')
      .sort((a, b) => (b.addedAt?.seconds || 0) - (a.addedAt?.seconds || 0))
  )

  const bought = computed(() =>
    items.value
      .filter((i) => i.status === 'bought')
      .sort((a, b) => (b.boughtAt?.seconds || 0) - (a.boughtAt?.seconds || 0))
  )

  const neededByCategory = computed(() => {
    const groups = {}
    for (const item of needed.value) {
      const cat = item.category || 'outros'
      if (!groups[cat]) groups[cat] = []
      groups[cat].push(item)
    }
    return groups
  })

  function setItems(list) {
    items.value = list
  }

  function reset() {
    items.value = []
    error.value = null
  }

  return {
    items,
    loading,
    error,
    needed,
    bought,
    neededByCategory,
    setItems,
    reset
  }
})
