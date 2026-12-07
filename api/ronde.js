// Eén ronde van de agent: alles naar het taalmodel, en het antwoord terug naar de browser.
// De browser houdt de berichten bij, voert het gereedschap uit (via /api/gereedschap)
// en vraagt je paraaf. Zo zie je elke stap.
import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";
import { DEFINITIES } from "../lib/gereedschap.js";

const MODEL = "claude-opus-5-5";

function codeKlopt(gegeven) {
  const juist = process.env.JUNIOR_TOEGANGSCODE || "";
  const a = Buffer.from(String(gegeven || "")), b = Buffer.from(juist);
  return juist.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ fout: "alleen POST" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ fout: "geen_sleutel", uitleg: "Er is nog geen API-sleutel ingesteld." });
  if (!process.env.JUNIOR_TOEGANGSCODE) return res.status(503).json({ fout: "geen_code", uitleg: "Er is nog geen toegangscode ingesteld." });

  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {}; } catch { return res.status(400).json({ fout: "ongeldige aanvraag" }); }
  if (!codeKlopt(body.code)) return res.status(401).json({ fout: "code", uitleg: "De toegangscode klopt niet." });

  const { system, messages } = body;
  const toolIds = Array.isArray(body.tools) ? body.tools.filter((id) => DEFINITIES[id]) : [];
  if (typeof system !== "string" || system.length > 20000) return res.status(400).json({ fout: "instructie ontbreekt of is te lang" });
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 80) return res.status(400).json({ fout: "berichten ontbreken of zijn te veel" });

  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
    defaultHeaders: process.env.ANTHROPIC_WORKSPACE_ID ? { "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID } : undefined,
    timeout: 55_000,
    maxRetries: 1,
  });

  const t0 = Date.now();
  try {
    const antwoord = await client.beta.messages.create({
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
    console.log("Ronde mislukt", e && e.status, e && e.message);
    if (e instanceof Anthropic.AuthenticationError) return res.status(502).json({ fout: "sleutel", uitleg: "De API-sleutel wordt niet geaccepteerd. Is hij verlopen of verkeerd overgenomen?" });
    if (e instanceof Anthropic.PermissionDeniedError) return res.status(502).json({ fout: "toegang", uitleg: "De API-sleutel heeft geen toegang tot dit model of deze werkruimte." });
    if (e instanceof Anthropic.RateLimitError) return res.status(429).json({ fout: "druk", uitleg: "Te veel aanvragen tegelijk. Probeer het over een minuut opnieuw." });
    if (e instanceof Anthropic.BadRequestError) return res.status(502).json({ fout: "aanvraag", uitleg: /credit balance/i.test(e.message) ? "Het tegoed bij Anthropic is op." : "Het taalmodel weigerde de aanvraag: " + e.message });
    if (e instanceof Anthropic.APIConnectionTimeoutError) return res.status(504).json({ fout: "tijd", uitleg: "Het taalmodel deed er te lang over. Probeer het opnieuw." });
    if (e instanceof Anthropic.APIError) return res.status(502).json({ fout: "api", uitleg: `Fout bij Anthropic (${e.status}): ${e.message}` });
    return res.status(500).json({ fout: "onbekend", uitleg: String(e && e.message ? e.message : e) });
  }
}
