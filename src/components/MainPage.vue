<script setup lang="ts">
import { useRoute } from 'vue-router'
import BrandLogo from './BrandLogo.vue'
import FavoriteTeamDialog from './FavoriteTeamDialog.vue'
import { DEFAULT_THEME, TEAM_GROUPS } from '../data/teamThemes'
import { useTeamTheme } from '../composables/useTeamTheme'

const route = useRoute()
const { theme, selectedId, selectTheme, themeStyle, needsOnboarding } = useTeamTheme()
function changeFavorite(event: Event) {
  selectTheme((event.target as HTMLSelectElement).value)
}
</script>

<template>
  <div class="main-page" :style="themeStyle">
    <header class="bk-header">
      <RouterLink :to="{ name: 'home' }" class="bk-brand" aria-label="Basketo, início">
        <BrandLogo />
        <span class="bk-wordmark">basketo<span>.</span></span>
      </RouterLink>
      <div class="bk-theme">
        <label for="team-theme">Time favorito</label>
        <div class="bk-picker">
          <span class="bk-dot" aria-hidden="true"></span>
          <select id="team-theme" :value="selectedId" aria-label="Time favorito" @change="changeFavorite">
            <option :value="DEFAULT_THEME.id">Sem time favorito</option>
            <optgroup v-for="group in TEAM_GROUPS" :key="group.conference" :label="'Conferência ' + group.conference">
              <option v-for="team in group.teams" :key="team.id" :value="team.id">{{ team.name }}</option>
            </optgroup>
          </select>
        </div>
      </div>
    </header>
    <main class="bk-main" :class="{ 'bk-main--browse': route.name !== 'home' }">
      <div class="bk-court" aria-hidden="true"></div>
      <RouterView v-slot="{ Component }">
        <component :is="Component" :theme="theme" />
      </RouterView>
    </main>
    <footer class="bk-footer">
      <span>Basketo · NBA</span>
      <span class="bk-theme-summary">
        <span class="bk-swatches" aria-hidden="true"><span></span><span></span></span>
        {{ theme.name }}
      </span>
    </footer>
    <FavoriteTeamDialog v-if="needsOnboarding" @choose="selectTheme" />
  </div>
</template>

<style src="../styles/main-page.css"></style>
