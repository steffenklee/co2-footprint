// English texts.

export default {
  app: {
    title: 'CO₂ Footprint',
    tagline: 'Making emissions transparent',
    skipLink: 'Skip to content',
    logoAlt: 'CO₂ Footprint logo: a footprint made of a leaf',
  },
  nav: {
    mainLabel: 'Main navigation',
    toggle: 'Show or hide the main navigation',
    home: 'Home',
    emissions: 'Emissions data',
    about: 'About the project',
    localTitle: 'On this page',
    language: 'Language',
  },
  footer: {
    legalLabel: 'Legal information',
    imprint: 'Legal notice',
    privacy: 'Privacy',
    licenses: 'Licences',
    disclaimer: 'Student project: the organisation and all emissions data on this website are fictitious.',
    copyright: '© {year} Klimatransparenz Musterstadt e. V. (fictitious)',
  },
  sectors: {
    aluminium: 'Aluminium',
    automotive: 'Automotive',
    aviation: 'Aviation',
    cement: 'Cement',
    chemicals: 'Chemicals',
    energy: 'Energy',
    mining: 'Mining',
    oilgas: 'Oil and gas',
    shipping: 'Shipping',
    steel: 'Steel',
  },
  home: {
    pageTitle: 'Home',
    nav: {
      intro: 'Introduction',
      why: 'Why transparency?',
      usage: 'How to use the data',
      dataNote: 'About the data',
    },
    title: 'Who emits how much CO₂?',
    lead: 'CO₂ Footprint shows the annual CO₂ emissions of companies and countries at a glance – freely accessible, on any device and in several languages.',
    cta: 'Go to the emissions data',
    why: {
      heading: 'Why transparency?',
      paragraphs: [
        'Reducing emissions requires knowing where they come from. Publicly available figures reveal differences between companies and countries and enable an objective discussion.',
        'Our aim is to present this information in a way that is understandable without expert knowledge.',
      ],
    },
    usage: {
      heading: 'How to use the data',
      paragraphs: [
        'In the emissions table you can search for a company and limit the list to one country.',
        'Clicking a column heading sorts the table; clicking it again reverses the order.',
      ],
    },
    dataNote: {
      heading: 'About the data',
      paragraphs: [
        'This website is a student project. All companies and emission values are invented and must not be used as real information. The company names deliberately contain the word “example” in different languages.',
      ],
    },
  },
  emissions: {
    pageTitle: 'Emissions data',
    nav: {
      overview: 'Overview',
      table: 'Data table',
      notes: 'Notes on the data',
    },
    title: 'Emissions data',
    overview: {
      heading: 'Overview',
      paragraphs: [
        'The table contains fictitious annual CO₂ emissions of {companies} companies from {countries} countries for the reporting year {year}.',
        'Filter by company and country, or sort the table using the column headings.',
      ],
    },
    tableHeading: 'Data table',
    notes: {
      heading: 'Notes on the data',
      paragraphs: [
        'All values are fictitious and serve demonstration purposes only.',
        'Emissions are given in million tonnes of CO₂ per year (Mt CO₂).',
        'Country names are displayed automatically in the selected language.',
      ],
    },
  },
  filters: {
    heading: 'Filter the table',
    company: 'Company',
    companyPlaceholder: 'e.g. Example',
    companyHelp: 'Up to {max} characters: letters, digits, spaces and . , & \' ( ) -',
    country: 'Country',
    allCountries: 'All countries',
    reset: 'Reset filters',
    errors: {
      tooLong: 'The input is too long (maximum {max} characters). The filter is not applied.',
      invalidChars: 'The input contains characters that are not allowed. The filter is not applied.',
      invalidType: 'The input could not be processed.',
    },
  },
  table: {
    caption: 'Fictitious annual CO₂ emissions by company and country, reporting year {year}',
    company: 'Company',
    country: 'Country',
    sector: 'Sector',
    emissions: 'Emissions (Mt CO₂)',
    sortBy: 'Sort by “{column}”',
    results: 'Showing {shown} of {total} entries',
    empty: 'No entries found. Please adjust the filters.',
  },
  about: {
    pageTitle: 'About the project',
    nav: {
      project: 'Project',
      goals: 'Goals',
      technology: 'Technology and security',
      contact: 'Contact',
    },
    title: 'About the project',
    project: {
      heading: 'Project',
      paragraphs: [
        'CO₂ Footprint is the information service of the fictitious non-profit organisation Klimatransparenz Musterstadt e. V.',
        'The website was created as a case study during university studies and shows how emissions data can be presented in an understandable and accessible way.',
      ],
    },
    goals: {
      heading: 'Goals',
      paragraphs: [
        'Transparency: emissions of companies and countries should be open and comparable.',
        'Accessibility: the content should be easy to read on smartphones, tablets and desktops – in languages written left-to-right and right-to-left.',
      ],
    },
    technology: {
      heading: 'Technology and security',
      paragraphs: [
        'The website was built with Vue.js and Bootstrap and runs entirely in the browser. No third-party content is loaded.',
        'Input in the filter fields is validated and handled strictly as text, so injected code cannot be executed.',
      ],
    },
    contact: {
      heading: 'Contact',
      paragraphs: ['Email: kontakt@example.org (fictitious address)'],
    },
  },
  imprint: {
    pageTitle: 'Legal notice',
    nav: {
      notice: 'Notice',
      provider: 'Provider',
      contact: 'Contact',
      liability: 'Liability for content',
    },
    title: 'Legal notice',
    notice: {
      heading: 'Notice',
      paragraphs: [
        'This website is a student project. The organisation, address and all other details on this page are fictitious placeholders.',
      ],
    },
    provider: {
      heading: 'Provider (information pursuant to Section 5 DDG)',
      paragraphs: [
        'Klimatransparenz Musterstadt e. V. (fictitious)',
        'Musterstraße 1, 12345 Musterstadt, Germany',
        'Represented by the board (fictitious)',
        'Register of associations: Local Court Musterstadt, VR 00000 (fictitious)',
      ],
    },
    contact: {
      heading: 'Contact',
      paragraphs: ['Email: kontakt@example.org (fictitious address)'],
    },
    liability: {
      heading: 'Liability for content',
      paragraphs: [
        'The emissions data shown on this website are invented. They serve demonstration purposes only and must not be understood as factual statements about real companies or countries.',
      ],
    },
  },
  privacy: {
    pageTitle: 'Privacy',
    nav: {
      controller: 'Controller',
      hosting: 'Hosting',
      storage: 'Cookies and local storage',
      inputs: 'Input in form fields',
      rights: 'Your rights',
    },
    title: 'Privacy information',
    controller: {
      heading: 'Controller',
      paragraphs: [
        'The controller is the fictitious association named in the legal notice. The following information is a sample for a student project and does not constitute legal advice.',
      ],
    },
    hosting: {
      heading: 'Hosting',
      paragraphs: [
        'The website is provided via GitHub Pages (GitHub, Inc.). According to the provider, visitors’ IP addresses are logged and stored for security purposes when the site is accessed.',
        'Further information can be found in GitHub’s privacy statement.',
      ],
    },
    storage: {
      heading: 'Cookies and local storage',
      paragraphs: [
        'The website uses no cookies, no tracking and loads no third-party content.',
        'Your language selection is stored only in your browser’s local storage so that it is kept for your next visit. You can delete it at any time in your browser settings.',
      ],
    },
    inputs: {
      heading: 'Input in form fields',
      paragraphs: [
        'Search terms entered in the filter fields are processed only in your browser; they are neither stored nor transmitted.',
      ],
    },
    rights: {
      heading: 'Your rights',
      paragraphs: [
        'Under the GDPR you have in particular the right of access, rectification, erasure, restriction of processing and objection, as well as the right to lodge a complaint with a data protection supervisory authority.',
      ],
    },
  },
}
