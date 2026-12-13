import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Content Security Policy für den Produktions-Build.
// Sie erlaubt nur Skripte, Stylesheets, Bilder und Schriften vom eigenen Ursprung.
// data: wird für die von Bootstrap eingebetteten SVG-Symbole benötigt.
// Hinweis: Per <meta>-Element können einige Direktiven (z. B. frame-ancestors)
// nicht gesetzt werden; dafür wären HTTP-Header des Servers nötig.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

// Fügt die CSP nur beim Build ein. Im Entwicklungsmodus würde sie das
// automatische Neuladen (Hot Module Replacement) von Vite blockieren.
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<!-- content-security-policy -->',
        `<meta http-equiv="Content-Security-Policy" content="${CONTENT_SECURITY_POLICY}">`,
      )
    },
  }
}

export default defineConfig({
  // GitHub Pages stellt die Seite unter /<Repository-Name>/ bereit.
  // Der gleiche Basispfad gilt für Entwicklung, Vorschau und Build.
  base: '/co2-footprint/',
  plugins: [vue(), contentSecurityPolicy()],
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    setupFiles: ['tests/setup.js'],
  },
})
