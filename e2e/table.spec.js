import { expect, test } from '@playwright/test'
import { VIEWPORTS, watchPage } from './helpers.js'
import { XSS_PAYLOADS } from '../tests/xss-payloads.js'

test.use({ viewport: VIEWPORTS.desktop, locale: 'de-DE' })

const rows = (page) => page.locator('tbody tr')
const firstCell = (page) => page.locator('tbody tr').first().locator('.company-name')

test('Tabelle lässt sich nach Unternehmen und Land sortieren', async ({ page }) => {
  await page.goto('#/emissions')
  await page.locator('[data-sort-key="company"]').click()
  await expect(page.locator('th').first()).toHaveAttribute('aria-sort', 'ascending')
  await expect(firstCell(page)).toHaveText('Beispiel Stahl GmbH')

  await page.locator('[data-sort-key="company"]').click()
  await expect(page.locator('th').first()).toHaveAttribute('aria-sort', 'descending')
  await expect(firstCell(page)).toHaveText('Voorbeeld Coal Ltd.')

  await page.locator('[data-sort-key="country"]').click()
  await expect(page.locator('tbody tr').first().locator('td').nth(1)).toHaveText('Ägypten')
})

test('Tabelle lässt sich nach Unternehmen und Land filtern', async ({ page }) => {
  await page.goto('#/emissions')
  await page.locator('#country-filter').selectOption('DE')
  await expect(rows(page)).toHaveCount(4)
  await page.locator('#company-filter').fill('Stahl')
  await expect(rows(page)).toHaveCount(1)
  await expect(firstCell(page)).toHaveText('Beispiel Stahl GmbH')
  await expect(page.locator('.result-summary')).toHaveText('1 von 26 Einträgen angezeigt')
})

test('Eingeschleuster Code wird in keinem Eingabefeld ausgeführt', async ({ page }) => {
  const problems = await watchPage(page)
  await page.goto('#/emissions')
  const input = page.locator('#company-filter')

  for (const payload of XSS_PAYLOADS) {
    await input.fill(payload)
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(page.locator('#company-filter-error')).toBeVisible()
    await expect(rows(page)).toHaveCount(26)
  }

  // Selbst ein Wert, der die Längenbegrenzung des Feldes umgeht, wird abgewiesen.
  await input.evaluate((element, value) => {
    element.removeAttribute('maxlength')
    element.value = value
    element.dispatchEvent(new Event('input', { bubbles: true }))
  }, `${'a'.repeat(61)}<script>alert(1)</script>`)
  await expect(page.locator('#company-filter-error')).toContainText('zu lang')

  expect(problems.dialogs).toEqual([])
  expect(problems.errors).toEqual([])
  expect(await page.locator('main script, main iframe, main img').count()).toBe(0)
})

test('Content Security Policy blockiert ein nachträglich eingefügtes Inline-Skript', async ({ page }) => {
  const problems = await watchPage(page)
  await page.goto('#/emissions')
  // Simuliert eine Lücke, über die ein Angreifer ein Skript-Element einfügen könnte
  await page.evaluate(() => {
    const script = document.createElement('script')
    script.textContent = 'window.__injected = true'
    document.body.append(script)
  })
  expect(await page.evaluate(() => window.__injected === true)).toBe(false)
  expect((await problems.readCspViolations()).some((v) => v.startsWith('script-src'))).toBe(true)
})
