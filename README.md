# De Klerk

Een werkplaats waarin juristen zelf agents bouwen en stap voor stap zien wat die doen.
Werknaam; een product van Legal Pace.

**Live:** https://de-klerk.vercel.app (Vercel-project `de-klerk`, bouwt vanzelf bij elke wijziging op `main`)

De repo heet `jufvrouwjannie`, naar de assistent uit Debiteuren Crediteuren.

## Wat er nu staat

Een klikbare eerste versie. De voorbeeldagent is de **Termijnbewaker** (termijn voor hoger beroep, art. 339 lid 1 Rv en de Algemene termijnenwet).

- Het rekengereedschap (`berekenTermijn` in `site/app.js`) rekent echt, in je browser, inclusief weekenden en feestdagen (art. 3 Atw).
- Het taalmodel is nog **nagespeeld**: de stappen in Proefdraaien staan vast. Er gaat niets naar een server en er worden geen gegevens opgeslagen, behalve je keuzes voor weergave en "Toon de techniek" in je eigen browser.
- Gebruik geen echte cliëntgegevens.

## Schermen

Mijn agents, Overzicht, Instructie (in artikelen en leden), Gereedschap, Stukken en geheugen, Regels, Proefzaken, Proefdraaien, Register en Hoe werkt een agent?

## Volgende stap

Een echte agent: een kleine serverfunctie op Vercel die de Claude API aanroept en elke stap naar het scherm stuurt. Daarvoor is een API-sleutel nodig als omgevingsvariabele `ANTHROPIC_API_KEY` in Vercel.

## Zelf draaien

Alleen Node is nodig, verder niets te installeren:

```bash
npm run dev
```

Open daarna http://localhost:5173. Pas iets aan in `site/` en ververs je browser.

Er is bewust geen bouwprogramma (zoals Vite): de site bestaat uit losse bestanden. Zo werkt hij ook op Windows-laptops waar Slimme app-beheer losse bouwprogramma's tegenhoudt. Vercel zet de map `site/` zoals hij is online, bij elke wijziging op `main`.

## Bestanden

- `site/index.html`: de opbouw van alle schermen
- `site/stijl.css`: het uiterlijk (licht en donker)
- `site/app.js`: wat er gebeurt als je klikt, plus het rekengereedschap
- `site/lettertypen.css` en `site/fonts/`: Inter en Source Serif 4, op onze eigen server
- `lokaal.mjs`: het kleine webservertje voor op je eigen computer
- `vercel.json`: geen bouwstap, en beveiligingsinstellingen (alleen eigen bestanden laden)
