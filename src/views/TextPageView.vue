<script setup>
// Gemeinsame Ansicht für reine Textseiten (Über das Projekt, Impressum, Datenschutz).
// Welche Abschnitte angezeigt werden, legt der Router über "page" und "sectionKeys" fest.
import { computed } from 'vue'
import PageLayout from '../components/PageLayout.vue'
import ContentSection from '../components/ContentSection.vue'
import { useI18n } from '../composables/useI18n.js'

const props = defineProps({
  page: {
    type: String,
    required: true,
  },
  sectionKeys: {
    type: Array,
    required: true,
  },
})

const { t } = useI18n()

const sections = computed(() =>
  props.sectionKeys.map((key) => ({ id: key, labelKey: `${props.page}.nav.${key}` })),
)
</script>

<template>
  <PageLayout :sections="sections">
    <h1 class="page-title">
      {{ t(`${page}.title`) }}
    </h1>
    <ContentSection
      v-for="section in sections"
      :id="section.id"
      :key="section.id"
      :content-key="`${page}.${section.id}`"
    />
  </PageLayout>
</template>
