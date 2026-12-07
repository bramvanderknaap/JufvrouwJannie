// Gedeelde onderdelen voor de serverfuncties die Claude aanroepen: de kantoorcode controleren,
// de client maken en fouten van Anthropic in gewone taal teruggeven.
import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";

export const MODEL = "claude-opus-5-5";

export function codeKlopt(gegeven) {
  const juist = process.env.JUNIOR_TOEGANGSCODE || "";
  const a = Buffer.from(String(gegeven || "")), b = Buffer.from(juist);
  return juist.length > 0 && a.length === b.length && timingSafeEqual(a, b);
}

// Controleert sleutel, code en aanvraag. Geeft de body terug, of null als er al een antwoord is gestuurd.
export function leesAanvraag(req, res) {
  res.setHeader("cache-control", "no-store");
  if (req.method !== "POST") { res.status(405).json({ fout: "alleen POST" }); return null; }
  if (!process.env.ANTHROPIC_API_KEY) { res.status(503).json({ fout: "geen_sleutel", uitleg: "Er is nog geen API-sleutel ingesteld." }); return null; }
  if (!process.env.JUNIOR_TOEGANGSCODE) { res.status(503).json({ fout: "geen_code", uitleg: "Er is nog geen toegangscode ingesteld." }); return null; }
  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {}; } catch { res.status(400).json({ fout: "ongeldige aanvraag" }); return null; }
  if (!codeKlopt(body.code)) { res.status(401).json({ fout: "code", uitleg: "De toegangscode klopt niet." }); return null; }
  return body;
}

export function maakClient() {
  return new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
    defaultHeaders: process.env.ANTHROPIC_WORKSPACE_ID ? { "anthropic-workspace-id": process.env.ANTHROPIC_WORKSPACE_ID } : undefined,
    timeout: 55_000,
    maxRetries: 1,
  });
}

export function stuurFout(res, e) {
  console.log("Claude-aanroep mislukt", e && e.status, e && e.message);
  if (e instanceof Anthropic.AuthenticationError) return res.status(502).json({ fout: "sleutel", uitleg: "De API-sleutel wordt niet geaccepteerd. Is hij verlopen of verkeerd overgenomen?" });
  if (e instanceof Anthropic.PermissionDeniedError) return res.status(502).json({ fout: "toegang", uitleg: "De API-sleutel heeft geen toegang tot dit model of deze werkruimte." });
  if (e instanceof Anthropic.RateLimitError) return res.status(429).json({ fout: "druk", uitleg: "Te veel aanvragen tegelijk. Probeer het over een minuut opnieuw." });
  if (e instanceof Anthropic.BadRequestError) return res.status(502).json({ fout: "aanvraag", uitleg: /credit balance/i.test(e.message) ? "Het tegoed bij Anthropic is op." : "Het taalmodel weigerde de aanvraag: " + e.message });
  if (e instanceof Anthropic.APIConnectionTimeoutError) return res.status(504).json({ fout: "tijd", uitleg: "Het taalmodel deed er te lang over. Probeer het opnieuw." });
  if (e instanceof Anthropic.APIError) return res.status(502).json({ fout: "api", uitleg: `Fout bij Anthropic (${e.status}): ${e.message}` });
  return res.status(500).json({ fout: "onbekend", uitleg: String(e && e.message ? e.message : e) });
}
