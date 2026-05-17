<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useHousehold } from '@/composables/useHousehold'

const router = useRouter()
const { createHousehold, joinHousehold } = useHousehold()

const mode = ref('choose') // choose | create | join
const householdName = ref('')
const code = ref('')
const submitting = ref(false)
const error = ref(null)

async function handleCreate() {
  submitting.value = true
  error.value = null
  try {
    await createHousehold(householdName.value)
    router.push({ name: 'list' })
  } catch (e) {
    error.value = e.message || 'Falha ao criar agregado'
  } finally {
    submitting.value = false
  }
}

async function handleJoin() {
  submitting.value = true
  error.value = null
  try {
    await joinHousehold(code.value)
    router.push({ name: 'list' })
  } catch (e) {
    error.value = e.message || 'Falha ao entrar'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div
    class="safe-top safe-bottom flex min-h-dvh flex-col items-center justify-center px-6 py-10"
  >
    <div class="w-full max-w-md space-y-6">
      <div class="space-y-2 text-center">
        <h1 class="text-2xl font-bold">Bem-vindo!</h1>
        <p class="text-sm opacity-70">
          Cria o agregado da tua casa ou junta-te a um já existente.
        </p>
      </div>

      <div v-if="mode === 'choose'" class="space-y-3">
        <button
          class="btn btn-primary btn-lg w-full justify-start gap-3"
          @click="mode = 'create'"
        >
          <span class="text-2xl">🏠</span>
          <div class="text-left">
            <div class="font-semibold">Criar novo agregado</div>
            <div class="text-xs font-normal opacity-90">
              Para começar uma lista de raiz
            </div>
          </div>
        </button>
        <button
          class="btn btn-outline btn-lg w-full justify-start gap-3"
          @click="mode = 'join'"
        >
          <span class="text-2xl">🔑</span>
          <div class="text-left">
            <div class="font-semibold">Entrar com código</div>
            <div class="text-xs font-normal opacity-70">
              Juntar-me à casa de alguém
            </div>
          </div>
        </button>
      </div>

      <form v-if="mode === 'create'" class="space-y-4" @submit.prevent="handleCreate">
        <div>
          <label class="label-text mb-1 block text-sm opacity-80">Nome da casa</label>
          <input
            v-model="householdName"
            type="text"
            class="input input-bordered w-full"
            placeholder="A nossa casa"
            autofocus
          />
        </div>
        <div v-if="error" class="alert alert-error text-sm">{{ error }}</div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-ghost flex-1" @click="mode = 'choose'">
            Voltar
          </button>
          <button type="submit" class="btn btn-primary flex-1" :disabled="submitting">
            <span v-if="submitting" class="loading loading-spinner loading-sm" />
            <span v-else>Criar</span>
          </button>
        </div>
      </form>

      <form v-if="mode === 'join'" class="space-y-4" @submit.prevent="handleJoin">
        <div>
          <label class="label-text mb-1 block text-sm opacity-80">Código de partilha</label>
          <input
            v-model="code"
            type="text"
            maxlength="6"
            class="input input-bordered w-full text-center text-2xl tracking-[0.5em] uppercase"
            placeholder="ABC123"
            autofocus
          />
          <p class="mt-2 text-xs opacity-60">
            Pede o código a quem criou o agregado (6 caracteres).
          </p>
        </div>
        <div v-if="error" class="alert alert-error text-sm">{{ error }}</div>
        <div class="flex gap-2">
          <button type="button" class="btn btn-ghost flex-1" @click="mode = 'choose'">
            Voltar
          </button>
          <button type="submit" class="btn btn-primary flex-1" :disabled="submitting">
            <span v-if="submitting" class="loading loading-spinner loading-sm" />
            <span v-else>Entrar</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
