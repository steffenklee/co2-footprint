import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import EmissionsView from '../views/EmissionsView.vue'
import TextPageView from '../views/TextPageView.vue'

// Hash-Modus (#/seite): funktioniert auf statischem Hosting wie GitHub Pages,
// ohne dass der Server unbekannte Pfade auf index.html umleiten muss.
export const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { titleKey: 'home.pageTitle' } },
  {
    path: '/emissions',
    name: 'emissions',
    component: EmissionsView,
    meta: { titleKey: 'emissions.pageTitle' },
  },
  {
    path: '/about',
    name: 'about',
    component: TextPageView,
    props: { page: 'about', sectionKeys: ['project', 'goals', 'technology', 'contact'] },
    meta: { titleKey: 'about.pageTitle' },
  },
  {
    path: '/imprint',
    name: 'imprint',
    component: TextPageView,
    props: { page: 'imprint', sectionKeys: ['notice', 'provider', 'contact', 'liability'] },
    meta: { titleKey: 'imprint.pageTitle' },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: TextPageView,
    props: { page: 'privacy', sectionKeys: ['controller', 'hosting', 'storage', 'inputs', 'rights'] },
    meta: { titleKey: 'privacy.pageTitle' },
  },
  // Unbekannte Adressen führen zur Startseite.
  { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
]

export function createAppRouter(history = createWebHashHistory(import.meta.env.BASE_URL)) {
  return createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) {
        return savedPosition
      }
      if (to.hash) {
        // Direktaufruf einer Sprungmarke, z. B. #/emissions#data-table
        return { el: to.hash, top: 96 }
      }
      return { top: 0 }
    },
  })
}
