// De apps op het hoofdscherm, in deze volgorde. sw.js leest deze lijst ook, om de apps offline te bewaren.
// Nieuwe app: kopieer de map 'sjabloon', geef hem een naam en zet hier een regel bij. Meer uitleg staat in README.md.
//   map:   naam van de map (bijv. 'darten')
//   naam:  naam op het hoofdscherm
//   kleur: tegelkleur, ook de eigen kleur van de app (zie DESIGN.md)
//   icoon: optioneel, PNG van 180x180 in de map icons. Zonder icoon toont de rij de eerste letter op de tegelkleur.
// Een getal op het hoofdscherm is niet nodig. Wil je er een, zie GETAL in index.html.

self.APPS = [
  { map: 'klaverjas', naam: 'Klaverjas', kleur: '#b3122d', icoon: 'icons/klaverjas.png' },
  { map: 'loempia',   naam: 'Loempia',   kleur: '#e07a12', icoon: 'icons/loempia.png' },
  { map: 'stretch',   naam: 'Stretch',   kleur: '#17684f', icoon: 'icons/stretch.png' },
];
