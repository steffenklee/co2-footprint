// Schlanke Internationalisierung: aktuelle Sprache, Übersetzungsfunktion und
// Anwendung von Sprache und Schreibrichtung auf das Dokument (<html lang dir>).
import { readonly, ref } from 'vue'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, messages } from '../i18n/index.js'
import { negotiateLocale } from '../i18n/negotiateLocale.js'
import { getTextDirection } from '../i18n/direction.js'
import { activateBootstrapStylesheet } from '../utils/stylesheets.js'

export const STORAGE_KEY = 'co2-footprint.locale'

const locale = ref(DEFAULT_LOCALE)
const direction = ref('ltr')

function lookup(dictionary, key) {
  return key.split('.').reduce(
    (node, part) => (node !== null && typeof node === 'object' ? node[part] : undefined),
    dictionary,
  )
}

// Liefert einen übersetzten Text. Platzhalter wie {year} werden durch die
// übergebenen Werte ersetzt. Fehlt ein Text, wird Deutsch bzw. der Schlüssel verwendet.
export function translate(localeCode, key, params = {}) {
  const value = lookup(messages[localeCode], key) ?? lookup(messages[DEFAULT_LOCALE], key)
  if (typeof value !== 'string') {
    return key
  }
  return value.replace(/\{(\w+)\}/g, (placeholder, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : placeholder,
  )
}

function readStoredLocale() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    // Gespeicherte Werte werden wie jede andere Eingabe gegen die Allowlist geprüft.
    return SUPPORTED_LOCALES.includes(stored) ? stored : null
  } catch {
    return null // z. B. wenn der Browser den Speicherzugriff blockiert
  }
}

function storeLocale(code) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // Speichern ist optional; die Website funktioniert auch ohne.
  }
}

function applyToDocument(code) {
  const dir = getTextDirection(code)
  direction.value = dir
  document.documentElement.lang = code
  document.documentElement.dir = dir
  return activateBootstrapStylesheet(dir)
}

// Bestimmt die Startsprache: 1. gespeicherte Auswahl, 2. Browsersprachen, 3. Deutsch.
export function initI18n(browserLanguages = navigator.languages ?? [navigator.language]) {
  const stored = readStoredLocale()
  const preferred = stored ? [stored] : browserLanguages
  locale.value = negotiateLocale(preferred, SUPPORTED_LOCALES, DEFAULT_LOCALE)
  return applyToDocument(locale.value)
}

export function setLocale(code) {
  if (!SUPPORTED_LOCALES.includes(code)) {
    return false
  }
  locale.value = code
  storeLocale(code)
  applyToDocument(code)
  return true
}

export function useI18n() {
  return {
    locale: readonly(locale),
    direction: readonly(direction),
    t: (key, params) => translate(locale.value, key, params),
    // Für strukturierte Inhalte wie Listen von Absätzen
    tm: (key) => lookup(messages[locale.value], key) ?? lookup(messages[DEFAULT_LOCALE], key) ?? [],
    setLocale,
  }
}
