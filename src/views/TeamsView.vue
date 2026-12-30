<script setup lang="ts">
import { ArrowLeft, ChevronRight, Heart } from '@lucide/vue'
import { TEAM_GROUPS, TeamTheme } from '../data/teamThemes'
defineProps<{ theme: TeamTheme }>()
</script>

<template>
  <div class="bk-browse">
    <RouterLink :to="{ name: 'home' }" class="bk-back"><ArrowLeft :size="17" /> Início</RouterLink>
    <div class="bk-browse-heading">
      <h1>Times da <em>NBA.</em></h1>
      <p>Explore as 30 franquias e conheça cada time.</p>
    </div>
    <section v-for="group in TEAM_GROUPS" :key="group.conference" class="bk-conference">
      <h2>Conferência {{ group.conference }}</h2>
      <div class="bk-team-grid">
        <RouterLink
          v-for="team in group.teams" :key="team.id"
          :to="{ name: 'team', params: { id: team.id } }"
          class="bk-team-link"
        >
          <span class="bk-team-code" :style="{ '--franchise': team.primary }">{{ team.id }}</span>
          <span class="bk-team-name">{{ team.name }}</span>
          <Heart v-if="theme.id === team.id" :size="16" class="bk-favorite-mark" aria-label="Seu favorito" />
          <ChevronRight :size="17" class="bk-team-chevron" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>
