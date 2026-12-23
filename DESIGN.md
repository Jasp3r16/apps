# Vormgeving

Dit zijn de regels voor het hoofdscherm, het sjabloon en alle apps. Ze komen uit de gekozen richting "Rijen, uitgewerkt" (december 2026). Het beeld daarvan staat in `schetsen/rijen-uitgewerkt.html`. Wijken de schets en dit document van elkaar af, dan geldt dit document.

Een nieuwe app begint als kopie van `sjabloon/`. Daarin staan de letter, de kleuren en de basisstijlen al goed.

## Uitgangspunten

- Werking gaat voor uiterlijk. Jasper gebruikt de apps zelf.
- Het belangrijkste getal van een scherm is leesbaar op 1 à 2 meter. Lijsten en details lees je van dichtbij.
- Eén thema voor alle apps. Elke app heeft één eigen kleur.
- Licht en donker zijn gelijkwaardig en volgen de instelling van de iPhone.
- Kleur alleen voor wat telt, en dan in een vol vlak.
- Alles werkt offline. Er wordt niets van andere sites geladen.

## Letter

Er is één letter: **Instrument Sans**, als variabel bestand in `fonts/` (gewicht 400–700, breedte 75–100%, open licentie in `fonts/OFL-InstrumentSans.txt`). Er zijn geen andere letters, ook geen systeemletter of tweede letter voor koppen.

De `@font-face`-regels staan bovenaan `sjabloon/index.html`. Een app laadt de letter met `../fonts/`, het hoofdscherm met `fonts/`.

| Gebruik | Gewicht | Breedte | Letterafstand |
| --- | --- | --- | --- |
| Lopende tekst, knoppen | 400 | 100% | 0 |
| Namen, koppen, hoofdknop, gekozen woord | 600 | 100% | 0 |
| Grote getallen (klasse `getal`) | 650 | 85% | -0,02 em |
| Titel van het hoofdscherm | 700 | 90% | -0,02 em |

Lettergroottes komen alleen uit deze reeks. Eén scherm gebruikt er hoogstens vijf (de statusbalk telt niet mee).

| Maat | Waarvoor |
| --- | --- |
| 15 px | labels boven een getal, uitleg, kleine knoppen (+20, Pit), lijstdetails |
| 18 px | lopende tekst, knoppen, namen in rijen, uitleg bij een oefening van stretch (die lees je van wat verder af bij het klaarzetten) |
| 24 px | koppen (Ronde 14, naam van de tent), getallen in de balk bovenin |
| 44 px | titel en getallen op het hoofdscherm, titel van een app, naam en kant van de oefening bij stretch (op 2 meter leesbaar) |
| 66 px | twee getallen naast elkaar (stand bij klaverjas) |
| 152 px | het ene grote getal van een scherm (timer, gemiddelde) |

- Regelafstand: tekst 1,4, koppen 1,15 en getallen 1.
- Cijfers zijn overal even breed (`font-variant-numeric: tabular-nums`), zodat getallen niet verspringen.
- Getallen in het Nederlands: 1.240 met een punt, 4,3 met een komma.
- Geen labels in hoofdletters, geen schuine letter, geen tekst in kleur.

## Kleur

| Naam | Licht | Donker | Waarvoor |
| --- | --- | --- | --- |
| `--bg` | #fff | #000 | achtergrond |
| `--ink` | #000 | #fff | tekst, gekozen knop |
| `--mut` | #545454 | #a0a0a0 | labels en uitleg (7,6:1 en 8,0:1) |
| `--lijn` | #dedede | #2e2e2e | lijnen tussen rijen, lege balk |
| `--veld` | #f0f0f0 | #1c1c1e | knoppen, invoervelden, gewone status |
| `--ver` | #bdbdbd | #5c5c5c | achterste arm en been van het stretch-figuurtje |
| `--nat` | #1a56b0 | #1a56b0 | status "nat", met witte tekst (7,0:1) |

Elke app heeft één eigen kleur `--app` met een tekstkleur `--op-app`. Dat is de tegelkleur uit `apps.js`, zo nodig lichter of donkerder gemaakt voor het contrast.

| App | `--app` | Tekst erop | Contrast | Lichtere tint (`--tint`) |
| --- | --- | --- | --- | --- |
| Klaverjas | #b3122d | wit | 6,9:1 | |
| Loempia | #f0901f (tegel #e07a12) | zwart | 8,7:1 | #fbd9b0 licht, #5a3412 donker |
| Stretch | #17684f | wit | 6,7:1 | |

Stretch heeft daarnaast `--vlak`: het vlak achter de timer bij klaarzetten en wissel. In licht is dat #000 (`--ink`), in donker #17684f (`--app`), want een wit vlak is 's avonds te fel. De tekst erop is in beide wit (21:1 en 6,7:1). In donker haalt het groene vlak 3,1:1 tegen de zwarte achtergrond.

Voortgang heeft een eigen kleur `--voortgang`, want een balk moet minstens 3:1 halen tegen de lege balk (`--lijn`), ook in donker. Met `--app` lukt dat niet overal, en `--app` lichter maken zou het contrast van de hoofdknop breken.

| App | `--voortgang` licht | Tegen #dedede | `--voortgang` donker | Tegen #2e2e2e |
| --- | --- | --- | --- | --- |
| Klaverjas | #b3122d | 5,1:1 | #ec5468 (lichter) | 3,9:1 |
| Loempia | #a85a00 (donkerder) | 3,8:1 | #f0901f | 5,6:1 |
| Stretch | #17684f | 5,0:1 | #36a682 (lichter) | 4,5:1 |

Waar de appkleur komt:
- de hoofdknop (Ronde opslaan, Pauze);
- de gekozen waarde (het gekozen cijfer bij loempia) en daarvoor de lichtere tint;
- voortgang (de balk bij stretch en loempia, de week-bolletjes op het hoofdscherm), in `--voortgang`;
- een status van één woord, zoals "254 voor".

Waar de appkleur nooit komt: tekst, randen, een gekleurde kop of een gekleurde achtergrond van een heel scherm.

Een status herken je nooit alleen aan kleur. Er staat altijd een woord bij, en meestal ook een teken:

| Status | Vlak | Teken | Tekst |
| --- | --- | --- | --- |
| Nat | `--nat`, witte tekst | druppel | "Nat! … krijgt …" |
| Gehaald | `--veld` | vinkje | "… halen het: … tegen …" |
| Verzaakt | `--ink`, tekst `--bg` | kruis | "… verzaakt: … krijgt …" |
| Nog niet klaar | `--veld` | geen | wat er nog moet ("Kies eerst wie er gaat.") |

Contrast: tekst haalt minstens 4,5:1, in loempia minstens 7:1. Alle combinaties hierboven halen dat, op één na: `--mut` op `--veld` haalt 6,6:1 (licht) en 6,5:1 (donker). In loempia staat grijze tekst daarom alleen op `--bg`, nooit op een knop of veld. Daaruit volgen twee regels voor loempia:
- Een uitgeschakelde knop heeft geen vlak, maar een rand van 1 px `--lijn` met grijze tekst op de achtergrond (7,6:1 en 8,0:1).
- Een veld heeft geen voorbeeldtekst. Het label staat erboven, op de achtergrond.

Een nieuwe appkleur wordt eerst nagerekend.

## Ruimte en vorm

- Marges links en rechts zijn 20 px. Boven en onder komt de veilige zone van de iPhone erbij (`env(safe-area-inset-*)`).
- Afstanden komen uit de reeks 4, 8, 12, 16, 24 en 32 px.
- Inhoud staat nooit in een kaartje. Rijen staan direct op de achtergrond, met een lijn van 1 px `--lijn` ertussen.
- Ronde hoeken zitten alleen op dingen die je aantikt of die een status tonen:

| Hoek | Waarop |
| --- | --- |
| 12 px | knoppen, invoervelden, statusregel |
| 13 px | app-pictogram van 56 px op het hoofdscherm |
| 7 px | woordlabels ("254 voor", "nat") |
| 3 px | voortgangsbalken |
| rond | bolletjes |

- Er zijn vier knophoogtes. Elk tikvlak is minstens 44 × 44 px.

| Hoogte | Waarvoor |
| --- | --- |
| 44 px | kleine knoppen in een rij (+20 +50 +100 0, Pit, Verzaakt) |
| 48 px | gewone knoppen, tenten kiezen, cijfers 1–5 |
| 56 px | hoofdknop en invoervelden |
| 64 px | bediening van afstand (stretch) en knoppen met twee regels tekst ("… gaan") |

- Geen schaduw, geen verloop, geen glas of vervaging (`box-shadow`, `gradient` en `backdrop-filter` komen niet voor).

## Opbouw van een scherm

1. **Kopregel.** Links `‹ Apps` (18 px, terug naar het hoofdscherm), rechts één regel context in 15 px `--mut` (bijvoorbeeld "Ronde 14 van 16"). Er is geen gekleurde kopbalk.
2. **Het grote getal.** Een label van 15 px `--mut` staat erboven, het getal eronder, zonder kader. Twee getallen naast elkaar staan links en rechts uitgelijnd, met een dunne lijn ertussen. Eén uitzondering: de timer van stretch staat bij klaarzetten en wissel in een vol vlak (zie Onderdelen).
3. **Invoer of uitleg.** In rijen, met de hoofdknop over de volle breedte onderaan.
4. **Lijsten.** Rijen met lijnen ertussen, van dichtbij te lezen.

Scrolt het grote getal uit beeld, dan schuift er bovenin een smalle balk in met dat getal (24 px). Zo is het belangrijkste getal altijd zichtbaar.

Statusbalk: zoals het hoofdscherm nu al doet, met `apple-mobile-web-app-status-bar-style` op `default` en een `theme-color` die gelijk is aan `--bg` (#fff licht, #000 donker). Getest op de iPhone 15 met klaverjas (december 2026): dit werkt.

## Onderdelen

| Onderdeel | Hoe |
| --- | --- |
| Groot getal | klasse `getal`: 650, breedte 85%, -0,02 em, regelafstand 1 |
| Rollend getal | elk cijfer schuift naar zijn nieuwe waarde (functie `rol()` in het sjabloon). Alleen voor scores: de stand, het gemiddelde, een teller. Het element krijgt `role="img"` en een `aria-label` met de waarde, zodat VoiceOver het getal voorleest. De cijferstroken zelf zijn `aria-hidden` |
| Timer | gewone tekst: het cijfer springt elke seconde naar de nieuwe waarde en rolt niet. Houdt `role="timer"` |
| Klaarzetvlak (stretch) | bij klaarzetten en wissel staat de timer in een vol vlak `--vlak` met witte cijfers, en het woord "Maak je klaar" of "Wissel" (15 px, 600) naast de cijfers op hun onderlijn. Bij bezig is er geen vlak. Zo zie je van afstand, ook zonder kleur, of je je klaarmaakt of bezig bent. Het vlak loopt 8 px de marge in, zodat de cijfers recht onder de naam staan. Met of zonder vlak blijft alles even groot, zodat er niets verspringt |
| Keuze uit twee | twee vakken `--veld`, een zwart blok `--ink` schuift naar de keuze ("wie gaat") |
| Knop aan/uit | aan: `--ink` met tekst `--bg`. Uit: `--veld`. Uitgeschakeld: tekst `--mut` |
| Hoofdknop | `--app` met `--op-app`, 600, volle breedte. Kan hij nog niet, dan `--veld` met `--mut` |
| Invoerveld | `--veld`, label van 15 px links, waarde van 24 px rechts. In loempia staat het label erboven (zie Kleur) |
| Cijfers 1–5 (loempia) | vijf knoppen van 48 px. Het gekozen cijfer is `--app` met een rand van 3 px `--ink` en een vet cijfer, de cijfers ervoor `--tint`. Zo herken je de keuze ook zonder kleur. Het woord (Lekker, Top!) staat in 600 rechts naast het label |
| Statusregel | zie de tabel bij Kleur. Nieuwe tekst schuift kort in (280 ms) |
| Voortgang | balkjes van 6 px hoog met 4 px ertussen. Vol is `--voortgang`, leeg is `--lijn` (minstens 3:1) |
| Rondes klaverjas | per ronde een balkje van 3 px vanuit het midden: links voor het linkerteam, rechts voor het rechterteam. Zestien plekken. Een natte ronde is blauw én onderbroken (`border-top: 3px dashed`), zodat je hem ook zonder kleur herkent. De andere rondes zijn een doorlopende balk |
| Tabel | kop van 15 px `--mut`, rijen met lijnen. Wie ging staat met een bolletje voor de score |

## Beweging

- Iets beweegt alleen als antwoord op een tik of om tijd te tonen (timer, figuurtje). Bij het openen beweegt niets uit zichzelf.
- Duur: 160 ms voor een tik en 520 ms voor een score of blok dat verschuift. Curve `cubic-bezier(.2,.8,.2,1)`, zonder doorschieten.
- Rollende cijfers zijn alleen voor scores. De timer springt elke seconde naar het nieuwe cijfer.
- Een ingedrukte knop wordt even kleiner (`scale(.96)`).
- Staat "beweging verminderen" aan, dan beweegt niets: getallen springen meteen naar hun waarde en het figuurtje staat stil in zijn herkenbare houding.

## Niet gebruiken

- verlopen, glas, vervaging, schaduw;
- emoji als pictogram;
- inhoud in ronde kaartjes;
- verzonnen slogans;
- versiering zonder functie: watermerken (het grote klaverteken, de loempia-tekening in de kop), losse scheidingstekens zoals `·`, en sierlijnen;
- labels in hoofdletters, tekst in kleur, gekleurde kopbalken;
- lege tegels op het hoofdscherm;
- uitleg voor de maker op een scherm (zoals "Lege plekken vul je in apps.js"). Die hoort in README.md;
- een tweede letter, of een letter van een andere site.

## Hoofdscherm

- De datum staat in 15 px `--mut`, met daaronder "Mijn apps" in 44 px.
- Per app is er één rij: pictogram van 56 px, naam (18 px, 600), rechts één regel context (15 px `--mut`) en daaronder het belangrijkste getal (44 px) met een klein woord erachter (18 px `--mut`). De hele rij is één tikvlak en kleurt `--veld` als je erop tikt.

| App | Rechtsboven | Getal | Daaronder |
| --- | --- | --- | --- |
| Klaverjas | "Ronde 14 van 16", of "Klaar" | 1.240 tegen 986 | 15 px `--mut`: "Wij staan 254 voor", "Jasper staat 254 voor" of "Gelijke stand". Is het potje klaar: "Wij winnen", "Jasper wint" of "Gelijkspel" |
| Loempia | "3 tenten gescoord" | het cijfer van de koploper, met de naam erachter | |
| Stretch | "Deze week" | het aantal keer deze week, ochtend en avond samen | zeven bolletjes van maandag tot zondag. Vol (`--voortgang` van stretch) als je die dag minstens één routine deed, met een ring om vandaag |

- Wij en Zij, en namen van meer mensen ("Jasper en Anne"), krijgen het meervoud: staan, winnen.
- Een lange naam wordt afgekapt met puntjes, een getal nooit.
- Zijn er nog geen gegevens, of zijn ze kapot, dan staat er een rustige regel van 18 px `--mut`: "Nog niet gespeeld", "Nog geen tent gescoord" of "Nog niet gestretcht". Heeft stretch wel oudere vinkjes maar deze week nog geen, dan staat er "0 keer" met lege bolletjes.
- De getallen rollen niet, want bij het openen beweegt niets. Kom je terug uit een app, dan staat het nieuwe getal er meteen, ook als de iPhone de pagina uit het geheugen haalt.
- Het hoofdscherm leest de opgeslagen gegevens van de apps alleen. Het schrijft er nooit in. De stand van klaverjas rekent het uit met een letterlijke kopie van de rekenregels van de app.
- Er zijn geen lege plekken. Een nieuwe app komt erbij als regel in `apps.js`. Een getal erbij is niet verplicht (zie README.md).
- Alle rijen passen samen zonder scrollen op 393 × 760, ook bij de grootste stand (1.716 tegen 1.306).
- De getallen zijn 44 px, met cijfers van 34 px (0,087 b). De 0,12 b uit de keuring geldt voor het grote getal in een app. Hier staan drie getallen onder elkaar, even groot als de naam van de oefening bij stretch, die op 2 meter leesbaar is.

## Per app

- **Klaverjas** (op tafel): de stand staat naast elkaar op 66 px, met daaronder de rondebalkjes en dan de invoer. Pit en Verzaakt staan in de kolom van het team. Stand, invoer, status en Ronde opslaan passen samen op één scherm van 393 × 852.
- **Stretch** (op de grond): de timer op 152 px (springend, niet rollend), de bediening op 64 px. Het figuurtje vult de ruimte die overblijft. Het scherm scrolt nooit.
  - Naam (600) en kant (400) van de oefening staan op 44 px, zodat ze op 2 meter leesbaar zijn. Op die regel van de kant komt ook "Nu achteruit" bij de armcirkels. Een lange naam of kant loopt door op twee regels.
  - Heeft een oefening geen kant, dan krijgt het figuurtje die ruimte. Heeft ze halverwege een wissel (armcirkels), dan staat de regel er vanaf het begin, zodat er halverwege niets verspringt.
  - "Oefening 2 van 8" staat niet in beeld (de balk bovenin toont dat al), wel in de tekst voor VoiceOver.
  - De kopregel heeft links `‹ Stop` en rechts `Geluid aan`/`Geluid uit`.
  - Op 393 × 760 (de iPhone 15 zonder statusbalk en thuisbalk) is het vlak van het figuurtje minstens 150 px hoog.
  - Het grote figuurtje heeft per oefening een eigen uitsnede: het kleinste kader om alle houdingen van de beweging en de grond. Zo vullen liggende en zittende oefeningen de ruimte, en de lijndikte groeit mee. Binnen een oefening blijft de uitsnede gelijk, en bij de andere kant spiegelt hij mee. Het figuurtje staat onderaan zijn vak, dus de grond ligt altijd net boven de naam. In de lijst op het beginscherm hebben alle figuurtjes dezelfde maat.
  - Liggend (de telefoon ligt plat en kan draaien) staan naam en kant links met het figuurtje eronder, en timer en knoppen rechts. De uitleg valt dan weg. Mooi hoeft het liggend niet te zijn, maar timer, naam en de drie knoppen blijven zichtbaar zonder scrollen.
- **Loempia** (buiten, in de zon, met één hand): het gemiddelde op 152 px boven de zeven punten. De lichte versie is de beste, en alle tekst haalt 7:1.
  - Van boven naar beneden: de rij met tenten, de naam, het gemiddelde, de zeven punten, en daaronder locatie, notities en de tussenstand.
  - De rij met tenten schuift opzij. De gekozen tent wordt altijd helemaal in beeld geschoven, en bij de laatste tent staat "+ Tent" ernaast.
  - Op 393 × 760 passen bovenaan vier punten. Na één veeg staan alle zeven onder de balk bovenin, zodat je ze zonder scrollen na elkaar scoort.
  - De balk bovenin (naam en gemiddelde) is een knop: tik erop en je gaat terug naar de rij met tenten. Voor VoiceOver heet hij "Naar boven, naar de tenten".
  - Nog geen score: een streepje, geen 0. Rechtsboven staat alleen "Koploper 4,6", leeg zolang geen tent een score heeft.
  - Het gemiddelde rolt alleen als je zelf een score geeft. Bij wisselen van tent, ongedaan maken of openen staat het er meteen.
  - Een tweede tik op het gekozen cijfer wist de score, maar niet binnen 500 ms na de vorige tik op dat cijfer. Zo wist een dubbele tik met vette vingers niets.

## Offline

- De letter staat in `fonts/` en wordt nooit van internet gehaald.
- `sw.js` zet de twee letterbestanden meteen bij het installeren in de opslag, dus ook een app die nog nooit geopend is heeft de letter offline.

## Keuring

Een scherm is af als alles hieronder klopt, gemeten op 393 × 852, in licht en in donker, en ook met al bestaande opgeslagen gegevens.

- [ ] Alleen Instrument Sans uit `fonts/`, en geen verzoeken naar andere sites.
- [ ] Lettergroottes alleen uit de reeks, hoogstens vijf per scherm.
- [ ] Kleuren alleen uit de tabellen hierboven. Tekstcontrast is minstens 4,5:1, in loempia minstens 7:1.
- [ ] Hoeken alleen 0, 3, 7, 12 of 13 px, of rond. Geen kaartjes om inhoud.
- [ ] Knophoogtes alleen 44, 48, 56 of 64 px. Elk tikvlak is minstens 44 × 44 px.
- [ ] Geen `box-shadow`, `gradient` of `backdrop-filter`.
- [ ] Een status heeft altijd een woord, en niet alleen een kleur. Een natte ronde is ook onderbroken.
- [ ] Voortgang haalt minstens 3:1 tegen de lege balk, in licht en in donker.
- [ ] Het grote getal heeft cijfers van minstens 0,12 b hoog bij twee getallen naast elkaar, en minstens 0,28 b bij één getal (b = schermbreedte, 393 px). Het hoofdscherm heeft getallen van 44 px (zie Hoofdscherm).
- [ ] Met "beweging verminderen" aan beweegt niets. Alleen scores rollen, de timer springt.
- [ ] Een rollend getal heeft `role="img"` en een `aria-label` met de waarde.
- [ ] De opslagsleutels en de vorm van de opgeslagen gegevens zijn niet veranderd.
