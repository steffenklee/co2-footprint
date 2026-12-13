<script setup>
// Seitenraster aus lokaler Navigation und Inhalt.
// Bootstrap-Zeilen sind Flex-Container: Ihre Hauptachse folgt der Schreibrichtung.
// Bei dir="ltr" steht die erste Spalte (lokales Menü) links, bei dir="rtl" rechts –
// ohne zusätzliche Regeln im Code.
import LocalNav from './LocalNav.vue'

defineProps({
  sections: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="container-xl page-layout">
    <div class="row g-4 g-lg-5">
      <aside class="col-12 col-lg-3 local-nav-column">
        <LocalNav :sections="sections" />
      </aside>
      <div class="col-12 col-lg-9 page-content">
        <slot />
      </div>
    </div>
  </div>
</template>
