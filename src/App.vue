<script setup>
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useI18n } from './composables/useI18n.js'

const { t } = useI18n()
const route = useRoute()

// Seitentitel im Browser-Tab: "<Seite> – <Website>" in der gewählten Sprache
watchEffect(() => {
  const pageTitle = route.meta.titleKey ? t(route.meta.titleKey) : ''
  document.title = pageTitle ? `${pageTitle} – ${t('app.title')}` : t('app.title')
})

// Der Sprunglink nutzt kein href="#…", weil "#" für das Routing verwendet wird.
function skipToContent() {
  document.getElementById('main-content')?.focus()
}
</script>

<template>
  <a
    class="skip-link visually-hidden-focusable"
    href="#main-content"
    @click.prevent="skipToContent"
  >{{ t('app.skipLink') }}</a>
  <AppHeader />
  <main
    id="main-content"
    class="site-main"
    tabindex="-1"
  >
    <RouterView />
  </main>
  <AppFooter />
</template>
