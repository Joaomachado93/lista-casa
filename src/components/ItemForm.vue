<script setup>
import { ref } from 'vue'
import { useItems, CATEGORIES } from '@/composables/useItems'

const props = defineProps({
  open: { type: Boolean, default: false }
})
const emit = defineEmits(['close'])

const { addItem } = useItems()

const name = ref('')
const quantity = ref('')
const unit = ref('')
const category = ref('mercearia')
const notes = ref('')
const submitting = ref(false)
const error = ref(null)

function close() {
  if (submitting.value) return
  emit('close')
  reset()
}

function reset() {
  name.value = ''
  quantity.value = ''
  unit.value = ''
  category.value = 'mercearia'
  notes.value = ''
  error.value = null
}

async function submit() {
  if (!name.value.trim()) {
    error.value = 'Indica um nome'
    return
  }
  submitting.value = true
  error.value = null
  try {
    await addItem({
      name: name.value,
      quantity: quantity.value,
      unit: unit.value,
      category: category.value,
      notes: notes.value
    })
    reset()
    emit('close')
  } catch (e) {
    error.value = e.message || 'Erro ao adicionar'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="opacity-0"
    leave-active-class="transition duration-150"
    leave-to-class="opacity-0"
  >
    <div
      v-if="open"
      class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
      @click.self="close"
    >
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="translate-y-full"
        leave-active-class="transition duration-150"
        leave-to-class="translate-y-full"
      >
        <div
          v-if="open"
          class="safe-bottom absolute bottom-0 left-1/2 w-full max-w-2xl -translate-x-1/2 rounded-t-3xl border-t border-base-300 bg-base-100 p-5 shadow-2xl"
        >
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-base-300" />
          <h3 class="mb-4 text-lg font-semibold">Adicionar item</h3>

          <form @submit.prevent="submit" class="space-y-3">
            <div>
              <label class="label-text mb-1 block text-sm opacity-80">Nome</label>
              <input
                v-model="name"
                type="text"
                class="input input-bordered w-full"
                placeholder="Ex: Leite"
                autofocus
              />
            </div>

            <div class="grid grid-cols-3 gap-2">
              <div class="col-span-1">
                <label class="label-text mb-1 block text-sm opacity-80">Qtd</label>
                <input
                  v-model="quantity"
                  type="number"
                  min="0"
                  step="any"
                  class="input input-bordered w-full"
                  placeholder="1"
                />
              </div>
              <div class="col-span-2">
                <label class="label-text mb-1 block text-sm opacity-80">Unidade</label>
                <input
                  v-model="unit"
                  type="text"
                  class="input input-bordered w-full"
                  placeholder="L, kg, pacote..."
                />
              </div>
            </div>

            <div>
              <label class="label-text mb-1 block text-sm opacity-80">Categoria</label>
              <div class="grid grid-cols-3 gap-2 sm:grid-cols-5">
                <button
                  v-for="c in CATEGORIES"
                  :key="c.id"
                  type="button"
                  class="btn btn-sm justify-start gap-1"
                  :class="
                    category === c.id ? 'btn-primary' : 'btn-ghost border border-base-300'
                  "
                  @click="category = c.id"
                >
                  <span>{{ c.emoji }}</span>
                  <span class="truncate text-xs">{{ c.label }}</span>
                </button>
              </div>
            </div>

            <div>
              <label class="label-text mb-1 block text-sm opacity-80">Notas (opcional)</label>
              <input
                v-model="notes"
                type="text"
                class="input input-bordered w-full"
                placeholder="Marca, observações…"
              />
            </div>

            <div v-if="error" class="alert alert-error py-2 text-sm">{{ error }}</div>

            <div class="flex gap-2 pt-2">
              <button type="button" class="btn btn-ghost flex-1" @click="close">
                Cancelar
              </button>
              <button
                type="submit"
                class="btn btn-primary flex-1"
                :disabled="submitting"
              >
                <span v-if="submitting" class="loading loading-spinner loading-sm" />
                <span v-else>Adicionar</span>
              </button>
            </div>
          </form>
        </div>
      </Transition>
    </div>
  </Transition>
</template>
