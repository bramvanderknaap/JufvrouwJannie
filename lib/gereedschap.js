// Het gereedschap dat een agent in De Junior kan gebruiken: de definities die het taalmodel
// te zien krijgt, en de code die de software uitvoert als het model erom vraagt.
import { berekenTermijn } from "./termijn.js";
import { zoekWetsartikel } from "./wet.js";
import { haalUitspraak } from "./uitspraak.js";

export const DEFINITIES = {
  wet: {
    name: "zoek_wetsartikel",
    description: "Haal de geldende tekst van een Nederlands wetsartikel op uit het Basiswettenbestand (wetten.overheid.nl). Gebruik dit altijd voordat je een artikel noemt of erop rekent; vertrouw niet op je geheugen. Geeft de tekst, de datum sinds wanneer die versie geldt en een link.",
    input_schema: {
      type: "object",
      properties: {
        wet: { type: "string", description: 'Afkorting of naam van de wet, bijvoorbeeld "Rv", "Atw", "Awb", "BW 6", "Sr", of een BWB-nummer.' },
        artikel: { type: "string", description: 'Artikelnummer, bijvoorbeeld "339" of "6:162".' },
        lid: { type: "integer", description: "Optioneel: het lid." },
        peildatum: { type: "string", description: "Optioneel: de datum (JJJJ-MM-DD) waarop de tekst moet gelden. Standaard vandaag." },
      },
      required: ["wet", "artikel"],
    },
  },
  termijn: {
    name: "bereken_termijn",
    description: "Bereken de laatste dag van een wettelijke termijn. De termijn begint te lopen op de startdatum (bijvoorbeeld de dag van de uitspraak) en eindigt op dezelfde datum na het opgegeven aantal maanden, of na het aantal weken of dagen. Past de Algemene termijnenwet toe: valt de laatste dag op een zaterdag, zondag, algemeen erkende feestdag of Goede Vrijdag, dan schuift hij door naar de eerstvolgende werkdag (behalve bij termijnen waarop die wet niet van toepassing is). Reken nooit zelf; gebruik altijd dit gereedschap.",
    input_schema: {
      type: "object",
      properties: {
        startdatum: { type: "string", description: "Datum waarop de termijn begint te lopen, als JJJJ-MM-DD." },
        maanden: { type: "integer", description: "Aantal maanden." },
        weken: { type: "integer", description: "Aantal weken." },
        dagen: { type: "integer", description: "Aantal dagen." },
      },
      required: ["startdatum"],
    },
  },
  mail: {
    name: "maak_concept_email",
    description: "Zet een concept-e-mail klaar voor de advocaat. Verstuurt nooit iets: de advocaat leest het concept en verstuurt het zelf.",
    input_schema: {
      type: "object",
      properties: {
        aan: { type: "string", description: "Optioneel: aan wie (naam of rol, geen e-mailadres verzinnen)." },
        onderwerp: { type: "string" },
        tekst: { type: "string", description: "De volledige tekst van de e-mail." },
      },
      required: ["onderwerp", "tekst"],
    },
  },
  uitspraken: {
    name: "haal_uitspraak",
    description: "Haal een gepubliceerde uitspraak op van rechtspraak.nl aan de hand van het ECLI-nummer. Gebruik dit om na te gaan of een uitspraak bestaat en wat erin staat voordat je haar noemt. Kan niet zoeken op onderwerp.",
    input_schema: {
      type: "object",
      properties: { ecli: { type: "string", description: "Het ECLI-nummer, bijvoorbeeld ECLI:NL:HR:2019:1." } },
      required: ["ecli"],
    },
  },
};

export const NAAR_ID = Object.fromEntries(Object.entries(DEFINITIES).map(([id, d]) => [d.name, id]));

// Voert gereedschap uit dat op de server kan draaien. E-mail gaat via de advocaat (paraaf) en draait in de browser.
export async function voerUit(naam, input) {
  const id = NAAR_ID[naam];
  if (!id) throw new Error(`onbekend gereedschap: ${naam}`);
  if (id === "termijn") return berekenTermijn(input || {});
  if (id === "wet") return await zoekWetsartikel(input || {});
  if (id === "uitspraken") return await haalUitspraak(input || {});
  throw new Error(`${naam} draait niet op de server`);
}
