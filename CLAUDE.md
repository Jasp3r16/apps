# Apps

Een hoofdscherm (`index.html`, met de tegels in `apps.js`) en losse apps in eigen mappen: `klaverjas/`, `loempia/` en `stretch/`. Een nieuwe app begint als kopie van `sjabloon/`. Het geheel draait op GitHub Pages en Jasper opent het vanaf het beginscherm van zijn iPhone 15.

## Samenwerken
- Antwoord in het Nederlands, in gewone taal, en leg uit waarom je iets doet of voorstelt.
- Niet committen, pushen of mergen zonder akkoord van Jasper.
- Werking gaat voor uiterlijk. Jasper gebruikt de apps zelf, ze hoeven niemand te overtuigen.

## Techniek
- Elke app is één los HTML-bestand met eigen CSS en JS. Geen frameworks, geen libraries, geen build-stap.
- Werking, opslagsleutels en de vorm van de opgeslagen data blijven gelijk, anders raakt Jasper scores en vinkjes kwijt. De sleutels zijn `klaverjas-v1` (met `-invoer` en `-terug`), `loempia-v1` (met `-terug`) en `stretch-v1`.
- Opslaan gaat via `haal()` en `bewaar()`, zoals in `sjabloon/`: in localStorage, met `window.name` als reserve.
- Alles werkt offline op een iPhone 15 (393×852), in licht en donker.
- `sw.js` bewaart de bestanden van alle apps. Pas het alleen aan met akkoord. Een nieuwe versie zie je pas als je de app voor de tweede keer opent.

## Waar de apps gebruikt worden
- Klaverjas: op tafel tijdens het spelen. Stand en invoer moet je in één oogopslag kunnen lezen.
- Stretch: de telefoon ligt op de grond. Timer en oefening moet je van afstand kunnen lezen, en de knoppen zijn groot.
- Loempia: buiten bij de kraam, staand, vaak in de zon. Hier moet de lichte versie het best leesbaar zijn.
- Het belangrijkste getal per scherm (stand, timer, score) is leesbaar op 1 à 2 meter. Lijsten en details lees je van dichtbij.

## Testen
- Start een lokale server (`python -m http.server`) en test met Playwright, bijvoorbeeld in Edge (`channel="msedge"`).
- Blokkeer de service worker (`service_workers="block"`), anders zie je de oude versie uit de cache.
- Test op 393×852, in licht en donker, ook met al bestaande opgeslagen data.

## Vormgeving
De regels komen in `DESIGN.md` (stap 4 van het herontwerp). Tot die tijd gelden de keuzes hieronder. De referenties zelf staan niet in git.
- Eén thema voor alle apps: dezelfde letters, maten, knoppen en afstanden. Elke app heeft één eigen kleur, de tegelkleur uit `apps.js`.
- Licht en donker zijn gelijkwaardig en volgen de instelling van de iPhone.
- Groot en grafisch: getallen en koppen zijn het beeld. Gebruik weinig verschillende lettergroottes.
- Gebruik kleur alleen voor wat telt (de hoofdknop, een status) en dan in volle vlakken.
- Een status herken je nooit alleen aan kleur, maar ook aan tekst of vorm. 'Nat' moet duidelijk anders zijn dan het rood van klaverjas zelf.
- Tekst heeft minstens 4,5:1 contrast, in loempia liefst 7:1. De tegelkleur mag daarvoor lichter of donkerder, of de tekst erop wordt donker.
- Niet gebruiken: verlopen, glaseffecten, emoji als icoon, alles in ronde kaartjes, verzonnen slogans en versiering zonder functie.
- Voorbeelden: Flighty (rustig, kleur met betekenis), Ableton (vette letter, volle vlakken) en Playdate (contrast). Wat niet past: te sportief, te technisch of te veel gericht op gezondheid.
