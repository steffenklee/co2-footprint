// jsdom implementiert kein echtes Scrollen. Der Router ruft beim Seitenwechsel
// window.scrollTo auf; für die Tests genügt eine leere Funktion.
window.scrollTo = () => {}
