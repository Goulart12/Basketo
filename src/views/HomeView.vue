<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import MainMenu from '../components/MainMenu.vue'
import { DEFAULT_THEME, TeamTheme } from '../data/teamThemes'

defineProps<{ theme: TeamTheme }>()
const router = useRouter()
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
    detail: '',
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

function openMenu(id: Section) {
  if (id === 'teams') {
    router.push({ name: 'teams' })
    return
  }
  section.value = section.value === id ? null : id
}
</script>

<template>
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
            :active="menu.id === 'teams' ? undefined : section === menu.id"
            @select="openMenu(menu.id)"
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
        </section>
      </div>
</template>
