import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EmissionsTable from '../../src/components/EmissionsTable.vue'
import { XSS_PAYLOADS } from '../xss-payloads.js'

const rows = [
  { id: 1, company: 'Muster Energie AG', countryCode: 'DE', sector: 'energy', emissionsMt: 62.4 },
  { id: 2, company: 'Exemple Ciment SA', countryCode: 'FR', sector: 'cement', emissionsMt: 11.2 },
]

function mountTable(props = {}) {
  return mount(EmissionsTable, {
    props: { rows, sortState: { key: 'emissions', direction: 'desc' }, reportingYear: 2025, ...props },
  })
}

describe('EmissionsTable', () => {
  it('stellt alle Datensätze mit Überschrift (caption) dar', () => {
    const wrapper = mountTable()
    expect(wrapper.find('caption').text()).toContain('2025')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.find('tbody tr').text()).toContain('Muster Energie AG')
    expect(wrapper.find('tbody tr').text()).toContain('Deutschland')
  })

  it('kennzeichnet nur die sortierte Spalte mit aria-sort', () => {
    const wrapper = mountTable({ sortState: { key: 'company', direction: 'asc' } })
    const headers = wrapper.findAll('th')
    expect(headers[0].attributes('aria-sort')).toBe('ascending')
    expect(headers.slice(1).every((th) => th.attributes('aria-sort') === undefined)).toBe(true)
  })

  it('meldet einen Klick auf eine Spaltenüberschrift als Sortierwunsch', async () => {
    const wrapper = mountTable()
    await wrapper.find('[data-sort-key="country"]').trigger('click')
    expect(wrapper.emitted('sort')).toEqual([['country']])
  })

  it('zeigt einen Hinweis, wenn keine Datensätze vorhanden sind', () => {
    const wrapper = mountTable({ rows: [] })
    expect(wrapper.find('tbody').text()).toContain('Keine Einträge gefunden')
  })

  // Erste Schutzschicht unabhängig von der Validierung: Selbst wenn ein Datensatz
  // HTML oder Skript enthielte, wird er nur als Text ausgegeben.
  it.each(XSS_PAYLOADS)('gibt %j nur als Text aus und erzeugt keine Elemente', (payload) => {
    const wrapper = mountTable({
      rows: [{ id: 99, company: payload, countryCode: 'DE', sector: 'energy', emissionsMt: 1 }],
    })
    const cell = wrapper.find('tbody td')
    expect(cell.find('.company-name').text()).toBe(payload)
    expect(cell.find('script').exists()).toBe(false)
    expect(cell.find('img').exists()).toBe(false)
    expect(cell.find('svg').exists()).toBe(false)
    expect(cell.find('iframe').exists()).toBe(false)
    expect(cell.find('a').exists()).toBe(false)
    expect(cell.find('[onerror],[onload]').exists()).toBe(false)
  })
})
