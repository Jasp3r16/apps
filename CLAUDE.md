# Apps

Een hoofdscherm (`index.html`, met de lijst van apps in `apps.js`) en losse apps in eigen mappen: `klaverjas/`, `keuren/`, `stretch/`, `boerenbridge/`, `yahtzee/`, `scorebord/` en `darten/`. Een nieuwe app begint als kopie van `sjabloon/`. Het geheel draait op GitHub Pages en Jasper opent het vanaf het beginscherm van zijn iPhone 15.

## Samenwerken
- Antwoord in het Nederlands, in gewone taal, en leg uit waarom je iets doet of voorstelt.
- Niet committen, pushen of mergen zonder akkoord van Jasper.
- Werking gaat voor uiterlijk. Jasper gebruikt de apps zelf, ze hoeven niemand te overtuigen.

## Techniek
- Elke app is één los HTML-bestand met eigen CSS en JS. Geen frameworks, geen libraries, geen build-stap.
- Werking, opslagsleutels en de vorm van de opgeslagen data blijven gelijk, anders raakt Jasper scores en vinkjes kwijt. De sleutels zijn `klaverjas-v1` (met `-invoer` en `-terug`), `loempia-v1` (met `-terug`, de lijst loempia in keuren), `keuren-v1` (met `-terug`), `stretch-v1`, en `boerenbridge-v1`, `yahtzee-v1`, `scorebord-v1` en `darten-v1` (alle vier met `-invoer` en `-terug`). Eerdere potjes staan in `klaverjas-v1-oud`, `boerenbridge-v1-oud`, `darten-v1-oud` en `scorebord-v1-oud` (yahtzee bewaart ze in `yahtzee-v1` zelf), en de namen die je kunt kiezen in `spelers-v1`. Het hoofdscherm bewaart in `kopie-v1` wanneer de laatste reservekopie was, en in `kopie-v1-vorige` een week lang wat er stond voor het terugzetten. Kloppen opgeslagen gegevens niet, dan bewaart de app het origineel onder dezelfde sleutel met `-kapot`.
- Opslaan gaat via `haal()`, `lees()` en `bewaar()`, zoals in `sjabloon/`: in localStorage, met `window.name` als reserve.
- Stukken tussen `/* gedeeld: naam */` en `/* einde gedeeld */` zijn in elke app letterlijk gelijk. Verander ze overal tegelijk.
- Alles werkt offline op een iPhone 15 (393×852), in licht en donker.
- `sw.js` bewaart de bestanden van alle apps. Pas het alleen aan met akkoord. Bij het openen van het hoofdscherm haalt het alle apps op. Is de pagina die openstaat zelf veranderd, dan komt er onderaan een balk om te verversen.

## Waar de apps gebruikt worden
- Klaverjas: op tafel tijdens het spelen. Stand en invoer moet je in één oogopslag kunnen lezen.
- Boerenbridge, yahtzee en scorebord: op tafel tijdens het spelen, net als klaverjas.
- Darten: naast het bord. Wat je nog over hebt moet je van een afstand kunnen lezen.
- Stretch: de telefoon ligt op de grond. Timer en oefening moet je van afstand kunnen lezen, en de knoppen zijn groot.
- Keuren (waar loempia een lijst van is): buiten bij de kraam, staand, vaak in de zon. Hier moet de lichte versie het best leesbaar zijn.
- Het belangrijkste getal per scherm (stand, timer, score) is leesbaar op 1 à 2 meter. Lijsten en details lees je van dichtbij.

## Testen
- Draai na elke wijziging `node controle/controle.js` (Node met Playwright). Een nieuwe functie krijgt daar een controle bij.
- Start een lokale server (`python -m http.server`) en test met Playwright, bijvoorbeeld in Edge (`channel="msedge"`).
- Blokkeer de service worker (`service_workers="block"`), anders zie je de oude versie uit de cache.
- Test op 393×852, in licht en donker, ook met al bestaande opgeslagen data.

## Vormgeving
De regels staan in `DESIGN.md`. Hieronder staan de uitgangspunten waar ze uit komen. De referenties zelf staan niet in git.
- Eén thema voor alle apps: dezelfde letters, maten, knoppen en afstanden. Elke app heeft één eigen kleur uit `apps.js`, in licht en in donker.
- Licht en donker zijn gelijkwaardig en volgen de instelling van de iPhone.
- Groot en grafisch: getallen en koppen zijn het beeld. Gebruik weinig verschillende lettergroottes.
- Kleur is groot en luid: elke app heeft een eigen vol kleurvlak (de baan op het hoofdscherm, het vlak bovenaan de app en de hoofdknop), met zwarte of witte tekst erop. Daarbuiten blijft het scherm rustig zwart-wit.
- Een status herken je nooit alleen aan kleur, maar ook aan tekst of vorm. 'Nat' moet duidelijk anders zijn dan het rood van klaverjas zelf.
- Tekst heeft minstens 4,5:1 contrast, in keuren liefst 7:1. De appkleur mag daarvoor lichter of donkerder, of de tekst erop wordt donker.
- Niet gebruiken: verlopen, glaseffecten, emoji als icoon, alles in ronde kaartjes, verzonnen slogans, versiering zonder functie en patronen die geen gegevens tonen.
- Voorbeelden: Flighty (rustig, kleur met betekenis), Ableton (vette letter, volle vlakken) en Playdate (contrast). Wat niet past: te sportief, te technisch of te veel gericht op gezondheid.
- Gekozen richting (december 2026): Kleurvlakken, met de skyline van klaverjas. Het beeld staat in `schetsen/flair.html`.
