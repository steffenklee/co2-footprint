<script setup>
// Logo: stilisierter Fußabdruck, dessen Sohle als Blatt gestaltet ist.
// Eigene Vektorgrafik, daher frei von Rechten Dritter.
defineProps({
  label: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <svg
    class="app-logo"
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
  >
    <circle
      cx="32"
      cy="32"
      r="31"
      fill="#e8f5e9"
      stroke="#1b5e20"
      stroke-width="2"
    />
    <!-- Sohle als Blatt -->
    <path
      d="M31 58c-8.5 0-12.5-7.5-11.5-16 .8-7 5.2-11 6.2-18.5.7-5.2 4-8.3 8.8-7.6 5.6.8 7.6 6.2 6.8 11.8-.9 6.3-3.6 9.7-3 16.3.8 8.2-1.6 14-7.3 14z"
      fill="#2e7d32"
    />
    <!-- Blattader -->
    <path
      d="M33.5 21.5c-1.6 9.5-3.3 21-3.4 33"
      fill="none"
      stroke="#e8f5e9"
      stroke-width="1.8"
      stroke-linecap="round"
    />
    <path
      d="M31.6 33l5.4-4.4M31 41.5l-6-4.2M30.7 48.5l5.2-3.6"
      fill="none"
      stroke="#e8f5e9"
      stroke-width="1.4"
      stroke-linecap="round"
    />
    <!-- Zehen -->
    <circle
      cx="27.5"
      cy="11.5"
      r="3.6"
      fill="#2e7d32"
    />
    <circle
      cx="35.5"
      cy="9.2"
      r="3"
      fill="#2e7d32"
    />
    <circle
      cx="42"
      cy="11.6"
      r="2.5"
      fill="#2e7d32"
    />
    <circle
      cx="46.6"
      cy="16.4"
      r="2.1"
      fill="#2e7d32"
    />
  </svg>
</template>
