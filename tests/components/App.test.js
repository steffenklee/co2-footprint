import { beforeEach, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../../src/App.vue'
import { createAppRouter } from '../../src/router/index.js'
import { STORAGE_KEY, initI18n, setLocale } from '../../src/composables/useI18n.js'

async function mountApp(path = '/') {
  const router = createAppRouter(createMemoryHistory())
  router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return { wrapper, router }
}

describe('Seitenaufbau', () => {
  beforeEach(() => {
    window.localStorage.clear()
    setLocale('de')
    document.body.textContent = ''
  })

  it('enthält Header mit Logo, Titel und globaler Navigation', async () => {
    const { wrapper } = await mountApp()
    const header = wrapper.find('header')
    expect(header.find('svg.app-logo').attributes('aria-label')).toContain('Logo')
    expect(header.find('.brand-title').text()).toBe('CO₂-Footprint')
    const navLinks = header.findAll('nav .nav-link').map((link) => link.text())
    expect(navLinks).toEqual(['Start', 'Emissionsdaten', 'Über das Projekt'])
  })

  it('enthält einen Inhaltsbereich und einen Footer mit rechtlichen Hinweisen', async () => {
    const { wrapper } = await mountApp()
    expect(wrapper.find('main#main-content').exists()).toBe(true)
    const footerLinks = wrapper.findAll('footer nav a').map((link) => link.text())
    expect(footerLinks).toEqual(['Impressum', 'Datenschutz', 'Lizenzen'])
    expect(wrapper.find('footer').text()).toContain('fiktiv')
  })

  it('enthält auf jeder Seite ein lokales Menü mit Sprungmarken', async () => {
    for (const path of ['/', '/emissions', '/about', '/imprint', '/privacy']) {
      const { wrapper } = await mountApp(path)
      const localLinks = wrapper.findAll('.local-nav a')
      expect(localLinks.length).toBeGreaterThanOrEqual(3)
      for (const link of localLinks) {
        const id = link.attributes('href').split('#').at(-1)
        expect(document.getElementById(id), `Ziel #${id} auf ${path}`).not.toBeNull()
      }
      wrapper.unmount()
    }
  })

  it('setzt den Seitentitel des Browser-Tabs', async () => {
    await mountApp('/emissions')
    expect(document.title).toBe('Emissionsdaten – CO₂-Footprint')
  })

  it('setzt beim Sprachwechsel Sprache und Schreibrichtung des Dokuments', async () => {
    const { wrapper } = await mountApp('/emissions')
    await wrapper.find('#language-select').setValue('ar')
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('ar')

    await wrapper.find('#language-select').setValue('en')
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
  })

  it('aktiviert das zur Schreibrichtung passende Bootstrap-Stylesheet', async () => {
    setLocale('ar')
    expect(document.getElementById('bootstrap-rtl').media).toBe('all')
    expect(document.getElementById('bootstrap-ltr').media).toBe('not all')
    setLocale('de')
    expect(document.getElementById('bootstrap-ltr').media).toBe('all')
  })

  it('verwirft einen manipulierten Wert im Sprachumschalter', async () => {
    const { wrapper } = await mountApp()
    const select = wrapper.find('#language-select')
    const injected = document.createElement('option')
    injected.value = 'xx" onmouseover="alert(1)'
    select.element.append(injected)
    await select.setValue('xx" onmouseover="alert(1)')
    expect(document.documentElement.lang).toBe('de')
    expect(select.element.value).toBe('de')
  })
})

describe('Startsprache', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('übernimmt die bevorzugte Browsersprache', () => {
    initI18n(['ar-EG', 'en'])
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
  })

  it('bevorzugt eine gespeicherte Auswahl vor der Browsersprache', () => {
    window.localStorage.setItem(STORAGE_KEY, 'en')
    initI18n(['ar-EG'])
    expect(document.documentElement.lang).toBe('en')
  })

  it('ignoriert ungültige gespeicherte Werte', () => {
    window.localStorage.setItem(STORAGE_KEY, '<script>')
    initI18n(['fr-FR'])
    expect(document.documentElement.lang).toBe('de')
  })
})
