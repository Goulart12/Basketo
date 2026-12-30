<script setup lang="ts">
import { computed, ref } from 'vue'
import MainMenu from './MainMenu.vue'
import BrandLogo from './BrandLogo.vue'
import { DEFAULT_THEME, TEAM_GROUPS, TEAMS } from '../data/teamThemes'
import { useTeamTheme } from '../composables/useTeamTheme'

const { theme, selectedId, selectTheme, themeStyle } = useTeamTheme()
type Section = 'players' | 'teams' | 'numbers'

const menus: ReadonlyArray<{
  id: Section
  title: string
  description: string
  detail: string
}> = [
  {
    id: 'players',
    title: 'Jogadores',
    description: 'Perfis, elencos e trajetórias.',
    detail: 'A consulta de perfis e elencos será integrada à Basketo-API.',
  },
  {
    id: 'teams',
    title: 'Times',
    description: 'Franquias e suas histórias.',
    detail: 'Selecione uma franquia para experimentar sua identidade visual.',
  },
  {
    id: 'numbers',
    title: 'Números',
    description: 'Estatísticas e desempenho.',
    detail:
      'As estatísticas serão exibidas quando a integração de dados estiver disponível.',
  },
]

const section = ref<Section | null>(null)
const activeMenu = computed(() =>
  menus.find((menu) => menu.id === section.value),
)

function toggleSection(id: Section) {
  section.value = section.value === id ? null : id
}
</script>

<template>
  <div class="main-page" :style="themeStyle">
    <header class="bk-header">
      <button
        type="button"
        class="bk-brand"
        aria-label="Basketo, início"
        @click="section = null"
      >
        <BrandLogo />
        <span class="bk-wordmark">basketo<span>.</span></span>
      </button>
      <div class="bk-theme">
        <label for="team-theme">Seu time</label>
        <div class="bk-picker">
          <span class="bk-dot" aria-hidden="true"></span>
          <select
            id="team-theme"
            v-model="selectedId"
            aria-label="Selecionar time para alterar o tema"
          >
            <option :value="DEFAULT_THEME.id">{{ DEFAULT_THEME.name }}</option>
            <optgroup
              v-for="group in TEAM_GROUPS"
              :key="group.conference"
              :label="'Conferência ' + group.conference"
            >
              <option
                v-for="team in group.teams"
                :key="team.id"
                :value="team.id"
              >
                {{ team.name }}
              </option>
            </optgroup>
          </select>
        </div>
      </div>
    </header>

    <main class="bk-main">
      <div class="bk-court" aria-hidden="true"></div>
      <div class="bk-content">
        <div class="bk-hero">
          <span class="bk-kicker" aria-live="polite">{{
            theme.id === DEFAULT_THEME.id
              ? 'National Basketball Association'
              : theme.name
          }}</span>
          <h1>Explore a <em>NBA.</em></h1>
        </div>
        <nav class="bk-menu" aria-label="Menu principal">
          <MainMenu
            v-for="menu in menus"
            :key="menu.id"
            :icon="menu.id"
            :title="menu.title"
            :description="menu.description"
            :active="section === menu.id"
            @select="toggleSection(menu.id)"
          />
        </nav>
        <section
          id="basketo-section"
          v-show="activeMenu"
          class="bk-detail"
          aria-live="polite"
          aria-labelledby="section-title"
        >
          <div class="bk-detail-header">
            <h2 id="section-title">{{ activeMenu?.title }}</h2>
            <button type="button" class="bk-close" @click="section = null">
              Fechar
            </button>
          </div>
          <p>{{ activeMenu?.detail }}</p>
          <div
            v-if="section === 'teams'"
            class="bk-list"
            aria-label="Temas disponíveis"
          >
            <button
              v-for="team in [DEFAULT_THEME, ...TEAMS]"
              :key="team.id"
              type="button"
              :aria-pressed="theme.id === team.id"
              @click="selectTheme(team.id)"
            >
              <span
                class="bk-team-swatch"
                :style="{ backgroundColor: team.primary }"
                aria-hidden="true"
              ></span>
              {{ team.name }}
            </button>
          </div>
        </section>
      </div>
    </main>

    <footer class="bk-footer">
      <span>Basketo · NBA</span>
      <span class="bk-theme-summary">
        <span class="bk-swatches" aria-hidden="true"
          ><span></span><span></span
        ></span>
        {{ theme.name }}
      </span>
    </footer>
  </div>
</template>

<style src="../styles/main-page.css"></style>
