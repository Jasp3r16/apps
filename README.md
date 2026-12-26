# Apps

Een hoofdscherm met losse apps. Ze draaien op GitHub Pages, je opent ze vanaf het beginscherm van de iPhone, en ze werken ook offline.

- `index.html`: het hoofdscherm, met per app een baan in zijn eigen kleur en het belangrijkste getal van die app.
- `apps.js`: welke apps er op het hoofdscherm staan, in welke volgorde, onder welke kop en in welke kleur.
- `klaverjas/`, `keuren/`, `stretch/`, `boerenbridge/`, `yahtzee/`, `scorebord/`, `darten/`: de apps. Elke app is één HTML-bestand met eigen CSS en JS.
- `loempia/`: stuurt alleen nog door naar Keuren, waar loempia nu een lijst is.
- `sjabloon/`: het begin van een nieuwe app.
- `sw.js`: bewaart de bestanden van alle apps, zodat alles offline werkt, en haalt nieuwe versies op. Je hoeft er bij een wijziging niets aan te doen: het vergelijkt de inhoud van de bestanden zelf.
- `DESIGN.md`: de regels voor de vormgeving.
- `controle/`: een controlescript voor wie aan de apps sleutelt. De apps gebruiken het zelf niet.

## Een nieuwe app toevoegen

1. Kopieer de map `sjabloon/` en geef de kopie de naam van je app, bijvoorbeeld `biljart/`. In het sjabloon staan het vlak bovenaan (kopregel en groot getal), het menu rechtsboven, de hoofdknop in de appkleur, de letter en het opslaan al goed.
2. Pas in `biljart/index.html` vier dingen aan:
   - **De kleur.** Die staat in de twee `theme-color`-regels bovenaan, eerst licht en dan donker, als `#rrggbb` (bijvoorbeeld `#7fe3b0` en `#1f7a52`). Dat is de enige plek in de app. Het vlak, de hoofdknop en de statusbalk nemen de kleur over, en het script eronder kiest zwart of wit voor de tekst erop. Het betongrijs van het sjabloon is alleen een voorbeeld. Reken na of de tekst erop minstens 4,5:1 haalt, in licht en in donker, en zet de kleur in de tabel in DESIGN.md (bij Kleur).
   - **De naam.** In `<title>`, in `apple-mobile-web-app-title` (de naam onder het pictogram op de iPhone) rechts in de kopregel en in de kop van het menu.
   - **De opslagsleutel.** `KEY`: de naam van de map met `-v1` erachter, bijvoorbeeld `'biljart-v1'`. Dan gaat de app ook vanzelf mee in de reservekopie. Verander hem niet meer zodra je de app gebruikt, anders ben je je gegevens kwijt.
   - **De inhoud.** Vervang de teller door je app. Pas ook `lees()` aan: het tweede deel is waar je mee begint, het derde kijkt na of de opgeslagen gegevens kloppen. Kloppen ze niet, dan begint de app leeg en blijft het origineel staan onder dezelfde sleutel met `-kapot` erachter. Het belangrijkste getal blijft op het vlak. Invoer en uitleg komen eronder op de achtergrond (zie DESIGN.md, Opbouw van een scherm).
3. Zet een regel in `apps.js`, met dezelfde twee kleuren als in de app:

   ```js
   { map: 'biljart', naam: 'Biljart', soort: 'Spellen', smal: true, kleur: '#7fe3b0', donker: '#1f7a52', icoon: 'icons/biljart.png' },
   ```

   `soort` is de kop waar de app op het hoofdscherm onder komt, zoals Bewegen, Spellen of Beoordelen. Een nieuwe naam geeft vanzelf een nieuwe kop. Met `smal: true` wordt het een smalle rij, zoals bij de andere apps; laat je dat weg, dan is het een grote baan.

4. Een pictogram is niet verplicht. Wil je er een, maak dan een PNG van 180 × 180 in `icons/`: een vol vlak in de lichte appkleur met het teken in zwart (zie DESIGN.md, Pictogrammen). Zet de naam ervan in `apps.js` bij `icoon`, zodat het offline bewaard wordt. Haal in de `<head>` van de app de opmerking om de twee `link`-regels weg en zet daar dezelfde naam in, zodat de iPhone het pictogram gebruikt.
5. Test de app (zie Testen).

Meer is niet nodig. De app staat dan als baan in zijn eigen kleur op het hoofdscherm, en `sw.js` bewaart hem vanzelf voor offline gebruik, want dat bestand leest dezelfde lijst.

Ook niet verplicht: een teken voor de baan op het hoofdscherm (bij `TEKEN` in `index.html`, 28 px in de tekstkleur van de baan) en een getal op de baan (zie hieronder).

## Een getal op het hoofdscherm (niet verplicht)

Zonder getal toont de baan van de app alleen zijn naam. Wil je dat de baan ook het belangrijkste getal van de app toont (bij een smalle rij is dat `kort`), zet de app dan in `index.html` bij `GETAL`, onder de naam van zijn map. Daar staat ook wat de functie `lees()` moet teruggeven.

- Het hoofdscherm leest de opgeslagen gegevens alleen, met `haal()`. Het schrijft er alleen in als je een naam weghaalt of een reservekopie terugzet.
- Gebruik dezelfde rekenregels als de app, en zet bij beide een opmerking dat ze gelijk moeten blijven (zoals bij klaverjas).
- Kunnen de gegevens niet gelezen worden, dan toont de baan de rustige regel uit `leeg`, bijvoorbeeld "Nog niet gespeeld".

## Gedeelde stukken

Elke app is één los bestand, dus stukken die overal hetzelfde zijn (opslaan, het menu, rollende getallen, het scherm aan houden, eerdere potjes, namen kiezen) staan in elke app. Ze staan tussen `/* gedeeld: naam */` en `/* einde gedeeld */`. Verander je zo'n stuk, doe dat dan in alle apps en in het sjabloon. Het controlescript zegt het als je er een vergeet.

## Testen

Met Node en Playwright controleert `node controle/controle.js` in ongeveer twintig seconden de puntentelling, de gedeelde stukken, elk scherm (licht, donker, smal en gedraaid), kapotte gegevens, offline gebruik en een paar hele potjes. `node controle/controle.js klaverjas` doet alleen de schermen van klaverjas. Op Windows met Edge: zet eerst `KANAAL` op `msedge`.

Start in deze map een lokale server (`python -m http.server`) en open `http://localhost:8000/`. Blokkeer in de testbrowser de service worker, anders zie je de oude versie uit de opslag. Bekijk de app op 393 × 852, in licht en in donker, en loop de keuring onderaan DESIGN.md na. Op de iPhone zie je een nieuwe versie pas als je de app voor de tweede keer opent.
