<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppLogo from './AppLogo.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const route = useRoute()
const menuOpen = ref(false)

// Globale Navigation: auf allen Seiten gleich
const navItems = [
  { name: 'home', labelKey: 'nav.home' },
  { name: 'emissions', labelKey: 'nav.emissions' },
  { name: 'about', labelKey: 'nav.about' },
]

// Nach einem Seitenwechsel wird das mobile Menü wieder geschlossen.
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header sticky-top">
    <nav
      class="navbar navbar-expand-lg"
      :aria-label="t('nav.mainLabel')"
    >
      <div class="container-xl">
        <RouterLink
          class="navbar-brand"
          :to="{ name: 'home' }"
        >
          <AppLogo
            class="brand-logo"
            :label="t('app.logoAlt')"
          />
          <span class="brand-text">
            <span class="brand-title">{{ t('app.title') }}</span>
            <span class="brand-tagline">{{ t('app.tagline') }}</span>
          </span>
        </RouterLink>

        <button
          class="navbar-toggler"
          type="button"
          aria-controls="main-menu"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          @click="menuOpen = !menuOpen"
        >
          <span
            class="navbar-toggler-icon"
            aria-hidden="true"
          />
          <span class="visually-hidden">{{ t('nav.toggle') }}</span>
        </button>

        <div
          id="main-menu"
          class="collapse navbar-collapse"
          :class="{ show: menuOpen }"
        >
          <ul class="navbar-nav ms-lg-auto">
            <li
              v-for="item in navItems"
              :key="item.name"
              class="nav-item"
            >
              <RouterLink
                class="nav-link"
                active-class="active"
                :to="{ name: item.name }"
              >
                {{ t(item.labelKey) }}
              </RouterLink>
            </li>
          </ul>
          <LanguageSwitcher class="ms-lg-4 my-3 my-lg-0" />
        </div>
      </div>
    </nav>
  </header>
</template>
