// Filtert die Emissionsdatensätze nach Unternehmen (Teilwortsuche) und Land.
// Die Suche arbeitet mit einfachem Zeichenkettenvergleich (includes) –
// Benutzereingaben werden nie in reguläre Ausdrücke oder Code umgewandelt.

// Vereinheitlicht Text für den Vergleich: Kleinschreibung und Entfernen von
// diakritischen Zeichen (z. B. "é" → "e"), damit die Suche fehlertolerant ist.
export function normalizeForSearch(text, locale = 'de') {
  return String(text)
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLocaleLowerCase(locale)
}

export function filterEmissions(records, { companyQuery = '', countryCode = '' } = {}, locale = 'de') {
  const query = normalizeForSearch(companyQuery.trim(), locale)
  return records.filter((record) => {
    const matchesCompany = query === '' || normalizeForSearch(record.company, locale).includes(query)
    const matchesCountry = countryCode === '' || record.countryCode === countryCode
    return matchesCompany && matchesCountry
  })
}
