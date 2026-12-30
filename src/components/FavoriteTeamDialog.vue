<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Heart } from '@lucide/vue'
import { DEFAULT_THEME, TEAM_GROUPS } from '../data/teamThemes'

const emit = defineEmits<{ (event: 'choose', id: string): void }>()
const dialog = ref<HTMLDialogElement | null>(null)
const choice = ref('')
onMounted(() => dialog.value?.showModal())

function choose(id: string) {
  dialog.value?.close()
  emit('choose', id)
}
</script>

<template>
  <dialog ref="dialog" class="bk-onboarding" aria-labelledby="favorite-title" @cancel.prevent="choose(DEFAULT_THEME.id)">
    <div class="bk-dialog-icon"><Heart :size="28" :stroke-width="1.6" aria-hidden="true" /></div>
    <h2 id="favorite-title">Qual é o seu time?</h2>
    <p>Escolha seu favorito para personalizar as cores do Basketo. Você pode alterar sua escolha no cabeçalho a qualquer momento.</p>
    <form @submit.prevent="choose(choice)">
      <label for="first-favorite">Time favorito</label>
      <select id="first-favorite" v-model="choice" required autofocus>
        <option value="" disabled>Selecione um time</option>
        <optgroup v-for="group in TEAM_GROUPS" :key="group.conference" :label="'Conferência ' + group.conference">
          <option v-for="team in group.teams" :key="team.id" :value="team.id">{{ team.name }}</option>
        </optgroup>
      </select>
      <div class="bk-dialog-actions">
        <button type="button" class="bk-secondary" @click="choose(DEFAULT_THEME.id)">Agora não</button>
        <button type="submit" class="bk-primary" :disabled="!choice">Salvar favorito</button>
      </div>
    </form>
  </dialog>
</template>
