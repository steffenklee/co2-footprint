<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const year = computed(() => new Date().getFullYear())
// Lizenzhinweise der eingesetzten Bibliotheken (wird beim Build erzeugt)
const licensesUrl = `${import.meta.env.BASE_URL}third-party-licenses.txt`
</script>

<template>
  <footer class="site-footer">
    <div class="container-xl">
      <div class="row gy-3 align-items-center">
        <div class="col-12 col-md-7">
          <p class="mb-1">
            {{ t('footer.copyright', { year }) }}
          </p>
          <p class="mb-0 small footer-disclaimer">
            {{ t('footer.disclaimer') }}
          </p>
        </div>
        <nav
          class="col-12 col-md-5"
          :aria-label="t('footer.legalLabel')"
        >
          <ul class="footer-links">
            <li>
              <RouterLink :to="{ name: 'imprint' }">
                {{ t('footer.imprint') }}
              </RouterLink>
            </li>
            <li>
              <RouterLink :to="{ name: 'privacy' }">
                {{ t('footer.privacy') }}
              </RouterLink>
            </li>
            <li>
              <a :href="licensesUrl">{{ t('footer.licenses') }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </footer>
</template>
