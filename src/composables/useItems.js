import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'
import { db } from '@/firebase/config'
import { useAuthStore } from '@/stores/auth'
import { useHouseholdStore } from '@/stores/household'
import { useItemsStore } from '@/stores/items'

let unsubscribe = null

export const CATEGORIES = [
  { id: 'mercearia', label: 'Mercearia', emoji: '🥫' },
  { id: 'frutaria', label: 'Frutaria & Vegetais', emoji: '🥦' },
  { id: 'frescos', label: 'Frescos & Talho', emoji: '🥩' },
  { id: 'padaria', label: 'Padaria', emoji: '🥐' },
  { id: 'bebidas', label: 'Bebidas', emoji: '🥤' },
  { id: 'limpeza', label: 'Limpeza', emoji: '🧴' },
  { id: 'higiene', label: 'Higiene', emoji: '🧼' },
  { id: 'bebe', label: 'Bebé', emoji: '🍼' },
  { id: 'animais', label: 'Animais', emoji: '🐾' },
  { id: 'outros', label: 'Outros', emoji: '📦' }
]

function itemsCollection(householdId) {
  return collection(db, 'households', householdId, 'items')
}

export function useItems() {
  const authStore = useAuthStore()
  const householdStore = useHouseholdStore()
  const itemsStore = useItemsStore()

  function watchItems() {
    stopWatching()
    if (!householdStore.householdId) return
    itemsStore.loading = true
    const q = query(itemsCollection(householdStore.householdId), orderBy('addedAt', 'desc'))
    unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
        itemsStore.setItems(list)
        itemsStore.loading = false
      },
      (err) => {
        console.error('[items] watch error', err)
        itemsStore.error = err.message
        itemsStore.loading = false
      }
    )
  }

  function stopWatching() {
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = null
    }
  }

  async function addItem({ name, quantity, unit, category, notes }) {
    if (!householdStore.householdId) throw new Error('Sem agregado')
    const trimmedName = (name || '').trim()
    if (!trimmedName) throw new Error('Nome obrigatório')
    const u = authStore.user
    await addDoc(itemsCollection(householdStore.householdId), {
      name: trimmedName,
      quantity: quantity ? Number(quantity) : null,
      unit: unit?.trim() || null,
      category: category || 'outros',
      notes: notes?.trim() || null,
      status: 'needed',
      addedAt: serverTimestamp(),
      addedBy: { uid: u.uid, displayName: u.displayName }
    })
  }

  async function markBought(itemId) {
    if (!householdStore.householdId) return
    const u = authStore.user
    const ref = doc(db, 'households', householdStore.householdId, 'items', itemId)
    await updateDoc(ref, {
      status: 'bought',
      boughtAt: serverTimestamp(),
      boughtBy: { uid: u.uid, displayName: u.displayName }
    })
  }

  async function restoreItem(itemId) {
    if (!householdStore.householdId) return
    const ref = doc(db, 'households', householdStore.householdId, 'items', itemId)
    await updateDoc(ref, {
      status: 'needed',
      boughtAt: null,
      boughtBy: null
    })
  }

  async function removeItem(itemId) {
    if (!householdStore.householdId) return
    const ref = doc(db, 'households', householdStore.householdId, 'items', itemId)
    await deleteDoc(ref)
  }

  return {
    watchItems,
    stopWatching,
    addItem,
    markBought,
    restoreItem,
    removeItem
  }
}
