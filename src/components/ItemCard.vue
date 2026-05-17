<script setup>
import { computed } from 'vue'
import { useItems, CATEGORIES } from '@/composables/useItems'

const props = defineProps({
  item: { type: Object, required: true },
  variant: { type: String, default: 'needed' }
})

const { markBought, restoreItem, removeItem } = useItems()

const category = computed(
  () => CATEGORIES.find((c) => c.id === props.item.category) || CATEGORIES.at(-1)
)

const subtitle = computed(() => {
  const parts = []
  if (props.item.quantity) parts.push(`${props.item.quantity}${props.item.unit ? ' ' + props.item.unit : ''}`)
  else if (props.item.unit) parts.push(props.item.unit)
  if (props.item.notes) parts.push(props.item.notes)
  return parts.join(' • ')
})

const footer = computed(() => {
  if (props.variant === 'bought' && props.item.boughtBy) {
    return `Comprado por ${props.item.boughtBy.displayName}`
  }
  if (props.item.addedBy) {
    return `Adicionado por ${props.item.addedBy.displayName}`
  }
  return ''
})

async function toggle() {
  if (props.variant === 'needed') await markBought(props.item.id)
  else await restoreItem(props.item.id)
}

async function destroy() {
  if (confirm(`Remover "${props.item.name}"?`)) await removeItem(props.item.id)
}
</script>

<template>
  <div
    class="group flex items-start gap-3 rounded-2xl border border-base-300 bg-base-200 p-3 transition hover:border-primary/50"
    :class="variant === 'bought' ? 'opacity-70' : ''"
  >
    <button
      type="button"
      class="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition"
      :class="
        variant === 'bought'
          ? 'border-success bg-success text-success-content'
          : 'border-base-content/30 hover:border-primary'
      "
      :aria-label="variant === 'bought' ? 'Restaurar' : 'Marcar como comprado'"
      @click="toggle"
    >
      <svg
        v-if="variant === 'bought'"
        viewBox="0 0 24 24"
        class="h-4 w-4"
        fill="none"
      >
        <path
          d="M5 12l4 4 10-10"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <div class="min-w-0 flex-1">
      <div class="flex items-center gap-2">
        <span class="text-lg leading-none">{{ category.emoji }}</span>
        <p
          class="truncate font-medium"
          :class="variant === 'bought' ? 'line-through' : ''"
        >
          {{ item.name }}
        </p>
      </div>
      <p v-if="subtitle" class="mt-0.5 truncate text-sm opacity-70">{{ subtitle }}</p>
      <p v-if="footer" class="mt-1 truncate text-xs opacity-50">{{ footer }}</p>
    </div>

    <button
      type="button"
      class="btn btn-ghost btn-xs btn-circle opacity-0 transition group-hover:opacity-100"
      aria-label="Remover"
      @click="destroy"
    >
      <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none">
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>
