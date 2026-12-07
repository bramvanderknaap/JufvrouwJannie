// Eén ronde van de agent: alles naar het taalmodel, en het antwoord terug naar de browser.
// De browser houdt de berichten bij, voert het gereedschap uit (via /api/gereedschap)
// en vraagt je paraaf. Zo zie je elke stap.
import { DEFINITIES } from "../lib/gereedschap.js";
import { MODEL, leesAanvraag, maakClient, stuurFout } from "../lib/claude.js";

export default async function handler(req, res) {
  const body = leesAanvraag(req, res);
  if (!body) return;

  const { system, messages } = body;
  const toolIds = Array.isArray(body.tools) ? body.tools.filter((id) => DEFINITIES[id]) : [];
  if (typeof system !== "string" || system.length > 20000) return res.status(400).json({ fout: "instructie ontbreekt of is te lang" });
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 80) return res.status(400).json({ fout: "berichten ontbreken of zijn te veel" });

  const t0 = Date.now();
  try {
    const antwoord = await maakClient().beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // weigert het model om veiligheidsredenen, dan neemt een ander model het over
      thinking: { type: "adaptive", display: "summarized" }, // een leesbare samenvatting van het denken
      output_config: { effort: "high" },
      cache_control: { type: "ephemeral" }, // herhaalde delen goedkoper in volgende rondes
      system,
      tools: toolIds.map((id) => DEFINITIES[id]),
      messages,
    });
    console.log("Ronde klaar", JSON.stringify({ model: antwoord.model, stop: antwoord.stop_reason, usage: antwoord.usage, ms: Date.now() - t0 }));
    return res.status(200).json({
      content: antwoord.content,
      stop_reason: antwoord.stop_reason,
      model: antwoord.model,
      usage: antwoord.usage,
      ms: Date.now() - t0,
    });
  } catch (e) {
    return stuurFout(res, e);
  }
}
