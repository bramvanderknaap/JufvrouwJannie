# De Junior

Een werkplaats waarin juristen zelf agents bouwen en stap voor stap zien wat die doen.
Een product van Legal Pace. Heette eerst De Klerk (werknaam); sinds 1 december 2026 De Junior.

**Live:** https://de-klerk.vercel.app (Vercel-project `de-klerk`, bouwt vanzelf bij elke wijziging op `main`)

De repo heet `jufvrouwjannie`, naar de assistent uit Debiteuren Crediteuren.

## Wat er nu staat

Een klikbare eerste versie. De voorbeeldagent is de **Termijnbewaker** (termijn voor hoger beroep, art. 339 lid 1 Rv en de Algemene termijnenwet).

- Het rekengereedschap (`berekenTermijn` in `src/app.js`) rekent echt, in je browser, inclusief weekenden en feestdagen (art. 3 Atw).
- Het taalmodel is nog **nagespeeld**: de stappen in Proefdraaien staan vast. Er gaat niets naar een server en er worden geen gegevens opgeslagen, behalve je keuzes voor weergave en "Toon de techniek" in je eigen browser.
- Gebruik geen echte cliëntgegevens.

## Schermen

Mijn agents, Overzicht, Instructie (in artikelen en leden), Gereedschap, Stukken en geheugen, Regels, Proefzaken, Proefdraaien, Register en Hoe werkt een agent?

## Volgende stap

Een echte agent: een kleine serverfunctie op Vercel die de Claude API aanroept en elke stap naar het scherm stuurt. Daarvoor is een API-sleutel nodig als omgevingsvariabele `ANTHROPIC_API_KEY` in Vercel.

## Zelf draaien

```bash
npm install
npm run dev
```

Vercel bouwt de site automatisch bij elke wijziging op `main` (`npm run build`, uitvoer in `dist`).

## Bestanden

- `index.html`: de opbouw van alle schermen
- `src/stijl.css`: het uiterlijk (licht en donker)
- `src/app.js`: wat er gebeurt als je klikt, plus het rekengereedschap
- `vercel.json`: beveiligingsinstellingen (alleen eigen bestanden laden)
- Lettertypen (Inter en Source Serif 4) staan op de eigen site, niet bij Google
