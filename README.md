# Verb Gym

Oefenapp voor onregelmatige Engelse werkwoorden. Alles wat je bewerkt staat in `src/`.

## Wat staat waar

| Bestand | Wat zit erin |
|---|---|
| `src/index.html` | de opbouw van de pagina |
| `src/stijl.css` | kleuren en uiterlijk |
| `src/werkwoorden.js` | alle werkwoorden en contextzinnen |
| `src/hulp.js` | hulpfuncties, spelstatus, kop van elk scherm |
| `src/home.js` | startscherm |
| `src/spiekbriefje.js` | spiekbriefje |
| `src/rijtjes.js`, `context.js`, `speedrun.js` | oefenvormen 1, 2 en 3 |
| `src/instelscherm.js` | keuzeschermen van puzzel en memory |
| `src/kruiswoord.js` | kruiswoordpuzzel |
| `src/memory.js` | memory |
| `src/resultaat.js` | resultaatscherm |
| `src/events.js` | klikken en toetsen, start de app |
| `build.mjs` | maakt van `src/` één bestand in `dist/index.html` |

De JavaScript-bestanden zijn onderdelen van één programma. Ze werken niet los. De volgorde staat bovenin `build.mjs`. Een nieuw bestand moet je daar ook toevoegen.

## Lokaal testen

Eenmalig: installeer Node.js (nodejs.org) en draai in deze map `npm install`.

- `npm run dev` maakt een leesbare `dist/index.html`. Open die in je browser om te testen.
- `npm run build` maakt de verkleinde, onleesbare versie, bedoeld voor online.

`dist/` en `node_modules/` staan in `.gitignore` en komen niet in GitHub.

## Online zetten (Cloudflare Pages)

1. Zet de repo op privé, maar pas nadat de site op Cloudflare werkt.
2. Cloudflare Pages: Create project, koppel de GitHub-repo.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Voeg onder Custom domains je .nl-domein toe.

Daarna bouwt Cloudflare bij elke wijziging in GitHub zelf de beschermde versie.

## Werkwoord toevoegen of wijzigen

Open `src/werkwoorden.js`, pas de regel aan en bouw opnieuw.

## Let op

Verkleinen en onleesbaar maken maakt kopiëren lastiger, maar niet onmogelijk. Wie de pagina opent, ontvangt altijd de code. Het copyrightregeltje staat bovenaan het bestand.
