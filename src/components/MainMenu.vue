<script setup lang="ts">
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Shirt,
  UserRound,
} from '@lucide/vue'

const props = withDefaults(defineProps<{
  icon: 'players' | 'teams' | 'numbers'
  title: string
  description: string
  active?: boolean
}>(), { active: undefined })

const icons = { players: UserRound, teams: Shirt, numbers: ChartNoAxesCombined }
const emit = defineEmits<{ (event: 'select'): void }>()
</script>

<template>
  <button
    type="button"
    class="bk-tile"
    :aria-expanded="active"
    :aria-controls="active === undefined ? undefined : 'basketo-section'"
    @click="emit('select')"
  >
    <span class="bk-icon-area">
      <span class="bk-icon">
        <component
          :is="icons[props.icon]"
          :size="42"
          :stroke-width="1.65"
          aria-hidden="true"
        />
      </span>
    </span>
    <span class="bk-tile-title">{{ title }}</span>
    <span class="bk-tile-description">{{ description }}</span>
    <span class="bk-arrow"><ArrowUpRight :size="18" aria-hidden="true" /></span>
  </button>
</template>
