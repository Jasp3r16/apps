// De apps op het hoofdscherm, in deze volgorde. sw.js leest deze lijst ook, om de apps offline te bewaren.
// Nieuwe app: kopieer de map 'sjabloon', geef hem een naam en zet hier een regel bij. Meer uitleg staat in README.md.
//   map:    naam van de map (bijv. 'darten')
//   naam:   naam op het hoofdscherm
//   kleur:  de eigen kleur van de app in licht: de baan op het hoofdscherm, het vlak bovenaan de app en de hoofdknop
//   donker: dezelfde kleur in donker, dieper, zodat hij 's avonds niet verblindt (reken beide na, zie DESIGN.md)
//   icoon:  optioneel, PNG van 180x180 in de map icons, voor het beginscherm van de iPhone
// Een getal op het hoofdscherm is niet nodig. Wil je er een, zie GETAL in index.html.

self.APPS = [
  { map: 'klaverjas', naam: 'Klaverjas', kleur: '#ff4d5e', donker: '#a3192b', icoon: 'icons/klaverjas.png' },
  { map: 'loempia',   naam: 'Loempia',   kleur: '#ffd23f', donker: '#e0a82e', icoon: 'icons/loempia.png' },
  { map: 'stretch',   naam: 'Stretch',   kleur: '#9db4ff', donker: '#4b5bd6', icoon: 'icons/stretch.png' },
  { map: 'boerenbridge', naam: 'Boerenbridge', kleur: '#5fd68b', donker: '#1b6b43', icoon: 'icons/boerenbridge.png' },
];
