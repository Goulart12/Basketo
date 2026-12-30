<template>
  <svg
    class="brand-symbol"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    stroke-width="1.85"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="24" cy="24" r="21" />
    <path
      d="M24 3v42M9.6 8.7C24 18 24 30 9.6 39.3M38.4 8.7C24 18 24 30 38.4 39.3M3.6 27.5Q24 15.9 44.4 27.5"
    />
  </svg>
</template>

<style scoped>
.brand-symbol {
  display: block;
  width: 2.5rem;
  height: 2.5rem;
  color: var(--accent);
  flex: none;
  filter: drop-shadow(0 0 5px color-mix(in srgb, var(--team) 28%, transparent));
  transition: color 0.3s ease;
}
</style>
