import { defineConfig } from '@playwright/test'

// End-to-End-Tests gegen den Produktions-Build (inkl. Content Security Policy).
// Verwendet wird der lokal installierte Microsoft Edge (channel: 'msedge');
// ein zusätzlicher Browser-Download ist nicht nötig.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173/co2-footprint/',
    channel: 'msedge',
    locale: 'de-DE',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/co2-footprint/',
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
