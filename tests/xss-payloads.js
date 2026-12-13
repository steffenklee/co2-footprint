// Typische Testeingaben für Cross-Site-Scripting (XSS) und verwandte Injektionen.
// Sie decken verschiedene Ausgabekontexte ab (HTML-Element, Attribut, URL,
// JavaScript, Vue-Template) sowie kodierte Varianten.
export const XSS_PAYLOADS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '<svg onload=alert(1)>',
  '"><script>alert(document.cookie)</script>',
  '<iframe src="javascript:alert(1)"></iframe>',
  '<a href="javascript:alert(1)">Link</a>',
  'javascript:alert(1)',
  "';alert(1);//",
  '{{ constructor.constructor("alert(1)")() }}',
  '%3Cscript%3Ealert(1)%3C%2Fscript%3E',
  '&lt;script&gt;alert(1)&lt;/script&gt;',
  '\\u003cscript\\u003ealert(1)\\u003c/script\\u003e',
  '<body onload=alert(1)>',
  '<div style="background:url(javascript:alert(1))">',
]

// Gültige Eingaben, die trotz der Allowlist erlaubt sein müssen
export const VALID_INPUTS = [
  'Muster',
  'Müller & Söhne',
  "O'Brien",
  'Co., Ltd.',
  'Exemplo Mineração S.A.',
  'مثال',
  'Shili (China) - 3M',
]
