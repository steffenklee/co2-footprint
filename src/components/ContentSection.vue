<script setup>
// Inhaltsabschnitt mit Überschrift und Absätzen aus den Sprachdateien.
// tabindex="-1" erlaubt es der lokalen Navigation, den Fokus hierher zu setzen.
import { useI18n } from '../composables/useI18n.js'

defineProps({
  id: {
    type: String,
    required: true,
  },
  contentKey: {
    type: String,
    required: true,
  },
  params: {
    type: Object,
    default: () => ({}),
  },
})

const { t, tm } = useI18n()

function paragraphCount(key) {
  const paragraphs = tm(`${key}.paragraphs`)
  return Array.isArray(paragraphs) ? paragraphs.length : 0
}
</script>

<template>
  <section
    :id="id"
    class="content-section"
    tabindex="-1"
    :aria-labelledby="`${id}-heading`"
  >
    <h2 :id="`${id}-heading`">
      {{ t(`${contentKey}.heading`) }}
    </h2>
    <p
      v-for="index in paragraphCount(contentKey)"
      :key="index"
    >
      {{ t(`${contentKey}.paragraphs.${index - 1}`, params) }}
    </p>
    <slot />
  </section>
</template>
