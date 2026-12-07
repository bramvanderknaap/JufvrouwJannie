// De bouwassistent: maakt van een beschrijving in gewone taal een werkende agent.
// Drie fasen: "vragen" (twee of drie vervolgvragen), "maak" (de agent zelf) en
// "verbeter" (de agent aanpassen na een antwoord dat niet klopte).
import { MODEL, leesAanvraag, maakClient, stuurFout } from "../lib/claude.js";

const GEREEDSCHAP = `Gereedschap dat een agent in De Junior kan krijgen (alleen deze vier):
- wet: haalt de geldende tekst van een Nederlands wetsartikel op van wetten.overheid.nl, op wet en artikelnummer.
- termijn: rekent een termijn in maanden, weken of dagen uit vanaf een startdatum en past de Algemene termijnenwet toe (weekend, feestdagen).
- uitspraken: haalt één uitspraak op van rechtspraak.nl op ECLI-nummer. Kan NIET zoeken op onderwerp of trefwoord.
- mail: zet een concept-e-mail klaar. Verstuurt nooit; de advocaat moet eerst paraferen.
Verder leest de agent alles wat de advocaat in de vraag plakt, zoals een stuk uit een processtuk of een vonnis.
Wat een agent NIET kan: zoeken in het dossiersysteem of de agenda van het kantoor, uitspraken zoeken op onderwerp, tabellen of tarieven raadplegen die niet in een wetsartikel staan, rekenen met bedragen of rente (er is nog geen rekengereedschap voor bedragen), iets versturen of indienen, onthouden tussen vragen.`;

const BASIS = `Je bent de bouwassistent van De Junior. Op dit platform maken advocaten zonder technische kennis zelf agents voor hun dagelijkse routinetaken. Een agent is een digitale junior die een taak in stappen uitvoert: hij zoekt op, rekent uit en geeft een antwoord met bronnen.

${GEREEDSCHAP}

Schrijf in gewoon Nederlands, in de je-vorm, kort en zakelijk. Gebruik geen technische woorden zoals prompt, tool, model, LLM, API of JSON. Verzin geen namen van echte personen of kantoren.`;

const ONDERDELEN = {
  type: "object", additionalProperties: false,
  required: ["rol", "taak", "werkwijze", "grenzen", "antwoord"],
  properties: {
    rol: { type: "array", items: { type: "string" }, description: "Eén zin: wie de agent is." },
    taak: { type: "array", items: { type: "string" }, description: "Eén tot drie zinnen: wat hij doet." },
    werkwijze: { type: "array", items: { type: "string" }, description: "Twee tot vijf concrete stappen, in volgorde." },
    grenzen: { type: "array", items: { type: "string" }, description: "Twee tot vijf regels: wat hij nooit doet en wanneer hij het de advocaat vraagt." },
    antwoord: { type: "array", items: { type: "string" }, description: "Eén tot drie zinnen: hoe zijn antwoord eruitziet." },
  },
};

const SCHEMA = {
  vragen: {
    type: "object", additionalProperties: false,
    required: ["begrip", "opmerking", "vragen"],
    properties: {
      begrip: { type: "string", description: "Eén zin, beginnend met 'Je wilt een agent die', die laat zien hoe je de taak begrijpt." },
      opmerking: { type: "string", description: "Leeg laten, of één eerlijke zin als een agent hier weinig toevoegt of een deel van de taak niet kan." },
      vragen: {
        type: "array",
        description: "Twee of drie vragen.",
        items: {
          type: "object", additionalProperties: false,
          required: ["vraag", "opties", "meerdere"],
          properties: {
            vraag: { type: "string" },
            opties: { type: "array", items: { type: "string" }, description: "Twee tot vier korte antwoorden om aan te klikken." },
            meerdere: { type: "boolean", description: "true als je meer dan één antwoord mag kiezen." },
          },
        },
      },
    },
  },
  maak: {
    type: "object", additionalProperties: false,
    required: ["naam", "kort", "omschrijving", "icoon", "kleur", "onderdelen", "gereedschap", "werkkaart", "voorbeeldvraag", "kan_nog_niet"],
    properties: {
      naam: { type: "string", description: "Een korte naam van één of twee woorden, zoals 'Termijnbewaker' of 'Bronnencheck'." },
      kort: { type: "string", description: "Wat hij doet in hooguit acht woorden." },
      omschrijving: { type: "string", description: "Eén of twee zinnen." },
      icoon: { type: "string", enum: ["kalender", "doc", "weegschaal", "klok", "brief", "persoon", "lijst", "zoek", "schild", "map"] },
      kleur: { type: "string", enum: ["i-indigo", "i-teal", "i-groen", "i-oranje", "i-blauw", "i-paars", "i-rood"] },
      onderdelen: ONDERDELEN,
      gereedschap: { type: "array", items: { type: "string", enum: ["wet", "termijn", "uitspraken", "mail"] } },
      werkkaart: {
        type: "object", additionalProperties: false,
        required: ["jij_geeft", "hij_doet", "jij_krijgt", "wacht_op_jou"],
        properties: {
          jij_geeft: { type: "string", description: "Wat de advocaat meegeeft, in een paar woorden." },
          hij_doet: { type: "array", items: { type: "string" }, description: "Twee tot vier korte stappen." },
          jij_krijgt: { type: "string", description: "Wat de advocaat terugkrijgt, in een paar woorden." },
          wacht_op_jou: { type: "string", description: "Wanneer hij op de advocaat wacht, in een paar woorden." },
        },
      },
      voorbeeldvraag: { type: "string", description: "Een realistische maar verzonnen vraag waarmee de advocaat hem meteen kan uitproberen, met alle gegevens die nodig zijn (datums, een kort fragment). Geen echte namen." },
      kan_nog_niet: { type: "string", description: "Leeg laten, of één eerlijke zin over wat hij bij deze taak nog niet kan." },
    },
  },
  verbeter: {
    type: "object", additionalProperties: false,
    required: ["onderdelen", "wat_veranderd", "proefzaak"],
    properties: {
      onderdelen: ONDERDELEN,
      wat_veranderd: { type: "string", description: "Eén zin in de je-vorm over wat je hebt aangepast, beginnend met 'Ik heb'." },
      proefzaak: {
        type: "object", additionalProperties: false,
        required: ["vraag", "goed"],
        properties: {
          vraag: { type: "string", description: "De vraag, kort samengevat." },
          goed: { type: "string", description: "Wat het goede antwoord is, kort, volgens de advocaat." },
        },
      },
    },
  },
};

const OPDRACHT = {
  vragen: `Een advocaat beschrijft een taak die hij of zij wil uitbesteden aan een agent. Stel twee of drie vervolgvragen die je echt nodig hebt om de agent goed te maken, bijvoorbeeld wat de advocaat meegeeft, wat er terug moet komen, of hij iets moet klaarzetten (zoals een concept-e-mail), en wat hij moet doen als er gegevens ontbreken. Vraag niet wat je redelijkerwijs kunt aannemen. Houd elke vraag kort (hooguit vijftien woorden) en elk antwoord hooguit acht woorden. Geef bij elke vraag twee tot vier antwoorden om aan te klikken; de advocaat kan ook zelf iets typen.`,
  maak: `Maak de agent op basis van de beschrijving en de antwoorden van de advocaat.
Regels voor de onderdelen:
- Kies alleen gereedschap dat de taak echt nodig heeft.
- Laat hem elk wetsartikel opzoeken voordat hij het noemt, als hij wetsartikelen gebruikt.
- Laat hem termijnen altijd met het termijngereedschap uitrekenen, nooit uit zijn hoofd.
- Zet in de grenzen altijd: hij verstuurt nooit zelf iets; hij noemt alleen bronnen die hij heeft opgezocht of die in de vraag staan; weet hij iets niet zeker of ontbreekt er iets, dan zegt hij dat.
- Kan hij een deel van de taak niet met het beschikbare gereedschap, laat hem dat dan in zijn antwoord eerlijk zeggen, en zet het in kan_nog_niet.
- Schrijf elke regel als een zin tegen de agent, in de je-vorm ("Je zoekt eerst ...").`,
  verbeter: `De advocaat probeerde de agent uit en is niet tevreden over het antwoord. Pas de onderdelen zo weinig mogelijk aan zodat de agent het voortaan goed doet: voeg een regel toe of verander een bestaande regel. Laat de rest ongemoeid. Vat ook de vraag en het goede antwoord samen als controlezaak.`,
};

const kap = (s, n) => String(s || "").slice(0, n);

function berichtVoor(fase, b) {
  if (fase === "vragen") return `Beschrijving van de advocaat:\n${kap(b.beschrijving, 2000)}`;
  if (fase === "maak") {
    const qa = (Array.isArray(b.antwoorden) ? b.antwoorden : []).slice(0, 5)
      .map((x) => `Vraag: ${kap(x && x.vraag, 300)}\nAntwoord: ${kap(x && x.antwoord, 600)}`).join("\n\n");
    return `Beschrijving van de advocaat:\n${kap(b.beschrijving, 2000)}\n\n${qa ? "Antwoorden op je vervolgvragen:\n" + qa : "De advocaat beantwoordde geen vervolgvragen."}\n\nVandaag is het ${new Date().toISOString().slice(0, 10)}.`;
  }
  return `Huidige onderdelen van de agent "${kap(b.naam, 80)}":\n${kap(JSON.stringify(b.onderdelen || {}), 6000)}\n\nDe vraag aan de agent:\n${kap(b.vraag, 3000)}\n\nHet antwoord van de agent:\n${kap(b.antwoord, 5000)}\n\nWat de advocaat ervan zegt:\n${kap(b.feedback, 1500)}`;
}

// De eigenlijke aanroep; los van het verzoek, zodat hij ook elders te gebruiken is.
export async function bouw(fase, body) {
  const t0 = Date.now();
  const antwoord = await maakClient().messages.create({
    model: MODEL,
    max_tokens: 8000,
    thinking: { type: "adaptive" },
    output_config: { effort: fase === "vragen" ? "low" : "medium", format: { type: "json_schema", schema: SCHEMA[fase] } },
    system: BASIS + "\n\n" + OPDRACHT[fase],
    messages: [{ role: "user", content: berichtVoor(fase, body) }],
  });
  const tekst = antwoord.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  let uitkomst = null;
  try { uitkomst = JSON.parse(tekst); } catch { /* hieronder afgehandeld */ }
  console.log("Bouw klaar", JSON.stringify({ fase, model: antwoord.model, stop: antwoord.stop_reason, usage: antwoord.usage, ms: Date.now() - t0 }));
  return { uitkomst, stop: antwoord.stop_reason, usage: antwoord.usage, ms: Date.now() - t0 };
}

export default async function handler(req, res) {
  const body = leesAanvraag(req, res);
  if (!body) return;
  const fase = body.fase;
  if (!SCHEMA[fase]) return res.status(400).json({ fout: "onbekende fase" });
  if (fase !== "verbeter" && !String(body.beschrijving || "").trim()) return res.status(400).json({ fout: "beschrijving ontbreekt" });
  if (fase === "verbeter" && !String(body.feedback || "").trim()) return res.status(400).json({ fout: "opmerking ontbreekt" });
  try {
    const r = await bouw(fase, body);
    if (!r.uitkomst) return res.status(502).json({ fout: "onleesbaar", uitleg: r.stop === "max_tokens" ? "Het antwoord werd te lang. Probeer het opnieuw." : "De bouwassistent gaf een onleesbaar antwoord. Probeer het opnieuw." });
    return res.status(200).json({ uitkomst: r.uitkomst, usage: r.usage, ms: r.ms });
  } catch (e) {
    return stuurFout(res, e);
  }
}
