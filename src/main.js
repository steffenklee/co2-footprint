import { createApp } from 'vue'
import App from './App.vue'
import { createAppRouter } from './router/index.js'
import { initI18n } from './composables/useI18n.js'
import './styles/main.css'

// Sprache und Schreibrichtung werden vor dem ersten Rendern festgelegt.
// Die Anwendung startet, sobald das passende Bootstrap-Stylesheet geladen ist,
// damit beim Aufruf keine ungestaltete oder falsch gespiegelte Seite aufblitzt.
const stylesheetReady = initI18n()

stylesheetReady.finally(() => {
  createApp(App).use(createAppRouter()).mount('#app')
})
