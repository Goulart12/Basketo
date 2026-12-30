<script setup lang="ts">
import MainPage from './components/MainPage.vue'
</script>

<template>
  <MainPage />
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}
html,
body,
#app {
  margin: 0;
  min-height: 100%;
}
body {
  font-family:
    Inter,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  background: #161619;
  color: #faf9f7;
}
button,
select {
  font: inherit;
}
</style>
