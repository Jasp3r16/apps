# Apps

Een hoofdscherm met losse apps. Ze draaien op GitHub Pages, je opent ze vanaf het beginscherm van de iPhone, en ze werken ook offline.

- `index.html`: het hoofdscherm, met per app één rij en het belangrijkste getal van die app.
- `apps.js`: welke apps er op het hoofdscherm staan, in welke volgorde.
- `klaverjas/`, `loempia/`, `stretch/`: de apps. Elke app is één HTML-bestand met eigen CSS en JS.
- `sjabloon/`: het begin van een nieuwe app.
- `sw.js`: bewaart de bestanden van alle apps, zodat alles offline werkt.
- `DESIGN.md`: de regels voor de vormgeving.

## Een nieuwe app toevoegen

1. Kopieer de map `sjabloon/` en geef de kopie de naam van je app, bijvoorbeeld `darten/`.
2. Geef de app in zijn `index.html` een eigen opslagsleutel (`KEY`, bijvoorbeeld `'darten-v1'`) en een eigen kleur (`--app`, in licht en donker, zie DESIGN.md).
3. Zet een regel in `apps.js`:

   ```js
   { map: 'darten', naam: 'Darten', kleur: '#7fe3b0', donker: '#1f7a52', icoon: 'icons/darten.png' },
   ```

   `kleur` is de kleur in licht, `donker` die in donker. Reken eerst na of de tekst erop genoeg contrast haalt (zie DESIGN.md). Het icoon is niet verplicht. Het is een PNG van 180 × 180 in `icons/`, voor het beginscherm van de iPhone.

Meer is niet nodig. De app staat dan als baan in zijn eigen kleur op het hoofdscherm, en `sw.js` bewaart hem vanzelf voor offline gebruik, want dat bestand leest dezelfde lijst.

## Een getal op het hoofdscherm (niet verplicht)

Zonder getal toont de baan van de app alleen zijn naam. Wil je dat de baan ook het belangrijkste getal van de app toont, zet de app dan in `index.html` bij `GETAL`, onder de naam van zijn map. Daar staat ook wat de functie `lees()` moet teruggeven.

- Het hoofdscherm leest de opgeslagen gegevens alleen, met `haal()`. Het schrijft er nooit in.
- Gebruik dezelfde rekenregels als de app, en zet bij beide een opmerking dat ze gelijk moeten blijven (zoals bij klaverjas).
- Kunnen de gegevens niet gelezen worden, dan toont de rij de rustige regel uit `leeg`, bijvoorbeeld "Nog niet gespeeld".

## Testen

Start in deze map een lokale server (`python -m http.server`) en open `http://localhost:8000/`. Blokkeer in de testbrowser de service worker, anders zie je de oude versie uit de opslag. Op de iPhone zie je een nieuwe versie pas als je de app voor de tweede keer opent.
