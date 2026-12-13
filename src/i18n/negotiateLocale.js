// Wählt aus den bevorzugten Sprachen der Besuchenden (z. B. navigator.languages,
// sortiert nach Präferenz) die erste Sprache, die die Website unterstützt.
// Regionale Varianten werden auf die Grundsprache abgebildet (z. B. "ar-EG" → "ar").

export function negotiateLocale(preferredLanguages, supportedLocales, fallbackLocale) {
  if (!Array.isArray(preferredLanguages)) {
    return fallbackLocale
  }
  for (const tag of preferredLanguages) {
    if (typeof tag !== 'string' || tag.length === 0) {
      continue
    }
    const language = tag.toLowerCase().split('-')[0]
    if (supportedLocales.includes(language)) {
      return language
    }
  }
  return fallbackLocale
}
