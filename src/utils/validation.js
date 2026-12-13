// Validierung von Benutzereingaben (Allowlist-Prinzip).
//
// Die Validierung ist eine zusätzliche Schutzschicht. Der eigentliche Schutz vor
// dem Ausführen eingeschleusten Codes besteht darin, dass Eingaben nie als HTML
// interpretiert, sondern ausschließlich als Text ausgegeben werden (Vue-Interpolation).

export const MAX_SEARCH_LENGTH = 60

// Erlaubt: Buchstaben aller Schriften (\p{L}) inkl. Kombinationszeichen (\p{M}),
// Ziffern (\p{N}), Leerzeichen sowie . , & ' ’ ( ) und Bindestrich.
// Nicht erlaubt sind u. a. < > " / \ = ; : ` { } – also Zeichen, die für HTML,
// Attribute, URLs oder Skripte benötigt würden.
const ALLOWED_SEARCH_PATTERN = /^[\p{L}\p{M}\p{N} .,&'’()-]*$/u

export function validateSearchInput(rawInput) {
  if (typeof rawInput !== 'string') {
    return { valid: false, value: '', error: 'invalidType' }
  }
  // Unicode-Normalisierung, damit gleich aussehende Zeichenfolgen gleich behandelt werden
  const normalized = rawInput.normalize('NFC')
  if ([...normalized].length > MAX_SEARCH_LENGTH) {
    return { valid: false, value: '', error: 'tooLong' }
  }
  if (!ALLOWED_SEARCH_PATTERN.test(normalized)) {
    return { valid: false, value: '', error: 'invalidChars' }
  }
  return { valid: true, value: normalized.trim().replace(/ {2,}/g, ' '), error: null }
}

// Auswahlfelder (z. B. Land, Sprache): Nur Werte aus der bekannten Liste sind gültig.
// So werden auch manipulierte Werte (z. B. über die Entwicklerwerkzeuge) verworfen.
export function isAllowedValue(value, allowedValues) {
  return typeof value === 'string' && allowedValues.includes(value)
}
