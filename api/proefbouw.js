// TIJDELIJK: test de bouwassistent en de gemaakte agent met de echte Claude, via een GET-adres.
// Vraagt dezelfde toegangscode als de site. Wordt na de test weer verwijderd.
import { codeKlopt, maakClient, MODEL } from "../lib/claude.js";
import { DEFINITIES, voerUit } from "../lib/gereedschap.js";
import { bouw } from "./bouw.js";

const prijs = (u) => u ? (u.input_tokens || 0) * 4e-6 + (u.output_tokens || 0) * 20e-6 + (u.cache_read_input_tokens || 0) * 0.2e-6 + (u.cache_creation_input_tokens || 0) * 5e-6 : 0;
const KOP = { rol: "Rol", taak: "Taak", werkwijze: "Werkwijze", grenzen: "Grenzen", antwoord: "Antwoord" };
const instructie = (o) => Object.entries(KOP).map(([k, kop], i) => `# ${kop}\n` + (o[k] || []).map((l, j) => `${i + 1}.${j + 1} ${l}`).join("\n")).join("\n\n");

export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  if (!codeKlopt(req.query.code)) return res.status(401).json({ fout: "code" });
  const t0 = Date.now();
  try {
    if (req.query.stap === "bouw") {
      const tekst = String(req.query.tekst || "");
      const v = await bouw("vragen", { beschrijving: tekst });
      const antwoorden = (v.uitkomst?.vragen || []).map((q) => ({ vraag: q.vraag, antwoord: q.opties[0] }));
      const m = await bouw("maak", { beschrijving: tekst, antwoorden });
      return res.status(200).json({ vragen: v.uitkomst, antwoorden, spec: m.uitkomst, kosten: { vragen: prijs(v.usage), maak: prijs(m.usage) }, ms: { vragen: v.ms, maak: m.ms } });
    }
    if (req.query.stap === "draai") {
      const spec = JSON.parse(Buffer.from(String(req.query.spec || ""), "base64url").toString("utf8"));
      const vraag = String(req.query.vraag || spec.voorbeeldvraag || "");
      const tools = (spec.gereedschap || []).filter((id) => id !== "mail" && DEFINITIES[id]).map((id) => DEFINITIES[id]);
      const system = instructie(spec.onderdelen || {}) + `\n\n# Context\nVandaag is het ${new Date().toISOString().slice(0, 10)}. Je werkt in De Junior, een testomgeving voor advocaten. Antwoord in het Nederlands.`;
      const messages = [{ role: "user", content: vraag }], stappen = [];
      let kosten = 0;
      for (let r = 0; r < 6; r++) {
        const a = await maakClient().beta.messages.create({
          model: MODEL, max_tokens: 16000, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
          thinking: { type: "adaptive", display: "summarized" }, output_config: { effort: "high" }, cache_control: { type: "ephemeral" },
          system, tools, messages,
        });
        kosten += prijs(a.usage);
        messages.push({ role: "assistant", content: a.content });
        if (a.stop_reason !== "tool_use") {
          return res.status(200).json({ vraag, antwoord: a.content.filter((b) => b.type === "text").map((b) => b.text).join("\n\n"), stappen, rondes: r + 1, kosten, ms: Date.now() - t0 });
        }
        const uit = [];
        for (const b of a.content.filter((x) => x.type === "tool_use")) {
          let inhoud, fout = false;
          try { inhoud = await voerUit(b.name, b.input); } catch (e) { inhoud = { fout: String(e.message || e) }; fout = true; }
          stappen.push({ gereedschap: b.name, invoer: b.input, ok: !fout && !(inhoud && inhoud.fout) });
          uit.push({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(inhoud).slice(0, 20000), ...(fout ? { is_error: true } : {}) });
        }
        messages.push({ role: "user", content: uit });
      }
      return res.status(200).json({ vraag, antwoord: null, stappen, kosten, ms: Date.now() - t0 });
    }
    return res.status(400).json({ fout: "stap=bouw of stap=draai" });
  } catch (e) {
    return res.status(500).json({ fout: String(e.message || e), ms: Date.now() - t0 });
  }
}
