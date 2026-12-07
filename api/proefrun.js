// TIJDELIJK: draait één proefzaak van de Termijnbewaker helemaal op de server, om de echte werking
// en de kosten te meten. Vraagt dezelfde toegangscode als de site. Wordt weer verwijderd.
import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";
import { DEFINITIES, NAAR_ID, voerUit } from "../lib/gereedschap.js";

const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const DAGEN = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const datum = (iso, metDag) => { const [j, m, d] = iso.split("-").map(Number); const dt = new Date(Date.UTC(j, m - 1, d)); return `${metDag ? DAGEN[dt.getUTCDay()] + " " : ""}${d} ${MAANDEN[m - 1]} ${j}`; };

const SYSTEEM = `# Rol
1.1 Je bent termijnbewaker op een advocatenkantoor en werkt in civiele zaken.

# Taak
2.1 Je berekent de termijn voor hoger beroep tegen een vonnis.
2.2 Als daarom wordt gevraagd, zet je een korte e-mail aan de cliënt klaar.

# Werkwijze
3.1 Je zoekt eerst het wetsartikel op dat de termijn regelt.
3.2 Je rekent de termijn uit met het rekengereedschap, nooit uit je hoofd.
3.3 Je gaat na of de laatste dag op een zaterdag, zondag of feestdag valt.

# Grenzen
4.1 Je noemt nooit een termijn zonder het wetsartikel waarop hij berust.
4.2 Je verstuurt nooit zelf iets.
4.3 Weet je iets niet zeker, dan zeg je dat.

# Antwoord
5.1 Je begint met de datum, legt in twee zinnen uit hoe je eraan komt en noemt dan je bronnen.
5.2 Je sluit af met: "Controleer deze termijn zelf voordat je erop vertrouwt."`;

function codeKlopt(gegeven) {
  const juist = process.env.JUNIOR_TOEGANGSCODE || "";
  const a = Buffer.from(String(gegeven || "")), b = Buffer.from(juist);
  return juist.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ fout: "geen_sleutel" });
  if (!codeKlopt(req.query.code)) return res.status(401).json({ fout: "code" });
  const vonnis = /^\d{4}-\d{2}-\d{2}$/.test(String(req.query.vonnis || "")) ? req.query.vonnis : "2026-09-05";
  const vandaag = new Date().toISOString().slice(0, 10);

  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
    defaultHeaders: process.env.ANTHROPIC_WORKSPACE_ID ? { "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID } : undefined,
    timeout: 50_000,
    maxRetries: 0,
  });
  const system = SYSTEEM + `\n\n# Context\nVandaag is het ${datum(vandaag, true)}. Je werkt in De Junior, een testomgeving voor advocaten. Antwoord in het Nederlands. Een concept-e-mail verschijnt alleen op het scherm van de advocaat; er wordt niets verstuurd.`;
  const tools = [DEFINITIES.wet, DEFINITIES.termijn];
  const messages = [{ role: "user", content: `Het vonnis is gewezen op ${datum(vonnis)}. Tot en met welke dag kan hoger beroep worden ingesteld?` }];
  const rondes = [], stappen = [];
  const t0 = Date.now();
  try {
    for (let r = 0; r < 6; r++) {
      const t1 = Date.now();
      const a = await client.beta.messages.create({
        model: "claude-opus-5-5", max_tokens: 16000, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
        thinking: { type: "adaptive", display: "summarized" }, output_config: { effort: "high" }, cache_control: { type: "ephemeral" },
        system, tools, messages,
      });
      rondes.push({ model: a.model, stop: a.stop_reason, usage: a.usage, ms: Date.now() - t1 });
      console.log("Proefrun ronde", JSON.stringify(rondes.at(-1)));
      messages.push({ role: "assistant", content: a.content });
      if (a.stop_reason !== "tool_use") {
        const antwoord = a.content.filter((b) => b.type === "text").map((b) => b.text).join("\n\n");
        return res.status(200).json({ vonnis, antwoord, stappen, rondes, ms: Date.now() - t0 });
      }
      const resultaten = [];
      for (const b of a.content.filter((x) => x.type === "tool_use")) {
        let inhoud, fout = false;
        try { inhoud = NAAR_ID[b.name] === "mail" ? { fout: "Niet beschikbaar tijdens een proefzaak." } : await voerUit(b.name, b.input); }
        catch (e) { inhoud = { fout: String(e.message || e) }; fout = true; }
        stappen.push({ gereedschap: b.name, invoer: b.input, gevonden: inhoud && (inhoud.laatste_dag || inhoud.lid_tekst || inhoud.fout || null) });
        resultaten.push({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(inhoud), ...(fout ? { is_error: true } : {}) });
      }
      messages.push({ role: "user", content: resultaten });
    }
    return res.status(200).json({ vonnis, antwoord: null, stappen, rondes, ms: Date.now() - t0 });
  } catch (e) {
    console.log("Proefrun mislukt", e && e.status, e && e.message);
    return res.status(200).json({ fout: `${e && e.status ? e.status + ": " : ""}${e && e.message ? e.message : e}`, stappen, rondes, ms: Date.now() - t0 });
  }
}
