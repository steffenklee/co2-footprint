import { describe, expect, it } from 'vitest'
import { filterEmissions, normalizeForSearch } from '../../src/utils/filter.js'

const records = [
  { id: 1, company: 'Muster Energie AG', countryCode: 'DE', sector: 'energy', emissionsMt: 62.4 },
  { id: 2, company: 'Beispiel Stahl GmbH', countryCode: 'DE', sector: 'steel', emissionsMt: 21.7 },
  { id: 3, company: 'Exemple Ciment SA', countryCode: 'FR', sector: 'cement', emissionsMt: 11.2 },
  { id: 4, company: 'Exemplo Mineração S.A.', countryCode: 'BR', sector: 'mining', emissionsMt: 16.3 },
]

describe('filterEmissions', () => {
  it('liefert ohne Filter alle Datensätze', () => {
    expect(filterEmissions(records, {})).toHaveLength(4)
  })

  it('filtert nach Unternehmen (Teilwort, ohne Beachtung der Groß-/Kleinschreibung)', () => {
    const result = filterEmissions(records, { companyQuery: 'mUsTeR' })
    expect(result.map((r) => r.id)).toEqual([1])
  })

  it('ignoriert diakritische Zeichen bei der Suche', () => {
    expect(filterEmissions(records, { companyQuery: 'mineracao' }).map((r) => r.id)).toEqual([4])
  })

  it('filtert nach Land', () => {
    expect(filterEmissions(records, { countryCode: 'DE' }).map((r) => r.id)).toEqual([1, 2])
  })

  it('kombiniert Unternehmens- und Länderfilter', () => {
    expect(filterEmissions(records, { companyQuery: 'Stahl', countryCode: 'DE' }).map((r) => r.id)).toEqual([2])
    expect(filterEmissions(records, { companyQuery: 'Stahl', countryCode: 'FR' })).toEqual([])
  })

  it('behandelt Sonderzeichen als normalen Text und nicht als Muster', () => {
    // Ein Punkt darf nicht wie ein Platzhalter in einem regulären Ausdruck wirken.
    expect(filterEmissions(records, { companyQuery: 'S.A.' }).map((r) => r.id)).toEqual([4])
    expect(filterEmissions(records, { companyQuery: '.*' })).toEqual([])
  })

  it('verändert die Ausgangsdaten nicht', () => {
    const copy = structuredClone(records)
    filterEmissions(records, { companyQuery: 'Muster', countryCode: 'DE' })
    expect(records).toEqual(copy)
  })
})

describe('normalizeForSearch', () => {
  it('entfernt Akzente und wandelt in Kleinbuchstaben um', () => {
    expect(normalizeForSearch('Mineração')).toBe('mineracao')
  })
})
