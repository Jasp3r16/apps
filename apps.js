// De apps op het hoofdscherm, in deze volgorde. sw.js leest deze lijst ook, om de apps offline te bewaren.
// Nieuwe app: kopieer de map 'sjabloon', geef hem een naam en zet hier een regel bij. Meer uitleg staat in README.md.
//   map:    naam van de map (bijv. 'biljart')
//   naam:   naam op het hoofdscherm
//   soort:  de categorie: apps met dezelfde soort staan samen onder één kop, in de volgorde waarin de soorten hier voorkomen
//   smal:   true geeft een smalle rij met het getal rechts, in plaats van een grote baan
//   kleur:  de eigen kleur van de app in licht: de baan op het hoofdscherm, het vlak bovenaan de app en de hoofdknop
//   donker: dezelfde kleur in donker, dieper, zodat hij 's avonds niet verblindt (reken beide na, zie DESIGN.md)
//   icoon:  optioneel, PNG van 180x180 in de map icons, voor het beginscherm van de iPhone
// Een getal op het hoofdscherm is niet nodig. Wil je er een, zie GETAL in index.html.

self.APPS = [
  { map: 'stretch', naam: 'Stretch', soort: 'Bewegen', smal: true, kleur: '#9db4ff', donker: '#4a5cf0', icoon: 'icons/stretch.png' },
  { map: 'klaverjas', naam: 'Klaverjas', soort: 'Spellen', smal: true, kleur: '#ff4d5e', donker: '#d3203a', icoon: 'icons/klaverjas.png' },
  { map: 'boerenbridge', naam: 'Boerenbridge', soort: 'Spellen', smal: true, kleur: '#5fd68b', donker: '#0b8043', icoon: 'icons/boerenbridge.png' },
  { map: 'yahtzee', naam: 'Yahtzee', soort: 'Spellen', smal: true, kleur: '#c79bff', donker: '#8232cf', icoon: 'icons/yahtzee.png' },
  { map: 'darten', naam: 'Darten', soort: 'Spellen', smal: true, kleur: '#ff8f3d', donker: '#c04a00', icoon: 'icons/darten.png' },
  { map: 'scorebord', naam: 'Scorebord', soort: 'Spellen', smal: true, kleur: '#4fd0e8', donker: '#007d96', icoon: 'icons/scorebord.png' },
  { map: 'keuren', naam: 'Keuren', soort: 'Beoordelen', smal: true, kleur: '#ffd23f', donker: '#ffb81f', icoon: 'icons/keuren.png' },
];
