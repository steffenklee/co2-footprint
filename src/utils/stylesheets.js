// Bootstrap stellt für rechtsläufige Sprachen ein eigenes, gespiegeltes Stylesheet
// bereit (bootstrap.rtl.min.css). Beide Varianten werden lokal ausgeliefert
// (keine Abhängigkeit von einem CDN) und zur Laufzeit umgeschaltet.
import ltrHref from 'bootstrap/dist/css/bootstrap.min.css?url'
import rtlHref from 'bootstrap/dist/css/bootstrap.rtl.min.css?url'

const LINK_IDS = { ltr: 'bootstrap-ltr', rtl: 'bootstrap-rtl' }
const HREFS = { ltr: ltrHref, rtl: rtlHref }

function ensureLink(doc, direction) {
  let link = doc.getElementById(LINK_IDS[direction])
  if (!link) {
    link = doc.createElement('link')
    link.id = LINK_IDS[direction]
    link.rel = 'stylesheet'
    link.href = HREFS[direction]
    // Bootstrap muss vor den eigenen Styles stehen, damit diese es überschreiben können.
    doc.head.prepend(link)
  }
  return link
}

// Aktiviert das passende Stylesheet. Das inaktive wird über media="not all"
// deaktiviert, bleibt aber geladen, sodass ein späterer Wechsel ohne Verzögerung erfolgt.
// Rückgabe: Promise, das erfüllt wird, sobald das aktive Stylesheet geladen ist.
export function activateBootstrapStylesheet(direction, doc = document) {
  const active = direction === 'rtl' ? 'rtl' : 'ltr'
  const inactive = active === 'rtl' ? 'ltr' : 'rtl'
  const activeLink = ensureLink(doc, active)
  const inactiveLink = ensureLink(doc, inactive)
  activeLink.media = 'all'
  inactiveLink.media = 'not all'

  if (activeLink.sheet) {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    const done = () => resolve()
    activeLink.addEventListener('load', done, { once: true })
    activeLink.addEventListener('error', done, { once: true })
    // Sicherheitsnetz, falls ein Ladeereignis ausbleibt
    setTimeout(done, 3000)
  })
}
