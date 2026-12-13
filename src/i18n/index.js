import de from './messages/de.js'
import en from './messages/en.js'
import ar from './messages/ar.js'

export const messages = { de, en, ar }

export const SUPPORTED_LOCALES = Object.keys(messages)

export const DEFAULT_LOCALE = 'de'

// Bezeichnungen in der jeweiligen Sprache selbst (Endonyme) für den Sprachumschalter
export const LOCALE_OPTIONS = [
  { code: 'de', label: 'Deutsch' },
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
]
