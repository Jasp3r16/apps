# Mijn apps

Een eenvoudig startscherm voor kleine, persoonlijke webapps. De apps zijn gemaakt voor je telefoon, werken zonder installatie en kunnen na de eerste online opening ook offline worden gebruikt.

## Wat zit erin?

- **Klaverjas** — scorebord voor een potje klaverjassen.
- **Loempia-fietstocht** — scorekaart om loempiatenten te beoordelen.
- **Sjabloon** — startpunt om zelf een app toe te voegen.

Het startscherm toont de apps die zijn ingesteld in `apps.js`. De apps bewaren hun gegevens lokaal in de browser op je toestel; gegevens worden niet gesynchroniseerd tussen apparaten.

## Online zetten

Je kunt de apps gratis hosten met GitHub Pages:

1. Maak een repository op GitHub en upload de bestanden en mappen uit dit project.
2. Open **Settings → Pages**.
3. Kies bij **Build and deployment** voor **Deploy from a branch**. Selecteer de branch `main` en de map `/(root)`, en klik op **Save**.
4. Open de getoonde Pages-link op je telefoon. Op een iPhone kun je in Safari **Deel → Zet op beginscherm** kiezen.

Er is geen buildstap of installatie van dependencies nodig. Meer uitleg over publiceren en aanpassen staat in [`LEESMIJ.md`](LEESMIJ.md).

## Offline gebruiken

De service worker bewaart het startscherm en de ingestelde apps op je toestel. Open de site eerst met internet; daarna kun je de bewaarde versie ook offline openen. Bij volgende openingen worden beschikbare wijzigingen op de achtergrond opgehaald, dus een update kan pas bij een volgende opening zichtbaar zijn.

## Zelf een app toevoegen

1. Kopieer de map `sjabloon` en geef de kopie een korte mapnaam, bijvoorbeeld `darten`.
2. Pas de app aan in `darten/index.html`. Geef de app een unieke `localStorage`-sleutel, zodat gegevens van verschillende apps gescheiden blijven.
3. Voeg de app toe aan `self.APPS` in `apps.js`, bijvoorbeeld:

   ```js
   { map: 'darten', naam: 'Darten', kleur: '#1f6feb' },
   ```

4. Upload de nieuwe map en de bijgewerkte `apps.js` naar GitHub.

Een eigen tegelicoon is optioneel. Zet een PNG in `icons/` en voeg `icoon: 'icons/darten.png'` toe aan de appvermelding. Zonder icoon gebruikt het startscherm de eerste letter van de appnaam.