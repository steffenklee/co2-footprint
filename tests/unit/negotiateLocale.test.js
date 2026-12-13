import { describe, expect, it } from 'vitest'
import { negotiateLocale } from '../../src/i18n/negotiateLocale.js'

const SUPPORTED = ['de', 'en', 'ar']

describe('negotiateLocale', () => {
  it('wählt die erste unterstützte Sprache in der Reihenfolge der Präferenz', () => {
    expect(negotiateLocale(['fr-FR', 'ar-EG', 'en'], SUPPORTED, 'de')).toBe('ar')
  })

  it('bildet regionale Varianten auf die Grundsprache ab', () => {
    expect(negotiateLocale(['en-GB'], SUPPORTED, 'de')).toBe('en')
    expect(negotiateLocale(['AR-SA'], SUPPORTED, 'de')).toBe('ar')
  })

  it('fällt auf die Standardsprache zurück, wenn keine Sprache passt', () => {
    expect(negotiateLocale(['fr', 'he'], SUPPORTED, 'de')).toBe('de')
    expect(negotiateLocale([], SUPPORTED, 'de')).toBe('de')
  })

  it('ignoriert ungültige Einträge', () => {
    expect(negotiateLocale([null, 42, '', 'en'], SUPPORTED, 'de')).toBe('en')
    expect(negotiateLocale(undefined, SUPPORTED, 'de')).toBe('de')
  })
})
