import { expect, test } from '@playwright/test'
import { VIEWPORTS, boxOf, watchPage } from './helpers.js'

const localNav = (page) => page.locator('.local-nav')
const content = (page) => page.locator('.page-content')

test.describe('Schreibrichtung aus der Browsersprache', () => {
  test.use({ viewport: VIEWPORTS.desktop })

  test.describe('Deutsch (linksläufig)', () => {
    test.use({ locale: 'de-DE' })

    test('lokales Menü steht links vom Inhalt', async ({ page }) => {
      await page.goto('#/emissions')
      await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
      await expect(page.locator('html')).toHaveAttribute('lang', 'de')
      const nav = await boxOf(localNav(page))
      const main = await boxOf(content(page))
      expect(nav.x + nav.width).toBeLessThanOrEqual(main.x)
    })
  })

  test.describe('Arabisch (rechtsläufig)', () => {
    test.use({ locale: 'ar-EG' })

    test('lokales Menü steht rechts vom Inhalt', async ({ page }) => {
      const problems = await watchPage(page)
      await page.goto('#/emissions')
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
      await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
      const nav = await boxOf(localNav(page))
      const main = await boxOf(content(page))
      expect(nav.x).toBeGreaterThanOrEqual(main.x + main.width)
      // Das gespiegelte Bootstrap-Stylesheet ist aktiv
      await expect(page.locator('#bootstrap-rtl')).toHaveAttribute('media', 'all')
      expect(problems.errors).toEqual([])
      expect(await problems.readCspViolations()).toEqual([])
    })
  })

  test.describe('Nicht unterstützte Sprache', () => {
    test.use({ locale: 'fr-FR' })

    test('fällt auf Deutsch zurück', async ({ page }) => {
      await page.goto('#/')
      await expect(page.locator('html')).toHaveAttribute('lang', 'de')
      await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
    })
  })
})

test.describe('Manueller Sprachwechsel', () => {
  test.use({ viewport: VIEWPORTS.desktop, locale: 'de-DE' })

  test('Wechsel zu Arabisch spiegelt das Layout ohne Neuladen und bleibt gespeichert', async ({ page }) => {
    await page.goto('#/emissions')
    const before = await boxOf(localNav(page))

    await page.locator('#language-select').selectOption('ar')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await expect(page.locator('main h1')).toHaveText('بيانات الانبعاثات')
    const after = await boxOf(localNav(page))
    expect(after.x).toBeGreaterThan(before.x)

    // Nach dem Neuladen bleibt die gewählte Sprache erhalten
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  })
})

test.describe('Schreibrichtung auf dem Smartphone', () => {
  test.use({ viewport: VIEWPORTS.smartphone, locale: 'ar-EG' })

  test('lokales Menü steht über dem Inhalt und ist rechtsbündig', async ({ page }) => {
    await page.goto('#/emissions')
    const nav = await boxOf(localNav(page))
    const main = await boxOf(content(page))
    expect(nav.y + nav.height).toBeLessThanOrEqual(main.y)
    const textAlign = await page.locator('.local-nav-title').evaluate((el) => getComputedStyle(el).direction)
    expect(textAlign).toBe('rtl')
  })
})

test.describe('Lokale Navigation', () => {
  test.use({ viewport: VIEWPORTS.desktop, locale: 'de-DE' })

  test('springt zum gewählten Abschnitt und setzt den Fokus', async ({ page }) => {
    await page.goto('#/emissions')
    await page.locator('.local-nav').getByRole('link', { name: 'Datenhinweise' }).click()
    await expect(page.locator('#notes')).toBeFocused()
    await expect(page.locator('#notes')).toBeInViewport()
  })
})
