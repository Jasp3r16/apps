# Vormgeving

Dit zijn de regels voor het hoofdscherm, het sjabloon en alle apps. Ze komen uit de richting "Kleurvlakken" (december 2026), met de skyline van klaverjas uit de richting "Patronen". Het beeld staat in `schetsen/flair.html`. De letter, de maten en de knoppen komen uit de eerdere richting "Rijen, uitgewerkt". Wijken een schets en dit document van elkaar af, dan geldt dit document.

Een nieuwe app begint als kopie van `sjabloon/`. Daarin staan de letter, de kleuren, het vlak met de kopregel en het grote getal, en de hoofdknop al goed. De appkleur staat daar op één plek. De stappen staan in README.md.

## Uitgangspunten

- Werking gaat voor uiterlijk. Jasper gebruikt de apps zelf.
- Het belangrijkste getal van een scherm is leesbaar op 1 à 2 meter. Lijsten en details lees je van dichtbij.
- Eén thema voor alle apps. Elke app heeft één eigen kleur.
- Kleur is groot en luid: elke app heeft een eigen vol kleurvlak, met zwarte of witte tekst erop. Daarbuiten blijft het scherm rustig zwart-wit.
- Licht en donker zijn gelijkwaardig en volgen de instelling van de iPhone.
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
| 24 px | koppen (Ronde 14, naam van de tent), getallen in de balk bovenin, het woord bij de timer van stretch ("Maak je klaar", "Wissel"; liggend 18 px) |
| 44 px | titel van het hoofdscherm, titel van een app, naam en kant van de oefening bij stretch (op 2 meter leesbaar) |
| 66 px | twee getallen naast elkaar (stand bij klaverjas), de getallen op het hoofdscherm |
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
| `--mut` | #545454 | #a0a0a0 | labels en uitleg buiten het vlak (7,6:1 en 8,0:1) |
| `--lijn` | #dedede | #2e2e2e | lijnen tussen rijen, lege balk |
| `--veld` | #f0f0f0 | #1c1c1e | knoppen, invoervelden, gewone status |
| `--ver` | #bdbdbd | #5c5c5c | achterste arm en been van het stretch-figuurtje |
| `--nat` | #1a56b0 | #1a56b0 | status "nat", met witte tekst (7,0:1) |

Elke app heeft één eigen kleur `--app`, met een tekstkleur `--op-app`. In donker is de kleur dieper, zodat het vlak 's avonds niet verblindt. In `apps.js` staat de lichte kleur als `kleur` en de donkere als `donker`.

| App | `--app` licht | Tekst erop | `--app` donker | Tekst erop |
| --- | --- | --- | --- | --- |
| Klaverjas (koraalrood) | #ff4d5e | zwart, 6,5:1 | #d3203a | wit, 5,2:1 |
| Keuren (zonnegeel, in donker amber) | #ffd23f | zwart, 14,5:1 | #ffb81f | zwart, 12,1:1 |
| Stretch (lavendelblauw) | #9db4ff | zwart, 10,4:1 | #4a5cf0 | wit, 5,1:1 |
| Boerenbridge (appelgroen) | #5fd68b | zwart, 11,5:1 | #0b8043 | wit, 5,0:1 |
| Yahtzee (violet) | #c79bff | zwart, 9,6:1 | #8232cf | wit, 6,4:1 |
| Scorebord (turquoise) | #4fd0e8 | zwart, 11,5:1 | #007d96 | wit, 4,8:1 |
| Darten (oranje) | #ff8f3d | zwart, 9,3:1 | #c04a00 | wit, 5,0:1 |
| Sjabloon (betongrijs, alleen een voorbeeld) | #cdc8bd | zwart, 12,6:1 | #57534d | wit, 7,6:1 |

In het sjabloon staat de appkleur alleen in de twee `theme-color`-regels bovenaan (licht en donker). Een klein script leidt daar `--app` en `--op-app` uit af. De tekst wordt zwart of wit, wat het meeste contrast geeft, met dezelfde rekenregel als de banen op het hoofdscherm. Zo hebben het vlak, de hoofdknop en de statusbalk altijd dezelfde kleur, en met dezelfde twee kleuren in `apps.js` ook de baan. De drie apps hebben hun kleur als vaste waarde in de CSS en in `theme-color`, met dezelfde uitkomst.

Waar de appkleur komt:

- **het vlak**: de baan van de app op het hoofdscherm, en in de app het vlak bovenaan met de kopregel en het grote getal;
- de hoofdknop (Ronde opslaan, Pauze);
- de gekozen waarde, zoals het gekozen cijfer bij keuren.

Op het vlak:

- Alle tekst en alle tekens zijn `--op-app`, ook labels en uitleg. Er is geen grijs op een vlak: de rangorde komt van grootte en gewicht.
- Een woordlabel is omgekeerd: een vlakje `--op-app` met tekst in `--app` ("254 voor").
- Een knop op het vlak heeft geen vlak maar een rand van 2 px in `--op-app`. De gekozen knop is omgekeerd: `--op-app` met tekst in `--app` (de gekozen tent bij keuren). Een invoerveld op het vlak heeft ook alleen een rand van 2 px.
- Vol en leeg verschillen in vorm, niet in tint: vol is een gevulde vorm, leeg is een rand van 2 px of een kleine stip.

Waar de appkleur nooit komt: tekst op de achtergrond, randen, een tweede appkleur in een app, en een vlak in een vlak.

Voortgang haalt minstens 3:1 tegen leeg. Op de achtergrond is vol `--ink` en leeg `--lijn` (15,6:1 in licht, 13,6:1 in donker). Op het vlak is vol een gevulde vorm in `--op-app` en leeg alleen een rand.

Een status herken je nooit alleen aan kleur. Er staat altijd een woord bij, en meestal ook een teken:

| Status | Vlak | Teken | Tekst |
| --- | --- | --- | --- |
| Nat | `--nat`, witte tekst | druppel | "Nat! … krijgt …" of "Nat! … krijgen …" |
| Gehaald | `--veld` | vinkje | "… haalt het: … tegen …" of "… halen het: … tegen …" |
| Verzaakt | `--ink`, tekst `--bg` | kruis | "… verzaakt: … krijgt …" of "… verzaken: … krijgen …" |
| Nog niet klaar | `--veld` | geen | wat er nog moet ("Kies eerst wie er gaat.") |

Het werkwoord past bij de naam: enkelvoud bij één naam, meervoud bij Wij, Zij en namen van meer mensen (zie Per app, Klaverjas).

Een natte ronde in de skyline van klaverjas is gearceerd. Blauw kan daar niet: op koraalrood haalt het maar 2,3:1.

Contrast: tekst haalt minstens 4,5:1, in keuren minstens 7:1. Alle combinaties hierboven halen dat, op één na: `--mut` op `--veld` haalt 6,6:1 (licht) en 6,5:1 (donker). In keuren staat grijze tekst daarom alleen op `--bg`, nooit op een knop of veld. Daaruit volgen twee regels voor keuren:

- Een uitgeschakelde knop heeft geen vlak, maar een rand van 1 px `--lijn` met grijze tekst op de achtergrond (7,6:1 en 8,0:1).
- Een veld heeft geen voorbeeldtekst. Het label staat erboven, op de achtergrond.

Een nieuwe appkleur wordt eerst nagerekend, in licht en in donker, en komt dan in de tabel hierboven.

Keuren heeft daarnaast `--tint` voor de cijfers vóór het gekozen cijfer: #fff1b8 in licht (zwarte tekst 18,5:1) en #4f3c0f in donker (witte tekst 10,6:1).

Stretch gebruikt tijdens het oefenen het hele scherm als vlak (zie Per app):

- Bij klaarzetten en wissel is het scherm zwart met lichtblauwe tekst (#9db4ff, 10,4:1), in licht en in donker.
- `--diep` is de kleur van de achterste arm, het achterste been en de grond van het figuurtje op het vlak: #4b5bd6 in licht, #9db4ff in donker, en #4b5bd6 bij klaarzetten.

## Ruimte en vorm

- Marges links en rechts zijn 20 px. Boven en onder komt de veilige zone van de iPhone erbij (`env(safe-area-inset-*)`).
- Afstanden komen uit de reeks 4, 8, 12, 16, 24 en 32 px.
- Een vlak loopt over de hele breedte tot de rand van het scherm en heeft geen ronde hoeken. Dat geldt ook op een breder scherm: de inhoud is dan hoogstens 640 px breed, de kleur loopt door. Dat gaat met `border-image`, dat niets verschuift, en niet met marges in `vw`: daarmee kon de tekst op de iPhone na draaien verkeerd staan. Bovenaan een app loopt het door tot achter de statusbalk. De banen op het hoofdscherm sluiten zonder ruimte op elkaar aan.
- Inhoud staat nooit in een kaartje. Rijen staan direct op de achtergrond, met een lijn van 1 px `--lijn` ertussen.
- Ronde hoeken zitten alleen op dingen die je aantikt of die een status tonen:

| Hoek | Waarop |
| --- | --- |
| 0 | vlakken en banen |
| 12 px | knoppen, invoervelden, statusregel |
| 7 px | woordlabels ("254 voor", "nat") |
| 3 px | voortgangsbalken, kolommen van de skyline |
| rond | bolletjes |

- Er zijn vier knophoogtes. Elk tikvlak is minstens 44 × 44 px.

| Hoogte | Waarvoor |
| --- | --- |
| 44 px | kleine knoppen in een rij (+20 +50 +100 0, Pit, Verzaakt) |
| 48 px | gewone knoppen, tenten kiezen, cijfers 1–5 |
| 56 px | hoofdknop en invoervelden |
| 64 px | bediening van afstand (stretch) en knoppen met twee regels tekst ("… gaan", "… gaat") |

- Geen schaduw, geen verloop, geen glas of vervaging (`box-shadow`, `gradient` en `backdrop-filter` komen niet voor).

## Opbouw van een scherm

1. **Het vlak.** Bovenaan staat een vol vlak in `--app`, met alles erop in `--op-app`:
   - de kopregel: links `‹ Apps` (18 px, terug naar het hoofdscherm), rechts één regel context in 15 px (bijvoorbeeld "Ronde 14 van 16") en daarnaast de menuknop;
   - het grote getal, met een label van 15 px erboven en zonder kader. Twee getallen naast elkaar staan links en rechts uitgelijnd.
2. **Invoer of uitleg.** Op de achtergrond, in rijen, met de hoofdknop (`--app`) over de volle breedte onderaan.
3. **Lijsten.** Rijen met lijnen ertussen, van dichtbij te lezen.

**Het menu.** De knop met drie streepjes (44 px) rechtsboven opent een scherm met alles wat je niet steeds nodig hebt, altijd in deze volgorde: Ongedaan maken, Nieuw potje, Deel deze app, de instellingen van het potje, de spelregels. Op de pagina zelf staan die niet. Alleen vóór het begin van een potje staan de instellingen op de pagina, want dan stel je ze in. De kop van het menu heeft de appkleur en blijft staan. Een knop die iets doet, sluit het menu, zodat je het resultaat ziet. Stretch heeft geen menu.

**Klaar.** Is een potje klaar, dan staat bovenaan het vlak groot (44 px, 600) wie er wint: "Anne wint", "Chris en Daan winnen". Daaronder de stand, en op de achtergrond de knop Nieuw potje. Het heet overal "potje", nooit "spel".

**Halverwege stoppen.** Tik je in het menu op Nieuw potje terwijl er nog een loopt, dan komt eronder de vraag met twee knoppen naast elkaar: Bewaren en Weggooien. Bij Yahtzee tellen halve potjes niet mee, dus daar is het een tweede tik ("Zeker? Tik nog eens"). Ongedaan maken haalt het potje ook weer uit de eerdere potjes.

**Eerdere potjes.** Onder een nieuw potje en onder een potje dat klaar is staan "Alle potjes" (per naam: Potjes, Winst, Gem., Beste) en "Laatste potjes" (de laatste tien, met datum en eindstand). Rustig zwart-wit, met lijnen ertussen: dit lees je van dichtbij. Spelers zonder naam staan niet in de tabel, want Speler 1 kan elke keer iemand anders zijn. Bij klaverjas en boerenbridge gaat Gem. over hele potjes, bij darten zijn Gem. en Beste per beurt. Op het scorebord staan alleen Potjes en Winst, want daar speel je elke keer iets anders. De datum is de dag van de laatste ronde.

**Namen kiezen.** Boven de spelers van een nieuw potje staan de laatste tien namen als knoppen, voor alle spellen samen. Een tik zet de naam in het eerste lege vak, nog een tik haalt hem weg. De knoppen blijven op hun plek, zodat je er snel een paar achter elkaar aantikt. Klaverjas heeft dit niet, want daar vul je teams in.

**Scherm aan.** Zolang een potje loopt, gaat het scherm niet uit. Is het klaar, of raakt een half uur niemand de telefoon aan, dan mag dat weer wel.

**Nieuwe versie.** Staat er een nieuwere versie klaar dan je ziet, dan komt er onderaan een balk over de hele breedte: "Nieuwe versie. Tik om te verversen", in `--bg` op `--ink`, 56 px hoog plus de onderrand van de iPhone. Verversen mag nooit invoer wissen, dus alles wat je invult wordt meteen bewaard. De balk komt niet in beeld tijdens een oefening bij stretch en niet over de invoer van yahtzee.

Scrolt het grote getal uit beeld, dan schuift er bovenin een smalle balk in met dat getal (24 px), in `--app` met `--op-app`. Zo is het belangrijkste getal altijd zichtbaar.

Statusbalk: `apple-mobile-web-app-status-bar-style` staat op `default`. Het hoofdscherm zet `theme-color` op `--bg` (#fff licht, #000 donker); dat is op de iPhone 15 getest. Een app met een vlak bovenaan zet `theme-color` op de kleur van dat vlak (licht en donker apart), zodat statusbalk en vlak één geheel zijn. Bij klaverjas door Jasper goedgekeurd op de iPhone 15 (december 2026). Stretch wisselt de statusbalk mee: lavendelblauw, en zwart bij klaarzetten en wissel. Of de iPhone dat in een app op het beginscherm meteen overneemt, is nog niet getest. Vanaf iOS 26 kijkt de iPhone daarvoor naar een vast element aan de bovenrand, en niet naar `theme-color`. Daarom heeft elke app met een vlak een vaste strook van 12 px in `--app` (`.rand`). Zonder die strook komt er een wit of zwart waas over de kopregel.

## Onderdelen

| Onderdeel | Hoe |
| --- | --- |
| Groot getal | klasse `getal`: 650, breedte 85%, -0,02 em, regelafstand 1 |
| Rollend getal | elk cijfer schuift naar zijn nieuwe waarde (functie `rol()` in het sjabloon). Alleen voor scores: de stand, het gemiddelde, een teller. Het element krijgt `role="img"` en een `aria-label` met de waarde, zodat VoiceOver het getal voorleest. De cijferstroken zelf zijn `aria-hidden` |
| Timer | gewone tekst: het cijfer springt elke seconde naar de nieuwe waarde en rolt niet. Houdt `role="timer"` |
| Klaarzetten (stretch) | tijdens het oefenen is het hele scherm lavendelblauw. Bij klaarzetten en wissel wordt het zwart met lichtblauwe tekst, en staat het woord "Maak je klaar" of "Wissel" (24 px, 600, liggend 18 px) 4 px naast de cijfers op hun onderlijn. "Maak je klaar" valt daar over drie regels en blijft lager dan de cijfers, zodat het vak van de timer niet hoger wordt. Groter (44 px) past niet: dan wordt dat vak hoger en krimpt het figuurtje. Zo zie je van afstand en vanuit je ooghoek, ook zonder kleur (licht tegen donker), of je je klaarmaakt of bezig bent. De wissel duurt 240 ms, en er verspringt niets |
| Keuze uit twee | twee vakken `--veld`, een zwart blok `--ink` schuift naar de keuze ("wie gaat") |
| Knop aan/uit | aan: `--ink` met tekst `--bg`. Uit: `--veld`. Uitgeschakeld: tekst `--mut` |
| Hoofdknop | `--app` met `--op-app`, 600, volle breedte. Kan hij nog niet, dan `--veld` met `--mut` |
| Deelknop | gewone knop: "Deel mijn apps" in het menu van het hoofdscherm, "Deel deze app" in het menu van de spellen. Deelt alleen de link, nooit de stand |
| Invoerveld | `--veld`, label van 15 px links, waarde van 24 px rechts. In keuren staat het label erboven (zie Kleur) |
| Cijfers 1–5 (keuren) | vijf knoppen van 48 px. Het gekozen cijfer is `--app` met een rand van 3 px `--ink` en een vet cijfer, de cijfers ervoor `--tint`. Zo herken je de keuze ook zonder kleur. Het woord (Lekker, Top!) staat in 600 rechts naast het label |
| Statusregel | zie de tabel bij Kleur. Nieuwe tekst schuift kort in (280 ms) |
| Voortgang | balkjes van 6 px hoog met 4 px ertussen. Op de achtergrond vol `--ink` en leeg `--lijn`. Op het vlak zijn ze 8 px hoog, zodat de rand leesbaar blijft: vol `--op-app`, leeg een rand van 2 px (zie Kleur) |
| Week (bolletjes) | zeven bolletjes van 14 px met 12 px ertussen (op het hoofdscherm 8 px), van maandag tot zondag. Gedaan is een gevuld bolletje, niet gedaan een rand van 2 px, en om vandaag staat een extra ring (2 px, 3 px ervan af) |
| Rondes klaverjas (skyline) | zestien kolommen van 16 px breed langs een middenlijn van 1 px, verdeeld over de hele breedte. Boven de lijn wat het linkerteam kreeg, eronder wat het rechterteam kreeg. 200 punten is de volle hoogte, meer wordt afgekapt. Hoeken 3 px. Op het vlak in `--op-app`. Een natte ronde is gearceerd: schuine strepen met een rand van 1,5 px, zodat je hem zonder kleur herkent. Een ronde die nog moet komen is een kleine stip, de volgende ronde een grotere. Links ervan staat welk team boven en welk onder staat (15 px, hoogstens 120 px breed: "Jasper en Anne" past, een langere naam krijgt puntjes) |
| Tabel | kop van 15 px `--mut`, rijen met lijnen. Wie ging staat met een bolletje voor de score |

## Beweging

- Iets beweegt alleen als antwoord op een tik of om tijd te tonen (timer, figuurtje). Bij het openen beweegt niets uit zichzelf.
- Duur: 160 ms voor een tik en 520 ms voor een score of blok dat verschuift. Curve `cubic-bezier(.2,.8,.2,1)`, zonder doorschieten.
- Rollende cijfers zijn alleen voor scores. De timer springt elke seconde naar het nieuwe cijfer.
- Een ingedrukte knop wordt even kleiner (`scale(.96)`). Een ingedrukte baan op het hoofdscherm wordt even donkerder (`filter: brightness(.9)`).
- Staat "beweging verminderen" aan, dan beweegt niets: getallen springen meteen naar hun waarde en het figuurtje staat stil in zijn herkenbare houding.

## Niet gebruiken

- verlopen, glas, vervaging, schaduw;
- emoji als pictogram;
- inhoud in ronde kaartjes;
- verzonnen slogans;
- versiering zonder functie: watermerken (het grote klaverteken, de loempia-tekening in de kop), losse scheidingstekens zoals `·`, en sierlijnen;
- patronen als versiering, zoals de kaartrug en de luifel uit de afgewezen richting "Motief". Een patroon mag alleen als het gegevens toont, zoals de skyline;
- grijs op een vlak, een vlak in een vlak, en twee appkleuren in één app;
- labels in hoofdletters, tekst in kleur;
- lege tegels op het hoofdscherm;
- uitleg voor de maker op een scherm (zoals "Lege plekken vul je in apps.js"). Die hoort in README.md;
- een tweede letter, of een letter van een andere site.

## Hoofdscherm

- De datum staat in 15 px `--mut`, met daaronder "Mijn apps" in 44 px.
- Rechts naast de titel staat dezelfde menuknop als in de apps. In het menu staan "Deel mijn apps", de reservekopie, de namen die je bij een nieuw potje kunt aantikken (met een knop om er een weg te halen) en de uitleg om de apps op je beginscherm te zetten, voor iPhone en Samsung. Op Android staat Samsung bovenaan. De kop van dit menu heeft geen appkleur, want het hoofdscherm heeft er geen.
- Wie de link in een browser opent, ziet onderaan de knop "Zet op je beginscherm", die naar die uitleg gaat. Vanaf het beginscherm staat die knop er niet.
- Vanaf het beginscherm past alles op één iPhone 15 (393 × 759), ook met alle standen ingevuld. Komt er een app bij, dan scrolt het weer.
- De apps staan per soort onder een kop van 15 px `--mut`: Bewegen, Spellen, Beoordelen. De soort en de volgorde staan in `apps.js`. Boven een kop is 16 px ruimte, eronder 4 px.
- Elke app is een smalle rij van 72 px (`smal` in `apps.js`): het teken met de naam, daaronder één regel (15 px, "Wij staan voor", "Koploper Anne", "Beste loempia: Lin"), en rechts het getal op 44 px. Bij stretch staat daar de week als bolletjes, met 8 px ertussen. Het gaat erom dat je een app snel opent, niet om de details.
- Zonder `smal` krijgt een app een grote baan. Die gebruiken we nu niet. De regels hieronder gaan over zo'n grote baan.
- Elke app is een baan: een vol vlak in de kleur van de app, over de hele breedte. Binnen een soort sluiten de banen zonder ruimte op elkaar aan. Een baan is zo hoog als zijn inhoud. De hele baan is één tikvlak.
- Op de baan staat alles in `--op-app`, van boven naar beneden:
  - het teken van de app (28 px) met de naam (18 px, 600), en rechts één regel context (15 px);
  - een label (15 px);
  - het getal (66 px), met een klein woord erachter (18 px);
  - eventueel één regel (15 px) of de bolletjes.
- Het getal staat in elke baan op dezelfde hoogte.

| App | Rechtsboven | Label | Getal | Daaronder |
| --- | --- | --- | --- | --- |
| Klaverjas | "Ronde 14 van 16", of "Klaar" | de namen van de teams, links en rechts | de stand: twee getallen, links en rechts uitgelijnd | "Wij staan 254 voor", "Jasper staat 254 voor" of "Gelijke stand". Is het potje klaar: "Wij winnen", "Jasper wint" of "Gelijkspel" |
| Keuren | "3 gescoord" | "Beste loempia", of de lijst die je het laatst open had | het cijfer van de koploper, met de naam erachter | |
| Stretch | | "Deze week" | het aantal keer deze week, ochtend en avond samen, met "keer" erachter | de week als bolletjes. Gedaan als je die dag minstens één routine deed |
| Boerenbridge | "Ronde 5 van 15", of "Klaar" | "Koploper", of "Winnaar" | de hoogste stand, met de naam erachter | |
| Yahtzee | "Ronde 5 van 13", of "Klaar" | "Koploper", of "Winnaar" | de hoogste stand, met de naam erachter | |
| Scorebord | "Ronde 5", of "Klaar" | "Koploper", of "Winnaar" | de beste stand, met de naam erachter | |
| Darten | "Leg 2" | "Jasper gooit", of "Jasper is uit in" | wat die nog over heeft, met "over", of het aantal beurten | |

- Het teken staat per app in `index.html`. Een app zonder teken toont alleen zijn naam.
- Wij en Zij, en namen van meer mensen ("Jasper en Anne"), krijgen het meervoud: staan, winnen. Klaverjas gebruikt precies dezelfde regel (zie Per app).
- Een lange naam wordt afgekapt met puntjes, een getal nooit.
- Zijn er nog geen gegevens, of zijn ze kapot, dan staat er op de plek van het getal een rustige regel van 18 px: "Nog niet gespeeld", "Nog niets gescoord" of "Nog niet gestretcht". Heeft stretch wel oudere vinkjes maar deze week nog geen, dan staat er "0 keer" met lege bolletjes.
- De getallen rollen niet, want bij het openen beweegt niets. Kom je terug uit een app, dan staat het nieuwe getal er meteen, ook als de iPhone de pagina uit het geheugen haalt.
- Het hoofdscherm leest de opgeslagen gegevens van de apps alleen. Er zijn twee uitzonderingen, allebei in het menu en alleen als je erop tikt: een naam weghalen en een reservekopie terugzetten.
- **Reservekopie.** "Kopie maken" opent het deelmenu met één bestand. "Kopie terugzetten" laat eerst zien van welke dag de kopie is en welke apps erin zitten. Pas na de tweede tik (Terugzetten of Annuleren, naast elkaar) verandert er iets, en alleen in de apps die in de kopie zitten. Daarna kun je het een week lang ongedaan maken. De regel eronder zegt wanneer de laatste kopie was.
- De stand van klaverjas rekent het uit met een letterlijke kopie van de rekenregels van de app.
- Er zijn geen lege plekken. Een nieuwe app komt erbij als regel in `apps.js`, en krijgt dan vanzelf een baan in zijn eigen kleur. Een getal erbij is niet verplicht (zie README.md).
- De getallen van 66 px hebben cijfers van 50 px (0,127 b).

## Per app

- **Klaverjas** (op tafel): het koraalrode vlak loopt van bovenaan het scherm tot onder de skyline. Daarop staan de kopregel, de namen (aantikbaar), de stand naast elkaar op 66 px, het woordlabel "… voor" en de skyline. Daaronder, op de achtergrond, staat de invoer. Pit en Verzaakt staan in de kolom van het team. Vlak, invoer, status en Ronde opslaan passen samen op één scherm van 393 × 760, ook met een melding van twee regels en namen als "Jasper en Anne" (Ronde opslaan eindigt dan op 753 px). Bij heel lange namen (zoals 37 tekens) worden de knoppen "… gaan" en de melding hoger en zakt Ronde opslaan eronder, net als vóór Kleurvlakken.
  - Een werkwoord bij een teamnaam past bij die naam, in de app en op het hoofdscherm. Wij en Zij, en namen van meer mensen (met "en", "&", "+" of een komma), krijgen het meervoud: "Wij gaan", "Jasper en Anne halen het: 118 tegen 44.", "Nat! Zij krijgen 162.", "Wij verzaken: Zij krijgen 182.", "Zij winnen". Eén naam krijgt het enkelvoud: "Jasper gaat", "Anne haalt het", "Nat! Jasper krijgt 162.", "Anne verzaakt: Jasper krijgt 182.", "Jasper wint".
  - Die regel (`meer()`) staat letterlijk gelijk in `index.html` en `klaverjas/index.html`, met bij beide een opmerking. Verander je hem, doe dat dan in beide.
  - De spelregels staan in het menu, in dezelfde vorm als bij boerenbridge.
- **Stretch** (op de grond): de timer op 152 px (springend, niet rollend), de bediening op 64 px. Het figuurtje vult de ruimte die overblijft. Het scherm scrolt nooit.
  - Op het beginscherm staan de keuze ochtend/avond, de titel, Start (omgekeerd) en de week op het lavendelblauwe vlak. De lijst met oefeningen staat eronder op de achtergrond.
  - Tijdens het oefenen en op het klaarscherm is het hele scherm het vlak, als uitzondering op "het vlak staat bovenaan". Vorige en Volgende hebben een rand, Pauze en "Terug naar het begin" zijn omgekeerd. Bij klaarzetten en wissel wordt het scherm zwart (zie Kleur en Onderdelen).
  - Is het 's avonds in donker te fel, dan is de terugvaloptie: in donker blijft het oefenscherm zwart en wordt alleen klaarzetten blauw.
  - Naam (600) en kant (400) van de oefening staan op 44 px, zodat ze op 2 meter leesbaar zijn. Op die regel van de kant komt ook "Nu achteruit" bij de armcirkels. Een lange naam of kant loopt door op twee regels.
  - Heeft een oefening geen kant, dan krijgt het figuurtje die ruimte. Heeft ze halverwege een wissel (armcirkels), dan staat de regel er vanaf het begin, zodat er halverwege niets verspringt.
  - "Oefening 2 van 8" staat niet in beeld (de balk bovenin toont dat al), wel in de tekst voor VoiceOver.
  - De kopregel heeft links `‹ Stop` en rechts `Geluid aan`/`Geluid uit`.
  - Op 393 × 760 (de iPhone 15 zonder statusbalk en thuisbalk) is het vlak van het figuurtje minstens 150 px hoog.
  - Het grote figuurtje heeft per oefening een eigen uitsnede: het kleinste kader om alle houdingen van de beweging en de grond. Zo vullen liggende en zittende oefeningen de ruimte, en de lijndikte groeit mee. Binnen een oefening blijft de uitsnede gelijk, en bij de andere kant spiegelt hij mee. Het figuurtje staat onderaan zijn vak, dus de grond ligt altijd net boven de naam. In de lijst op het beginscherm hebben alle figuurtjes dezelfde maat.
  - Liggend (de telefoon ligt plat en kan draaien) staan naam en kant links met het figuurtje eronder, en timer en knoppen rechts. De uitleg valt dan weg. Mooi hoeft het liggend niet te zijn, maar timer, naam en de drie knoppen blijven zichtbaar zonder scrollen.
- **Keuren** (buiten, in de zon, met één hand): het gemiddelde op 152 px boven de punten. Rechts in de kopregel kies je de lijst: loempia, friet, pizza, koffie, bier of een eigen lijst. De regels hieronder zijn gemeten met loempia, de lijst met de meeste punten (zeven).
  - Een eigen lijst maak je in een formulier op hetzelfde scherm: de naam, hoe één ding heet, en een tot zeven punten. De lichte versie is de beste, en alle tekst haalt 7:1.
  - Het zonnegele vlak loopt van bovenaan het scherm tot onder het gemiddelde: de kopregel, de rij met tenten, de naam en het gemiddelde met de zeven balkjes. Onder het gemiddelde is 32 px ruimte, want de komma hangt 25 px onder de onderlijn.
  - De naam is een veld met een rand op het vlak. Het label "Naam van de tent" hoort alleen VoiceOver; zo passen er bovenaan nog vier punten.
  - Van boven naar beneden: de rij met tenten, de naam, het gemiddelde, de zeven punten, en daaronder locatie, notities en de tussenstand.
  - De rij met tenten schuift opzij. De gekozen tent wordt altijd helemaal in beeld geschoven, en bij de laatste tent staat "+ Tent" ernaast.
  - Op 393 × 760 passen bovenaan vier punten (punt 4 eindigt op 749 px). Na één veeg staan alle zeven onder de balk bovenin, zodat je ze zonder scrollen na elkaar scoort (bij 272 tot 328 px scrollen).
  - De balk bovenin (naam en gemiddelde) is een knop: tik erop en je gaat terug naar de rij met tenten. Voor VoiceOver heet hij "Naar boven".
  - Nog geen score: een streepje, geen 0. De koploper staat in de tussenstand en op het hoofdscherm.
  - Het gemiddelde rolt alleen als je zelf een score geeft. Bij wisselen van tent, ongedaan maken of openen staat het er meteen.
  - Een tweede tik op het gekozen cijfer wist de score, maar niet binnen 500 ms na de vorige tik op dat cijfer. Zo wist een dubbele tik met vette vingers niets.
- **Boerenbridge** (op tafel): op het appelgroene vlak staat de stand van alle spelers, in de volgorde van de tafel, met het woordlabel "1e" vóór de naam van wie voor staat. Achter de naam staat het te dicht bij de buurman, en achter een getal van vier cijfers past het niet. Tot vier spelers twee naast elkaar op 66 px; met vijf tot acht drie naast elkaar op 44 px, want meer past niet. Krijgt iemand een bonus per ronde, dan staat dat in 15 px onder zijn stand ("+5 per ronde") en als aparte regel onder zijn punten in het rondeoverzicht, zodat de hele tafel het ziet.
  - Een ronde heeft twee stappen: eerst het bod, dan de slagen. De spelers staan in biedvolgorde, met de deler als laatste. De slagen beginnen op het bod, zodat je alleen aanpast wie het mis had.
  - Bij Punten kies je een telling: Gewoon, Zonder straf, Skull King of Zelf instellen. De losse punten zie je alleen bij Zelf instellen. Tijdens het spelen staat dit in het menu, en daarvoor boven Beginnen, want je spreekt het vooraf af.
  - De spelregels leggen elke telling uit, met het label "Gekozen" of "Dit potje" erbij, en daaronder een tabel met dezelfde vier rondes in elke telling. Die getallen komen uit de rekenregel zelf.
  - Telt de laatste ronde dubbel, dan staat dat boven de invoer van die ronde, en in het overzicht "×2" onder het aantal kaarten.
  - "Alle potjes" gaat over de telling die gekozen is, want gemiddeldes van verschillende tellingen kun je niet vergelijken. De kop noemt de telling als het niet Gewoon is.
  - Een stand van vijf tekens of meer gaat een maat kleiner, net als bij scorebord.
  - Onder een naam staat een label: "Schudt" met een rand bij de deler, en vol in de appkleur "Zegt eerst" bij het bieden en "Speelt eerst" bij de slagen, bij wie na de deler zit.
  - De statusregel zegt wat er nog moet, en welk bod de deler niet mag doen.
  - Bij de slagen kies je onder de spelers wie er verzaakte. Die ronde telt zijn bod niet als gehaald en gaan er 10 punten af. In de lijst staat er "verzaakt" bij, met meer dan vier spelers "verz.".
  - In het overzicht van de rondes staat "gezegd / gehaald" in een vol vlakje in de appkleur bij wie die ronde als eerste zei, net als het label "Zegt eerst" bij de invoer.
  - Bij een nieuw potje loot "Husselen" de volgorde van de spelers, en daarmee ook wie er schudt.
  - De punten zijn instelbaar, ook tijdens een potje (in het menu): alle rondes tellen dan opnieuw.
  - Na een potje schudt de volgende speler als eerste.
  - In het menu staan de spelregels in zeven punten, om erbij te pakken bij discussie. De zin over het bod van de schudder volgt de instelling.
- **Yahtzee** (op tafel): op het violette vlak staat de stand van alle spelers, met wie er gooit omgekeerd, net als bij darten. Tot twee spelers op 66 px, daarboven op 44 px.
  - Daaronder de hele scorekaart: een rij per vakje, een kolom per speler. De namen blijven bij het scrollen bovenaan staan. Een open vakje van wie er gooit heeft een rand, een ingevuld vakje niet.
  - De vaste balk onderaan heeft de stenen. Zijn ze alle 5 (of 6) ingetikt, dan staat in elk open vakje wat het oplevert. Tik je zonder stenen op een vakje, dan toont dezelfde balk de punten die daar kunnen.
  - Onder de tussenstand "Boven" staat hoeveel je voor of achter ligt op de bonus.
  - Boven de spelregels in het menu staan drie knoppen: Yahtzee, Yatzy en Maxi Yatzy. Zo lees je ze alle drie, ook tijdens een potje. Eerst een paar zinnen over wat er anders is, daarna elk vakje met een voorbeeldworp in stenen van 22 px. Stenen die niet meetellen zijn grijs. Bij een nieuw potje opent de knop "Uitleg" dit stuk meteen.
- **Scorebord** (op tafel): dezelfde opbouw als boerenbridge. Een stand van vijf tekens of meer gaat een maat kleiner (44 px, bij meer dan vier spelers 24 px). De cijfertoetsen van de iPhone hebben geen min, daarom staat naast elk veld een knop +/−.
- **Darten** (naast het bord): op het oranje vlak staat wie er gooit, met wat die nog over heeft op 152 px. Dat getal springt en rolt niet, want elke beurt is het van een ander. Daaronder hoe je uit kunt gooien en alle spelers, met wie gooit omgekeerd.
  - Je voert de beurt in op een eigen cijferblok van 56 px, zonder toetsenbord. "Rest" vult in één tik in wat er nog stond.
  - Bij kapot staat er altijd het woord "Kapot".
  - Is een leg uit, dan staat er in plaats van het grote getal "Anne wint" op 44 px, met "Uit in 5 beurten" eronder.

## Pictogrammen

- Elke app heeft een pictogram van 180 × 180 in `icons/`: een vol vlak in de lichte appkleur met het teken in zwart, zonder ronde hoeken (die maakt de iPhone zelf).
- Het pictogram van het hoofdscherm zijn de drie banen in de volgorde van `apps.js`.
- Een nieuw pictogram zie je op het beginscherm pas als je de app daar opnieuw aan toevoegt.

## Offline

- De letter staat in `fonts/` en wordt nooit van internet gehaald.
- `sw.js` zet de twee letterbestanden meteen bij het installeren in de opslag, dus ook een app die nog nooit geopend is heeft de letter offline.

## Keuring

Een scherm is af als alles hieronder klopt, gemeten op 393 × 852, in licht en in donker, en ook met al bestaande opgeslagen gegevens.

- [ ] Alleen Instrument Sans uit `fonts/`, en geen verzoeken naar andere sites.
- [ ] Lettergroottes alleen uit de reeks, hoogstens vijf per scherm.
- [ ] Kleuren alleen uit de tabellen hierboven. Tekstcontrast is minstens 4,5:1, in keuren minstens 7:1.
- [ ] Op een vlak alleen `--op-app`, geen grijs. Het vlak loopt tot de rand van het scherm, zonder ronde hoeken.
- [ ] Hoeken alleen 0, 3, 7 of 12 px, of rond. Geen kaartjes om inhoud.
- [ ] Knophoogtes alleen 44, 48, 56 of 64 px. Elk tikvlak is minstens 44 × 44 px.
- [ ] Geen `box-shadow`, `gradient` of `backdrop-filter`.
- [ ] Een status heeft altijd een woord, en niet alleen een kleur. Een natte ronde is ook gearceerd.
- [ ] Voortgang haalt minstens 3:1 tegen leeg, in licht en in donker.
- [ ] Het grote getal heeft cijfers van minstens 0,12 b hoog bij twee getallen naast elkaar en op het hoofdscherm, en minstens 0,28 b bij één getal in een app (b = schermbreedte, 393 px).
- [ ] Met "beweging verminderen" aan beweegt niets. Alleen scores rollen, de timer springt.
- [ ] Een rollend getal heeft `role="img"` en een `aria-label` met de waarde.
- [ ] De opslagsleutels en de vorm van de opgeslagen gegevens zijn niet veranderd.
- [ ] `node controle/controle.js` geeft geen fouten.
