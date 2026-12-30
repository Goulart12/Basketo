<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, Heart } from '@lucide/vue'
import { TEAMS, TeamTheme } from '../data/teamThemes'
defineProps<{ theme: TeamTheme }>()
const route = useRoute()
const team = computed(() => TEAMS.find((item) => item.id === String(route.params.id).toUpperCase()))
</script>

<template>
  <div class="bk-browse">
    <RouterLink :to="{ name: 'teams' }" class="bk-back"><ArrowLeft :size="17" /> Todos os times</RouterLink>
    <template v-if="team">
      <section class="bk-team-profile">
        <span class="bk-team-code bk-team-code--large" :style="{ '--franchise': team.primary }">{{ team.id }}</span>
        <div>
          <p class="bk-profile-conference">Conferência {{ team.conference }}</p>
          <h1>{{ team.name }}</h1>
          <span v-if="theme.id === team.id" class="bk-profile-favorite"><Heart :size="16" /> Seu time favorito</span>
        </div>
      </section>
      <section class="bk-pending">
        <h2>Informações do time</h2>
        <p>Elenco, estatísticas e histórico estarão disponíveis após a integração com a Basketo-API.</p>
      </section>
    </template>
    <template v-else>
      <h1>Time não encontrado</h1>
      <p class="bk-pending">Volte à lista para escolher uma das 30 franquias da NBA.</p>
    </template>
  </div>
</template>
