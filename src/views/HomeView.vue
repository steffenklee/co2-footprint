<script setup>
import PageLayout from '../components/PageLayout.vue'
import ContentSection from '../components/ContentSection.vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const sections = [
  { id: 'intro', labelKey: 'home.nav.intro' },
  { id: 'why', labelKey: 'home.nav.why' },
  { id: 'usage', labelKey: 'home.nav.usage' },
  { id: 'data-note', labelKey: 'home.nav.dataNote' },
]
</script>

<template>
  <PageLayout :sections="sections">
    <section
      id="intro"
      class="content-section hero"
      tabindex="-1"
      aria-labelledby="intro-heading"
    >
      <h1
        id="intro-heading"
        class="page-title"
      >
        {{ t('home.title') }}
      </h1>
      <p class="lead">
        {{ t('home.lead') }}
      </p>
      <RouterLink
        class="btn btn-success btn-lg"
        :to="{ name: 'emissions' }"
      >
        {{ t('home.cta') }}
      </RouterLink>
    </section>
    <ContentSection
      id="why"
      content-key="home.why"
    />
    <ContentSection
      id="usage"
      content-key="home.usage"
    />
    <ContentSection
      id="data-note"
      content-key="home.dataNote"
    />
  </PageLayout>
</template>
