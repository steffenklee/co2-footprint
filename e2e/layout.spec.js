import { expect, test } from '@playwright/test'
import { VIEWPORTS, watchPage } from './helpers.js'

for (const [name, viewport] of Object.entries(VIEWPORTS)) {
  test.describe(`Responsives Layout – ${name} (${viewport.width} × ${viewport.height})`, () => {
    test.use({ viewport })

    test('zeigt Header, Inhalt und Footer ohne seitenweites horizontales Scrollen', async ({ page }) => {
      const problems = await watchPage(page)
      for (const path of ['#/', '#/emissions', '#/about', '#/imprint', '#/privacy']) {
        await page.goto(path)
        await expect(page.locator('header .brand-title')).toBeVisible()
        await expect(page.locator('main h1')).toBeVisible()
        await expect(page.locator('footer nav a')).toHaveCount(3)

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        )
        expect(overflow, `horizontaler Überlauf auf ${path}`).toBeLessThanOrEqual(0)
      }
      expect(problems.errors).toEqual([])
      expect(await problems.readCspViolations()).toEqual([])
    })

    test('globale Navigation ist auf dieser Breite bedienbar', async ({ page }) => {
      await page.goto('#/')
      const toggler = page.locator('.navbar-toggler')
      const emissionsLink = page.locator('#main-menu').getByRole('link', { name: 'Emissionsdaten' })

      if (viewport.width < 992) {
        // Unterhalb des Breakpoints "lg" ist das Menü eingeklappt.
        await expect(toggler).toBeVisible()
        await expect(emissionsLink).toBeHidden()
        await toggler.click()
        await expect(toggler).toHaveAttribute('aria-expanded', 'true')
        await expect(emissionsLink).toBeVisible()
      } else {
        await expect(toggler).toBeHidden()
        await expect(emissionsLink).toBeVisible()
      }

      await emissionsLink.click()
      await expect(page).toHaveURL(/#\/emissions$/)
      await expect(page.locator('main h1')).toHaveText('Emissionsdaten')
    })

    test('Tabelle zeigt Unternehmen, Land und Emissionen ohne seitliches Scrollen', async ({ page }) => {
      for (const locale of ['de', 'ar']) {
        // Sprache über die gespeicherte Auswahl setzen (der Umschalter liegt
        // auf schmalen Bildschirmen im eingeklappten Menü)
        await page.goto('#/emissions')
        await page.evaluate((code) => localStorage.setItem('co2-footprint.locale', code), locale)
        await page.reload()
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        const wrapper = page.locator('.emissions-table-wrapper')
        const hiddenWidth = await wrapper.evaluate((el) => el.scrollWidth - el.clientWidth)
        expect(hiddenWidth, `verdeckte Tabellenbreite (${locale})`).toBeLessThanOrEqual(0)
        const emissionsCell = page.locator('tbody tr').first().locator('td').last()
        await emissionsCell.scrollIntoViewIfNeeded()
        await expect(emissionsCell).toBeInViewport({ ratio: 1 })
        // Die Branche bleibt auch auf schmalen Bildschirmen erkennbar
        const sectorVisible = viewport.width < 576 ? '.sector-inline' : 'td:nth-child(3)'
        await expect(page.locator('tbody tr').first().locator(sectorVisible)).toBeVisible()
      }
    })

    test('Schriftgröße bleibt lesbar (mindestens 14 px im Fließtext und in der Tabelle)', async ({ page }) => {
      await page.goto('#/emissions')
      const sizes = await page.evaluate(() =>
        ['main p', 'tbody td'].map((selector) =>
          parseFloat(getComputedStyle(document.querySelector(selector)).fontSize),
        ),
      )
      for (const size of sizes) {
        expect(size).toBeGreaterThanOrEqual(14)
      }
    })
  })
}

test('Lizenzhinweise der Bibliotheken werden mit ausgeliefert', async ({ request }) => {
  const response = await request.get('third-party-licenses.txt')
  expect(response.status()).toBe(200)
  const text = await response.text()
  for (const name of ['vue ', 'vue-router ', 'bootstrap ', 'Permission is hereby granted']) {
    expect(text).toContain(name)
  }
})
