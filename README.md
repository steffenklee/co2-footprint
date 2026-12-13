# CO₂-Footprint

Responsive Webanwendung, die jährliche CO₂-Emissionen von Unternehmen und Ländern in einer sortier- und filterbaren Tabelle darstellt. Die Website ist mehrsprachig (Deutsch, Englisch, Arabisch) und passt ihr Layout an die Schreibrichtung der Besuchenden an: Das Menü mit den Sprungmarken der aktuellen Seite steht bei linksläufigen Sprachen links und bei rechtsläufigen Sprachen rechts.

> **Studienprojekt:** Die Betreiberorganisation „Klimatransparenz Musterstadt e. V.“ und alle Emissionsdaten sind **fiktiv**. Die Unternehmensnamen enthalten bewusst das Wort für „Beispiel“ in verschiedenen Sprachen (z. B. *Muster*, *Example*, *Mithal*, *Shili*).

**Live-Version:** https://steffenklee.github.io/co2-footprint/

| Desktop (Deutsch) | Desktop (Arabisch, rechtsläufig) |
|---|---|
| ![Emissionsdaten auf dem Desktop in deutscher Sprache](docs/screenshots/desktop-de-emissionen.png) | ![Emissionsdaten auf dem Desktop in arabischer Sprache mit gespiegeltem Layout](docs/screenshots/desktop-ar-emissionen.png) |

| Smartphone: Seitenanfang | Smartphone: Tabelle | Smartphone: Tabelle (Arabisch) |
|---|---|---|
| ![Smartphone-Ansicht mit lokalem Menü über dem Inhalt](docs/screenshots/smartphone-de-emissionen.png) | ![Smartphone-Ansicht der Tabelle](docs/screenshots/smartphone-de-tabelle.png) | ![Smartphone-Ansicht der Tabelle in arabischer Sprache](docs/screenshots/smartphone-ar-tabelle.png) |

## Funktionen

| Bereich | Umsetzung |
|---|---|
| Titel und Logo | Seitentitel im Header und im Browser-Tab, eigenes SVG-Logo (Fußabdruck aus einem Blatt) |
| Seitenaufbau | Header mit globaler Navigation (Start, Emissionsdaten, Über das Projekt), Inhaltsbereich, Footer mit Impressum, Datenschutzhinweisen und Lizenzhinweisen |
| Lokales Menü und Schreibrichtung | Sprungmarken zu den Abschnitten der aktuellen Seite; `lang` und `dir` am `<html>`-Element; Bootstrap-Raster folgt der Leserichtung (LTR: Menü links, RTL: Menü rechts); Sprache aus gespeicherter Auswahl oder den Browsersprachen, manuell umschaltbar |
| Responsivität | Mobile-first mit Bootstrap-Breakpoints; Hauptnavigation unterhalb von 992 px einklappbar; Tabelle auf Smartphones ohne seitliches Scrollen (Branche erscheint unter dem Unternehmensnamen) |
| Emissionstabelle | 26 fiktive Datensätze aus 15 Ländern; Sortierung nach Unternehmen, Land, Branche und Emissionen (auf-/absteigend, sprachabhängig); Filter nach Unternehmen (Textsuche) und Land (Auswahl), kombinierbar; Ländernamen automatisch in der gewählten Sprache |
| Schutz vor eingeschleustem Code | Ausgabe aller Inhalte ausschließlich als Text (Vue-Interpolation, kein `v-html`/`innerHTML`), Allowlist-Validierung der Eingaben, Prüfung von Auswahlwerten, Content Security Policy im Produktions-Build, ESLint-Regeln gegen HTML-Senken |

## Technologien

| Technologie | Zweck | Lizenz |
|---|---|---|
| [Vue 3](https://vuejs.org/) | Komponenten, deklaratives Rendering, automatisches Escaping | MIT |
| [Vue Router](https://router.vuejs.org/) | Ansichten und globale Navigation (Hash-Modus) | MIT |
| [Bootstrap 5.3](https://getbootstrap.com/) | Raster, Breakpoints, Komponenten, RTL-Stylesheet | MIT |
| [Vite](https://vite.dev/) | Entwicklungsserver und Build | MIT |
| [Vitest](https://vitest.dev/), [Vue Test Utils](https://test-utils.vuejs.org/), [jsdom](https://github.com/jsdom/jsdom) | Unit- und Komponententests | MIT |
| [Playwright](https://playwright.dev/) | End-to-End-Tests und Screenshots | Apache-2.0 |
| [ESLint](https://eslint.org/) mit [eslint-plugin-vue](https://eslint.vuejs.org/) | Statische Codeanalyse | MIT |

Die genauen Versionen stehen in `package.json` bzw. `package-lock.json`.

## Voraussetzungen

- [Node.js](https://nodejs.org/) ab Version 22.12 (getestet mit 24 und 26) und npm
- Für die End-to-End-Tests: Microsoft Edge (wird von Playwright über `channel: 'msedge'` genutzt)

## Installation und Start

```bash
git clone https://github.com/steffenklee/co2-footprint.git
cd co2-footprint
npm ci
npm run dev
```

Die Entwicklungsversion ist anschließend unter http://localhost:5173/co2-footprint/ erreichbar.

Produktions-Build erstellen und lokal ansehen:

```bash
npm run build
npm run preview
```

Die Vorschau läuft unter http://localhost:4173/co2-footprint/. Erst im Produktions-Build ist die Content Security Policy aktiv.

## Tests

| Befehl | Inhalt |
|---|---|
| `npm run lint` | Statische Analyse mit ESLint (u. a. Verbot von `v-html`, `innerHTML`, `eval`) |
| `npm test` | Unit- und Komponententests mit Vitest (Sortierung, Filter, Validierung mit XSS-Testeingaben, Schreibrichtung, Übersetzungen, Tabelle, Seitenaufbau) |
| `npm run test:e2e` | End-to-End-Tests mit Playwright in Microsoft Edge gegen den Produktions-Build (drei Viewports, Schreibrichtung, Sortierung, Filter, XSS, Content Security Policy) |
| `npm run screenshots` | Erzeugt die Screenshots in `docs/screenshots/` neu |
| `npm audit` | Prüfung der Abhängigkeiten auf bekannte Schwachstellen |

Ohne Microsoft Edge kann in `playwright.config.js` der Eintrag `channel: 'msedge'` entfernt und Chromium mit `npx playwright install chromium` installiert werden.

## Projektstruktur

```
src/
├── components/      Header, Logo, Sprachumschalter, lokale Navigation, Seitenraster, Tabelle, Filter, Footer
├── composables/     useI18n.js – Sprache, Übersetzung, Anwendung von lang/dir
├── data/            emissions.json – fiktive Emissionsdaten
├── i18n/            Texte (de, en, ar), Sprachaushandlung, Ermittlung der Schreibrichtung
├── router/          Routen (Hash-Modus für statisches Hosting)
├── styles/          eigene Styles mit logischen CSS-Eigenschaften
├── utils/           Sortierung, Filter, Validierung, Formatierung, Stylesheet-Umschaltung
├── views/           Startseite, Emissionsdaten, Textseiten (Projekt, Impressum, Datenschutz)
├── App.vue
└── main.js
tests/               Unit- und Komponententests, XSS-Testeingaben
e2e/                 End-to-End-Tests und Screenshot-Erzeugung
scripts/             Erzeugung der Lizenzhinweise für den Build
docs/screenshots/    Screenshots der Anwendung
.github/workflows/   Prüfung und Veröffentlichung auf GitHub Pages
```

## Sicherheitskonzept der Eingabefelder

1. **Ausgabe als Text:** Vue maskiert Inhalte in `{{ }}` und in Attributbindungen automatisch. `v-html`, `innerHTML`, `insertAdjacentHTML`, `document.write` und `eval` werden im Code nicht verwendet; ESLint meldet sie als Fehler.
2. **Validierung (Allowlist):** Das Suchfeld akzeptiert höchstens 60 Zeichen aus Buchstaben aller Schriften, Ziffern, Leerzeichen und `. , & ' ’ ( ) -`. Ungültige Eingaben werden mit einer Meldung abgewiesen und nicht verarbeitet.
3. **Auswahlfelder:** Land und Sprache werden gegen die bekannte Werteliste geprüft; manipulierte Werte werden verworfen. Auch die gespeicherte Sprachauswahl wird beim Lesen geprüft.
4. **Content Security Policy:** Der Produktions-Build enthält eine CSP (`script-src 'self'`, `object-src 'none'`, `base-uri 'self'` u. a.). Es werden keine Ressourcen von Drittanbietern geladen.
5. **Suche ohne Code-Interpretation:** Die Filterung vergleicht Zeichenketten (`includes`); Eingaben werden nie in reguläre Ausdrücke oder Code umgewandelt.

## Schreibrichtung

Die Startsprache ergibt sich aus der gespeicherten Auswahl, andernfalls aus den Browsersprachen (`navigator.languages`), andernfalls Deutsch. Die Schreibrichtung wird über `Intl.Locale` (Text-Informationen) ermittelt und, falls der Browser diese nicht bereitstellt, über eine Liste rechtsläufiger Sprachen. `lang` und `dir` werden am `<html>`-Element gesetzt; Bootstrap wird dann mit seinem offiziellen RTL-Stylesheet geladen. Lateinische Namen in arabischer Umgebung werden mit `<bdi>` bzw. Unicode-Isolatoren isoliert, damit Satzzeichen an der richtigen Stelle erscheinen.

## Bereitstellung

Bei jedem Push auf `main` führt GitHub Actions Lint, Tests und Build aus und veröffentlicht `dist/` auf GitHub Pages (`.github/workflows/deploy.yml`). Der Basispfad `/co2-footprint/` ist in `vite.config.js` festgelegt.

## Bekannte Einschränkungen

- Die arabischen Texte wurden nicht von Muttersprachlerinnen oder Muttersprachlern geprüft; Pluralformen werden vereinfacht behandelt.
- Unterstützt werden drei Sprachen. Bevorzugt ein Browser eine andere rechtsläufige Sprache (z. B. Hebräisch), wird die nächste unterstützte Sprache gewählt.
- Die End-to-End-Tests laufen in Microsoft Edge (Chromium). Firefox und Safari wurden nicht automatisiert getestet.
- Die CSP wird per `<meta>`-Element gesetzt, weil GitHub Pages keine eigenen HTTP-Header erlaubt. Einige Direktiven (z. B. `frame-ancestors`) sind so nicht nutzbar.
- Die Daten liegen statisch im Projekt; es gibt kein Backend und keine Anbindung an reale Datenquellen.
- Auf Bildschirmen unter 576 px ist die Spalte „Branche“ ausgeblendet (die Branche steht unter dem Unternehmensnamen); nach Branche kann dort nicht sortiert werden.

## Lizenz

Für den eigenen Quellcode dieses Studienprojekts wird keine Open-Source-Lizenz vergeben; alle Rechte vorbehalten. Das Repository ist zur Einsicht öffentlich.

Die eingesetzten Bibliotheken stehen unter ihren eigenen Lizenzen (siehe Tabelle oben). Die Lizenztexte der in die Website gebündelten Bibliotheken (Vue, Vue Router, Bootstrap) werden beim Build mit `scripts/third-party-licenses.mjs` in `public/third-party-licenses.txt` geschrieben und mit der Website ausgeliefert (Link „Lizenzen“ im Footer).
