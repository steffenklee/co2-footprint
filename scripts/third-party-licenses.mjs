// Erzeugt public/third-party-licenses.txt mit den Lizenztexten der Bibliotheken,
// die in die ausgelieferte Website gebündelt werden (Vue, Vue Router, Bootstrap).
// Hintergrund: Der Build entfernt Lizenzkommentare aus den Dateien; die MIT-Lizenz
// verlangt jedoch, dass Copyright- und Lizenzhinweis mit ausgeliefert werden.
//
// Aufruf: node scripts/third-party-licenses.mjs (läuft automatisch vor "npm run build")

import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)

const PACKAGES = [
  'vue',
  '@vue/runtime-dom',
  '@vue/runtime-core',
  '@vue/reactivity',
  '@vue/shared',
  'vue-router',
  'bootstrap',
]

function packageDir(name) {
  return dirname(require.resolve(`${name}/package.json`))
}

const sections = PACKAGES.map((name) => {
  const dir = packageDir(name)
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  const license = readFileSync(join(dir, 'LICENSE'), 'utf8').trim()
  return [
    `${pkg.name} ${pkg.version}`,
    `Lizenz/License: ${pkg.license}`,
    pkg.homepage ? `Projekt/Project: ${pkg.homepage}` : null,
    '',
    license,
  ]
    .filter((line) => line !== null)
    .join('\n')
})

const header = [
  'Lizenzhinweise für Bibliotheken von Drittanbietern',
  'Third-party library licence notices',
  '',
  'Diese Website enthält Teile der folgenden Open-Source-Bibliotheken.',
  'This website includes portions of the following open-source libraries.',
].join('\n')

const separator = `\n\n${'='.repeat(72)}\n\n`
writeFileSync('public/third-party-licenses.txt', `${header}${separator}${sections.join(separator)}\n`)
console.log(`public/third-party-licenses.txt geschrieben (${PACKAGES.length} Pakete)`)
