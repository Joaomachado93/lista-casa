import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useHouseholdStore = defineStore('household', () => {
  const householdId = ref(localStorage.getItem('listaCasa.householdId') || null)
  const household = ref(null)
  const loading = ref(false)

  const hasHousehold = computed(() => !!householdId.value)
  const shareCode = computed(() => household.value?.shareCode || null)
  const members = computed(() => household.value?.members || [])

  function setHouseholdId(id) {
    householdId.value = id
    if (id) {
      localStorage.setItem('listaCasa.householdId', id)
    } else {
      localStorage.removeItem('listaCasa.householdId')
    }
  }

  function setHousehold(data) {
    household.value = data
  }

  function reset() {
    setHouseholdId(null)
    household.value = null
  }

  return {
    householdId,
    household,
    loading,
    hasHousehold,
    shareCode,
    members,
    setHouseholdId,
    setHousehold,
    reset
  }
})
