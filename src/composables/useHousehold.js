import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  getDocs,
  arrayUnion,
  arrayRemove,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore'
import { db } from '@/firebase/config'
import { useAuthStore } from '@/stores/auth'
import { useHouseholdStore } from '@/stores/household'

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function generateShareCode(length = 6) {
  let code = ''
  for (let i = 0; i < length; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)]
  }
  return code
}

let unsubscribe = null

export function useHousehold() {
  const authStore = useAuthStore()
  const householdStore = useHouseholdStore()

  function memberPayload() {
    const u = authStore.user
    return {
      uid: u.uid,
      displayName: u.displayName,
      email: u.email || null,
      photoURL: u.photoURL || null
    }
  }

  async function createHousehold(name) {
    if (!authStore.user) throw new Error('Not authenticated')
    const ref = doc(collection(db, 'households'))
    const shareCode = generateShareCode()
    const data = {
      name: name?.trim() || 'A minha casa',
      shareCode,
      createdBy: authStore.user.uid,
      createdAt: serverTimestamp(),
      memberIds: [authStore.user.uid],
      members: [memberPayload()]
    }
    await setDoc(ref, data)
    householdStore.setHouseholdId(ref.id)
    return ref.id
  }

  async function joinHousehold(code) {
    if (!authStore.user) throw new Error('Not authenticated')
    const normalized = (code || '').trim().toUpperCase()
    if (!normalized) throw new Error('Código inválido')
    const q = query(collection(db, 'households'), where('shareCode', '==', normalized))
    const snap = await getDocs(q)
    if (snap.empty) throw new Error('Código não encontrado')
    const householdDoc = snap.docs[0]
    const data = householdDoc.data()
    const already = (data.memberIds || []).includes(authStore.user.uid)
    if (!already) {
      await updateDoc(householdDoc.ref, {
        memberIds: arrayUnion(authStore.user.uid),
        members: arrayUnion(memberPayload())
      })
    }
    householdStore.setHouseholdId(householdDoc.id)
    return householdDoc.id
  }

  async function leaveHousehold() {
    if (!authStore.user || !householdStore.householdId) return
    const ref = doc(db, 'households', householdStore.householdId)
    const snap = await getDoc(ref)
    if (snap.exists()) {
      const data = snap.data()
      const member = (data.members || []).find((m) => m.uid === authStore.user.uid)
      await updateDoc(ref, {
        memberIds: arrayRemove(authStore.user.uid),
        ...(member ? { members: arrayRemove(member) } : {})
      })
    }
    stopWatching()
    householdStore.reset()
  }

  function watchHousehold() {
    stopWatching()
    if (!householdStore.householdId) return
    const ref = doc(db, 'households', householdStore.householdId)
    unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          householdStore.reset()
          return
        }
        householdStore.setHousehold({ id: snap.id, ...snap.data() })
      },
      (err) => {
        console.error('[household] watch error', err)
      }
    )
  }

  function stopWatching() {
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = null
    }
  }

  return { createHousehold, joinHousehold, leaveHousehold, watchHousehold, stopWatching }
}
