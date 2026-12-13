// Sprachabhängige Formatierung mit der Intl-API des Browsers.

const displayNamesCache = new Map()

// Liefert den Ländernamen zu einem ISO-3166-Code in der gewünschten Sprache,
// z. B. ("DE", "de") → "Deutschland", ("DE", "ar") → "ألمانيا".
export function getCountryName(countryCode, locale) {
  try {
    if (!displayNamesCache.has(locale)) {
      displayNamesCache.set(locale, new Intl.DisplayNames([locale], { type: 'region' }))
    }
    return displayNamesCache.get(locale).of(countryCode) ?? countryCode
  } catch {
    return countryCode
  }
}

export function formatNumber(value, locale, fractionDigits = 0) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}

export function formatEmissions(value, locale) {
  return formatNumber(value, locale, 1)
}
