// Deutsche Texte (Standardsprache). Alle Texte werden ausschließlich als Text
// ausgegeben (Vue-Interpolation), niemals als HTML.

export default {
  app: {
    title: 'CO₂-Footprint',
    tagline: 'Emissionen transparent machen',
    skipLink: 'Zum Inhalt springen',
    logoAlt: 'Logo von CO₂-Footprint: Fußabdruck aus einem Blatt',
  },
  nav: {
    mainLabel: 'Hauptnavigation',
    toggle: 'Hauptnavigation ein- oder ausblenden',
    home: 'Start',
    emissions: 'Emissionsdaten',
    about: 'Über das Projekt',
    localTitle: 'Auf dieser Seite',
    language: 'Sprache',
  },
  footer: {
    legalLabel: 'Rechtliche Hinweise',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    licenses: 'Lizenzen',
    disclaimer: 'Studienprojekt: Die Organisation und alle Emissionsdaten auf dieser Website sind fiktiv.',
    copyright: '© {year} Klimatransparenz Musterstadt e. V. (fiktiv)',
  },
  sectors: {
    aluminium: 'Aluminium',
    automotive: 'Automobil',
    aviation: 'Luftfahrt',
    cement: 'Zement',
    chemicals: 'Chemie',
    energy: 'Energie',
    mining: 'Bergbau',
    oilgas: 'Öl und Gas',
    shipping: 'Schifffahrt',
    steel: 'Stahl',
  },
  home: {
    pageTitle: 'Start',
    nav: {
      intro: 'Einführung',
      why: 'Warum Transparenz?',
      usage: 'So nutzen Sie die Daten',
      dataNote: 'Hinweis zu den Daten',
    },
    title: 'Wer stößt wie viel CO₂ aus?',
    lead: 'CO₂-Footprint zeigt jährliche CO₂-Emissionen von Unternehmen und Ländern auf einen Blick – frei zugänglich, auf jedem Gerät und in mehreren Sprachen.',
    cta: 'Zu den Emissionsdaten',
    why: {
      heading: 'Warum Transparenz?',
      paragraphs: [
        'Wer Emissionen senken will, muss wissen, wo sie entstehen. Öffentlich zugängliche Zahlen machen Unterschiede zwischen Unternehmen und Ländern sichtbar und ermöglichen eine sachliche Diskussion.',
        'Unser Ziel ist es, diese Informationen so aufzubereiten, dass sie auch ohne Fachwissen verständlich sind.',
      ],
    },
    usage: {
      heading: 'So nutzen Sie die Daten',
      paragraphs: [
        'In der Emissionstabelle können Sie nach einem Unternehmen suchen und die Anzeige auf ein Land beschränken.',
        'Ein Klick auf eine Spaltenüberschrift sortiert die Tabelle, ein weiterer Klick kehrt die Reihenfolge um.',
      ],
    },
    dataNote: {
      heading: 'Hinweis zu den Daten',
      paragraphs: [
        'Diese Website ist ein Studienprojekt. Alle Unternehmen und Emissionswerte sind frei erfunden und dürfen nicht als reale Angaben verwendet werden. Die Unternehmensnamen enthalten bewusst das Wort „Beispiel“ in verschiedenen Sprachen.',
      ],
    },
  },
  emissions: {
    pageTitle: 'Emissionsdaten',
    nav: {
      overview: 'Überblick',
      table: 'Datentabelle',
      notes: 'Datenhinweise',
    },
    title: 'Emissionsdaten',
    overview: {
      heading: 'Überblick',
      paragraphs: [
        'Die Tabelle enthält fiktive jährliche CO₂-Emissionen von {companies} Unternehmen aus {countries} Ländern für das Berichtsjahr {year}.',
        'Filtern Sie nach Unternehmen und Land oder sortieren Sie die Tabelle über die Spaltenüberschriften.',
      ],
    },
    tableHeading: 'Datentabelle',
    notes: {
      heading: 'Datenhinweise',
      paragraphs: [
        'Alle Werte sind fiktiv und dienen ausschließlich der Demonstration.',
        'Die Emissionen sind in Millionen Tonnen CO₂ pro Jahr angegeben (Mio. t CO₂).',
        'Ländernamen werden automatisch in der gewählten Sprache angezeigt.',
      ],
    },
  },
  filters: {
    heading: 'Tabelle filtern',
    company: 'Unternehmen',
    companyPlaceholder: 'z. B. Muster',
    companyHelp: 'Bis zu {max} Zeichen: Buchstaben, Ziffern, Leerzeichen sowie . , & \' ( ) -',
    country: 'Land',
    allCountries: 'Alle Länder',
    reset: 'Filter zurücksetzen',
    errors: {
      tooLong: 'Die Eingabe ist zu lang (höchstens {max} Zeichen). Der Filter wird nicht angewendet.',
      invalidChars: 'Die Eingabe enthält nicht erlaubte Zeichen. Der Filter wird nicht angewendet.',
      invalidType: 'Die Eingabe konnte nicht verarbeitet werden.',
    },
  },
  table: {
    caption: 'Fiktive jährliche CO₂-Emissionen nach Unternehmen und Land, Berichtsjahr {year}',
    company: 'Unternehmen',
    country: 'Land',
    sector: 'Branche',
    emissions: 'Emissionen (Mio. t CO₂)',
    sortBy: 'Nach „{column}“ sortieren',
    results: '{shown} von {total} Einträgen angezeigt',
    empty: 'Keine Einträge gefunden. Bitte passen Sie die Filter an.',
  },
  about: {
    pageTitle: 'Über das Projekt',
    nav: {
      project: 'Projekt',
      goals: 'Ziele',
      technology: 'Technik und Sicherheit',
      contact: 'Kontakt',
    },
    title: 'Über das Projekt',
    project: {
      heading: 'Projekt',
      paragraphs: [
        'CO₂-Footprint ist das Informationsangebot der fiktiven Non-Profit-Organisation Klimatransparenz Musterstadt e. V.',
        'Die Website entstand als Fallstudie im Studium und zeigt, wie Emissionsdaten verständlich und barrierearm dargestellt werden können.',
      ],
    },
    goals: {
      heading: 'Ziele',
      paragraphs: [
        'Transparenz: Emissionen von Unternehmen und Ländern sollen offen und vergleichbar sein.',
        'Zugänglichkeit: Die Inhalte sollen auf Smartphone, Tablet und Desktop gut lesbar sein – in Sprachen mit links- und rechtsläufiger Schrift.',
      ],
    },
    technology: {
      heading: 'Technik und Sicherheit',
      paragraphs: [
        'Die Website wurde mit Vue.js und Bootstrap entwickelt und läuft vollständig im Browser. Es werden keine Inhalte von Drittanbietern geladen.',
        'Eingaben in den Filterfeldern werden geprüft und ausschließlich als Text verarbeitet, sodass kein eingeschleuster Code ausgeführt werden kann.',
      ],
    },
    contact: {
      heading: 'Kontakt',
      paragraphs: ['E-Mail: kontakt@example.org (fiktive Adresse)'],
    },
  },
  imprint: {
    pageTitle: 'Impressum',
    nav: {
      notice: 'Hinweis',
      provider: 'Anbieter',
      contact: 'Kontakt',
      liability: 'Haftung für Inhalte',
    },
    title: 'Impressum',
    notice: {
      heading: 'Hinweis',
      paragraphs: [
        'Diese Website ist ein Studienprojekt. Organisation, Anschrift und alle weiteren Angaben auf dieser Seite sind fiktive Platzhalter.',
      ],
    },
    provider: {
      heading: 'Anbieter (Angaben gemäß § 5 DDG)',
      paragraphs: [
        'Klimatransparenz Musterstadt e. V. (fiktiv)',
        'Musterstraße 1, 12345 Musterstadt, Deutschland',
        'Vertreten durch den Vorstand (fiktiv)',
        'Vereinsregister: Amtsgericht Musterstadt, VR 00000 (fiktiv)',
      ],
    },
    contact: {
      heading: 'Kontakt',
      paragraphs: ['E-Mail: kontakt@example.org (fiktive Adresse)'],
    },
    liability: {
      heading: 'Haftung für Inhalte',
      paragraphs: [
        'Die auf dieser Website dargestellten Emissionsdaten sind frei erfunden. Sie dienen ausschließlich der Demonstration und dürfen nicht als Tatsachenangaben über reale Unternehmen oder Länder verstanden werden.',
      ],
    },
  },
  privacy: {
    pageTitle: 'Datenschutz',
    nav: {
      controller: 'Verantwortliche Stelle',
      hosting: 'Hosting',
      storage: 'Cookies und lokale Speicherung',
      inputs: 'Eingaben in Formularfeldern',
      rights: 'Ihre Rechte',
    },
    title: 'Datenschutzhinweise',
    controller: {
      heading: 'Verantwortliche Stelle',
      paragraphs: [
        'Verantwortlich ist der im Impressum genannte, fiktive Verein. Die folgenden Hinweise sind Musterangaben für ein Studienprojekt und keine Rechtsberatung.',
      ],
    },
    hosting: {
      heading: 'Hosting',
      paragraphs: [
        'Die Website wird über GitHub Pages (GitHub, Inc.) bereitgestellt. Nach Angaben des Anbieters wird beim Aufruf die IP-Adresse der Besuchenden aus Sicherheitsgründen protokolliert und gespeichert.',
        'Weitere Informationen enthält die Datenschutzerklärung von GitHub.',
      ],
    },
    storage: {
      heading: 'Cookies und lokale Speicherung',
      paragraphs: [
        'Die Website verwendet keine Cookies, kein Tracking und lädt keine Inhalte von Drittanbietern.',
        'Ihre Sprachauswahl wird ausschließlich im lokalen Speicher Ihres Browsers (Local Storage) abgelegt, damit sie beim nächsten Besuch erhalten bleibt. Sie können sie jederzeit über die Browsereinstellungen löschen.',
      ],
    },
    inputs: {
      heading: 'Eingaben in Formularfeldern',
      paragraphs: [
        'Suchbegriffe in den Filterfeldern werden nur in Ihrem Browser verarbeitet, nicht gespeichert und nicht übertragen.',
      ],
    },
    rights: {
      heading: 'Ihre Rechte',
      paragraphs: [
        'Sie haben nach der DSGVO insbesondere das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.',
      ],
    },
  },
}
