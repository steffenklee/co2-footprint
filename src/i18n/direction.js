// Ermittelt die Schreibrichtung (ltr/rtl) zu einem Sprach-Tag nach BCP 47.
//
// 1. Bevorzugt wird die Text-Information der Intl-API (Intl.Locale),
//    sofern der Browser sie bereitstellt (getTextInfo() bzw. das ältere textInfo).
// 2. Andernfalls dient eine feste Liste von Sprachen mit rechtsläufiger Schrift
//    als Rückfallebene. So funktioniert die Erkennung auch in Browsern ohne diese API.

const RTL_LANGUAGES = new Set([
  'ar', // Arabisch
  'ckb', // Zentralkurdisch (Sorani)
  'dv', // Dhivehi
  'fa', // Persisch
  'he', // Hebräisch
  'ps', // Paschtu
  'sd', // Sindhi
  'ug', // Uigurisch
  'ur', // Urdu
  'yi', // Jiddisch
])

function directionFromIntl(languageTag) {
  if (typeof Intl === 'undefined' || typeof Intl.Locale !== 'function') {
    return null
  }
  try {
    const locale = new Intl.Locale(languageTag)
    const info = typeof locale.getTextInfo === 'function' ? locale.getTextInfo() : locale.textInfo
    if (info && (info.direction === 'ltr' || info.direction === 'rtl')) {
      return info.direction
    }
  } catch {
    // Ungültiges Sprach-Tag: Rückfallebene verwenden
  }
  return null
}

export function directionFromList(languageTag) {
  const language = String(languageTag).toLowerCase().split('-')[0]
  return RTL_LANGUAGES.has(language) ? 'rtl' : 'ltr'
}

export function getTextDirection(languageTag) {
  return directionFromIntl(languageTag) ?? directionFromList(languageTag)
}
