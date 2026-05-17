# Lista de Casa

Lista de compras partilhada em tempo real para a família. Vue 3 + Vite + Firebase, PWA-ready, deploy automático no GitHub Pages.

**Demo (após deploy):** https://Joaomachado93.github.io/lista-casa/

## Features

- 🔐 Login com Google
- 🏠 Agregados familiares — código de partilha de 6 caracteres para convidar membros
- 🛒 Lista do que falta em casa, agrupada por categorias (mercearia, frutaria, limpeza…)
- ✅ Marcar como comprado → vai para o histórico
- ⚡ Sincronização em tempo real entre todos os dispositivos da família
- 📱 PWA — instalável no telemóvel, com ícone no homescreen
- 🌙 Dark mode

## Setup local

### 1. Criar projeto Firebase

1. Vai a https://console.firebase.google.com → **Add project**
2. Adiciona uma **Web App** ao projeto (`</>` na home do projeto). Copia o objeto `firebaseConfig`.
3. **Authentication** → Sign-in method → ativa **Google**.
4. **Firestore Database** → Create database (modo production).
5. Cola as regras de segurança de `firestore.rules` em **Firestore → Rules**.

### 2. Configurar `.env`

```bash
cp .env.example .env
```

Preenche as 6 variáveis com os valores do `firebaseConfig` do passo 1.

### 3. Instalar e arrancar

```bash
npm install
npm run dev
```

Abre https://localhost:5174 (ou o porto indicado no terminal).

## Deploy no GitHub Pages

A app está configurada para deploy automático via GitHub Actions sempre que houver push para `main`.

### Setup (uma vez)

1. **Cria o repositório no GitHub:**
   ```bash
   gh repo create lista-casa --public --source=. --remote=origin
   git add . && git commit -m "init"
   git push -u origin main
   ```

2. **Ativa GitHub Pages no repositório:**
   - Settings → Pages → **Source: GitHub Actions**

3. **Adiciona os secrets do Firebase:**
   Settings → Secrets and variables → Actions → New repository secret. Adiciona 6 secrets com os mesmos nomes do `.env`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

   > A `apiKey` do Firebase web é segura para ser pública — o controlo de acesso vive nas Firestore Rules e na Authentication. Usar secrets é só boa prática para rotação.

4. **Autoriza o domínio no Firebase:**
   Authentication → Settings → **Authorized domains** → adiciona `Joaomachado93.github.io`.

5. **Push para `main`** — o workflow `.github/workflows/deploy.yml` corre e a app fica em https://Joaomachado93.github.io/lista-casa/.

### Mudar o caminho base

Se renomeares o repo ou quiseres usar custom domain, define `VITE_BASE_PATH` no workflow (ou exporta antes do `npm run build`). Para custom domain usa `VITE_BASE_PATH=/`.

## Estrutura

```
src/
├── firebase/         # config + inicialização (auth, firestore)
├── stores/           # Pinia (auth, household, items)
├── composables/      # useAuth, useHousehold, useItems
├── router/           # Vue Router + guards (hash history p/ GH Pages)
├── views/            # LoginView, OnboardingView, ListView, HistoryView, HouseholdView
├── components/       # AppHeader, ItemCard, ItemForm, EmptyState
└── assets/           # CSS global
```

## Modelo de dados Firestore

```
households/{householdId}
  ├── name: string
  ├── shareCode: string (6 chars, único por agregado)
  ├── createdBy: uid
  ├── memberIds: string[]
  ├── members: [{ uid, displayName, email, photoURL }]
  └── items/{itemId}
        ├── name, quantity, unit, category, notes
        ├── status: 'needed' | 'bought'
        ├── addedBy: { uid, displayName }
        ├── addedAt: timestamp
        ├── boughtBy?: { uid, displayName }
        └── boughtAt?: timestamp
```

## Scripts

```bash
npm run dev       # dev server
npm run build     # build de produção (output: dist/)
npm run preview   # serve o build localmente
```
