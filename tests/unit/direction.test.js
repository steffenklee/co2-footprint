import { afterEach, describe, expect, it, vi } from 'vitest'
import { directionFromList, getTextDirection } from '../../src/i18n/direction.js'

describe('getTextDirection', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it.each([
    ['de', 'ltr'],
    ['de-DE', 'ltr'],
    ['en-US', 'ltr'],
    ['ar', 'rtl'],
    ['ar-EG', 'rtl'],
    ['he-IL', 'rtl'],
    ['fa', 'rtl'],
    ['ur-PK', 'rtl'],
  ])('liefert für "%s" die Richtung "%s"', (tag, expected) => {
    expect(getTextDirection(tag)).toBe(expected)
  })

  it('nutzt die Rückfallliste, wenn die Intl-API keine Text-Informationen bietet', () => {
    // Simuliert einen Browser ohne getTextInfo()/textInfo (z. B. ältere Firefox-Versionen)
    class LocaleWithoutTextInfo {
      constructor(tag) {
        this.baseName = tag
      }
    }
    vi.stubGlobal('Intl', { ...Intl, Locale: LocaleWithoutTextInfo })
    expect(getTextDirection('ar')).toBe('rtl')
    expect(getTextDirection('de')).toBe('ltr')
  })

  it('behandelt ungültige Sprach-Tags ohne Fehler', () => {
    expect(getTextDirection('kein gültiges tag')).toBe('ltr')
  })
})

describe('directionFromList', () => {
  it('erkennt rechtsläufige Sprachen unabhängig von Region und Schreibweise', () => {
    expect(directionFromList('AR-sa')).toBe('rtl')
    expect(directionFromList('yi')).toBe('rtl')
    expect(directionFromList('fr-CA')).toBe('ltr')
  })
})
