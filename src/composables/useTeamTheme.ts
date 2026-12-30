import { computed, ref } from 'vue'
import { DEFAULT_THEME, findTheme, TEAMS } from '../data/teamThemes'

// Mantém a preferência das versões anteriores.
const STORAGE_KEY = 'basketo.selectedTeam'

function readSelection(): string | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === DEFAULT_THEME.id || TEAMS.some((team) => team.id === saved)
      ? saved
      : null
  } catch {
    return null
  }
}

export function useTeamTheme() {
  const initial = readSelection()
  const selectedId = ref(initial ?? DEFAULT_THEME.id)
  const needsOnboarding = ref(initial === null)
  const theme = computed(() => findTheme(selectedId.value))

  function selectTheme(id: string) {
    selectedId.value = findTheme(id).id
    needsOnboarding.value = false
    try {
      window.localStorage.setItem(STORAGE_KEY, selectedId.value)
    } catch {
      // A preferência permanece válida durante a sessão.
    }
  }

  const themeStyle = computed(() => ({
    '--team': theme.value.primary,
    '--accent': theme.value.accent,
  }))

  return { theme, selectedId, selectTheme, themeStyle, needsOnboarding }
}
