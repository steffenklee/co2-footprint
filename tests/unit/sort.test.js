import { describe, expect, it } from 'vitest'
import { nextSortState, sortEmissions } from '../../src/utils/sort.js'
import { getCountryName } from '../../src/utils/format.js'

const records = [
  { id: 1, company: 'Zeta AG', countryCode: 'DE', sector: 'energy', emissionsMt: 10 },
  { id: 2, company: 'Österreich Stahl', countryCode: 'AT', sector: 'steel', emissionsMt: 30 },
  { id: 3, company: 'Alpha SA', countryCode: 'FR', sector: 'cement', emissionsMt: 20 },
  { id: 4, company: 'Beta Corp.', countryCode: 'US', sector: 'energy', emissionsMt: 20 },
]

const ids = (rows) => rows.map((r) => r.id)

describe('sortEmissions', () => {
  it('sortiert nach Unternehmen aufsteigend unter Beachtung deutscher Umlaute', () => {
    const result = sortEmissions(records, { key: 'company', direction: 'asc' }, { locale: 'de' })
    // Im Deutschen wird "Ö" wie "O" einsortiert – also vor "Z"
    expect(ids(result)).toEqual([3, 4, 2, 1])
  })

  it('sortiert nach Unternehmen absteigend', () => {
    const result = sortEmissions(records, { key: 'company', direction: 'desc' }, { locale: 'de' })
    expect(ids(result)).toEqual([1, 2, 4, 3])
  })

  it('sortiert nach dem sprachabhängigen Ländernamen', () => {
    const options = { locale: 'de', getCountryName: (code) => getCountryName(code, 'de') }
    // Deutschland, Frankreich, Österreich, Vereinigte Staaten
    expect(ids(sortEmissions(records, { key: 'country', direction: 'asc' }, options))).toEqual([1, 3, 2, 4])
  })

  it('sortiert nach Emissionen absteigend und entscheidet Gleichstände nach Unternehmen', () => {
    const result = sortEmissions(records, { key: 'emissions', direction: 'desc' }, { locale: 'de' })
    expect(ids(result)).toEqual([2, 3, 4, 1])
  })

  it('sortiert nach Emissionen aufsteigend', () => {
    expect(ids(sortEmissions(records, { key: 'emissions', direction: 'asc' }, { locale: 'de' }))).toEqual([1, 3, 4, 2])
  })

  it('lässt die Reihenfolge bei unbekanntem Sortierschlüssel unverändert', () => {
    expect(ids(sortEmissions(records, { key: 'unbekannt', direction: 'asc' }))).toEqual([1, 2, 3, 4])
  })

  it('verändert das Ausgangsarray nicht', () => {
    const before = ids(records)
    sortEmissions(records, { key: 'company', direction: 'asc' })
    expect(ids(records)).toEqual(before)
  })
})

describe('nextSortState', () => {
  it('kehrt bei erneutem Klick auf dieselbe Spalte die Richtung um', () => {
    expect(nextSortState({ key: 'company', direction: 'asc' }, 'company')).toEqual({ key: 'company', direction: 'desc' })
    expect(nextSortState({ key: 'company', direction: 'desc' }, 'company')).toEqual({ key: 'company', direction: 'asc' })
  })

  it('beginnt bei Textspalten aufsteigend und bei Emissionen absteigend', () => {
    expect(nextSortState({ key: 'emissions', direction: 'desc' }, 'country')).toEqual({ key: 'country', direction: 'asc' })
    expect(nextSortState({ key: 'company', direction: 'asc' }, 'emissions')).toEqual({ key: 'emissions', direction: 'desc' })
  })
})
