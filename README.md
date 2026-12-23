# Mijn apps

Een hoofdscherm met losse apps, gemaakt voor GitHub Pages. Werkt ook offline zodra je het één keer met internet hebt geopend.

```
index.html        hoofdscherm met de tegels
apps.js           lijst met apps en lege plekken (hier voeg je apps toe)
sw.js             zorgt dat alles offline werkt
manifest.webmanifest, icons/
klaverjas/        scorebord klaverjassen
loempia/          scorekaart loempia-fietstocht
stretch/          ochtendstretch met timer en weekoverzicht
sjabloon/         startpunt voor een nieuwe app
```

## Online zetten

1. Maak op github.com een public repo, bijvoorbeeld `apps`.
2. Doe dit op je laptop: kies Add file > Upload files en sleep de inhoud van deze map erin. De submappen blijven dan behouden. Klik op Commit.
3. Ga naar Settings > Pages, kies Deploy from a branch, `main` en `/ (root)`, en klik op Save.
4. Open `https://<gebruikersnaam>.github.io/apps/` in Safari op je iPhone en kies Deel > Zet op beginscherm.

## Nieuwe app toevoegen

1. Kopieer de map `sjabloon` en geef hem een korte naam zonder spaties, bijvoorbeeld `darten`.
2. Bouw de app in `darten/index.html`. Geef hem een eigen opslagsleutel (`KEY`) en sla elke wijziging meteen op met `bewaar()`, dan blijft alles staan als je de pagina ververst.
3. Vervang in `apps.js` een lege plek door:
   `{ map: 'darten', naam: 'Darten', kleur: '#1f6feb' },`
   Een icoon mag erbij met `icoon: 'icons/darten.png'` (PNG van 180x180). Zonder icoon toont de tegel de eerste letter.
4. Upload de nieuwe map en `apps.js` naar de repo.

Wijzigingen zie je vanaf de tweede keer dat je de app opent: de eerste keer toont hij nog de bewaarde versie en haalt hij op de achtergrond de nieuwe op.

Meer dan 12 apps? Zet gewoon extra regels in `apps.js`. Het hoofdscherm groeit mee.
