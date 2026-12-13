// Gemeinsame Hilfen für die End-to-End-Tests

export const VIEWPORTS = {
  smartphone: { width: 375, height: 812 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 800 },
}

// Sammelt JavaScript-Fehler, Konsolenfehler, Dialoge (z. B. alert) und
// Verstöße gegen die Content Security Policy während eines Tests.
export async function watchPage(page) {
  const problems = { errors: [], dialogs: [], cspViolations: [] }

  page.on('pageerror', (error) => problems.errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') {
      problems.errors.push(message.text())
    }
  })
  page.on('dialog', async (dialog) => {
    problems.dialogs.push(dialog.message())
    await dialog.dismiss()
  })
  await page.addInitScript(() => {
    window.__cspViolations = []
    document.addEventListener('securitypolicyviolation', (event) => {
      window.__cspViolations.push(`${event.violatedDirective}: ${event.blockedURI}`)
    })
  })

  problems.readCspViolations = async () => page.evaluate(() => window.__cspViolations ?? [])
  return problems
}

export async function boxOf(locator) {
  const box = await locator.boundingBox()
  if (!box) {
    throw new Error('Element ist nicht sichtbar')
  }
  return box
}
