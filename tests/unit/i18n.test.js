import { describe, expect, it } from 'vitest'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, messages } from '../../src/i18n/index.js'
import { translate } from '../../src/composables/useI18n.js'

// Liefert alle Schlüssel eines verschachtelten Objekts, z. B. "nav.home"
function flattenKeys(node, prefix = '') {
  return Object.entries(node).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (Array.isArray(value)) {
      return value.map((_, index) => `${path}.${index}`)
    }
    return value !== null && typeof value === 'object' ? flattenKeys(value, path) : [path]
  })
}

function flattenValues(node) {
  return Object.values(node).flatMap((value) =>
    value !== null && typeof value === 'object' ? flattenValues(value) : [value],
  )
}

describe('Übersetzungen', () => {
  const referenceKeys = flattenKeys(messages[DEFAULT_LOCALE]).sort()

  it.each(SUPPORTED_LOCALES)('Sprache "%s" enthält genau dieselben Schlüssel wie Deutsch', (code) => {
    expect(flattenKeys(messages[code]).sort()).toEqual(referenceKeys)
  })

  it.each(SUPPORTED_LOCALES)('Sprache "%s" enthält keine leeren Texte und kein HTML-Markup', (code) => {
    for (const value of flattenValues(messages[code])) {
      expect(typeof value).toBe('string')
      expect(value.trim()).not.toBe('')
      expect(value).not.toMatch(/<[a-z/!]/i)
    }
  })
})

describe('translate', () => {
  it('liefert den Text der gewählten Sprache', () => {
    expect(translate('en', 'nav.home')).toBe('Home')
    expect(translate('ar', 'nav.home')).toBe('الرئيسية')
  })

  it('ersetzt Platzhalter', () => {
    expect(translate('de', 'table.results', { shown: 3, total: 26 })).toBe('3 von 26 Einträgen angezeigt')
  })

  it('lässt unbekannte Platzhalter unverändert', () => {
    expect(translate('de', 'table.results', { shown: 3 })).toBe('3 von {total} Einträgen angezeigt')
  })

  it('fügt Platzhalterwerte als reinen Text ein', () => {
    expect(translate('de', 'table.sortBy', { column: '<b>x</b>' })).toBe('Nach „<b>x</b>“ sortieren')
  })

  it('gibt bei unbekanntem Schlüssel den Schlüssel zurück', () => {
    expect(translate('de', 'gibt.es.nicht')).toBe('gibt.es.nicht')
  })
})
