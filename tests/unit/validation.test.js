import { describe, expect, it } from 'vitest'
import { MAX_SEARCH_LENGTH, isAllowedValue, validateSearchInput } from '../../src/utils/validation.js'
import { VALID_INPUTS, XSS_PAYLOADS } from '../xss-payloads.js'

describe('validateSearchInput', () => {
  it.each(VALID_INPUTS)('akzeptiert die gültige Eingabe %j', (input) => {
    const result = validateSearchInput(input)
    expect(result.valid).toBe(true)
    expect(result.error).toBeNull()
  })

  it.each(XSS_PAYLOADS)('weist die Testeingabe %j zurück', (payload) => {
    const result = validateSearchInput(payload)
    expect(result.valid).toBe(false)
    expect(result.error).toBe('invalidChars')
    expect(result.value).toBe('')
  })

  it('akzeptiert eine leere Eingabe', () => {
    expect(validateSearchInput('')).toEqual({ valid: true, value: '', error: null })
  })

  // Grenzwertanalyse für die maximale Länge
  it('akzeptiert genau die maximale Länge', () => {
    expect(validateSearchInput('a'.repeat(MAX_SEARCH_LENGTH)).valid).toBe(true)
  })

  it('weist eine Eingabe mit einem Zeichen über der maximalen Länge zurück', () => {
    const result = validateSearchInput('a'.repeat(MAX_SEARCH_LENGTH + 1))
    expect(result).toEqual({ valid: false, value: '', error: 'tooLong' })
  })

  it('kürzt Leerzeichen am Rand und fasst mehrfache Leerzeichen zusammen', () => {
    expect(validateSearchInput('  Muster   Energie  ').value).toBe('Muster Energie')
  })

  it('normalisiert Unicode (NFC), sodass zerlegte Umlaute gleich behandelt werden', () => {
    const decomposed = 'Müller' // "u" + kombinierendes Trema
    expect(validateSearchInput(decomposed)).toEqual({ valid: true, value: 'Müller', error: null })
  })

  it('weist Steuerzeichen und Zeilenumbrüche zurück', () => {
    expect(validateSearchInput('Muster\nEnergie').valid).toBe(false)
    expect(validateSearchInput('Muster\u0000').valid).toBe(false)
  })

  it('weist Nicht-Zeichenketten zurück', () => {
    expect(validateSearchInput(null)).toEqual({ valid: false, value: '', error: 'invalidType' })
    expect(validateSearchInput({ toString: () => '<b>' }).error).toBe('invalidType')
  })
})

describe('isAllowedValue', () => {
  const allowed = ['', 'DE', 'FR']

  it('akzeptiert nur Werte aus der Allowlist', () => {
    expect(isAllowedValue('DE', allowed)).toBe(true)
    expect(isAllowedValue('', allowed)).toBe(true)
  })

  it('verwirft manipulierte oder unbekannte Werte', () => {
    expect(isAllowedValue('XX', allowed)).toBe(false)
    expect(isAllowedValue('<script>', allowed)).toBe(false)
    expect(isAllowedValue(undefined, allowed)).toBe(false)
  })
})
