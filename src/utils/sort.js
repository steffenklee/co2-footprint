// Sortiert die Emissionsdatensätze nach einer Spalte.
// Texte werden sprachabhängig verglichen (Intl.Collator), damit z. B. Umlaute
// im Deutschen oder arabische Schrift korrekt eingeordnet werden.

export const SORT_KEYS = ['company', 'country', 'sector', 'emissions']

export function sortEmissions(records, { key = 'emissions', direction = 'desc' } = {}, options = {}) {
  const {
    locale = 'de',
    getCountryName = (code) => code,
    getSectorLabel = (sector) => sector,
  } = options

  if (!SORT_KEYS.includes(key)) {
    return [...records]
  }

  const collator = new Intl.Collator(locale, { sensitivity: 'base', numeric: true })
  const factor = direction === 'asc' ? 1 : -1

  const valueOf = {
    company: (record) => record.company,
    country: (record) => getCountryName(record.countryCode),
    sector: (record) => getSectorLabel(record.sector),
    emissions: (record) => record.emissionsMt,
  }[key]

  // Array.prototype.sort ist stabil; bei Gleichstand entscheidet zusätzlich der Unternehmensname.
  return [...records].sort((a, b) => {
    const left = valueOf(a)
    const right = valueOf(b)
    const primary = key === 'emissions' ? left - right : collator.compare(left, right)
    if (primary !== 0) {
      return primary * factor
    }
    return collator.compare(a.company, b.company)
  })
}

// Neuer Sortierzustand nach einem Klick auf eine Spaltenüberschrift:
// gleiche Spalte → Richtung umkehren; neue Spalte → sinnvolle Startrichtung.
export function nextSortState(current, key) {
  if (current.key === key) {
    return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
  }
  return { key, direction: key === 'emissions' ? 'desc' : 'asc' }
}
