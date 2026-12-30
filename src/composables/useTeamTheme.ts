import { computed, ref, watch } from 'vue'
import { findTheme } from '../data/teamThemes'

const STORAGE_KEY = 'basketo.selectedTeam'

function readSelection(): string {
  try {
    return findTheme(window.localStorage.getItem(STORAGE_KEY)).id
  } catch {
    return findTheme(null).id
  }
}

export function useTeamTheme() {
  const selectedId = ref(readSelection())
  const theme = computed(() => findTheme(selectedId.value))

  function selectTheme(id: string) {
    selectedId.value = findTheme(id).id
  }

  watch(selectedId, (id) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, findTheme(id).id)
    } catch {
      // O tema continua funcionando quando o armazenamento está indisponível.
    }
  })

  const themeStyle = computed(() => ({
    '--team': theme.value.primary,
    '--accent': theme.value.accent,
  }))

  return { theme, selectedId, selectTheme, themeStyle }
}
