import { test } from '@playwright/test'
import { VIEWPORTS } from './helpers.js'

// Erstellt die Screenshots für README und Dokumentation (docs/screenshots).
// Kein Test im engeren Sinn, aber reproduzierbar: npx playwright test e2e/screenshots.spec.js
const DIR = 'docs/screenshots'

const shots = [
  { file: 'desktop-de-start', viewport: VIEWPORTS.desktop, locale: 'de-DE', path: '#/' },
  { file: 'desktop-de-emissionen', viewport: VIEWPORTS.desktop, locale: 'de-DE', path: '#/emissions' },
  { file: 'desktop-ar-emissionen', viewport: VIEWPORTS.desktop, locale: 'ar-EG', path: '#/emissions' },
  { file: 'tablet-de-emissionen', viewport: VIEWPORTS.tablet, locale: 'de-DE', path: '#/emissions' },
  { file: 'smartphone-de-emissionen', viewport: VIEWPORTS.smartphone, locale: 'de-DE', path: '#/emissions' },
  { file: 'smartphone-ar-emissionen', viewport: VIEWPORTS.smartphone, locale: 'ar-EG', path: '#/emissions' },
]

for (const shot of shots) {
  test.describe(shot.file, () => {
    test.use({ viewport: shot.viewport, locale: shot.locale, deviceScaleFactor: 2 })

    test(`Screenshot ${shot.file}`, async ({ page }) => {
      await page.goto(shot.path)
      await page.locator('main h1').waitFor()
      await page.screenshot({ path: `${DIR}/${shot.file}.png` })
    })
  })
}

test.describe('Weitere Zustände', () => {
  test.use({ deviceScaleFactor: 2, locale: 'de-DE' })

  test('Screenshot geöffnetes Menü auf dem Smartphone', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.smartphone)
    await page.goto('#/emissions')
    await page.locator('.navbar-toggler').click()
    await page.locator('#main-menu.show').waitFor()
    await page.screenshot({ path: `${DIR}/smartphone-de-menue.png` })
  })

  test('Screenshot abgewiesene XSS-Eingabe', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 640 })
    await page.goto('#/emissions')
    await page.locator('#company-filter').fill('<img src=x onerror=alert(1)>')
    await page.locator('#data-table').scrollIntoViewIfNeeded()
    await page.evaluate(() => window.scrollBy(0, -90))
    await page.screenshot({ path: `${DIR}/xss-eingabe-abgewiesen.png` })
  })

  for (const locale of ['de-DE', 'ar-EG']) {
    test(`Screenshot Tabelle auf dem Smartphone (${locale})`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: VIEWPORTS.smartphone, locale, deviceScaleFactor: 2 })
      const page = await context.newPage()
      await page.goto('#/emissions')
      await page.locator('.result-summary').scrollIntoViewIfNeeded()
      await page.evaluate(() => {
        const summary = document.querySelector('.result-summary')
        window.scrollTo(0, summary.getBoundingClientRect().top + window.scrollY - 90)
      })
      await page.screenshot({ path: `${DIR}/smartphone-${locale.slice(0, 2)}-tabelle.png` })
      await context.close()
    })
  }

  test('Screenshot sortierte und gefilterte Tabelle', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto('#/emissions')
    await page.locator('#country-filter').selectOption('DE')
    await page.locator('[data-sort-key="company"]').click()
    await page.locator('#data-table').scrollIntoViewIfNeeded()
    await page.evaluate(() => window.scrollBy(0, -90))
    await page.screenshot({ path: `${DIR}/tabelle-gefiltert-sortiert.png` })
  })
})
