<script setup>
import { missingKeys } from '@/firebase/config'

const isLocal =
  typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
</script>

<template>
  <div class="safe-top safe-bottom min-h-dvh bg-base-100 px-6 py-10">
    <div class="mx-auto max-w-2xl space-y-6">
      <div class="space-y-2 text-center">
        <div
          class="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-warning text-warning-content shadow-lg"
        >
          <svg viewBox="0 0 24 24" fill="none" class="h-8 w-8">
            <path
              d="M12 9v4m0 4h.01M5.07 19h13.86a2 2 0 001.74-3L13.74 4a2 2 0 00-3.48 0L3.33 16a2 2 0 001.74 3z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <h1 class="text-2xl font-bold">Setup do Firebase em falta</h1>
        <p class="text-sm opacity-70">
          A app precisa de credenciais Firebase para funcionar. Seguem os passos.
        </p>
      </div>

      <section class="space-y-3 rounded-2xl border border-base-300 bg-base-200 p-5">
        <h2 class="font-semibold">Variáveis de ambiente em falta</h2>
        <ul class="grid grid-cols-1 gap-1 sm:grid-cols-2">
          <li
            v-for="k in missingKeys"
            :key="k"
            class="font-mono text-xs text-error"
          >
            {{ k }}
          </li>
        </ul>
      </section>

      <ol class="space-y-4">
        <li class="rounded-2xl border border-base-300 bg-base-200 p-5">
          <h3 class="mb-2 font-semibold">1. Criar projeto Firebase</h3>
          <p class="mb-2 text-sm opacity-80">
            Em
            <a
              href="https://console.firebase.google.com"
              target="_blank"
              class="link link-primary"
              >console.firebase.google.com</a
            >: <em>Add project</em> → adiciona uma <strong>Web App</strong> e copia o
            <code class="rounded bg-base-300 px-1">firebaseConfig</code>.
          </p>
          <p class="text-sm opacity-80">
            Depois: <strong>Authentication</strong> → Sign-in method → ativa
            <strong>Google</strong>. <strong>Firestore Database</strong> → Create
            (modo production) → Rules → cola
            <code class="rounded bg-base-300 px-1">firestore.rules</code> do repo.
          </p>
        </li>

        <li v-if="!isLocal" class="rounded-2xl border border-base-300 bg-base-200 p-5">
          <h3 class="mb-2 font-semibold">2. Adicionar secrets no GitHub</h3>
          <p class="mb-2 text-sm opacity-80">
            <a
              href="https://github.com/Joaomachado93/lista-casa/settings/secrets/actions"
              target="_blank"
              class="link link-primary"
              >Repo → Settings → Secrets and variables → Actions</a
            >. Adiciona um secret por cada variável acima com o valor correspondente do
            <code class="rounded bg-base-300 px-1">firebaseConfig</code>.
          </p>
        </li>

        <li v-else class="rounded-2xl border border-base-300 bg-base-200 p-5">
          <h3 class="mb-2 font-semibold">2. Preencher o <code>.env</code></h3>
          <p class="text-sm opacity-80">
            Copia <code class="rounded bg-base-300 px-1">.env.example</code> para
            <code class="rounded bg-base-300 px-1">.env</code> e preenche com os valores
            do <code class="rounded bg-base-300 px-1">firebaseConfig</code>. Depois
            reinicia <code class="rounded bg-base-300 px-1">npm run dev</code>.
          </p>
        </li>

        <li v-if="!isLocal" class="rounded-2xl border border-base-300 bg-base-200 p-5">
          <h3 class="mb-2 font-semibold">3. Autorizar o domínio no Firebase</h3>
          <p class="text-sm opacity-80">
            <strong>Authentication</strong> → Settings → <strong>Authorized domains</strong>
            → adiciona <code class="rounded bg-base-300 px-1">joaomachado93.github.io</code>.
          </p>
        </li>

        <li v-if="!isLocal" class="rounded-2xl border border-base-300 bg-base-200 p-5">
          <h3 class="mb-2 font-semibold">4. Re-deploy</h3>
          <p class="text-sm opacity-80">
            <a
              href="https://github.com/Joaomachado93/lista-casa/actions/workflows/deploy.yml"
              target="_blank"
              class="link link-primary"
              >Actions → Deploy to GitHub Pages → Run workflow</a
            >. Quando terminar, recarrega esta página.
          </p>
        </li>
      </ol>

      <button class="btn btn-primary btn-block" @click="() => location.reload()">
        Já configurei — recarregar
      </button>
    </div>
  </div>
</template>
