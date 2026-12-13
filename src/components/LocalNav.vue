<script setup>
// Lokale Navigation: Sprungmarken zu den Abschnitten der aktuellen Seite.
// Die Position (links bzw. rechts) ergibt sich aus der Schreibrichtung des
// Dokuments, weil das umgebende Flex-Layout der Leserichtung folgt.
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n.js'

defineProps({
  sections: {
    type: Array,
    required: true,
  },
})

const { t } = useI18n()
const router = useRouter()

// Die URL nutzt das Hash-Routing (#/seite). Für einen Link, der auch in einem
// neuen Tab funktioniert, wird die Adresse über den Router erzeugt.
function hrefFor(id) {
  return router.resolve({ hash: `#${id}` }).href
}

// Beim Klick wird ohne Seitenwechsel zum Abschnitt gescrollt und der Fokus
// dorthin gesetzt, damit auch Tastatur- und Screenreader-Nutzende folgen können.
function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) {
    return
  }
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  target.focus({ preventScroll: true })
}
</script>

<template>
  <nav
    class="local-nav"
    aria-labelledby="local-nav-title"
  >
    <h2
      id="local-nav-title"
      class="local-nav-title"
    >
      {{ t('nav.localTitle') }}
    </h2>
    <ul class="local-nav-list">
      <li
        v-for="section in sections"
        :key="section.id"
      >
        <a
          class="local-nav-link"
          :href="hrefFor(section.id)"
          @click.prevent="scrollToSection(section.id)"
        >{{ t(section.labelKey) }}</a>
      </li>
    </ul>
  </nav>
</template>
