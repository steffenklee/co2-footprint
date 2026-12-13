import { beforeEach, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import EmissionsView from '../../src/views/EmissionsView.vue'
import { createAppRouter } from '../../src/router/index.js'
import { setLocale } from '../../src/composables/useI18n.js'
import emissionsData from '../../src/data/emissions.json'
import { XSS_PAYLOADS } from '../xss-payloads.js'

const TOTAL = emissionsData.records.length

async function mountView() {
  const router = createAppRouter(createMemoryHistory())
  router.push('/emissions')
  await router.isReady()
  const wrapper = mount(EmissionsView, { global: { plugins: [router] }, attachTo: document.body })
  return wrapper
}

const bodyRows = (wrapper) => wrapper.findAll('tbody tr')
const firstCompany = (wrapper) => wrapper.find('tbody tr .company-name').text()

describe('EmissionsView', () => {
  beforeEach(() => {
    setLocale('de')
    document.body.textContent = ''
  })

  it('zeigt anfangs alle Datensätze, absteigend nach Emissionen sortiert', async () => {
    const wrapper = await mountView()
    expect(bodyRows(wrapper)).toHaveLength(TOTAL)
    const top = [...emissionsData.records].sort((a, b) => b.emissionsMt - a.emissionsMt)[0]
    expect(firstCompany(wrapper)).toBe(top.company)
    expect(wrapper.find('.result-summary').text()).toBe(`${TOTAL} von ${TOTAL} Einträgen angezeigt`)
  })

  it('filtert nach Unternehmen', async () => {
    const wrapper = await mountView()
    await wrapper.find('#company-filter').setValue('Mithal')
    const companies = bodyRows(wrapper).map((row) => row.find('.company-name').text())
    expect(companies.length).toBeGreaterThan(0)
    expect(companies.every((name) => name.includes('Mithal'))).toBe(true)
  })

  it('filtert nach Land und kombiniert beide Filter', async () => {
    const wrapper = await mountView()
    await wrapper.find('#country-filter').setValue('DE')
    const germanCount = emissionsData.records.filter((r) => r.countryCode === 'DE').length
    expect(bodyRows(wrapper)).toHaveLength(germanCount)

    await wrapper.find('#company-filter').setValue('Stahl')
    expect(bodyRows(wrapper)).toHaveLength(1)
    expect(firstCompany(wrapper)).toBe('Beispiel Stahl GmbH')
  })

  it('sortiert per Klick auf "Unternehmen" auf- und absteigend', async () => {
    const wrapper = await mountView()
    const sorted = emissionsData.records.map((r) => r.company).sort(new Intl.Collator('de').compare)

    await wrapper.find('[data-sort-key="company"]').trigger('click')
    expect(firstCompany(wrapper)).toBe(sorted[0])
    expect(wrapper.findAll('th')[0].attributes('aria-sort')).toBe('ascending')

    await wrapper.find('[data-sort-key="company"]').trigger('click')
    expect(firstCompany(wrapper)).toBe(sorted.at(-1))
    expect(wrapper.findAll('th')[0].attributes('aria-sort')).toBe('descending')
  })

  it('sortiert nach Land', async () => {
    const wrapper = await mountView()
    await wrapper.find('[data-sort-key="country"]').trigger('click')
    const countries = bodyRows(wrapper).map((row) => row.findAll('td')[1].text())
    const expected = [...countries].sort(new Intl.Collator('de').compare)
    expect(countries).toEqual(expected)
  })

  it('setzt die Filter über die Schaltfläche zurück', async () => {
    const wrapper = await mountView()
    await wrapper.find('#company-filter').setValue('Muster')
    await wrapper.find('#country-filter').setValue('DE')
    await wrapper.find('.table-filters button').trigger('click')
    expect(wrapper.find('#company-filter').element.value).toBe('')
    expect(bodyRows(wrapper)).toHaveLength(TOTAL)
  })

  it.each(XSS_PAYLOADS)('weist die Eingabe %j ab, ohne Code auszuführen', async (payload) => {
    const wrapper = await mountView()
    const input = wrapper.find('#company-filter')
    await input.setValue(payload)
    await flushPromises()

    // Fehlermeldung, Kennzeichnung als ungültig, Filter wird nicht angewendet
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(wrapper.find('#company-filter-error').text()).toContain('nicht erlaubte Zeichen')
    expect(bodyRows(wrapper)).toHaveLength(TOTAL)

    // Im gesamten Dokument sind keine eingeschleusten Elemente entstanden
    expect(document.querySelector('script, iframe, img, svg[onload], body [onerror], body [onload]')).toBeNull()
    wrapper.unmount()
  })

  it('verwirft einen manipulierten Wert im Länderfeld', async () => {
    const wrapper = await mountView()
    const select = wrapper.find('#country-filter')
    // Simuliert eine Manipulation über die Entwicklerwerkzeuge des Browsers
    const injected = document.createElement('option')
    injected.value = '<img src=x onerror=alert(1)>'
    select.element.append(injected)
    await select.setValue('<img src=x onerror=alert(1)>')
    expect(bodyRows(wrapper)).toHaveLength(TOTAL)
  })

  it('zeigt die Daten in der gewählten Sprache an', async () => {
    const wrapper = await mountView()
    setLocale('ar')
    await flushPromises()
    expect(wrapper.find('h1').text()).toBe('بيانات الانبعاثات')
    const countryCell = wrapper.findAll('tbody tr')[0].findAll('td')[1].text()
    expect(countryCell).toBe(new Intl.DisplayNames(['ar'], { type: 'region' }).of('CN'))
  })
})
