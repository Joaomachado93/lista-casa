import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useHouseholdStore } from '@/stores/household'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { public: true }
  },
  {
    path: '/onboarding',
    name: 'onboarding',
    component: () => import('@/views/OnboardingView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/',
    name: 'list',
    component: () => import('@/views/ListView.vue'),
    meta: { requiresAuth: true, requiresHousehold: true }
  },
  {
    path: '/historico',
    name: 'history',
    component: () => import('@/views/HistoryView.vue'),
    meta: { requiresAuth: true, requiresHousehold: true }
  },
  {
    path: '/agregado',
    name: 'household',
    component: () => import('@/views/HouseholdView.vue'),
    meta: { requiresAuth: true, requiresHousehold: true }
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes
})

function waitForAuthReady(authStore) {
  if (authStore.ready) return Promise.resolve()
  return new Promise((resolve) => {
    const stop = authStore.$subscribe(() => {
      if (authStore.ready) {
        stop()
        resolve()
      }
    })
  })
}

router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  const householdStore = useHouseholdStore()
  await waitForAuthReady(authStore)

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login' }
  }
  if (to.meta.public && authStore.isAuthenticated) {
    return householdStore.hasHousehold ? { name: 'list' } : { name: 'onboarding' }
  }
  if (to.meta.requiresHousehold && !householdStore.hasHousehold) {
    return { name: 'onboarding' }
  }
  if (to.name === 'onboarding' && householdStore.hasHousehold) {
    return { name: 'list' }
  }
  return true
})
